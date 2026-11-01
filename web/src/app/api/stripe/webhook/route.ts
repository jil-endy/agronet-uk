import type Stripe from "stripe"
import { db } from "@/lib/db"
import { getStripe } from "@/lib/stripe"
import { platformFeeBps } from "@/lib/money"

/**
 * POST /api/stripe/webhook
 *
 * On a paid Checkout Session: marks the order PAID, reduces stock, and pays
 * each farm its share through Stripe Connect ("separate charges and transfers").
 * AgroNet keeps its application fee plus delivery. Safe to receive twice.
 */
export async function POST(request: Request) {
  const stripe = getStripe()
  const secret = process.env.STRIPE_WEBHOOK_SECRET
  if (!stripe || !secret || !db) return new Response("Webhook not configured", { status: 503 })

  const signature = request.headers.get("stripe-signature")
  if (!signature) return new Response("Missing signature", { status: 400 })

  let event: Stripe.Event
  try {
    event = stripe.webhooks.constructEvent(await request.text(), signature, secret)
  } catch {
    return new Response("Invalid signature", { status: 400 })
  }

  if (event.type === "checkout.session.completed" || event.type === "checkout.session.async_payment_succeeded") {
    const session = event.data.object
    if (session.payment_status === "paid") await markPaidAndPayFarms(stripe, session)
  }

  if (event.type === "checkout.session.expired") {
    const orderId = event.data.object.metadata?.orderId
    if (orderId) {
      await db.order.updateMany({ where: { id: orderId, status: "PENDING_PAYMENT" }, data: { status: "CANCELLED" } })
    }
  }

  return Response.json({ received: true })
}

async function markPaidAndPayFarms(stripe: Stripe, session: Stripe.Checkout.Session) {
  const orderId = session.metadata?.orderId
  if (!orderId || !db) return
  const paymentIntentId = typeof session.payment_intent === "string" ? session.payment_intent : session.payment_intent?.id

  // Flip PENDING_PAYMENT → PAID exactly once; a repeat delivery updates nothing and stops here.
  const flipped = await db.$transaction(async (tx) => {
    const res = await tx.order.updateMany({
      where: { id: orderId, status: "PENDING_PAYMENT" },
      data: { status: "PAID", paidAt: new Date(), stripePaymentIntentId: paymentIntentId ?? null },
    })
    if (res.count === 0) return false
    const items = await tx.orderItem.findMany({ where: { orderId } })
    for (const item of items) {
      await tx.product.update({ where: { id: item.productId }, data: { stockQty: { decrement: item.quantity } } })
    }
    return true
  })
  if (!flipped || !paymentIntentId) return

  const order = await db.order.findUnique({
    where: { id: orderId },
    include: { items: { include: { farm: { select: { id: true, stripeAccountId: true } } } } },
  })
  if (!order) return

  // Share any promo discount across farms in proportion to their sales.
  const discountRatio = order.subtotalCents > 0 ? (order.subtotalCents - order.discountCents) / order.subtotalCents : 1
  const byFarm = new Map<number, { account: string | null; gross: number }>()
  for (const item of order.items) {
    const entry = byFarm.get(item.farmId) ?? { account: item.farm.stripeAccountId, gross: 0 }
    entry.gross += item.lineTotalCents
    byFarm.set(item.farmId, entry)
  }

  if (![...byFarm.values()].some((f) => f.account)) return

  // Tie transfers to the charge so they draw on these funds even before they settle.
  const pi = await stripe.paymentIntents.retrieve(paymentIntentId)
  const chargeId = typeof pi.latest_charge === "string" ? pi.latest_charge : pi.latest_charge?.id

  const feeBps = platformFeeBps()
  for (const [farmId, { account, gross }] of byFarm) {
    if (!account) continue // farm hasn't finished Stripe onboarding; pay out manually later
    const net = Math.round(gross * discountRatio)
    const amount = net - Math.round((net * feeBps) / 10000)
    if (amount <= 0) continue
    const transfer = await stripe.transfers.create(
      {
        amount,
        currency: "gbp",
        destination: account,
        transfer_group: order.transferGroup,
        ...(chargeId ? { source_transaction: chargeId } : {}),
        metadata: { orderId: order.id, ref: order.ref, farmId: String(farmId) },
      },
      { idempotencyKey: `transfer_${order.id}_${farmId}` }
    )
    await db.orderItem.updateMany({ where: { orderId: order.id, farmId }, data: { transferId: transfer.id } })
  }
}

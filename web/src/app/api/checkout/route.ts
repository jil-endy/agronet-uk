import { db } from "@/lib/db"
import { getStripe } from "@/lib/stripe"
import { checkoutSchema, createPendingOrder, CheckoutError, GIFT_WRAP_PENCE } from "@/lib/orders"
import { deliveryFor } from "@/lib/money"

/**
 * POST /api/checkout
 *
 * Creates the order from server-side prices, then:
 *  - with Stripe configured: returns a hosted Checkout URL (card details never touch our servers)
 *  - without Stripe: returns the order ref, unpaid
 *  - without a database: 503 so the client can fall back to demo mode
 */
export async function POST(request: Request) {
  if (!db) return Response.json({ mode: "demo", error: "No database configured" }, { status: 503 })

  let body: unknown
  try {
    body = await request.json()
  } catch {
    return Response.json({ error: "Invalid request" }, { status: 400 })
  }

  const parsed = checkoutSchema.safeParse(body)
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {}
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] ?? "form")
      fieldErrors[key] ??= issue.message
    }
    return Response.json({ error: "Please check the highlighted fields", fieldErrors }, { status: 422 })
  }
  const input = parsed.data

  try {
    const { order, lines } = await createPendingOrder(input, null)
    const stripe = getStripe()
    if (!stripe) return Response.json({ mode: "unpaid", ref: order.ref, totalCents: order.totalCents })

    const origin = process.env.NEXT_PUBLIC_SITE_URL || new URL(request.url).origin
    const deliveryOnly = deliveryFor(order.subtotalCents)

    // A single-use coupon makes Stripe's total match the promo we priced server-side.
    const coupon =
      order.discountCents > 0
        ? await stripe.coupons.create({
            amount_off: order.discountCents,
            currency: "gbp",
            duration: "once",
            max_redemptions: 1,
            name: input.promoCode,
          })
        : null

    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      customer_email: input.email,
      client_reference_id: order.id,
      metadata: { orderId: order.id, ref: order.ref },
      payment_intent_data: {
        transfer_group: order.transferGroup,
        metadata: { orderId: order.id, ref: order.ref },
      },
      line_items: [
        ...lines.map((l) => ({
          quantity: l.quantity,
          price_data: {
            currency: "gbp",
            unit_amount: l.unitPriceCents,
            product_data: { name: l.name, description: l.unit, images: l.image ? [l.image] : undefined },
          },
        })),
        ...(deliveryOnly > 0
          ? [{ quantity: 1, price_data: { currency: "gbp", unit_amount: deliveryOnly, product_data: { name: "Delivery" } } }]
          : []),
        ...(input.giftWrap
          ? [{ quantity: 1, price_data: { currency: "gbp", unit_amount: GIFT_WRAP_PENCE, product_data: { name: "Gift wrapping" } } }]
          : []),
      ],
      ...(coupon ? { discounts: [{ coupon: coupon.id }] } : {}),
      success_url: `${origin}/order-confirmation?ref=${order.ref}`,
      cancel_url: `${origin}/checkout?cancelled=1`,
    })

    await db.order.update({ where: { id: order.id }, data: { stripeCheckoutSessionId: session.id } })
    return Response.json({ mode: "stripe", url: session.url, ref: order.ref })
  } catch (err) {
    if (err instanceof CheckoutError) return Response.json({ error: err.message }, { status: err.status })
    console.error("checkout failed", err)
    return Response.json({ error: "We couldn't start checkout. Please try again." }, { status: 500 })
  }
}

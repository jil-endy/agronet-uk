import "server-only"
import { randomBytes } from "node:crypto"
import { z } from "zod"
import { db } from "@/lib/db"
import { deliveryFor, platformFeeBps } from "@/lib/money"

/** Prices, promos and fees are always worked out here, never trusted from the browser. */

export const PROMO_CODES: Record<string, number> = { FRESH10: 1000 } // basis points off the subtotal
export const GIFT_WRAP_PENCE = 350

export const checkoutSchema = z.object({
  items: z
    .array(z.object({ productId: z.number().int().positive(), quantity: z.number().int().min(1).max(99) }))
    .min(1, "Your basket is empty")
    .max(50),
  name: z.string().trim().min(2, "Enter your full name").max(100),
  email: z.email("Enter a valid email address").max(200),
  phone: z.string().trim().max(30).optional().default(""),
  addressLine1: z.string().trim().min(3, "Enter your address").max(200),
  city: z.string().trim().min(2, "Enter your town or city").max(100),
  postcode: z
    .string()
    .trim()
    .toUpperCase()
    .regex(/^[A-Z]{1,2}\d[A-Z\d]?\s*\d[A-Z]{2}$/, "Enter a valid UK postcode"),
  slot: z.enum(["morning", "afternoon", "evening"]),
  giftMessage: z.string().trim().max(300).optional().default(""),
  giftWrap: z.boolean().optional().default(false),
  promoCode: z.string().trim().toUpperCase().max(30).optional().default(""),
})

export type CheckoutInput = z.infer<typeof checkoutSchema>

export class CheckoutError extends Error {
  constructor(message: string, public status = 400) {
    super(message)
  }
}

const SLOT_LABEL = { morning: "Morning (8am–12pm)", afternoon: "Afternoon (12pm–5pm)", evening: "Evening (5pm–9pm)" }

const newRef = () => "AGN-" + randomBytes(4).toString("hex").toUpperCase()

/** Creates a PENDING_PAYMENT order with server-side prices and returns it with its line items. */
export async function createPendingOrder(input: CheckoutInput, buyerId: string | null) {
  if (!db) throw new CheckoutError("Ordering isn't connected to a database yet", 503)

  // Merge duplicate lines so stock checks see the true quantity.
  const qtyById = new Map<number, number>()
  for (const i of input.items) qtyById.set(i.productId, (qtyById.get(i.productId) ?? 0) + i.quantity)

  const products = await db.product.findMany({ where: { id: { in: [...qtyById.keys()] } } })
  if (products.length !== qtyById.size) throw new CheckoutError("Some items in your basket are no longer available")

  const lines = products.map((p) => {
    const quantity = qtyById.get(p.id)!
    if (!p.isAvailable || p.stockQty < quantity) {
      throw new CheckoutError(`Only ${Math.max(0, p.stockQty)} × ${p.name} left — please update your basket`, 409)
    }
    return {
      productId: p.id,
      farmId: p.farmId,
      name: p.name,
      unit: p.unit,
      unitPriceCents: p.priceCents,
      quantity,
      lineTotalCents: p.priceCents * quantity,
      image: p.images[0],
    }
  })

  const subtotalCents = lines.reduce((s, l) => s + l.lineTotalCents, 0)
  const promoBps = input.promoCode ? PROMO_CODES[input.promoCode] : 0
  if (input.promoCode && promoBps === undefined) throw new CheckoutError("That promo code isn't valid")
  const discountCents = Math.round((subtotalCents * (promoBps ?? 0)) / 10000)
  const deliveryCents = deliveryFor(subtotalCents) + (input.giftWrap ? GIFT_WRAP_PENCE : 0)
  const totalCents = subtotalCents - discountCents + deliveryCents
  const platformFeeCents = Math.round(((subtotalCents - discountCents) * platformFeeBps()) / 10000)

  const openCycle = await db.orderCycle.findFirst({
    where: { status: "OPEN", closesAt: { gt: new Date() } },
    orderBy: { closesAt: "asc" },
  })

  const ref = newRef()
  const order = await db.order.create({
    data: {
      ref,
      buyerId,
      email: input.email,
      subtotalCents,
      discountCents,
      deliveryCents,
      totalCents,
      platformFeeCents,
      deliveryAddress: `${input.name}, ${input.addressLine1}, ${input.city}, ${input.postcode}${input.phone ? ` · ${input.phone}` : ""}`,
      deliverySlot: SLOT_LABEL[input.slot],
      giftMessage: input.giftMessage || null,
      orderCycleId: openCycle?.id ?? null,
      transferGroup: `order_${ref}`,
      items: {
        create: lines.map((l) => ({
          productId: l.productId, farmId: l.farmId, name: l.name, unit: l.unit,
          unitPriceCents: l.unitPriceCents, quantity: l.quantity, lineTotalCents: l.lineTotalCents,
        })),
      },
    },
  })

  return { order, lines }
}

/** Fields that are safe to show on a confirmation page without signing in. */
export async function getPublicOrder(ref: string) {
  if (!db || !/^AGN-[0-9A-F]{8}$/.test(ref)) return null
  const order = await db.order.findUnique({
    where: { ref },
    select: {
      ref: true,
      status: true,
      subtotalCents: true,
      discountCents: true,
      deliveryCents: true,
      totalCents: true,
      deliverySlot: true,
      createdAt: true,
      items: { select: { name: true, unit: true, quantity: true, lineTotalCents: true } },
    },
  })
  return order
}

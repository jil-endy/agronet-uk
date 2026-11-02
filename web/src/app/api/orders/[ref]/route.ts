import { getPublicOrder } from "@/lib/orders"

/** GET /api/orders/AGN-XXXXXXXX — non-sensitive order summary for the confirmation page. */
export async function GET(_request: Request, ctx: { params: Promise<{ ref: string }> }) {
  const { ref } = await ctx.params
  const order = await getPublicOrder(ref.toUpperCase())
  if (!order) return Response.json({ error: "Order not found" }, { status: 404 })
  return Response.json(order)
}

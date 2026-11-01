/** Money helpers. Amounts are stored as integer pence everywhere on the server. */

export const toPence = (pounds: number) => Math.round(pounds * 100)
export const toPounds = (pence: number) => pence / 100

const gbp = new Intl.NumberFormat("en-GB", { style: "currency", currency: "GBP" })
export const formatGBP = (pounds: number) => gbp.format(pounds)

/** Delivery is free above this basket value (pence). */
export const FREE_DELIVERY_THRESHOLD = 2500
export const DELIVERY_FEE = 349

/** AgroNet's application fee in basis points (500 = 5%). */
export const platformFeeBps = () => {
  const raw = Number(process.env.PLATFORM_FEE_BPS ?? 500)
  return Number.isFinite(raw) && raw >= 0 && raw <= 3000 ? Math.round(raw) : 500
}

export const deliveryFor = (subtotalPence: number) =>
  subtotalPence > FREE_DELIVERY_THRESHOLD ? 0 : DELIVERY_FEE

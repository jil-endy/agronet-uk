import "server-only"
import Stripe from "stripe"

/**
 * Stripe client, or null when STRIPE_SECRET_KEY isn't configured.
 * Without a key, checkout still records the order but skips payment.
 */
let client: Stripe | null | undefined

export function getStripe(): Stripe | null {
  if (client !== undefined) return client
  const key = process.env.STRIPE_SECRET_KEY
  client = key ? new Stripe(key) : null
  return client
}

import type { Metadata } from "next"
import { getProducts } from "@/lib/catalog"
import MarketplaceClient from "./marketplace-client"

export const metadata: Metadata = {
  title: "Marketplace",
  description: "Shop fresh, traceable produce direct from British farms.",
}

// Stock and prices change, so read the catalogue on each request.
export const dynamic = "force-dynamic"

export default async function MarketplacePage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}) {
  const [products, params] = await Promise.all([getProducts(), searchParams])
  const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v)

  return (
    <MarketplaceClient
      products={products}
      initialQuery={one(params.q) ?? ""}
      initialCategory={one(params.category)}
      initialSort={one(params.sort)}
    />
  )
}

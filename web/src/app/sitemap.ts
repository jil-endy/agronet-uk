import type { MetadataRoute } from "next"
import { PRODUCTS, FARMS } from "@/lib/mock-data"

const BASE = process.env.NEXT_PUBLIC_SITE_URL || "https://agronet-uk-web.vercel.app"

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date()

  const staticRoutes = [
    "", "/marketplace", "/farms", "/csa", "/events", "/recipes",
    "/flash-sales", "/harvest-pools", "/impact", "/compare", "/login", "/register",
  ].map((path) => ({
    url: `${BASE}${path}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: path === "" ? 1 : 0.7,
  }))

  const productRoutes = PRODUCTS.map((p) => ({
    url: `${BASE}/product/${p.id}`,
    lastModified: now,
    changeFrequency: "daily" as const,
    priority: 0.6,
  }))

  const farmRoutes = FARMS.map((f) => ({
    url: `${BASE}/farms/${f.slug}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: 0.6,
  }))

  return [...staticRoutes, ...productRoutes, ...farmRoutes]
}

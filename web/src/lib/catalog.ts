import "server-only"
import { db } from "@/lib/db"
import { toPounds } from "@/lib/money"
import {
  FARMS,
  PRODUCTS,
  type Farm,
  type FreshnessGrade,
  type FullProduct,
} from "@/lib/mock-data"
import type { Prisma } from "@/generated/prisma/client"

/**
 * Catalogue reads. Pages call these instead of importing mock data, so the
 * same UI works against Postgres in production and the demo data locally.
 */

type ProductRow = Prisma.ProductGetPayload<{ include: { farm: true } }>
type FarmRow = Prisma.FarmGetPayload<object>

const asArray = <T>(v: unknown): T[] => (Array.isArray(v) ? (v as T[]) : [])

function toProduct(p: ProductRow): FullProduct {
  const images = p.images.length ? p.images : [""]
  return {
    id: p.id,
    name: p.name,
    description: p.description,
    price: toPounds(p.priceCents),
    category: p.category,
    quantity: p.stockQty,
    unit: p.unit,
    harvestDate: p.harvestDate ?? undefined,
    location: p.farm.location,
    farmerId: p.farmId,
    isAvailable: p.isAvailable && p.stockQty > 0,
    imageUrl: images[0],
    image: images[0],
    farm: p.farm.name,
    region: p.farm.region,
    rating: p.rating,
    reviewCount: p.reviewCount,
    organic: p.organic,
    createdAt: p.createdAt,
    updatedAt: p.updatedAt,
    freshness: p.freshness as FreshnessGrade,
    images,
    nutrition: asArray(p.nutrition),
    storage: p.storage,
    journey: asArray(p.journey),
    freshnessWindowDays: p.freshnessWindowDays,
  }
}

function toFarm(f: FarmRow): Farm {
  return {
    id: f.id,
    slug: f.slug,
    name: f.name,
    type: f.type,
    location: f.location,
    region: f.region,
    rating: f.rating,
    reviewCount: f.reviewCount,
    followers: f.followers,
    yearsActive: new Date().getFullYear() - f.established,
    established: f.established,
    verified: f.verified,
    certifications: f.certifications,
    coverImage: f.coverImage,
    logoImage: f.logoImage,
    story: f.story,
    sizeAcres: f.sizeAcres,
    team: asArray(f.team),
  }
}

export async function getProducts(): Promise<FullProduct[]> {
  if (!db) return PRODUCTS
  const rows = await db.product.findMany({ include: { farm: true }, orderBy: { id: "asc" } })
  return rows.map(toProduct)
}

export async function getProduct(id: number): Promise<FullProduct | null> {
  if (!Number.isInteger(id) || id <= 0) return null
  if (!db) return PRODUCTS.find((p) => p.id === id) ?? null
  const row = await db.product.findUnique({ where: { id }, include: { farm: true } })
  return row ? toProduct(row) : null
}

export async function getProductsByFarm(farmId: number): Promise<FullProduct[]> {
  if (!db) return PRODUCTS.filter((p) => p.farmerId === farmId)
  const rows = await db.product.findMany({ where: { farmId }, include: { farm: true }, orderBy: { id: "asc" } })
  return rows.map(toProduct)
}

export async function getFarms(): Promise<Farm[]> {
  if (!db) return FARMS
  const rows = await db.farm.findMany({ orderBy: { id: "asc" } })
  return rows.map(toFarm)
}

export async function getFarm(id: number): Promise<Farm | null> {
  if (!db) return FARMS.find((f) => f.id === id) ?? null
  const row = await db.farm.findUnique({ where: { id } })
  return row ? toFarm(row) : null
}

export async function getFarmBySlug(slug: string): Promise<Farm | null> {
  if (!db) return FARMS.find((f) => f.slug === slug) ?? null
  const row = await db.farm.findUnique({ where: { slug } })
  return row ? toFarm(row) : null
}

/**
 * Seeds the database with the demo farms, products, a consolidation hub and
 * an open weekly order cycle. Safe to run more than once (upserts by slug/id).
 *
 *   npm run db:seed
 */
import "dotenv/config"
import { PrismaPg } from "@prisma/adapter-pg"
import { PrismaClient } from "../src/generated/prisma/client"
import { FARMS, PRODUCTS } from "../src/lib/mock-data"

const url = process.env.DATABASE_URL
if (!url) throw new Error("DATABASE_URL is not set")
const db = new PrismaClient({ adapter: new PrismaPg({ connectionString: url }) })

async function main() {
  for (const f of FARMS) {
    const data = {
      slug: f.slug,
      name: f.name,
      type: f.type,
      location: f.location,
      region: f.region,
      rating: f.rating,
      reviewCount: f.reviewCount,
      followers: f.followers,
      established: f.established,
      verified: f.verified,
      certifications: f.certifications,
      coverImage: f.coverImage,
      logoImage: f.logoImage,
      story: f.story,
      sizeAcres: f.sizeAcres,
      team: f.team,
    }
    await db.farm.upsert({ where: { id: f.id }, create: { id: f.id, ...data }, update: data })
  }

  for (const p of PRODUCTS) {
    const data = {
      farmId: p.farmerId,
      name: p.name,
      description: p.description,
      priceCents: Math.round(p.price * 100),
      category: p.category,
      unit: p.unit,
      stockQty: p.quantity,
      organic: p.organic,
      harvestDate: p.harvestDate ?? null,
      freshness: p.freshness,
      freshnessWindowDays: p.freshnessWindowDays,
      images: p.images,
      nutrition: p.nutrition,
      storage: p.storage,
      journey: p.journey,
      rating: p.rating,
      reviewCount: p.reviewCount,
      isAvailable: p.isAvailable,
    }
    await db.product.upsert({ where: { id: p.id }, create: { id: p.id, ...data }, update: data })
  }

  // Keep autoincrement sequences ahead of the explicit demo ids.
  await db.$executeRawUnsafe(`SELECT setval(pg_get_serial_sequence('"Farm"', 'id'), (SELECT MAX(id) FROM "Farm"))`)
  await db.$executeRawUnsafe(`SELECT setval(pg_get_serial_sequence('"Product"', 'id'), (SELECT MAX(id) FROM "Product"))`)

  if ((await db.dropPoint.count()) === 0) {
    await db.dropPoint.createMany({
      data: [
        { name: "North London consolidation hub", kind: "CONSOLIDATION_HUB", address: "Rented walk-in chiller, Hendon", postcode: "NW4" },
        { name: "Café collection point (demo)", kind: "COLLECTION_POINT", address: "Partner café, Finchley", postcode: "N3", hostFeeBps: 835 },
      ],
    })
  }

  if ((await db.orderCycle.count({ where: { status: "OPEN" } })) === 0) {
    const now = new Date()
    const closes = new Date(now.getTime() + 4 * 86400000)
    const delivers = new Date(closes.getTime() + 3 * 86400000)
    await db.orderCycle.create({
      data: { name: "Weekly cycle", opensAt: now, closesAt: closes, deliversAt: delivers, status: "OPEN" },
    })
  }

  console.log(`Seeded ${FARMS.length} farms and ${PRODUCTS.length} products.`)
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(() => db.$disconnect())

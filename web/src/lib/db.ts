import "server-only"
import { PrismaPg } from "@prisma/adapter-pg"
import { PrismaClient } from "@/generated/prisma/client"

/**
 * Prisma client, shared across hot reloads in development.
 *
 * The app still runs without a database: when DATABASE_URL is unset,
 * `db` is null and the catalogue falls back to the bundled demo data.
 */
const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient }

function createClient() {
  const url = process.env.DATABASE_URL
  if (!url) return null
  return new PrismaClient({ adapter: new PrismaPg({ connectionString: url }) })
}

export const db: PrismaClient | null = globalForPrisma.prisma ?? createClient()

if (process.env.NODE_ENV !== "production" && db) globalForPrisma.prisma = db

export const hasDatabase = db !== null

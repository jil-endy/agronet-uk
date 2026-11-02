import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { getFarmBySlug, getProductsByFarm } from "@/lib/catalog"
import FarmClient from "./farm-client"

export const dynamic = "force-dynamic"

type Params = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const farm = await getFarmBySlug((await params).slug)
  if (!farm) return { title: "Farm not found" }
  return { title: farm.name, description: farm.story, openGraph: { images: [farm.coverImage] } }
}

export default async function FarmPage({ params }: Params) {
  const farm = await getFarmBySlug((await params).slug)
  if (!farm) notFound()
  return <FarmClient farm={farm} products={await getProductsByFarm(farm.id)} />
}

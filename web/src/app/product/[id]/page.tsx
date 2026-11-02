import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { getFarm, getProduct, getProducts, getProductsByFarm } from "@/lib/catalog"
import { reviewsForProduct } from "@/lib/mock-data"
import ProductClient from "./product-client"

export const dynamic = "force-dynamic"

type Params = { params: Promise<{ id: string }> }

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const product = await getProduct(Number((await params).id))
  if (!product) return { title: "Product not found" }
  return {
    title: product.name,
    description: product.description,
    openGraph: { images: product.images.slice(0, 1) },
  }
}

export default async function ProductPage({ params }: Params) {
  const product = await getProduct(Number((await params).id))
  if (!product) notFound()

  const [farm, farmProducts, catalogue] = await Promise.all([
    getFarm(product.farmerId),
    getProductsByFarm(product.farmerId),
    getProducts(),
  ])

  return (
    <ProductClient
      product={product}
      farm={farm}
      related={farmProducts.filter((p) => p.id !== product.id).slice(0, 3)}
      // Reviews are still demo content until a reviews table is added.
      reviews={reviewsForProduct(product.id)}
      catalogue={catalogue}
    />
  )
}

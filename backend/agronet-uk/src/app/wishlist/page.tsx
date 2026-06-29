"use client"
import Link from "next/link"
import { Heart } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ProductCard } from "@/components/shared/product-card"
import { useData } from "@/lib/context/data-context"
import { PRODUCTS } from "@/lib/mock-data"

export default function WishlistPage() {
  const { wishlist } = useData()
  const items = PRODUCTS.filter((p) => wishlist.includes(p.id))

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8 flex items-center gap-3">
        <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#C0392B]/10">
          <Heart className="h-5 w-5 fill-[#C0392B] text-[#C0392B]" />
        </span>
        <div>
          <h1 className="font-playfair text-3xl font-bold text-[#2C2C2A]">My Wishlist</h1>
          <p className="text-[#6B7280]">{items.length} saved {items.length === 1 ? "item" : "items"}.</p>
        </div>
      </div>

      {items.length === 0 ? (
        <div className="flex flex-col items-center rounded-2xl border border-dashed border-[#E5E7EB] bg-white py-20 text-center">
          <Heart className="h-12 w-12 text-[#1A3C2B]/30" />
          <h2 className="mt-4 font-playfair text-xl font-semibold text-[#2C2C2A]">Nothing saved yet</h2>
          <p className="mt-1 max-w-sm text-[#6B7280]">Tap the heart on any product to save it here for later.</p>
          <Button asChild className="mt-6"><Link href="/marketplace">Browse Marketplace</Link></Button>
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {items.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}
    </div>
  )
}

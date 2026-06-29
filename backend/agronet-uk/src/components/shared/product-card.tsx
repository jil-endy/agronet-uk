"use client"
import { useState } from "react"
import Link from "next/link"
import { ShoppingCart, MapPin, Leaf, Heart, Scale, Eye } from "lucide-react"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Stars } from "@/components/shared/stars"
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog"
import { useCart } from "@/lib/context/cart-context"
import { useData } from "@/lib/context/data-context"
import type { Product } from "@/types/product"

type CardProduct = Product & { freshness?: string; images?: string[] }

export function ProductCard({ product }: { product: CardProduct }) {
  const { addItem } = useCart()
  const { isWishlisted, toggleWishlist, isComparing, toggleCompare } = useData()
  const [quickOpen, setQuickOpen] = useState(false)
  const image = product.image || product.images?.[0]
  const soldOut = product.quantity <= 0
  const wished = isWishlisted(product.id)
  const comparing = isComparing(product.id)

  return (
    <div className="group flex flex-col overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white shadow-[0_1px_3px_rgba(26,60,43,0.06)] transition-all hover:-translate-y-1 hover:shadow-[0_12px_30px_rgba(26,60,43,0.12)]">
      <Link href={`/product/${product.id}`} className="relative block aspect-[4/3] overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={image}
          alt={product.name}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute left-3 top-3 flex flex-col gap-1.5">
          {product.organic && (
            <Badge className="bg-[#4A7C59] text-white shadow-sm">
              <Leaf className="mr-1 h-3 w-3" /> Organic
            </Badge>
          )}
          {product.freshness && (
            <Badge className="bg-[#C8832A] text-white shadow-sm">Freshness {product.freshness}</Badge>
          )}
        </div>
        {soldOut && (
          <div className="absolute inset-0 flex items-center justify-center bg-white/70">
            <span className="rounded-full bg-[#2C2C2A] px-4 py-1.5 text-sm font-semibold text-white">Sold out</span>
          </div>
        )}
        <div className="absolute right-3 top-3 flex flex-col gap-2">
          <button
            type="button"
            aria-label={wished ? "Remove from wishlist" : "Add to wishlist"}
            onClick={(e) => {
              e.preventDefault()
              toggleWishlist(product.id)
              toast.success(wished ? "Removed from wishlist" : "Saved to wishlist")
            }}
            className="flex h-9 w-9 items-center justify-center rounded-full bg-white/90 shadow-sm transition-colors hover:bg-white"
          >
            <Heart className={`h-4 w-4 ${wished ? "fill-[#C0392B] text-[#C0392B]" : "text-[#2C2C2A]"}`} />
          </button>
          <button
            type="button"
            aria-label={comparing ? "Remove from comparison" : "Add to comparison"}
            onClick={(e) => {
              e.preventDefault()
              const wasComparing = comparing
              toggleCompare(product.id)
              toast.success(wasComparing ? "Removed from compare" : "Added to compare")
            }}
            className={`flex h-9 w-9 items-center justify-center rounded-full shadow-sm transition-colors ${comparing ? "bg-[#1A3C2B] text-white" : "bg-white/90 text-[#2C2C2A] hover:bg-white"}`}
          >
            <Scale className="h-4 w-4" />
          </button>
        </div>

        {/* Quick view — appears on hover */}
        <button
          type="button"
          onClick={(e) => { e.preventDefault(); setQuickOpen(true) }}
          className="absolute inset-x-3 bottom-3 flex translate-y-2 items-center justify-center gap-1.5 rounded-lg bg-white/95 py-2 text-sm font-semibold text-[#1A3C2B] opacity-0 shadow-sm transition-all group-hover:translate-y-0 group-hover:opacity-100"
        >
          <Eye className="h-4 w-4" /> Quick view
        </button>
      </Link>

      {/* Quick view modal */}
      <Dialog open={quickOpen} onOpenChange={setQuickOpen}>
        <DialogContent className="max-w-2xl p-0">
          <div className="grid sm:grid-cols-2">
            <div className="relative aspect-square sm:aspect-auto">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={image} alt={product.name} className="h-full w-full rounded-t-2xl object-cover sm:rounded-l-2xl sm:rounded-tr-none" />
            </div>
            <div className="p-6">
              <div className="flex flex-wrap gap-1.5">
                {product.organic && <Badge className="bg-[#4A7C59] text-white"><Leaf className="mr-1 h-3 w-3" />Organic</Badge>}
                {product.freshness && <Badge className="bg-[#C8832A] text-white">{product.freshness}</Badge>}
              </div>
              <DialogTitle className="mt-2 text-2xl">{product.name}</DialogTitle>
              <p className="mt-1 flex items-center gap-1 text-xs text-[#6B7280]"><MapPin className="h-3 w-3" />{product.farm} · {product.region}</p>
              <div className="mt-2"><Stars rating={product.rating} showValue /><span className="ml-1 text-xs text-[#6B7280]">({product.reviewCount})</span></div>
              <p className="mt-3 line-clamp-4 text-sm text-[#2C2C2A]/80">{product.description}</p>
              <p className="mt-4"><span className="text-2xl font-bold text-[#1A3C2B]">£{product.price.toFixed(2)}</span><span className="text-sm text-[#6B7280]"> per {product.unit}</span></p>
              <div className="mt-4 flex gap-2">
                <Button className="flex-1" disabled={soldOut} onClick={() => { addItem(product, 1); toast.success(`${product.name} added to basket`); setQuickOpen(false) }}>
                  <ShoppingCart className="h-4 w-4" /> {soldOut ? "Sold out" : "Add to basket"}
                </Button>
                <Button asChild variant="outline"><Link href={`/product/${product.id}`}>Details</Link></Button>
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      <div className="flex flex-1 flex-col p-4">
        <div className="mb-1 flex items-start justify-between gap-2">
          <Link href={`/product/${product.id}`} className="font-playfair text-lg font-semibold leading-tight text-[#2C2C2A] hover:text-[#1A3C2B]">
            {product.name}
          </Link>
        </div>
        <p className="flex items-center gap-1 text-xs text-[#6B7280]">
          <MapPin className="h-3 w-3" /> {product.farm} · {product.region}
        </p>
        <div className="mt-2">
          <Stars rating={product.rating} showValue />
          <span className="ml-1 text-xs text-[#6B7280]">({product.reviewCount})</span>
        </div>

        <div className="mt-auto flex items-end justify-between pt-4">
          <div>
            <span className="text-xl font-bold text-[#1A3C2B]">£{product.price.toFixed(2)}</span>
            <span className="block text-xs text-[#6B7280]">per {product.unit}</span>
          </div>
          <Button
            size="sm"
            disabled={soldOut}
            onClick={() => {
              addItem(product, 1)
              toast.success(`${product.name} added to basket`)
            }}
            className="bg-[#1A3C2B] hover:bg-[#1A3C2B]/90"
          >
            <ShoppingCart className="h-4 w-4" />
            Add
          </Button>
        </div>
      </div>
    </div>
  )
}

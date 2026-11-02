"use client"
import { useState } from "react"
import Link from "next/link"
import { ShoppingCart, MapPin, Leaf, Heart, Scale, Eye } from "lucide-react"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Stars } from "@/components/shared/stars"
import { SafeImage } from "@/components/shared/safe-image"
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog"
import { useCart } from "@/lib/context/cart-context"
import { useData } from "@/lib/context/data-context"
import type { Product } from "@/types/product"

type CardProduct = Product & { freshness?: string; images?: string[] }

const iconBtn =
  "flex h-9 w-9 items-center justify-center rounded-full shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8832A]"

export function ProductCard({ product }: { product: CardProduct }) {
  const { addItem } = useCart()
  const { isWishlisted, toggleWishlist, isComparing, toggleCompare } = useData()
  const [quickOpen, setQuickOpen] = useState(false)
  const image = product.image || product.images?.[0]
  const soldOut = product.quantity <= 0
  const lowStock = !soldOut && product.quantity <= 10
  const wished = isWishlisted(product.id)
  const comparing = isComparing(product.id)
  const href = `/product/${product.id}`

  const add = () => {
    addItem(product, 1)
    toast.success(`${product.name} added to basket`, {
      action: { label: "View basket", onClick: () => { window.location.href = "/cart" } },
    })
  }

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-line bg-surface transition-shadow hover:shadow-[0_10px_28px_rgba(26,60,43,0.10)] focus-within:shadow-[0_10px_28px_rgba(26,60,43,0.10)]">
      {/* Image + overlay controls. Controls are siblings of the link, not inside it. */}
      <div className="relative aspect-[4/3] overflow-hidden">
        <Link href={href} tabIndex={-1} aria-hidden="true" className="block h-full">
          <SafeImage
            src={image}
            alt=""
            placeholderLabel={product.name}
            className="h-full w-full object-cover transition-transform duration-500 motion-safe:group-hover:scale-[1.03]"
          />
        </Link>

        <div className="pointer-events-none absolute left-3 top-3 flex flex-wrap gap-1.5">
          {product.organic && (
            <Badge className="bg-[#4A7C59] text-white shadow-sm">
              <Leaf className="mr-1 h-3 w-3" aria-hidden="true" /> Organic
            </Badge>
          )}
          {product.freshness && (
            <Badge className="bg-white/95 text-[#1A3C2B] shadow-sm" title="Freshness grade">Grade {product.freshness}</Badge>
          )}
        </div>

        {soldOut && (
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-appbg/70">
            <span className="rounded-full bg-fg px-4 py-1.5 text-sm font-semibold text-appbg">Sold out this week</span>
          </div>
        )}

        <div className="absolute right-3 top-3 flex flex-col gap-2">
          <button
            type="button"
            aria-label={wished ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
            aria-pressed={wished}
            onClick={() => {
              toggleWishlist(product.id)
              toast.success(wished ? "Removed from wishlist" : "Saved to wishlist")
            }}
            className={`${iconBtn} bg-white/95 hover:bg-white`}
          >
            <Heart className={`h-4 w-4 ${wished ? "fill-[#C0392B] text-[#C0392B]" : "text-[#2C2C2A]"}`} aria-hidden="true" />
          </button>
          <button
            type="button"
            aria-label={comparing ? `Remove ${product.name} from comparison` : `Compare ${product.name}`}
            aria-pressed={comparing}
            onClick={() => {
              toggleCompare(product.id)
              toast.success(comparing ? "Removed from compare" : "Added to compare")
            }}
            className={`${iconBtn} ${comparing ? "bg-[#1A3C2B] text-white" : "bg-white/95 text-[#2C2C2A] hover:bg-white"}`}
          >
            <Scale className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Quick view: shown on hover and whenever it has keyboard focus */}
        <button
          type="button"
          onClick={() => setQuickOpen(true)}
          className="absolute inset-x-3 bottom-3 hidden items-center justify-center gap-1.5 rounded-lg bg-white/95 py-2 text-sm font-semibold text-[#1A3C2B] opacity-0 shadow-sm transition-opacity focus-visible:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8832A] group-hover:opacity-100 sm:flex"
        >
          <Eye className="h-4 w-4" aria-hidden="true" /> Quick view
        </button>
      </div>

      <Dialog open={quickOpen} onOpenChange={setQuickOpen}>
        <DialogContent className="max-w-2xl p-0">
          <div className="grid sm:grid-cols-2">
            <SafeImage
              src={image}
              alt={product.name}
              placeholderLabel={product.name}
              className="aspect-square h-full w-full rounded-t-2xl object-cover sm:aspect-auto sm:rounded-l-2xl sm:rounded-tr-none"
            />
            <div className="p-6">
              <DialogTitle className="text-2xl">{product.name}</DialogTitle>
              <p className="mt-1 flex items-center gap-1 text-xs text-mut"><MapPin className="h-3 w-3" aria-hidden="true" />{product.farm}, {product.region}</p>
              <div className="mt-2"><Stars rating={product.rating} showValue /><span className="ml-1 text-xs text-mut">({product.reviewCount})</span></div>
              <DialogDescription className="mt-3 line-clamp-4 text-sm text-fg/80">{product.description}</DialogDescription>
              <p className="mt-4"><span className="text-2xl font-bold text-brand">£{product.price.toFixed(2)}</span><span className="text-sm text-mut"> per {product.unit}</span></p>
              <div className="mt-4 flex gap-2">
                <Button className="flex-1" disabled={soldOut} onClick={() => { add(); setQuickOpen(false) }}>
                  <ShoppingCart className="h-4 w-4" aria-hidden="true" /> {soldOut ? "Sold out" : "Add to basket"}
                </Button>
                <Button asChild variant="outline"><Link href={href}>Full details</Link></Button>
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      <div className="flex flex-1 flex-col p-4">
        <h3 className="font-playfair text-lg font-semibold leading-tight text-fg">
          <Link href={href} className="hover:text-brand focus-visible:underline focus-visible:outline-none">
            {product.name}
          </Link>
        </h3>
        <p className="mt-1 flex items-center gap-1 text-xs text-mut">
          <MapPin className="h-3 w-3 shrink-0" aria-hidden="true" /> {product.farm}, {product.region}
        </p>
        <div className="mt-2 flex items-center">
          <Stars rating={product.rating} showValue />
          <span className="ml-1 text-xs text-mut">({product.reviewCount})</span>
        </div>

        <div className="mt-auto flex items-end justify-between gap-3 pt-4">
          <div>
            <span className="text-xl font-bold text-brand">£{product.price.toFixed(2)}</span>
            <span className="block text-xs text-mut">per {product.unit}</span>
            {lowStock && <span className="mt-0.5 block text-xs font-medium text-[#B45309] dark:text-[#F0B263]">{product.quantity} left</span>}
          </div>
          <Button
            size="sm"
            disabled={soldOut}
            onClick={add}
            aria-label={soldOut ? `${product.name} is sold out` : `Add ${product.name} to basket`}
          >
            <ShoppingCart className="h-4 w-4" aria-hidden="true" />
            Add
          </Button>
        </div>
      </div>
    </article>
  )
}

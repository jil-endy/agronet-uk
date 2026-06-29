"use client"
import { use, useState, useEffect } from "react"
import Link from "next/link"
import { notFound } from "next/navigation"
import {
  Minus, Plus, ShoppingCart, ChevronDown, MapPin, Leaf, Clock, Snowflake, Star, Truck, Heart,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar } from "@/components/ui/avatar"
import { Progress } from "@/components/ui/progress"
import { Separator } from "@/components/ui/separator"
import { Stars } from "@/components/shared/stars"
import { ProductCard } from "@/components/shared/product-card"
import { Countdown } from "@/components/shared/countdown"
import { useCart } from "@/lib/context/cart-context"
import { useData } from "@/lib/context/data-context"
import { useAuth } from "@/lib/context/auth-context"
import { toast } from "sonner"
import {
  productById, farmById, productsByFarm, reviewsForProduct,
} from "@/lib/mock-data"

export default function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const product = productById(Number(id))
  const { addItem } = useCart()
  const { isWishlisted, toggleWishlist, addReview, reviewsForProduct: userReviewsFor, recentlyViewed, addRecentlyViewed } = useData()
  const { user } = useAuth()
  const [qty, setQty] = useState(1)
  const [activeImg, setActiveImg] = useState(0)
  const [nutritionOpen, setNutritionOpen] = useState(false)
  const [newRating, setNewRating] = useState(5)
  const [newText, setNewText] = useState("")

  useEffect(() => {
    if (product) addRecentlyViewed(product.id)
  }, [product, addRecentlyViewed])

  if (!product) notFound()

  const wished = isWishlisted(product.id)
  const myReviews = userReviewsFor(product.id)

  const submitReview = () => {
    if (!newText.trim()) { toast.error("Please write a few words for your review."); return }
    addReview({ productId: product.id, author: user?.name || "Guest", rating: newRating, text: newText.trim() })
    setNewText("")
    setNewRating(5)
    toast.success("Thanks for your review!")
  }

  const farm = farmById(product.farmerId)
  const related = productsByFarm(product.farmerId).filter((p) => p.id !== product.id).slice(0, 3)
  const reviews = reviewsForProduct(product.id)
  const soldOut = product.quantity <= 0
  const freshUntil = new Date(Date.now() + product.freshnessWindowDays * 86400000).toISOString()

  const breakdown = [5, 4, 3, 2, 1].map((s) => {
    const count = reviews.filter((r) => Math.round(r.rating) === s).length
    return { s, count, pct: reviews.length ? (count / reviews.length) * 100 : 0 }
  })

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <nav className="mb-6 text-sm text-[#6B7280]">
        <Link href="/marketplace" className="hover:text-[#1A3C2B]">Marketplace</Link>
        <span className="mx-2">/</span>
        <span className="text-[#2C2C2A]">{product.name}</span>
      </nav>

      <div className="grid gap-10 lg:grid-cols-2">
        {/* Gallery */}
        <div>
          <div className="overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={product.images[activeImg]} alt={product.name} className="aspect-square w-full object-cover" />
          </div>
          <div className="mt-3 flex gap-3">
            {product.images.map((src, i) => (
              <button key={i} onClick={() => setActiveImg(i)}
                className={`h-20 w-20 overflow-hidden rounded-xl border-2 ${activeImg === i ? "border-[#1A3C2B]" : "border-transparent"}`}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={src} alt={`${product.name} ${i + 1}`} className="h-full w-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        {/* Info */}
        <div>
          <div className="flex flex-wrap items-center gap-2">
            {product.organic && <Badge className="bg-[#4A7C59] text-white"><Leaf className="mr-1 h-3 w-3" />Organic</Badge>}
            <Badge className="bg-[#C8832A] text-white">Freshness {product.freshness}</Badge>
            <Badge className="bg-[#1A3C2B]/8 text-[#1A3C2B]">{product.category}</Badge>
          </div>

          <h1 className="mt-3 font-playfair text-3xl font-bold text-[#2C2C2A] sm:text-4xl">{product.name}</h1>

          {farm && (
            <Link href={`/farms/${farm.slug}`} className="mt-2 flex items-center gap-1 text-sm text-[#1A3C2B] hover:underline">
              <MapPin className="h-4 w-4" /> {farm.name} · {product.region}
            </Link>
          )}

          <div className="mt-3 flex items-center gap-2">
            <Stars rating={product.rating} showValue />
            <span className="text-sm text-[#6B7280]">({product.reviewCount} reviews)</span>
          </div>

          <p className="mt-4 leading-relaxed text-[#2C2C2A]/85">{product.description}</p>

          <div className="mt-6 flex items-end gap-2">
            <span className="font-playfair text-4xl font-bold text-[#1A3C2B]">£{product.price.toFixed(2)}</span>
            <span className="pb-1 text-[#6B7280]">per {product.unit}</span>
          </div>

          {/* Freshness window */}
          <div className="mt-4 flex items-center gap-2 rounded-xl bg-[#C8832A]/10 px-4 py-3 text-sm text-[#2C2C2A]">
            <Clock className="h-4 w-4 text-[#C8832A]" />
            Best enjoyed within <Countdown endsAt={freshUntil} compact className="font-mono font-semibold text-[#C8832A]" /> of delivery
          </div>

          {/* Qty + add */}
          <div className="mt-6 flex flex-wrap items-center gap-4">
            <div className="flex items-center rounded-xl border border-[#E5E7EB]">
              <button onClick={() => setQty((q) => Math.max(1, q - 1))} className="flex h-11 w-11 items-center justify-center text-[#1A3C2B] hover:bg-[#1A3C2B]/5"><Minus className="h-4 w-4" /></button>
              <span className="w-10 text-center font-semibold">{qty}</span>
              <button onClick={() => setQty((q) => q + 1)} className="flex h-11 w-11 items-center justify-center text-[#1A3C2B] hover:bg-[#1A3C2B]/5"><Plus className="h-4 w-4" /></button>
            </div>
            <Button size="lg" disabled={soldOut}
              onClick={() => { addItem(product, qty); toast.success(`${qty} × ${product.name} added to basket`) }}
              className="flex-1 bg-[#1A3C2B] hover:bg-[#1A3C2B]/90 sm:flex-none">
              <ShoppingCart className="h-5 w-5" /> {soldOut ? "Sold out" : `Add to basket · £${(product.price * qty).toFixed(2)}`}
            </Button>
            <Button size="lg" variant="outline"
              onClick={() => { toggleWishlist(product.id); toast.success(wished ? "Removed from wishlist" : "Saved to wishlist") }}
              aria-label="Save to wishlist">
              <Heart className={`h-5 w-5 ${wished ? "fill-[#C0392B] text-[#C0392B]" : ""}`} />
            </Button>
          </div>

          <p className="mt-3 flex items-center gap-1.5 text-sm text-[#6B7280]">
            <Truck className="h-4 w-4 text-[#4A7C59]" /> Free next-day delivery on orders over £25
          </p>

          {/* Nutrition collapsible */}
          <div className="mt-6 overflow-hidden rounded-xl border border-[#E5E7EB]">
            <button onClick={() => setNutritionOpen((o) => !o)} className="flex w-full items-center justify-between px-4 py-3.5 text-left font-semibold text-[#2C2C2A]">
              Nutrition (per 100g)
              <ChevronDown className={`h-5 w-5 transition-transform ${nutritionOpen ? "rotate-180" : ""}`} />
            </button>
            {nutritionOpen && (
              <div className="grid grid-cols-2 gap-3 border-t border-[#E5E7EB] p-4 sm:grid-cols-4">
                {product.nutrition.map((n) => (
                  <div key={n.label} className="rounded-lg bg-[#1A3C2B]/5 p-3 text-center">
                    <p className="text-sm font-bold text-[#1A3C2B]">{n.value}</p>
                    <p className="text-xs text-[#6B7280]">{n.label}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Farm-to-fork journey */}
      <section className="mt-14">
        <h2 className="font-playfair text-2xl font-bold text-[#2C2C2A]">Farm-to-Fork Journey</h2>
        <div className="mt-6 grid gap-3 sm:grid-cols-4">
          {product.journey.map((stage, i) => (
            <div key={i} className={`relative rounded-2xl border p-5 ${stage.done ? "border-[#4A7C59]/30 bg-[#4A7C59]/5" : "border-[#E5E7EB] bg-white"}`}>
              <span className={`flex h-8 w-8 items-center justify-center rounded-full text-sm font-bold ${stage.done ? "bg-[#4A7C59] text-white" : "bg-[#1A3C2B]/10 text-[#6B7280]"}`}>{i + 1}</span>
              <p className="mt-3 font-semibold text-[#2C2C2A]">{stage.stage}</p>
              <p className="text-sm text-[#6B7280]">{stage.date}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Storage */}
      <section className="mt-10 flex gap-4 rounded-2xl border border-[#E5E7EB] bg-white p-6">
        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#1A3C2B]/8"><Snowflake className="h-6 w-6 text-[#1A3C2B]" /></span>
        <div>
          <h3 className="font-playfair text-lg font-semibold text-[#2C2C2A]">Storage instructions</h3>
          <p className="mt-1 text-sm text-[#6B7280]">{product.storage}</p>
        </div>
      </section>

      {/* Reviews */}
      <section className="mt-14">
        <h2 className="font-playfair text-2xl font-bold text-[#2C2C2A]">Customer Reviews</h2>
        <div className="mt-6 grid gap-8 rounded-2xl border border-[#E5E7EB] bg-white p-6 lg:grid-cols-[240px_1fr]">
          <div className="text-center lg:text-left">
            <p className="font-playfair text-5xl font-bold text-[#1A3C2B]">{product.rating.toFixed(1)}</p>
            <Stars rating={product.rating} className="mt-2 justify-center lg:justify-start" />
            <p className="mt-1 text-sm text-[#6B7280]">{product.reviewCount} reviews</p>
            <Separator className="my-4" />
            <div className="space-y-1.5">
              {breakdown.map((b) => (
                <div key={b.s} className="flex items-center gap-2 text-sm">
                  <span className="w-3 text-[#6B7280]">{b.s}</span>
                  <Star className="h-3.5 w-3.5 fill-[#C8832A] text-[#C8832A]" />
                  <Progress value={b.pct} className="h-2 flex-1" indicatorClassName="bg-[#C8832A]" />
                </div>
              ))}
            </div>
          </div>
          <div className="space-y-5">
            {/* Write a review */}
            <div className="rounded-xl border border-[#E5E7EB] bg-[#FAF7F2] p-4">
              <p className="text-sm font-semibold text-[#2C2C2A]">Write a review</p>
              <div className="mt-2 flex items-center gap-1">
                {[1, 2, 3, 4, 5].map((n) => (
                  <button key={n} type="button" onClick={() => setNewRating(n)} aria-label={`${n} stars`}>
                    <Star className={`h-5 w-5 ${n <= newRating ? "fill-[#C8832A] text-[#C8832A]" : "text-[#D1D5DB]"}`} />
                  </button>
                ))}
              </div>
              <textarea
                rows={3}
                value={newText}
                onChange={(e) => setNewText(e.target.value)}
                placeholder="Share your thoughts on this product..."
                className="mt-2 w-full rounded-lg border border-[#E5E7EB] bg-white px-3.5 py-2.5 text-sm focus:border-[#1A3C2B] focus:outline-none focus:ring-2 focus:ring-[#1A3C2B]/20"
              />
              <Button size="sm" className="mt-2" onClick={submitReview}>Submit review</Button>
            </div>

            {/* User-submitted reviews */}
            {myReviews.map((r) => (
              <div key={r.id} className="flex gap-3 border-b border-[#E5E7EB] pb-5">
                <Avatar alt={r.author} />
                <div>
                  <div className="flex items-center gap-2">
                    <p className="text-sm font-semibold text-[#2C2C2A]">{r.author}</p>
                    <Stars rating={r.rating} size={12} />
                    <span className="text-xs text-[#6B7280]">{r.date}</span>
                    <Badge className="bg-[#4A7C59] text-white">Verified</Badge>
                  </div>
                  <p className="text-sm text-[#6B7280]">{r.text}</p>
                </div>
              </div>
            ))}

            {reviews.length === 0 && myReviews.length === 0 && <p className="text-sm text-[#6B7280]">No reviews yet — be the first!</p>}
            {reviews.map((r) => (
              <div key={r.id} className="flex gap-3 border-b border-[#E5E7EB] pb-5 last:border-0">
                <Avatar src={r.avatar} alt={r.author} />
                <div>
                  <div className="flex items-center gap-2">
                    <p className="text-sm font-semibold text-[#2C2C2A]">{r.author}</p>
                    <Stars rating={r.rating} size={12} />
                    <span className="text-xs text-[#6B7280]">{r.date}</span>
                  </div>
                  <p className="mt-0.5 text-sm font-medium text-[#2C2C2A]">{r.title}</p>
                  <p className="text-sm text-[#6B7280]">{r.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Related */}
      {related.length > 0 && (
        <section className="mt-14">
          <h2 className="font-playfair text-2xl font-bold text-[#2C2C2A]">More from {farm?.name}</h2>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        </section>
      )}

      {/* Recently viewed */}
      {(() => {
        const recent = recentlyViewed.map((rid) => productById(rid)).filter((p): p is NonNullable<typeof p> => !!p && p.id !== product.id).slice(0, 4)
        if (recent.length === 0) return null
        return (
          <section className="mt-14">
            <h2 className="font-playfair text-2xl font-bold text-[#2C2C2A]">Recently viewed</h2>
            <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {recent.map((p) => <ProductCard key={p.id} product={p} />)}
            </div>
          </section>
        )
      })()}
    </div>
  )
}

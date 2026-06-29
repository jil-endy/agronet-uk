"use client"
import Link from "next/link"
import { useState } from "react"
import { Minus, Plus, Trash2, ShoppingBag, TreePine, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { ProductCard } from "@/components/shared/product-card"
import { useCart } from "@/lib/context/cart-context"
import { PRODUCTS } from "@/lib/mock-data"

const DELIVERY = 3.49
const PLATFORM_FEE_RATE = 0.04
const CARBON_OFFSET = 1

export default function CartPage() {
  const { cartItems, updateQuantity, removeItem, getCartTotal } = useCart()
  const [carbonOffset, setCarbonOffset] = useState(false)

  const subtotal = getCartTotal()
  const platformFee = subtotal * PLATFORM_FEE_RATE
  const delivery = subtotal > 25 ? 0 : subtotal > 0 ? DELIVERY : 0
  const total = subtotal + platformFee + delivery + (carbonOffset ? CARBON_OFFSET : 0)

  const suggestions = PRODUCTS.filter((p) => !cartItems.some((c) => c.id === p.id)).slice(0, 3)

  if (cartItems.length === 0) {
    return (
      <div className="mx-auto flex max-w-2xl flex-col items-center px-4 py-24 text-center">
        <span className="flex h-20 w-20 items-center justify-center rounded-full bg-[#1A3C2B]/8">
          <ShoppingBag className="h-9 w-9 text-[#1A3C2B]" />
        </span>
        <h1 className="mt-6 font-playfair text-3xl font-bold text-[#2C2C2A]">Your basket is empty</h1>
        <p className="mt-2 text-[#6B7280]">Looks like you haven&apos;t added any farm-fresh produce yet.</p>
        <Button asChild size="lg" className="mt-6"><Link href="/marketplace">Continue Shopping <ArrowRight className="h-4 w-4" /></Link></Button>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <h1 className="mb-8 font-playfair text-3xl font-bold text-[#2C2C2A]">Your Basket ({cartItems.length})</h1>

      <div className="grid gap-8 lg:grid-cols-[1fr_360px]">
        {/* Items */}
        <div className="space-y-4">
          {cartItems.map((item) => (
            <div key={item.id} className="flex gap-4 rounded-2xl border border-[#E5E7EB] bg-white p-4">
              <Link href={`/product/${item.id}`} className="h-24 w-24 shrink-0 overflow-hidden rounded-xl">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={item.image || item.imageUrl} alt={item.name} className="h-full w-full object-cover" />
              </Link>
              <div className="flex flex-1 flex-col">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <Link href={`/product/${item.id}`} className="font-playfair text-lg font-semibold text-[#2C2C2A] hover:text-[#1A3C2B]">{item.name}</Link>
                    <p className="text-xs text-[#6B7280]">{item.farm} · {item.region}</p>
                    <p className="text-xs text-[#6B7280]">per {item.unit}</p>
                  </div>
                  <button onClick={() => removeItem(item.id)} className="text-[#6B7280] hover:text-red-600" aria-label="Remove">
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
                <div className="mt-auto flex items-end justify-between pt-3">
                  <div className="flex items-center rounded-lg border border-[#E5E7EB]">
                    <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="flex h-9 w-9 items-center justify-center text-[#1A3C2B] hover:bg-[#1A3C2B]/5"><Minus className="h-3.5 w-3.5" /></button>
                    <span className="w-9 text-center text-sm font-semibold">{item.quantity}</span>
                    <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="flex h-9 w-9 items-center justify-center text-[#1A3C2B] hover:bg-[#1A3C2B]/5"><Plus className="h-3.5 w-3.5" /></button>
                  </div>
                  <span className="text-lg font-bold text-[#1A3C2B]">£{(item.price * item.quantity).toFixed(2)}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Summary */}
        <aside className="lg:sticky lg:top-24 lg:h-fit">
          <div className="rounded-2xl border border-[#E5E7EB] bg-white p-6">
            <h2 className="font-playfair text-xl font-semibold text-[#2C2C2A]">Order Summary</h2>
            <dl className="mt-5 space-y-3 text-sm">
              <div className="flex justify-between"><dt className="text-[#6B7280]">Subtotal</dt><dd className="font-medium text-[#2C2C2A]">£{subtotal.toFixed(2)}</dd></div>
              <div className="flex justify-between"><dt className="text-[#6B7280]">Delivery</dt><dd className="font-medium text-[#2C2C2A]">{delivery === 0 ? <span className="text-[#4A7C59]">Free</span> : `£${delivery.toFixed(2)}`}</dd></div>
              <div className="flex justify-between"><dt className="text-[#6B7280]">Platform fee</dt><dd className="font-medium text-[#2C2C2A]">£{platformFee.toFixed(2)}</dd></div>
              {carbonOffset && <div className="flex justify-between"><dt className="text-[#6B7280]">Carbon offset</dt><dd className="font-medium text-[#4A7C59]">£{CARBON_OFFSET.toFixed(2)}</dd></div>}
            </dl>

            {/* Carbon offset toggle */}
            <button onClick={() => setCarbonOffset((v) => !v)}
              className={`mt-4 flex w-full items-center gap-3 rounded-xl border p-3 text-left transition-colors ${carbonOffset ? "border-[#4A7C59] bg-[#4A7C59]/5" : "border-[#E5E7EB]"}`}>
              <span className={`flex h-9 w-9 items-center justify-center rounded-lg ${carbonOffset ? "bg-[#4A7C59] text-white" : "bg-[#1A3C2B]/8 text-[#1A3C2B]"}`}><TreePine className="h-4 w-4" /></span>
              <span className="flex-1">
                <span className="block text-sm font-semibold text-[#2C2C2A]">Plant a tree (+£1)</span>
                <span className="block text-xs text-[#6B7280]">Offset your delivery&apos;s carbon footprint</span>
              </span>
              <span className={`relative h-5 w-9 rounded-full transition-colors ${carbonOffset ? "bg-[#4A7C59]" : "bg-gray-300"}`}>
                <span className={`absolute top-0.5 h-4 w-4 rounded-full bg-white transition-transform ${carbonOffset ? "translate-x-4" : "translate-x-0.5"}`} />
              </span>
            </button>

            <Separator className="my-5" />
            <div className="flex items-baseline justify-between">
              <span className="font-semibold text-[#2C2C2A]">Total</span>
              <span className="font-playfair text-2xl font-bold text-[#1A3C2B]">£{total.toFixed(2)}</span>
            </div>
            <Button asChild size="lg" className="mt-5 w-full"><Link href="/checkout">Proceed to Checkout <ArrowRight className="h-4 w-4" /></Link></Button>
            <Button asChild variant="link" className="mt-2 w-full text-[#6B7280]"><Link href="/marketplace">Continue shopping</Link></Button>
          </div>
        </aside>
      </div>

      {/* Suggestions */}
      {suggestions.length > 0 && (
        <section className="mt-14">
          <h2 className="mb-6 font-playfair text-2xl font-bold text-[#2C2C2A]">You might also like</h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {suggestions.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        </section>
      )}
    </div>
  )
}

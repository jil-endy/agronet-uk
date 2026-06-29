"use client"
import { useState } from "react"
import { Zap, ShoppingCart, Clock } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Countdown, useCountdown } from "@/components/shared/countdown"
import { useCart } from "@/lib/context/cart-context"
import { toast } from "sonner"
import { FLASH_SALES, productById } from "@/lib/mock-data"

export default function FlashSalesPage() {
  const [endingSoon, setEndingSoon] = useState(false)
  const { addItem } = useCart()

  const sales = endingSoon
    ? [...FLASH_SALES].sort((a, b) => new Date(a.endsAt).getTime() - new Date(b.endsAt).getTime()).slice(0, 3)
    : FLASH_SALES

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden bg-[#1A3C2B] py-16">
        <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-[#C8832A]/20 blur-3xl" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Badge className="mb-3 bg-[#C8832A] text-white"><Zap className="mr-1 h-3 w-3" />Limited time only</Badge>
          <h1 className="font-playfair text-3xl font-bold text-white sm:text-5xl">Flash Sales</h1>
          <p className="mt-2 text-lg text-white/80">Up to 60% off fresh farm produce. Grab them before the clock runs out.</p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="mb-6 flex items-center justify-between">
          <p className="text-sm text-[#6B7280]"><span className="font-semibold text-[#2C2C2A]">{sales.length}</span> live deals</p>
          <button onClick={() => setEndingSoon((v) => !v)}
            className={`rounded-lg border px-4 py-2 text-sm font-medium transition-colors ${endingSoon ? "border-[#C8832A] bg-[#C8832A] text-white" : "border-[#E5E7EB] text-[#2C2C2A] hover:border-[#C8832A]"}`}>
            <Clock className="mr-1 inline h-4 w-4" /> Ending soon
          </button>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {sales.map((sale) => (
            <FlashCard key={sale.id} sale={sale} onAdd={() => {
              const p = productById(sale.productId)
              if (p) { addItem({ ...p, price: sale.salePrice }, 1); toast.success(`${sale.name} added at £${sale.salePrice.toFixed(2)}`) }
            }} />
          ))}
        </div>
      </div>
    </div>
  )
}

function FlashCard({ sale, onAdd }: { sale: (typeof FLASH_SALES)[number]; onAdd: () => void }) {
  const { done } = useCountdown(sale.endsAt)
  const soldPct = ((sale.totalStock - sale.remaining) / sale.totalStock) * 100

  return (
    <div className="overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white shadow-[0_1px_3px_rgba(26,60,43,0.06)] transition-shadow hover:shadow-[0_12px_30px_rgba(26,60,43,0.12)]">
      <div className="relative aspect-[16/10] overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={sale.image} alt={sale.name} className="h-full w-full object-cover" />
        <Badge className="absolute left-3 top-3 bg-red-600 text-base text-white">-{sale.discountPct}%</Badge>
      </div>
      <div className="p-5">
        <h3 className="font-playfair text-lg font-semibold text-[#2C2C2A]">{sale.name}</h3>
        <p className="text-xs text-[#6B7280]">{sale.farm}</p>

        <div className="mt-3 flex items-baseline gap-2">
          <span className="text-2xl font-bold text-[#1A3C2B]">£{sale.salePrice.toFixed(2)}</span>
          <span className="text-sm text-[#6B7280] line-through">£{sale.originalPrice.toFixed(2)}</span>
        </div>

        <div className="mt-4">
          <Countdown endsAt={sale.endsAt} />
        </div>

        <div className="mt-4">
          <div className="mb-1 flex justify-between text-xs text-[#6B7280]">
            <span>{sale.remaining} left</span>
            <span>{Math.round(soldPct)}% claimed</span>
          </div>
          <Progress value={soldPct} indicatorClassName="bg-[#C8832A]" />
        </div>

        <Button className="mt-4 w-full" disabled={done || sale.remaining === 0} onClick={onAdd}>
          <ShoppingCart className="h-4 w-4" /> {done ? "Sale ended" : "Add to basket"}
        </Button>
      </div>
    </div>
  )
}

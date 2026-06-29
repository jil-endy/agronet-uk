"use client"
import Link from "next/link"
import { X, ShoppingCart, Scale, Check, Minus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Stars } from "@/components/shared/stars"
import { useData } from "@/lib/context/data-context"
import { useCart } from "@/lib/context/cart-context"
import { productById } from "@/lib/mock-data"
import { toast } from "sonner"

export default function ComparePage() {
  const { compareList, toggleCompare, clearCompare } = useData()
  const { addItem } = useCart()
  const products = compareList.map((id) => productById(id)).filter((p): p is NonNullable<typeof p> => !!p)

  if (products.length === 0) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-24 text-center">
        <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#1A3C2B]/8"><Scale className="h-7 w-7 text-[#1A3C2B]" /></span>
        <h1 className="mt-4 font-playfair text-3xl font-bold text-[#2C2C2A]">Nothing to compare yet</h1>
        <p className="mt-2 text-[#6B7280]">Add up to 4 products using the compare icon on any product, then see them side by side.</p>
        <Button asChild className="mt-6"><Link href="/marketplace">Browse Marketplace</Link></Button>
      </div>
    )
  }

  const rows: { label: string; render: (p: NonNullable<ReturnType<typeof productById>>) => React.ReactNode }[] = [
    { label: "Price", render: (p) => <span className="font-bold text-[#1A3C2B]">£{p.price.toFixed(2)}<span className="text-xs font-normal text-[#6B7280]">/{p.unit}</span></span> },
    { label: "Rating", render: (p) => <div className="flex items-center gap-1"><Stars rating={p.rating} size={12} /><span className="text-xs text-[#6B7280]">({p.reviewCount})</span></div> },
    { label: "Farm", render: (p) => <span className="text-sm">{p.farm}</span> },
    { label: "Region", render: (p) => <span className="text-sm">{p.region}</span> },
    { label: "Category", render: (p) => <span className="text-sm">{p.category}</span> },
    { label: "Organic", render: (p) => p.organic ? <Check className="h-4 w-4 text-[#4A7C59]" /> : <Minus className="h-4 w-4 text-[#9CA3AF]" /> },
    { label: "Freshness", render: (p) => <Badge className="bg-[#C8832A] text-white">{p.freshness}</Badge> },
    { label: "Stays fresh", render: (p) => <span className="text-sm">{p.freshnessWindowDays} days</span> },
    { label: "Calories", render: (p) => <span className="text-sm">{p.nutrition.find((n) => n.label.toLowerCase().includes("cal"))?.value ?? "—"}</span> },
    { label: "In stock", render: (p) => <span className="text-sm">{p.quantity > 0 ? `${p.quantity}` : "Sold out"}</span> },
  ]

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#1A3C2B]/8"><Scale className="h-5 w-5 text-[#1A3C2B]" /></span>
          <div>
            <h1 className="font-playfair text-3xl font-bold text-[#2C2C2A]">Compare Products</h1>
            <p className="text-[#6B7280]">{products.length} of 4 products</p>
          </div>
        </div>
        <Button variant="outline" onClick={clearCompare}>Clear all</Button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[640px] border-separate border-spacing-x-3">
          <thead>
            <tr>
              <th className="w-32" />
              {products.map((p) => (
                <th key={p.id} className="align-top">
                  <div className="relative rounded-2xl border border-[#E5E7EB] bg-white p-3">
                    <button onClick={() => toggleCompare(p.id)} className="absolute right-2 top-2 flex h-6 w-6 items-center justify-center rounded-full bg-white/90 text-[#6B7280] shadow-sm hover:text-[#C0392B]"><X className="h-3.5 w-3.5" /></button>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={p.image} alt={p.name} className="aspect-square w-full rounded-xl object-cover" />
                    <Link href={`/product/${p.id}`} className="mt-2 block text-left font-playfair font-semibold leading-tight text-[#2C2C2A] hover:text-[#1A3C2B]">{p.name}</Link>
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, i) => (
              <tr key={row.label} className={i % 2 ? "bg-[#1A3C2B]/[0.03]" : ""}>
                <td className="py-3 pl-2 text-sm font-semibold text-[#6B7280]">{row.label}</td>
                {products.map((p) => (
                  <td key={p.id} className="py-3 text-center">{row.render(p)}</td>
                ))}
              </tr>
            ))}
            <tr>
              <td />
              {products.map((p) => (
                <td key={p.id} className="pt-4 text-center">
                  <Button size="sm" className="w-full" disabled={p.quantity <= 0}
                    onClick={() => { addItem(p, 1); toast.success(`${p.name} added to basket`) }}>
                    <ShoppingCart className="h-4 w-4" /> Add
                  </Button>
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  )
}

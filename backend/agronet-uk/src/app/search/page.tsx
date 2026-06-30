"use client"
import { useEffect, useMemo, useState } from "react"
import Link from "next/link"
import { Search, Tractor, PackageOpen } from "lucide-react"
import { Input } from "@/components/ui/input"
import { ProductCard } from "@/components/shared/product-card"
import { PRODUCTS, FARMS } from "@/lib/mock-data"

export default function SearchPage() {
  const [query, setQuery] = useState("")

  // Read the initial ?q= from the URL on mount (client-only — avoids Suspense).
  useEffect(() => {
    const q = new URLSearchParams(window.location.search).get("q")
    if (q) setQuery(q)
  }, [])

  const products = useMemo(() => {
    if (!query.trim()) return []
    const q = query.toLowerCase()
    return PRODUCTS.filter((p) => `${p.name} ${p.farm} ${p.category} ${p.region}`.toLowerCase().includes(q))
  }, [query])

  const farms = useMemo(() => {
    if (!query.trim()) return []
    const q = query.toLowerCase()
    return FARMS.filter((f) => `${f.name} ${f.location} ${f.type} ${f.region}`.toLowerCase().includes(q))
  }, [query])

  const total = products.length + farms.length

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <h1 className="font-playfair text-3xl font-bold text-fg">Search</h1>
      <div className="relative mt-4 max-w-xl">
        <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#9CA3AF]" />
        <Input autoFocus value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search produce, farms, categories…" className="pl-10" />
      </div>

      {query.trim() && (
        <p className="mt-4 text-sm text-mut">{total} result{total !== 1 ? "s" : ""} for &ldquo;<span className="font-semibold text-fg">{query}</span>&rdquo;</p>
      )}

      {!query.trim() ? (
        <div className="mt-10 flex flex-col items-center rounded-2xl border border-dashed border-line bg-surface py-16 text-center">
          <Search className="h-10 w-10 text-brand/30" />
          <p className="mt-3 text-mut">Start typing to search across products and farms.</p>
        </div>
      ) : total === 0 ? (
        <div className="mt-10 flex flex-col items-center rounded-2xl border border-dashed border-line bg-surface py-16 text-center">
          <PackageOpen className="h-10 w-10 text-brand/30" />
          <p className="mt-3 text-mut">No matches. Try a different term.</p>
        </div>
      ) : (
        <div className="mt-8 space-y-10">
          {farms.length > 0 && (
            <section>
              <h2 className="mb-4 font-playfair text-xl font-bold text-fg">Farms</h2>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {farms.map((f) => (
                  <Link key={f.id} href={`/farms/${f.slug}`} className="flex items-center gap-3 rounded-2xl border border-line bg-surface p-4 hover:border-[#1A3C2B]/30">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#1A3C2B]/8 text-brand"><Tractor className="h-5 w-5" /></span>
                    <div><p className="font-semibold text-fg">{f.name}</p><p className="text-xs text-mut">{f.location}</p></div>
                  </Link>
                ))}
              </div>
            </section>
          )}
          {products.length > 0 && (
            <section>
              <h2 className="mb-4 font-playfair text-xl font-bold text-fg">Products</h2>
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {products.map((p) => <ProductCard key={p.id} product={p} />)}
              </div>
            </section>
          )}
        </div>
      )}
    </div>
  )
}

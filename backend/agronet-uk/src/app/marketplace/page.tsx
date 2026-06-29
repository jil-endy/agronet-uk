"use client"
import { useMemo, useState, useEffect } from "react"
import { Search, SlidersHorizontal, PackageOpen, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import { Skeleton } from "@/components/ui/skeleton"
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select"
import { ProductCard } from "@/components/shared/product-card"
import { PRODUCTS, CATEGORIES, REGIONS, FRESHNESS_GRADES } from "@/lib/mock-data"

type Sort = "relevance" | "price-asc" | "price-desc" | "rating" | "newest"

export default function MarketplacePage() {
  const [loading, setLoading] = useState(true)
  const [query, setQuery] = useState("")
  const [cats, setCats] = useState<string[]>([])
  const [maxPrice, setMaxPrice] = useState(10)
  const [organicOnly, setOrganicOnly] = useState(false)
  const [region, setRegion] = useState<string>("all")
  const [grades, setGrades] = useState<string[]>([])
  const [sort, setSort] = useState<Sort>("relevance")
  const [mobileFilters, setMobileFilters] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 700)
    return () => clearTimeout(t)
  }, [])

  const toggle = (arr: string[], v: string, set: (a: string[]) => void) =>
    set(arr.includes(v) ? arr.filter((x) => x !== v) : [...arr, v])

  const filtered = useMemo(() => {
    let list = PRODUCTS.filter((p) => {
      if (query && !`${p.name} ${p.farm} ${p.category}`.toLowerCase().includes(query.toLowerCase())) return false
      if (cats.length && !cats.includes(p.category)) return false
      if (p.price > maxPrice) return false
      if (organicOnly && !p.organic) return false
      if (region !== "all" && p.region !== region) return false
      if (grades.length && !grades.includes(p.freshness)) return false
      return true
    })
    switch (sort) {
      case "price-asc": list = [...list].sort((a, b) => a.price - b.price); break
      case "price-desc": list = [...list].sort((a, b) => b.price - a.price); break
      case "rating": list = [...list].sort((a, b) => b.rating - a.rating); break
      case "newest": list = [...list].sort((a, b) => b.id - a.id); break
    }
    return list
  }, [query, cats, maxPrice, organicOnly, region, grades, sort])

  const clearAll = () => {
    setQuery(""); setCats([]); setMaxPrice(10); setOrganicOnly(false); setRegion("all"); setGrades([])
  }

  const Filters = (
    <div className="space-y-6">
      <div>
        <h3 className="mb-3 font-semibold text-[#2C2C2A]">Category</h3>
        <div className="space-y-2.5">
          {CATEGORIES.map((c) => (
            <label key={c} className="flex cursor-pointer items-center gap-2.5 text-sm text-[#2C2C2A]">
              <input type="checkbox" checked={cats.includes(c)} onChange={() => toggle(cats, c, setCats)}
                className="h-4 w-4 accent-[#1A3C2B]" />
              {c}
            </label>
          ))}
        </div>
      </div>
      <Separator />
      <div>
        <div className="mb-3 flex items-center justify-between">
          <h3 className="font-semibold text-[#2C2C2A]">Max Price</h3>
          <span className="text-sm font-medium text-[#1A3C2B]">£{maxPrice.toFixed(2)}</span>
        </div>
        <input type="range" min={1} max={10} step={0.5} value={maxPrice}
          onChange={(e) => setMaxPrice(Number(e.target.value))}
          className="w-full accent-[#C8832A]" />
        <div className="mt-1 flex justify-between text-xs text-[#6B7280]"><span>£1</span><span>£10+</span></div>
      </div>
      <Separator />
      <div className="flex items-center justify-between">
        <Label htmlFor="organic" className="cursor-pointer">Organic only</Label>
        <button id="organic" onClick={() => setOrganicOnly((v) => !v)}
          className={`relative h-6 w-11 rounded-full transition-colors ${organicOnly ? "bg-[#4A7C59]" : "bg-gray-300"}`}>
          <span className={`absolute top-0.5 h-5 w-5 rounded-full bg-white transition-transform ${organicOnly ? "translate-x-5" : "translate-x-0.5"}`} />
        </button>
      </div>
      <Separator />
      <div>
        <h3 className="mb-2 font-semibold text-[#2C2C2A]">Region</h3>
        <Select value={region} onValueChange={setRegion}>
          <SelectTrigger><SelectValue placeholder="All regions" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All regions</SelectItem>
            {REGIONS.map((r) => <SelectItem key={r} value={r}>{r}</SelectItem>)}
          </SelectContent>
        </Select>
      </div>
      <Separator />
      <div>
        <h3 className="mb-3 font-semibold text-[#2C2C2A]">Freshness Grade</h3>
        <div className="flex gap-2">
          {FRESHNESS_GRADES.map((g) => (
            <button key={g} onClick={() => toggle(grades, g, setGrades)}
              className={`rounded-lg border px-3 py-1.5 text-sm font-medium transition-colors ${grades.includes(g) ? "border-[#1A3C2B] bg-[#1A3C2B] text-white" : "border-[#E5E7EB] text-[#2C2C2A] hover:border-[#1A3C2B]"}`}>
              {g}
            </button>
          ))}
        </div>
      </div>
      <Button variant="outline" className="w-full" onClick={clearAll}>Clear all filters</Button>
    </div>
  )

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h1 className="font-playfair text-3xl font-bold text-[#2C2C2A] sm:text-4xl">Marketplace</h1>
        <p className="mt-1 text-[#6B7280]">Farm-fresh produce from across the United Kingdom.</p>
      </div>

      {/* Search + sort */}
      <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#9CA3AF]" />
          <Input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search produce or farms..." className="pl-10" />
        </div>
        <div className="flex gap-3">
          <Button variant="outline" className="lg:hidden" onClick={() => setMobileFilters(true)}>
            <SlidersHorizontal className="h-4 w-4" /> Filters
          </Button>
          <div className="w-48">
            <Select value={sort} onValueChange={(v) => setSort(v as Sort)}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="relevance">Relevance</SelectItem>
                <SelectItem value="price-asc">Price: Low to High</SelectItem>
                <SelectItem value="price-desc">Price: High to Low</SelectItem>
                <SelectItem value="rating">Top Rated</SelectItem>
                <SelectItem value="newest">Newest</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>

      <div className="flex gap-8">
        {/* Sidebar */}
        <aside className="hidden w-64 shrink-0 lg:block">
          <div className="sticky top-24 rounded-2xl border border-[#E5E7EB] bg-white p-6">{Filters}</div>
        </aside>

        {/* Grid */}
        <div className="flex-1">
          <p className="mb-5 text-sm text-[#6B7280]">
            Showing <span className="font-semibold text-[#2C2C2A]">{filtered.length}</span> of {PRODUCTS.length} products
          </p>

          {loading ? (
            <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white">
                  <Skeleton className="aspect-[4/3] w-full rounded-none" />
                  <div className="space-y-3 p-4">
                    <Skeleton className="h-5 w-3/4" />
                    <Skeleton className="h-3 w-1/2" />
                    <Skeleton className="h-8 w-full" />
                  </div>
                </div>
              ))}
            </div>
          ) : filtered.length === 0 ? (
            <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-[#E5E7EB] bg-white py-20 text-center">
              <span className="flex h-16 w-16 items-center justify-center rounded-full bg-[#1A3C2B]/8">
                <PackageOpen className="h-8 w-8 text-[#1A3C2B]" />
              </span>
              <h3 className="mt-4 font-playfair text-xl font-semibold text-[#2C2C2A]">No produce found</h3>
              <p className="mt-1 max-w-sm text-sm text-[#6B7280]">Try widening your filters or searching for something else.</p>
              <Button className="mt-5" onClick={clearAll}>Reset filters</Button>
            </div>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
              {filtered.map((p) => <ProductCard key={p.id} product={p} />)}
            </div>
          )}
        </div>
      </div>

      {/* Mobile filter drawer */}
      {mobileFilters && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-black/40" onClick={() => setMobileFilters(false)} />
          <div className="absolute right-0 top-0 h-full w-80 max-w-[85vw] overflow-y-auto bg-white p-6">
            <div className="mb-5 flex items-center justify-between">
              <h2 className="font-playfair text-lg font-semibold">Filters</h2>
              <button onClick={() => setMobileFilters(false)}><X className="h-5 w-5" /></button>
            </div>
            {Filters}
          </div>
        </div>
      )}
    </div>
  )
}

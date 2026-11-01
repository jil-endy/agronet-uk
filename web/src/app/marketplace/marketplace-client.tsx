"use client"
import { useMemo, useState, useEffect } from "react"
import { useRouter, usePathname } from "next/navigation"
import { Search, SlidersHorizontal, PackageOpen, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select"
import { ProductCard } from "@/components/shared/product-card"
import { FRESHNESS_GRADES, type FullProduct } from "@/lib/mock-data"

export type Sort = "relevance" | "price-asc" | "price-desc" | "rating" | "newest"
const SORTS: Sort[] = ["relevance", "price-asc", "price-desc", "rating", "newest"]

interface Props {
  products: FullProduct[]
  initialQuery?: string
  initialCategory?: string
  initialSort?: string
}

export default function MarketplaceClient({ products, initialQuery = "", initialCategory, initialSort }: Props) {
  const router = useRouter()
  const pathname = usePathname()
  const categories = useMemo(() => [...new Set(products.map((p) => p.category))].sort(), [products])
  const regions = useMemo(() => [...new Set(products.map((p) => p.region))].sort(), [products])
  // Slider ceiling follows the dearest product, rounded up to the next pound.
  const priceCeiling = useMemo(() => Math.max(1, Math.ceil(Math.max(0, ...products.map((p) => p.price)))), [products])

  const [query, setQuery] = useState(initialQuery)
  const [cats, setCats] = useState<string[]>(initialCategory && categories.includes(initialCategory) ? [initialCategory] : [])
  const [maxPrice, setMaxPrice] = useState(priceCeiling)
  const [organicOnly, setOrganicOnly] = useState(false)
  const [region, setRegion] = useState<string>("all")
  const [grades, setGrades] = useState<string[]>([])
  const [sort, setSort] = useState<Sort>(SORTS.includes(initialSort as Sort) ? (initialSort as Sort) : "relevance")
  const [mobileFilters, setMobileFilters] = useState(false)

  // Keep search, first category and sort in the URL so results can be shared and survive Back.
  useEffect(() => {
    const params = new URLSearchParams()
    if (query.trim()) params.set("q", query.trim())
    if (cats.length === 1) params.set("category", cats[0])
    if (sort !== "relevance") params.set("sort", sort)
    const qs = params.toString()
    const t = setTimeout(() => router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false }), 250)
    return () => clearTimeout(t)
  }, [query, cats, sort, router, pathname])

  // Close the mobile filter drawer with Escape.
  useEffect(() => {
    if (!mobileFilters) return
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setMobileFilters(false) }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [mobileFilters])

  const toggle = (arr: string[], v: string, set: (a: string[]) => void) =>
    set(arr.includes(v) ? arr.filter((x) => x !== v) : [...arr, v])

  const filtered = useMemo(() => {
    let list = products.filter((p) => {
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
  }, [products, query, cats, maxPrice, organicOnly, region, grades, sort])

  const clearAll = () => {
    setQuery(""); setCats([]); setMaxPrice(priceCeiling); setOrganicOnly(false); setRegion("all"); setGrades([])
  }

  const Filters = (
    <div className="space-y-6">
      <div>
        <h3 className="mb-3 font-semibold text-fg">Category</h3>
        <div className="space-y-2.5">
          {categories.map((c) => (
            <label key={c} className="flex cursor-pointer items-center gap-2.5 text-sm text-fg">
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
          <label htmlFor="max-price" className="font-semibold text-fg">Max price</label>
          <span className="text-sm font-medium text-brand">£{maxPrice.toFixed(2)}</span>
        </div>
        <input id="max-price" type="range" min={1} max={priceCeiling} step={0.5} value={maxPrice}
          onChange={(e) => setMaxPrice(Number(e.target.value))}
          className="w-full accent-[#C8832A]" />
        <div className="mt-1 flex justify-between text-xs text-mut"><span>£1</span><span>£{priceCeiling}</span></div>
      </div>
      <Separator />
      <div className="flex items-center justify-between">
        <Label htmlFor="organic" className="cursor-pointer">Organic only</Label>
        <button id="organic" type="button" role="switch" aria-checked={organicOnly} onClick={() => setOrganicOnly((v) => !v)}
          className={`relative h-6 w-11 rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8832A] focus-visible:ring-offset-2 ${organicOnly ? "bg-[#4A7C59]" : "bg-line"}`}>
          <span className={`absolute left-0 top-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform ${organicOnly ? "translate-x-5" : "translate-x-0.5"}`} />
        </button>
      </div>
      <Separator />
      <div>
        <h3 className="mb-2 font-semibold text-fg">Region</h3>
        <Select value={region} onValueChange={setRegion}>
          <SelectTrigger><SelectValue placeholder="All regions" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All regions</SelectItem>
            {regions.map((r) => <SelectItem key={r} value={r}>{r}</SelectItem>)}
          </SelectContent>
        </Select>
      </div>
      <Separator />
      <div>
        <h3 className="mb-3 font-semibold text-fg">Freshness grade</h3>
        <div className="flex gap-2">
          {FRESHNESS_GRADES.map((g) => (
            <button key={g} type="button" aria-pressed={grades.includes(g)} onClick={() => toggle(grades, g, setGrades)}
              className={`rounded-lg border px-3 py-1.5 text-sm font-medium transition-colors ${grades.includes(g) ? "border-[#1A3C2B] bg-[#1A3C2B] text-white" : "border-line text-fg hover:border-[#1A3C2B]"}`}>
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
        <h1 className="font-playfair text-3xl font-bold text-fg sm:text-4xl">Marketplace</h1>
        <p className="mt-1 text-mut">Farm-fresh produce from across the United Kingdom.</p>
      </div>

      {/* Search + sort */}
      <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#9CA3AF]" />
          <Input type="search" aria-label="Search produce or farms" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search produce or farms…" className="pl-10" />
        </div>
        <div className="flex gap-3">
          <Button variant="outline" className="lg:hidden" onClick={() => setMobileFilters(true)}>
            <SlidersHorizontal className="h-4 w-4" /> Filters
          </Button>
          <div className="w-48">
            <Select value={sort} onValueChange={(v) => setSort(v as Sort)}>
              <SelectTrigger aria-label="Sort products"><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="relevance">Relevance</SelectItem>
                <SelectItem value="price-asc">Price: low to high</SelectItem>
                <SelectItem value="price-desc">Price: high to low</SelectItem>
                <SelectItem value="rating">Top rated</SelectItem>
                <SelectItem value="newest">Newest</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>

      <div className="flex gap-8">
        {/* Sidebar */}
        <aside className="hidden w-64 shrink-0 lg:block">
          <div className="sticky top-24 rounded-2xl border border-line bg-surface p-6">{Filters}</div>
        </aside>

        {/* Grid */}
        <div className="flex-1">
          <p className="mb-5 text-sm text-mut" aria-live="polite">
            Showing <span className="font-semibold text-fg">{filtered.length}</span> of {products.length} products
          </p>

          {filtered.length === 0 ? (
            <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-line bg-surface py-20 text-center">
              <span className="flex h-16 w-16 items-center justify-center rounded-full bg-[#1A3C2B]/8">
                <PackageOpen className="h-8 w-8 text-brand" />
              </span>
              <h3 className="mt-4 font-playfair text-xl font-semibold text-fg">No produce found</h3>
              <p className="mt-1 max-w-sm text-sm text-mut">Try widening your filters or searching for something else.</p>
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
          <div className="absolute inset-0 bg-black/40" aria-hidden="true" onClick={() => setMobileFilters(false)} />
          <div role="dialog" aria-modal="true" aria-labelledby="filters-title" className="absolute right-0 top-0 flex h-full w-80 max-w-[85vw] flex-col bg-surface">
            <div className="flex items-center justify-between border-b border-line p-6 pb-4">
              <h2 id="filters-title" className="font-playfair text-lg font-semibold text-fg">Filters</h2>
              <button type="button" aria-label="Close filters" onClick={() => setMobileFilters(false)} className="rounded-md p-1 text-fg hover:bg-appbg"><X className="h-5 w-5" /></button>
            </div>
            <div className="flex-1 overflow-y-auto p-6">{Filters}</div>
            <div className="border-t border-line p-4">
              <Button className="w-full" onClick={() => setMobileFilters(false)}>Show {filtered.length} products</Button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

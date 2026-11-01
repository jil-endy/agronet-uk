"use client"
import { useMemo, useState } from "react"
import Link from "next/link"
import { MapPin, ShieldCheck, Heart, Map as MapIcon, Grid3x3, CheckCircle2, Calendar } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Label } from "@/components/ui/label"
import { Stars } from "@/components/shared/stars"
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select"
import { UKFarmMap } from "@/components/shared/uk-farm-map"
import { useData } from "@/lib/context/data-context"
import type { Farm } from "@/lib/mock-data"

const FARM_TYPES = ["Mixed Organic", "Livestock & Dairy", "Arable & Veg", "Soft Fruit & Honey"]
const ALL_CERTS = ["Soil Association Organic", "Red Tractor", "LEAF Marque", "Fairtrade", "Carbon Neutral", "RSPCA Assured", "Pasture for Life"]

export default function FarmsClient({ farms }: { farms: Farm[] }) {
  const REGIONS = useMemo(() => [...new Set(farms.map((f) => f.region))].sort(), [farms])
  const [type, setType] = useState("all")
  const [cert, setCert] = useState("all")
  const [region, setRegion] = useState("all")
  const [verifiedOnly, setVerifiedOnly] = useState(false)
  const [view, setView] = useState<"grid" | "map">("grid")
  const { isFollowing, toggleFollow } = useData()

  const filtered = useMemo(
    () =>
      farms.filter((f) => {
        if (type !== "all" && f.type !== type) return false
        if (cert !== "all" && !f.certifications.includes(cert)) return false
        if (region !== "all" && f.region !== region) return false
        if (verifiedOnly && !f.verified) return false
        return true
      }),
    [farms, type, cert, region, verifiedOnly]
  )

  return (
    <div>
      {/* Hero */}
      <section className="bg-[#1A3C2B] py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="font-playfair text-3xl font-bold text-white sm:text-4xl">Farm Directory</h1>
          <p className="mt-2 max-w-xl text-white/75">Discover and follow verified British farms. Every one tells a story you can taste.</p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        {/* Filter bar */}
        <div className="mb-8 flex flex-col gap-4 rounded-2xl border border-line bg-surface p-5 lg:flex-row lg:items-end">
          <div className="grid flex-1 grid-cols-1 gap-4 sm:grid-cols-3">
            <div>
              <Label className="mb-1.5 block">Farm type</Label>
              <Select value={type} onValueChange={setType}>
                <SelectTrigger><SelectValue placeholder="All types" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All types</SelectItem>
                  {FARM_TYPES.map((t) => <SelectItem key={t} value={t}>{t}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label className="mb-1.5 block">Certification</Label>
              <Select value={cert} onValueChange={setCert}>
                <SelectTrigger><SelectValue placeholder="All" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All certifications</SelectItem>
                  {ALL_CERTS.map((c) => <SelectItem key={c} value={c}>{c}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label className="mb-1.5 block">Region</Label>
              <Select value={region} onValueChange={setRegion}>
                <SelectTrigger><SelectValue placeholder="All regions" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All regions</SelectItem>
                  {REGIONS.map((r) => <SelectItem key={r} value={r}>{r}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <label className="flex cursor-pointer items-center gap-2 text-sm text-fg">
              <input type="checkbox" checked={verifiedOnly} onChange={() => setVerifiedOnly((v) => !v)} className="h-4 w-4 accent-[#1A3C2B]" />
              Verified only
            </label>
            <div className="flex rounded-lg border border-line p-1">
              <button onClick={() => setView("grid")} className={`flex items-center gap-1 rounded-md px-2.5 py-1.5 text-sm ${view === "grid" ? "bg-[#1A3C2B] text-white" : "text-mut"}`}>
                <Grid3x3 className="h-4 w-4" />
              </button>
              <button onClick={() => setView("map")} className={`flex items-center gap-1 rounded-md px-2.5 py-1.5 text-sm ${view === "map" ? "bg-[#1A3C2B] text-white" : "text-mut"}`}>
                <MapIcon className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        <p className="mb-5 text-sm text-mut">Showing <span className="font-semibold text-fg">{filtered.length}</span> farms</p>

        {view === "map" ? (
          <UKFarmMap farms={filtered} />
        ) : (
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {filtered.map((farm) => (
              <div key={farm.id} className="overflow-hidden rounded-2xl border border-line bg-surface shadow-[0_1px_3px_rgba(26,60,43,0.06)] transition-shadow hover:shadow-[0_12px_30px_rgba(26,60,43,0.12)]">
                <Link href={`/farms/${farm.slug}`} className="relative block aspect-[16/9] overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={farm.coverImage} alt={farm.name} className="h-full w-full object-cover" />
                  <Badge className="absolute left-3 top-3 bg-white/90 text-brand">{farm.type}</Badge>
                  {farm.verified && (
                    <span className="absolute right-3 top-3 flex items-center gap-1 rounded-full bg-[#4A7C59] px-2 py-1 text-xs font-medium text-white">
                      <CheckCircle2 className="h-3 w-3" /> Verified
                    </span>
                  )}
                </Link>
                <div className="p-5">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <Link href={`/farms/${farm.slug}`} className="font-playfair text-lg font-semibold text-fg hover:text-brand">{farm.name}</Link>
                      <p className="mt-0.5 flex items-center gap-1 text-xs text-mut"><MapPin className="h-3 w-3" />{farm.location}</p>
                    </div>
                    <Stars rating={farm.rating} showValue />
                  </div>

                  <p className="mt-3 flex items-center gap-1 text-xs text-mut">
                    <Calendar className="h-3.5 w-3.5" /> {farm.yearsActive} years active · since {farm.established}
                  </p>

                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {farm.certifications.slice(0, 3).map((c) => (
                      <span key={c} className="flex items-center gap-1 rounded-full bg-[#1A3C2B]/6 px-2 py-0.5 text-[11px] text-brand">
                        <ShieldCheck className="h-3 w-3 text-[#C8832A]" /> {c}
                      </span>
                    ))}
                  </div>

                  <div className="mt-5 flex gap-2">
                    <Button asChild className="flex-1"><Link href={`/farms/${farm.slug}`}>View Farm</Link></Button>
                    <Button variant="outline" onClick={() => toggleFollow(farm.id)}
                      className={isFollowing(farm.id) ? "border-[#C8832A] text-[#C8832A]" : "border-[#1A3C2B]/20 text-brand"}>
                      <Heart className={`h-4 w-4 ${isFollowing(farm.id) ? "fill-[#C8832A]" : ""}`} />
                      {isFollowing(farm.id) ? "Following" : "Follow"}
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

"use client"
import { useState } from "react"
import Link from "next/link"
import { MapPin, Star, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import type { Farm } from "@/lib/mock-data"

// Approximate positions (percent of the map box) by region.
const COORDS: Record<string, { x: number; y: number }> = {
  Scotland: { x: 44, y: 17 },
  Yorkshire: { x: 53, y: 41 },
  "East of England": { x: 64, y: 55 },
  "South West": { x: 33, y: 75 },
  "South East": { x: 60, y: 67 },
  Wales: { x: 38, y: 58 },
  Midlands: { x: 50, y: 55 },
  "North West": { x: 45, y: 44 },
}

// Stylised silhouette of Great Britain (decorative, not cartographic).
const GB_PATH =
  "M150 18 C162 22 158 38 168 44 C180 50 176 64 170 74 C182 80 188 70 196 78 C204 86 192 98 200 108 C210 120 198 132 206 144 C214 156 200 168 206 182 C212 196 196 204 200 220 C204 238 188 246 192 264 C196 282 176 288 178 306 C180 326 158 330 156 348 C154 366 138 364 132 380 C126 396 110 392 104 378 C99 366 110 352 100 344 C88 334 98 320 88 312 C76 302 90 290 80 280 C70 270 86 258 78 246 C70 234 86 224 80 210 C74 196 92 188 86 172 C80 156 100 150 96 134 C92 118 112 114 110 98 C108 82 126 80 128 64 C130 48 138 40 134 28 C131 18 140 14 150 18 Z"

export function UKFarmMap({ farms }: { farms: Farm[] }) {
  const [active, setActive] = useState<number | null>(farms[0]?.id ?? null)
  const activeFarm = farms.find((f) => f.id === active) ?? null

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_340px]">
      {/* Map */}
      <div className="relative overflow-hidden rounded-2xl border border-[#E5E7EB] bg-gradient-to-b from-[#EAF1EC] to-[#DCE8DF]">
        <div className="relative mx-auto aspect-[3/4] max-h-[560px] w-full max-w-md">
          <svg viewBox="0 0 300 400" className="h-full w-full" preserveAspectRatio="xMidYMid meet">
            <path d={GB_PATH} transform="scale(0.95) translate(8 4)" fill="#1A3C2B" fillOpacity={0.14} stroke="#1A3C2B" strokeOpacity={0.35} strokeWidth={1.5} />
          </svg>

          {farms.map((farm) => {
            const pos = COORDS[farm.region] ?? { x: 50, y: 50 }
            const isActive = farm.id === active
            return (
              <button
                key={farm.id}
                onClick={() => setActive(farm.id)}
                style={{ left: `${pos.x}%`, top: `${pos.y}%` }}
                className="absolute -translate-x-1/2 -translate-y-full"
                aria-label={farm.name}
              >
                <span className={`flex flex-col items-center transition-transform ${isActive ? "scale-110" : "hover:scale-105"}`}>
                  <span className={`flex h-9 w-9 items-center justify-center rounded-full border-2 border-white shadow-md ${isActive ? "bg-[#C8832A]" : "bg-[#1A3C2B]"}`}>
                    <MapPin className="h-4 w-4 text-white" />
                  </span>
                  {isActive && (
                    <span className="mt-1 whitespace-nowrap rounded-full bg-white px-2 py-0.5 text-[11px] font-semibold text-[#1A3C2B] shadow">{farm.name}</span>
                  )}
                </span>
              </button>
            )
          })}
        </div>
        <p className="absolute bottom-3 right-4 text-[11px] text-[#1A3C2B]/50">Tap a pin to preview a farm</p>
      </div>

      {/* Selected farm card */}
      <div className="lg:sticky lg:top-24 lg:h-fit">
        {activeFarm ? (
          <div className="overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={activeFarm.coverImage} alt={activeFarm.name} className="aspect-[16/10] w-full object-cover" />
            <div className="p-5">
              <div className="flex items-center justify-between">
                <h3 className="font-playfair text-xl font-bold text-[#2C2C2A]">{activeFarm.name}</h3>
                <span className="flex items-center gap-1 text-sm font-semibold text-[#2C2C2A]"><Star className="h-4 w-4 fill-[#C8832A] text-[#C8832A]" />{activeFarm.rating}</span>
              </div>
              <p className="mt-1 flex items-center gap-1 text-sm text-[#6B7280]"><MapPin className="h-3.5 w-3.5" />{activeFarm.location}</p>
              <p className="mt-3 line-clamp-3 text-sm text-[#2C2C2A]/80">{activeFarm.story}</p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {activeFarm.certifications.slice(0, 2).map((c) => (
                  <span key={c} className="rounded-full bg-[#1A3C2B]/6 px-2 py-0.5 text-[11px] text-[#1A3C2B]">{c}</span>
                ))}
              </div>
              <Button asChild className="mt-4 w-full"><Link href={`/farms/${activeFarm.slug}`}>Visit farm <ArrowRight className="h-4 w-4" /></Link></Button>
            </div>
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-[#E5E7EB] p-8 text-center text-sm text-[#6B7280]">No farms match your filters.</div>
        )}

        {/* Quick list */}
        <div className="mt-4 space-y-2">
          {farms.map((f) => (
            <button key={f.id} onClick={() => setActive(f.id)}
              className={`flex w-full items-center gap-3 rounded-xl border p-2.5 text-left transition-colors ${f.id === active ? "border-[#1A3C2B] bg-[#1A3C2B]/5" : "border-[#E5E7EB] bg-white hover:border-[#1A3C2B]/30"}`}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={f.logoImage} alt="" className="h-9 w-9 rounded-lg object-cover" />
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold text-[#2C2C2A]">{f.name}</p>
                <p className="truncate text-xs text-[#6B7280]">{f.region}</p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

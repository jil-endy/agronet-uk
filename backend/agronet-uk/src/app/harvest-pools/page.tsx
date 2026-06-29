"use client"
import { useState } from "react"
import { Users2, Clock, Sprout, CheckCircle2, Minus, Plus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Countdown } from "@/components/shared/countdown"
import { toast } from "sonner"
import { HARVEST_POOLS } from "@/lib/mock-data"
import { useData } from "@/lib/context/data-context"

export default function HarvestPoolsPage() {
  const { isPoolJoined, poolQty, joinPool, leavePool, joinedPools } = useData()
  const [draftQty, setDraftQty] = useState<Record<number, number>>({})

  const qtyFor = (id: number) => draftQty[id] ?? 1
  const setQty = (id: number, v: number) => setDraftQty((d) => ({ ...d, [id]: Math.max(1, v) }))

  const myPools = HARVEST_POOLS.filter((p) => isPoolJoined(p.id))

  return (
    <div>
      {/* Explanation banner */}
      <section className="bg-[#1A3C2B] py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Badge className="mb-3 bg-[#C8832A] text-white"><Sprout className="mr-1 h-3 w-3" />Group buying</Badge>
          <h1 className="font-playfair text-3xl font-bold text-white sm:text-4xl">Harvest Pools</h1>
          <p className="mt-2 max-w-2xl text-white/80">
            Join a group buy and unlock wholesale prices on farm-fresh produce. When a pool fills, the farmer harvests
            and we deliver to everyone at once — less waste, better prices, fresher food.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        {myPools.length > 0 && (
          <section className="mb-10">
            <h2 className="mb-4 font-playfair text-2xl font-bold text-[#2C2C2A]">My Active Pools</h2>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {myPools.map((p) => (
                <div key={p.id} className="flex items-center gap-3 rounded-2xl border border-[#4A7C59]/30 bg-[#4A7C59]/5 p-4">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={p.image} alt={p.productName} className="h-14 w-14 rounded-xl object-cover" />
                  <div className="flex-1">
                    <p className="flex items-center gap-1 font-semibold text-[#2C2C2A]"><CheckCircle2 className="h-4 w-4 text-[#4A7C59]" />{p.productName}</p>
                    <p className="text-xs text-[#6B7280]">{p.farm} · {poolQty(p.id)} units reserved</p>
                  </div>
                  <span className="font-bold text-[#1A3C2B]">£{(p.pricePerUnit * poolQty(p.id)).toFixed(2)}</span>
                </div>
              ))}
            </div>
          </section>
        )}

        <h2 className="mb-4 font-playfair text-2xl font-bold text-[#2C2C2A]">Open Pools</h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {HARVEST_POOLS.map((pool) => {
            const joined = isPoolJoined(pool.id)
            const myUnits = poolQty(pool.id)
            const effectiveQty = pool.currentQty + (joined ? myUnits : 0)
            const pct = Math.min(100, (effectiveQty / pool.targetQty) * 100)
            const filled = pct >= 100
            return (
              <div key={pool.id} className="overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white shadow-[0_1px_3px_rgba(26,60,43,0.06)]">
                <div className="relative aspect-[16/10] overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={pool.image} alt={pool.productName} className="h-full w-full object-cover" />
                  <Badge className="absolute left-3 top-3 bg-[#1A3C2B] text-white">£{pool.pricePerUnit.toFixed(2)} / {pool.unit}</Badge>
                  {joined && <Badge className="absolute right-3 top-3 bg-[#4A7C59] text-white">Joined</Badge>}
                </div>
                <div className="p-5">
                  <h3 className="font-playfair text-lg font-semibold text-[#2C2C2A]">{pool.productName}</h3>
                  <p className="text-xs text-[#6B7280]">{pool.farm}</p>

                  <div className="mt-4">
                    <div className="mb-1 flex justify-between text-xs text-[#6B7280]">
                      <span className="font-semibold text-[#1A3C2B]">{effectiveQty} / {pool.targetQty} units</span>
                      <span>{Math.round(pct)}%</span>
                    </div>
                    <Progress value={pct} indicatorClassName={filled ? "bg-[#4A7C59]" : "bg-[#C8832A]"} />
                  </div>

                  <div className="mt-4 flex items-center justify-between text-xs text-[#6B7280]">
                    <span className="flex items-center gap-1"><Users2 className="h-3.5 w-3.5" />{pool.participants + (joined ? 1 : 0)} joined</span>
                    <span className="flex items-center gap-1"><Clock className="h-3.5 w-3.5 text-[#C8832A]" /><Countdown endsAt={pool.deadline} compact className="font-mono font-semibold text-[#1A3C2B]" /></span>
                  </div>

                  {joined ? (
                    <div className="mt-4 flex gap-2">
                      <div className="flex flex-1 items-center justify-center rounded-lg bg-[#4A7C59]/10 py-2 text-sm font-semibold text-[#4A7C59]">{myUnits} units reserved</div>
                      <Button variant="outline" onClick={() => { leavePool(pool.id); toast.message(`Left ${pool.productName} pool`) }}>Leave</Button>
                    </div>
                  ) : (
                    <div className="mt-4 flex gap-2">
                      <div className="flex items-center rounded-lg border border-[#E5E7EB]">
                        <button onClick={() => setQty(pool.id, qtyFor(pool.id) - 1)} className="flex h-10 w-9 items-center justify-center text-[#1A3C2B] hover:bg-[#1A3C2B]/5"><Minus className="h-3.5 w-3.5" /></button>
                        <span className="w-8 text-center text-sm font-semibold">{qtyFor(pool.id)}</span>
                        <button onClick={() => setQty(pool.id, qtyFor(pool.id) + 1)} className="flex h-10 w-9 items-center justify-center text-[#1A3C2B] hover:bg-[#1A3C2B]/5"><Plus className="h-3.5 w-3.5" /></button>
                      </div>
                      <Button className="flex-1" onClick={() => { joinPool(pool.id, qtyFor(pool.id), pool.productName); toast.success(`Joined the ${pool.productName} pool!`) }}>
                        Join · £{(pool.pricePerUnit * qtyFor(pool.id)).toFixed(2)}
                      </Button>
                    </div>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

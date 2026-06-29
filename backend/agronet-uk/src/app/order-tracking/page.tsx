"use client"
import { useEffect, useState } from "react"
import Link from "next/link"
import { motion } from "framer-motion"
import {
  Check, ClipboardCheck, Package, PackageCheck, Truck, Home, MapPin, Phone, MessageSquare, Leaf, Navigation,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { useData } from "@/lib/context/data-context"

const STAGES = [
  { key: "placed", label: "Order placed", icon: ClipboardCheck, note: "We've received your order" },
  { key: "confirmed", label: "Farmer confirmed", icon: Check, note: "The farm is preparing your produce" },
  { key: "packed", label: "Packed", icon: Package, note: "Freshly packed and sealed" },
  { key: "dispatched", label: "Dispatched", icon: PackageCheck, note: "Handed to your local driver" },
  { key: "out", label: "Out for delivery", icon: Truck, note: "On the way to your door" },
  { key: "delivered", label: "Delivered", icon: Home, note: "Enjoy your farm-fresh food!" },
]

export default function OrderTrackingPage() {
  const { latestOrder, allOrders } = useData()
  const order = latestOrder ?? allOrders[0]
  const [stage, setStage] = useState(1) // start just after "placed"
  const [eta, setEta] = useState(42 * 60) // seconds

  // Auto-advance through the delivery stages for a live feel.
  useEffect(() => {
    if (stage >= STAGES.length - 1) return
    const t = setTimeout(() => setStage((s) => Math.min(STAGES.length - 1, s + 1)), 4500)
    return () => clearTimeout(t)
  }, [stage])

  useEffect(() => {
    if (stage >= STAGES.length - 1) { setEta(0); return }
    const t = setInterval(() => setEta((e) => Math.max(0, e - 13)), 1000)
    return () => clearInterval(t)
  }, [stage])

  if (!order) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-24 text-center">
        <h1 className="font-playfair text-3xl font-bold text-[#2C2C2A]">No active orders</h1>
        <Button asChild className="mt-6"><Link href="/marketplace">Start shopping</Link></Button>
      </div>
    )
  }

  const pct = (stage / (STAGES.length - 1)) * 100
  const delivered = stage >= STAGES.length - 1
  const mins = Math.floor(eta / 60)
  const secs = eta % 60

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-playfair text-3xl font-bold text-[#2C2C2A]">Track Order</h1>
          <p className="text-[#6B7280]">{order.ref} · {order.farm}</p>
        </div>
        <Badge className={delivered ? "bg-[#4A7C59] text-white" : "bg-[#C8832A] text-white"}>
          {delivered ? "Delivered" : "In transit"}
        </Badge>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_340px]">
        {/* Live map + ETA */}
        <div className="overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white">
          <div className="relative h-64 overflow-hidden bg-gradient-to-br from-[#EAF1EC] to-[#DCE8DF]">
            {/* stylised route */}
            <svg viewBox="0 0 400 200" className="h-full w-full">
              <path d="M40 160 C120 150 140 60 220 70 C300 80 320 40 360 36" fill="none" stroke="#1A3C2B" strokeOpacity={0.25} strokeWidth={3} strokeDasharray="6 8" />
              <motion.circle r={7} fill="#C8832A" stroke="#fff" strokeWidth={3}
                initial={false}
                animate={{
                  cx: 40 + (360 - 40) * (pct / 100),
                  cy: 160 - 124 * (pct / 100),
                }}
                transition={{ type: "spring", stiffness: 60, damping: 18 }}
              />
              <circle cx={40} cy={160} r={6} fill="#1A3C2B" />
              <circle cx={360} cy={36} r={6} fill="#4A7C59" />
            </svg>
            <span className="absolute left-3 bottom-3 flex items-center gap-1 rounded-full bg-white/90 px-2 py-1 text-xs font-medium text-[#1A3C2B]"><MapPin className="h-3 w-3" />{order.farm}</span>
            <span className="absolute right-3 top-3 flex items-center gap-1 rounded-full bg-white/90 px-2 py-1 text-xs font-medium text-[#4A7C59]"><Home className="h-3 w-3" />You</span>
          </div>

          <div className="flex items-center justify-between p-5">
            <div>
              <p className="text-sm text-[#6B7280]">{delivered ? "Arrived" : "Estimated arrival"}</p>
              <p className="font-playfair text-3xl font-bold text-[#1A3C2B]">
                {delivered ? "Delivered ✓" : `${mins}:${secs.toString().padStart(2, "0")}`}
              </p>
            </div>
            <div className="flex items-center gap-3 rounded-xl bg-[#1A3C2B]/5 p-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#1A3C2B] text-white"><Navigation className="h-5 w-5" /></span>
              <div>
                <p className="text-sm font-semibold text-[#2C2C2A]">Sam · Local driver</p>
                <p className="text-xs text-[#6B7280]">Electric van · zero-emission</p>
              </div>
            </div>
          </div>

          {/* progress bar */}
          <div className="px-5 pb-5">
            <div className="h-2 overflow-hidden rounded-full bg-[#1A3C2B]/10">
              <motion.div className="h-full rounded-full bg-[#C8832A]" initial={false} animate={{ width: `${pct}%` }} transition={{ type: "spring", stiffness: 60, damping: 18 }} />
            </div>
            <div className="mt-3 flex gap-2">
              <Button variant="outline" size="sm" className="flex-1"><Phone className="h-4 w-4" /> Call driver</Button>
              <Button variant="outline" size="sm" className="flex-1" asChild><Link href="/orders"><MessageSquare className="h-4 w-4" /> Message farm</Link></Button>
            </div>
          </div>
        </div>

        {/* Timeline */}
        <div className="rounded-2xl border border-[#E5E7EB] bg-white p-6">
          <h2 className="font-playfair text-lg font-semibold text-[#2C2C2A]">Delivery progress</h2>
          <div className="mt-5">
            {STAGES.map((s, i) => {
              const done = i <= stage
              const current = i === stage
              return (
                <div key={s.key} className="flex gap-3">
                  <div className="flex flex-col items-center">
                    <motion.span
                      initial={false}
                      animate={{ scale: current ? [1, 1.15, 1] : 1 }}
                      transition={{ repeat: current && !delivered ? Infinity : 0, duration: 1.6 }}
                      className={`flex h-9 w-9 items-center justify-center rounded-full ${done ? "bg-[#4A7C59] text-white" : "bg-[#1A3C2B]/8 text-[#6B7280]"}`}
                    >
                      <s.icon className="h-4 w-4" />
                    </motion.span>
                    {i < STAGES.length - 1 && <span className={`my-1 h-7 w-0.5 ${i < stage ? "bg-[#4A7C59]" : "bg-[#E5E7EB]"}`} />}
                  </div>
                  <div className="pb-2">
                    <p className={`text-sm font-semibold ${done ? "text-[#2C2C2A]" : "text-[#6B7280]"}`}>{s.label}</p>
                    <p className="text-xs text-[#6B7280]">{s.note}</p>
                  </div>
                </div>
              )
            })}
          </div>

          <div className="mt-4 flex items-center gap-2 rounded-xl bg-[#4A7C59]/8 px-3 py-2.5 text-xs text-[#2C2C2A]">
            <Leaf className="h-4 w-4 text-[#4A7C59]" /> This delivery is carbon-neutral.
          </div>
        </div>
      </div>

      {/* Items */}
      <div className="mt-6 rounded-2xl border border-[#E5E7EB] bg-white p-6">
        <h2 className="mb-4 font-playfair text-lg font-semibold text-[#2C2C2A]">In this delivery</h2>
        <div className="grid gap-3 sm:grid-cols-2">
          {order.items.map((item) => (
            <div key={item.productId} className="flex items-center gap-3">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={item.image} alt={item.name} className="h-12 w-12 rounded-lg object-cover" />
              <div className="flex-1">
                <p className="text-sm font-semibold text-[#2C2C2A]">{item.name}</p>
                <p className="text-xs text-[#6B7280]">Qty {item.quantity}</p>
              </div>
              <span className="text-sm font-semibold text-[#1A3C2B]">£{(item.price * item.quantity).toFixed(2)}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

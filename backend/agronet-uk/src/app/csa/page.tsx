"use client"
import { useState } from "react"
import Link from "next/link"
import { Check, Leaf, Sprout, Apple, Carrot, Boxes, CalendarDays, Pause, Trash2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { useData } from "@/lib/context/data-context"
import { toast } from "sonner"

const BOX_TYPES = [
  { id: "seasonal_veg", label: "Seasonal Veg", icon: Carrot, desc: "A rotating mix of the freshest seasonal vegetables.", base: 14 },
  { id: "fruit_mix", label: "Fruit Mix", icon: Apple, desc: "Hand-picked seasonal fruit and berries.", base: 16 },
  { id: "mixed_box", label: "Mixed Box", icon: Boxes, desc: "The best of both — veg and fruit together.", base: 18 },
  { id: "african_specialties", label: "African Specialties", icon: Sprout, desc: "Specialist produce: yam, plantain, okra, callaloo & more.", base: 22 },
]

const SIZES = [
  { id: "small", label: "Small", desc: "1–2 people", mult: 1 },
  { id: "medium", label: "Medium", desc: "3–4 people", mult: 1.5 },
  { id: "large", label: "Large", desc: "5–6 people", mult: 2 },
  { id: "family", label: "Family", desc: "7+ people", mult: 2.6 },
]

const FREQUENCIES = [
  { id: "weekly", label: "Weekly", mult: 1, save: 0 },
  { id: "fortnightly", label: "Fortnightly", mult: 1, save: 0 },
  { id: "monthly", label: "Monthly", mult: 1, save: 0 },
]

function nextDeliveryDate() {
  const d = new Date(2026, 5, 30)
  return d.toLocaleDateString("en-GB", { weekday: "short", day: "2-digit", month: "short" })
}

export default function CsaPage() {
  const { csaSubscriptions, addCsaSubscription, cancelCsaSubscription, toggleCsaPause } = useData()
  const [boxType, setBoxType] = useState(BOX_TYPES[0])
  const [size, setSize] = useState(SIZES[1])
  const [freq, setFreq] = useState(FREQUENCIES[0])

  const price = Math.round(boxType.base * size.mult * 100) / 100

  const subscribe = () => {
    addCsaSubscription({
      boxType: boxType.label,
      size: size.label,
      frequency: freq.label,
      pricePerDelivery: price,
      nextDelivery: nextDeliveryDate(),
    })
    toast.success(`Subscribed to a ${size.label} ${boxType.label} box!`)
  }

  return (
    <div>
      {/* Hero */}
      <section className="bg-[#1A3C2B] py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Badge className="mb-3 bg-[#C8832A] text-white"><Leaf className="mr-1 h-3 w-3" />Veg box subscription</Badge>
          <h1 className="font-playfair text-3xl font-bold text-white sm:text-4xl">Build Your Weekly Box</h1>
          <p className="mt-2 max-w-2xl text-white/80">A box of just-harvested produce on your doorstep, every week. Skip, pause or cancel anytime — no commitment, just good food.</p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[1fr_360px]">
          {/* Builder */}
          <div className="space-y-8">
            {/* Box type */}
            <div>
              <h2 className="mb-3 font-playfair text-xl font-semibold text-[#2C2C2A]">1. Choose your box</h2>
              <div className="grid gap-3 sm:grid-cols-2">
                {BOX_TYPES.map((b) => {
                  const active = boxType.id === b.id
                  return (
                    <button key={b.id} onClick={() => setBoxType(b)}
                      className={`flex gap-3 rounded-2xl border-2 p-4 text-left transition-all ${active ? "border-[#1A3C2B] bg-[#1A3C2B]/5" : "border-[#E5E7EB] bg-white hover:border-[#1A3C2B]/40"}`}>
                      <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${active ? "bg-[#1A3C2B] text-white" : "bg-[#1A3C2B]/8 text-[#1A3C2B]"}`}><b.icon className="h-5 w-5" /></span>
                      <div>
                        <p className="font-semibold text-[#2C2C2A]">{b.label}</p>
                        <p className="text-xs text-[#6B7280]">{b.desc}</p>
                      </div>
                    </button>
                  )
                })}
              </div>
            </div>

            {/* Size */}
            <div>
              <h2 className="mb-3 font-playfair text-xl font-semibold text-[#2C2C2A]">2. Pick a size</h2>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {SIZES.map((s) => {
                  const active = size.id === s.id
                  return (
                    <button key={s.id} onClick={() => setSize(s)}
                      className={`rounded-2xl border-2 p-4 text-center transition-all ${active ? "border-[#1A3C2B] bg-[#1A3C2B]/5" : "border-[#E5E7EB] bg-white hover:border-[#1A3C2B]/40"}`}>
                      <p className="font-semibold text-[#2C2C2A]">{s.label}</p>
                      <p className="text-xs text-[#6B7280]">{s.desc}</p>
                    </button>
                  )
                })}
              </div>
            </div>

            {/* Frequency */}
            <div>
              <h2 className="mb-3 font-playfair text-xl font-semibold text-[#2C2C2A]">3. How often?</h2>
              <div className="grid grid-cols-3 gap-3">
                {FREQUENCIES.map((f) => {
                  const active = freq.id === f.id
                  return (
                    <button key={f.id} onClick={() => setFreq(f)}
                      className={`rounded-2xl border-2 p-4 text-center transition-all ${active ? "border-[#1A3C2B] bg-[#1A3C2B]/5" : "border-[#E5E7EB] bg-white hover:border-[#1A3C2B]/40"}`}>
                      <CalendarDays className={`mx-auto h-5 w-5 ${active ? "text-[#1A3C2B]" : "text-[#6B7280]"}`} />
                      <p className="mt-1 font-semibold text-[#2C2C2A]">{f.label}</p>
                    </button>
                  )
                })}
              </div>
            </div>
          </div>

          {/* Summary */}
          <aside className="lg:sticky lg:top-24 lg:h-fit">
            <div className="rounded-2xl border border-[#E5E7EB] bg-white p-6">
              <h2 className="font-playfair text-lg font-semibold text-[#2C2C2A]">Your box</h2>
              <dl className="mt-4 space-y-2.5 text-sm">
                <div className="flex justify-between"><dt className="text-[#6B7280]">Box</dt><dd className="font-medium text-[#2C2C2A]">{boxType.label}</dd></div>
                <div className="flex justify-between"><dt className="text-[#6B7280]">Size</dt><dd className="font-medium text-[#2C2C2A]">{size.label}</dd></div>
                <div className="flex justify-between"><dt className="text-[#6B7280]">Frequency</dt><dd className="font-medium text-[#2C2C2A]">{freq.label}</dd></div>
                <div className="flex justify-between"><dt className="text-[#6B7280]">First delivery</dt><dd className="font-medium text-[#2C2C2A]">{nextDeliveryDate()}</dd></div>
              </dl>
              <div className="mt-4 flex items-baseline justify-between border-t border-[#E5E7EB] pt-4">
                <span className="text-[#6B7280]">Per delivery</span>
                <span className="font-playfair text-3xl font-bold text-[#1A3C2B]">£{price.toFixed(2)}</span>
              </div>
              <Button className="mt-4 w-full bg-[#C8832A] hover:bg-[#C8832A]/90" size="lg" onClick={subscribe}>Start subscription</Button>
              <p className="mt-3 flex items-center justify-center gap-1 text-xs text-[#6B7280]"><Check className="h-3.5 w-3.5 text-[#4A7C59]" />Free delivery · pause or cancel anytime</p>
            </div>
          </aside>
        </div>

        {/* Active subscriptions */}
        {csaSubscriptions.length > 0 && (
          <section className="mt-12">
            <h2 className="mb-4 font-playfair text-2xl font-bold text-[#2C2C2A]">Your subscriptions</h2>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {csaSubscriptions.map((s) => (
                <div key={s.id} className="rounded-2xl border border-[#E5E7EB] bg-white p-5">
                  <div className="flex items-center justify-between">
                    <Badge className="bg-[#4A7C59] text-white">{s.status === "active" ? "Active" : "Paused"}</Badge>
                    <span className="font-playfair text-lg font-bold text-[#1A3C2B]">£{s.pricePerDelivery.toFixed(2)}</span>
                  </div>
                  <p className="mt-3 font-semibold text-[#2C2C2A]">{s.size} {s.boxType}</p>
                  <p className="text-xs text-[#6B7280]">{s.frequency} · next {s.nextDelivery}</p>
                  <div className="mt-4 flex gap-2">
                    <Button variant="outline" size="sm" className="flex-1" onClick={() => { toggleCsaPause(s.id); toast.success(s.status === "active" ? "Subscription paused" : "Subscription resumed") }}>
                      <Pause className="h-3.5 w-3.5" /> {s.status === "active" ? "Pause" : "Resume"}
                    </Button>
                    <Button variant="outline" size="sm" onClick={() => { cancelCsaSubscription(s.id); toast.success("Subscription cancelled") }}><Trash2 className="h-3.5 w-3.5" /></Button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        <p className="mt-10 text-center text-sm text-[#6B7280]">Prefer one-off shopping? <Link href="/marketplace" className="font-semibold text-[#1A3C2B] hover:underline">Browse the marketplace</Link></p>
      </div>
    </div>
  )
}

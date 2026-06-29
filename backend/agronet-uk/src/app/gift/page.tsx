"use client"
import { useState } from "react"
import { Gift, Heart, Send, Check, Carrot, Apple, Boxes, Sprout } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { usePersistentState } from "@/lib/use-persistent-state"
import { useData } from "@/lib/context/data-context"
import { toast } from "sonner"

const BOXES = [
  { id: "veg", label: "Seasonal Veg Box", icon: Carrot, price: 28 },
  { id: "fruit", label: "Orchard Fruit Box", icon: Apple, price: 32 },
  { id: "deluxe", label: "Deluxe Harvest Hamper", icon: Boxes, price: 55 },
  { id: "grower", label: "Grow-Your-Own Kit", icon: Sprout, price: 24 },
]

interface SentGift {
  id: string
  box: string
  to: string
  date: string
  message: string
  price: number
}

export default function GiftPage() {
  const { addNotification } = useData()
  const [sentGifts, setSentGifts] = usePersistentState<SentGift[]>("agronet:gifts", [])
  const [box, setBox] = useState(BOXES[0])
  const [to, setTo] = useState("")
  const [email, setEmail] = useState("")
  const [date, setDate] = useState("")
  const [message, setMessage] = useState("")

  const send = () => {
    if (!to.trim() || !email.trim()) { toast.error("Add the recipient's name and email"); return }
    const gift: SentGift = {
      id: Math.random().toString(36).slice(2, 9),
      box: box.label, to: to.trim(),
      date: date || "Next available",
      message: message.trim(), price: box.price,
    }
    setSentGifts((g) => [gift, ...g])
    addNotification({ type: "system", title: "Gift sent 🎁", message: `Your ${box.label} is on its way to ${to.trim()}.` })
    toast.success(`Gift sent to ${to.trim()}!`)
    setTo(""); setEmail(""); setDate(""); setMessage("")
  }

  return (
    <div>
      <section className="bg-[#1A3C2B] py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Badge className="mb-3 bg-[#C8832A] text-white"><Gift className="mr-1 h-3 w-3" />Gifting</Badge>
          <h1 className="font-playfair text-3xl font-bold text-white sm:text-4xl">Gift a Box of British Farm Goodness</h1>
          <p className="mt-2 max-w-2xl text-white/80">Send a curated box of seasonal produce to someone you love — with a personal message and the delivery date of your choice.</p>
        </div>
      </section>

      <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[1fr_360px]">
          {/* Builder */}
          <div className="space-y-8">
            <div>
              <h2 className="mb-3 font-playfair text-xl font-semibold text-[#2C2C2A]">1. Choose a box</h2>
              <div className="grid gap-3 sm:grid-cols-2">
                {BOXES.map((b) => {
                  const active = box.id === b.id
                  return (
                    <button key={b.id} onClick={() => setBox(b)}
                      className={`flex items-center gap-3 rounded-2xl border-2 p-4 text-left transition-all ${active ? "border-[#1A3C2B] bg-[#1A3C2B]/5" : "border-[#E5E7EB] bg-white hover:border-[#1A3C2B]/40"}`}>
                      <span className={`flex h-11 w-11 items-center justify-center rounded-xl ${active ? "bg-[#1A3C2B] text-white" : "bg-[#1A3C2B]/8 text-[#1A3C2B]"}`}><b.icon className="h-5 w-5" /></span>
                      <div className="flex-1">
                        <p className="font-semibold text-[#2C2C2A]">{b.label}</p>
                        <p className="text-sm text-[#1A3C2B]">£{b.price}</p>
                      </div>
                    </button>
                  )
                })}
              </div>
            </div>

            <div>
              <h2 className="mb-3 font-playfair text-xl font-semibold text-[#2C2C2A]">2. Who&apos;s it for?</h2>
              <div className="grid gap-4 sm:grid-cols-2">
                <div><Label className="mb-1.5 block">Recipient name</Label><Input value={to} onChange={(e) => setTo(e.target.value)} placeholder="e.g. Mum" /></div>
                <div><Label className="mb-1.5 block">Recipient email</Label><Input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="name@email.co.uk" /></div>
                <div className="sm:col-span-2"><Label className="mb-1.5 block">Delivery date</Label><Input type="date" value={date} onChange={(e) => setDate(e.target.value)} /></div>
              </div>
            </div>

            <div>
              <h2 className="mb-3 font-playfair text-xl font-semibold text-[#2C2C2A]">3. Add a message</h2>
              <textarea rows={4} value={message} onChange={(e) => setMessage(e.target.value)}
                placeholder="Write a personal note to include with the gift…"
                className="w-full rounded-xl border border-[#E5E7EB] bg-white px-3.5 py-2.5 text-sm focus:border-[#1A3C2B] focus:outline-none focus:ring-2 focus:ring-[#1A3C2B]/20" />
            </div>
          </div>

          {/* Summary */}
          <aside className="lg:sticky lg:top-24 lg:h-fit">
            <div className="rounded-2xl border border-[#E5E7EB] bg-white p-6">
              <div className="flex items-center gap-2 text-[#C8832A]"><Gift className="h-5 w-5" /><span className="font-playfair text-lg font-semibold text-[#2C2C2A]">Your gift</span></div>
              <dl className="mt-4 space-y-2.5 text-sm">
                <div className="flex justify-between"><dt className="text-[#6B7280]">Box</dt><dd className="font-medium text-[#2C2C2A]">{box.label}</dd></div>
                <div className="flex justify-between"><dt className="text-[#6B7280]">To</dt><dd className="font-medium text-[#2C2C2A]">{to || "—"}</dd></div>
                <div className="flex justify-between"><dt className="text-[#6B7280]">Date</dt><dd className="font-medium text-[#2C2C2A]">{date || "—"}</dd></div>
              </dl>
              <div className="mt-4 flex items-baseline justify-between border-t border-[#E5E7EB] pt-4">
                <span className="text-[#6B7280]">Total</span>
                <span className="font-playfair text-3xl font-bold text-[#1A3C2B]">£{box.price}</span>
              </div>
              <Button className="mt-4 w-full bg-[#C8832A] hover:bg-[#C8832A]/90" size="lg" onClick={send}><Send className="h-4 w-4" /> Send gift</Button>
              <p className="mt-3 flex items-center justify-center gap-1 text-xs text-[#6B7280]"><Check className="h-3.5 w-3.5 text-[#4A7C59]" />Free gift wrapping & message card</p>
            </div>
          </aside>
        </div>

        {/* Sent gifts */}
        {sentGifts.length > 0 && (
          <section className="mt-12">
            <h2 className="mb-4 font-playfair text-2xl font-bold text-[#2C2C2A]">Gifts you&apos;ve sent</h2>
            <div className="space-y-3">
              {sentGifts.map((g) => (
                <div key={g.id} className="flex items-center gap-3 rounded-2xl border border-[#E5E7EB] bg-white p-4">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#C8832A]/12 text-[#C8832A]"><Heart className="h-5 w-5" /></span>
                  <div className="flex-1">
                    <p className="font-semibold text-[#2C2C2A]">{g.box} → {g.to}</p>
                    <p className="text-xs text-[#6B7280]">{g.date}{g.message && ` · "${g.message}"`}</p>
                  </div>
                  <span className="font-bold text-[#1A3C2B]">£{g.price}</span>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  )
}

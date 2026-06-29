"use client"
import { Sun, Sunset, Moon, Truck, Check, CalendarDays } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { usePersistentState } from "@/lib/use-persistent-state"
import { toast } from "sonner"

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]
const SLOTS = [
  { id: "morning", label: "Morning", time: "8am–12pm", icon: Sun },
  { id: "afternoon", label: "Afternoon", time: "12–5pm", icon: Sunset },
  { id: "evening", label: "Evening", time: "5–9pm", icon: Moon },
]
const FREQS = ["Weekly", "Fortnightly", "Monthly"]

interface Prefs { days: string[]; slot: string; freq: string }

// Build the next 28 days as a calendar preview.
function calendarDays() {
  const start = new Date(2026, 5, 29) // Mon 29 Jun 2026
  return Array.from({ length: 28 }, (_, i) => {
    const d = new Date(start)
    d.setDate(start.getDate() + i)
    return d
  })
}

export default function DeliveryPage() {
  const [prefs, setPrefs] = usePersistentState<Prefs>("agronet:delivery", { days: ["Wed"], slot: "morning", freq: "Weekly" })

  const toggleDay = (d: string) =>
    setPrefs((p) => ({ ...p, days: p.days.includes(d) ? p.days.filter((x) => x !== d) : [...p.days, d] }))

  const dayIdx = (d: Date) => (d.getDay() + 6) % 7 // Mon=0
  const isChosen = (d: Date) => prefs.days.includes(DAYS[dayIdx(d)])
  const cal = calendarDays()

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8 flex items-center gap-3">
        <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#1A3C2B]/8 text-[#1A3C2B]"><Truck className="h-6 w-6" /></span>
        <div>
          <h1 className="font-playfair text-3xl font-bold text-[#2C2C2A]">Delivery Schedule</h1>
          <p className="text-[#6B7280]">Choose when you&apos;d like your produce to arrive.</p>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
        {/* Settings */}
        <div className="space-y-8">
          <div>
            <h2 className="mb-3 font-playfair text-lg font-semibold text-[#2C2C2A]">Delivery days</h2>
            <div className="flex flex-wrap gap-2">
              {DAYS.map((d) => (
                <button key={d} onClick={() => toggleDay(d)}
                  className={`h-12 w-14 rounded-xl border-2 text-sm font-semibold transition-colors ${prefs.days.includes(d) ? "border-[#1A3C2B] bg-[#1A3C2B] text-white" : "border-[#E5E7EB] bg-white text-[#2C2C2A] hover:border-[#1A3C2B]/40"}`}>
                  {d}
                </button>
              ))}
            </div>
          </div>

          <div>
            <h2 className="mb-3 font-playfair text-lg font-semibold text-[#2C2C2A]">Preferred time</h2>
            <div className="grid gap-3 sm:grid-cols-3">
              {SLOTS.map((s) => {
                const active = prefs.slot === s.id
                return (
                  <button key={s.id} onClick={() => setPrefs((p) => ({ ...p, slot: s.id }))}
                    className={`flex flex-col items-center rounded-xl border-2 p-4 transition-colors ${active ? "border-[#1A3C2B] bg-[#1A3C2B]/5" : "border-[#E5E7EB]"}`}>
                    <s.icon className={`h-6 w-6 ${active ? "text-[#1A3C2B]" : "text-[#6B7280]"}`} />
                    <span className="mt-2 text-sm font-semibold text-[#2C2C2A]">{s.label}</span>
                    <span className="text-xs text-[#6B7280]">{s.time}</span>
                  </button>
                )
              })}
            </div>
          </div>

          <div>
            <h2 className="mb-3 font-playfair text-lg font-semibold text-[#2C2C2A]">Frequency</h2>
            <div className="flex gap-2">
              {FREQS.map((f) => (
                <button key={f} onClick={() => setPrefs((p) => ({ ...p, freq: f }))}
                  className={`flex-1 rounded-xl border-2 py-3 text-sm font-semibold transition-colors ${prefs.freq === f ? "border-[#1A3C2B] bg-[#1A3C2B]/5 text-[#1A3C2B]" : "border-[#E5E7EB] text-[#2C2C2A]"}`}>
                  {f}
                </button>
              ))}
            </div>
          </div>

          <Button size="lg" onClick={() => toast.success("Delivery schedule saved!")}><Check className="h-4 w-4" /> Save schedule</Button>
        </div>

        {/* Calendar preview */}
        <aside className="lg:sticky lg:top-24 lg:h-fit">
          <div className="rounded-2xl border border-[#E5E7EB] bg-white p-5">
            <h2 className="mb-1 flex items-center gap-2 font-playfair text-lg font-semibold text-[#2C2C2A]"><CalendarDays className="h-5 w-5 text-[#C8832A]" /> Next 4 weeks</h2>
            <p className="mb-3 text-xs text-[#6B7280]">Highlighted days are delivery days.</p>
            <div className="grid grid-cols-7 gap-1 text-center">
              {DAYS.map((d) => <span key={d} className="text-[10px] font-semibold text-[#9CA3AF]">{d[0]}</span>)}
              {cal.map((d, i) => {
                const chosen = isChosen(d)
                return (
                  <span key={i} className={`flex h-9 items-center justify-center rounded-lg text-sm ${chosen ? "bg-[#1A3C2B] font-semibold text-white" : "text-[#2C2C2A]"}`}>
                    {d.getDate()}
                  </span>
                )
              })}
            </div>
            <div className="mt-4 rounded-xl bg-[#4A7C59]/8 p-3 text-sm text-[#2C2C2A]">
              <Badge className="bg-[#4A7C59] text-white">{prefs.freq}</Badge>
              <p className="mt-2">Delivering on <strong>{prefs.days.join(", ") || "—"}</strong>, <strong>{SLOTS.find((s) => s.id === prefs.slot)?.label}</strong>.</p>
            </div>
          </div>
        </aside>
      </div>
    </div>
  )
}

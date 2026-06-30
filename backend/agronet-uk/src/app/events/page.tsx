"use client"
import { useMemo, useState } from "react"
import Link from "next/link"
import { Calendar, MapPin, Ticket, CalendarDays } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select"
import { EVENTS, REGIONS } from "@/lib/mock-data"

const EVENT_TYPES = ["Pick Your Own", "Workshop", "Dining", "Open Day", "Tour"]

export default function EventsPage() {
  const [type, setType] = useState("all")
  const [region, setRegion] = useState("all")

  const filtered = useMemo(
    () =>
      EVENTS.filter((e) => {
        if (type !== "all" && e.type !== type) return false
        if (region !== "all" && e.region !== region) return false
        return true
      }),
    [type, region]
  )

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden py-20">
        <div className="absolute inset-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1920&q=80" alt="Farm dining event" className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-[#1A3C2B]/80" />
        </div>
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Badge className="mb-3 bg-[#C8832A] text-white">Experiences</Badge>
          <h1 className="font-playfair text-3xl font-bold text-white sm:text-5xl">Discover Farm Experiences Near You</h1>
          <p className="mt-2 max-w-xl text-lg text-white/85">From pick-your-own days to cheese-making workshops and long-table suppers.</p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        {/* Filters */}
        <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="w-full sm:w-56">
            <Select value={type} onValueChange={setType}>
              <SelectTrigger><SelectValue placeholder="All event types" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All event types</SelectItem>
                {EVENT_TYPES.map((t) => <SelectItem key={t} value={t}>{t}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>
          <div className="w-full sm:w-56">
            <Select value={region} onValueChange={setRegion}>
              <SelectTrigger><SelectValue placeholder="All regions" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All regions</SelectItem>
                {REGIONS.map((r) => <SelectItem key={r} value={r}>{r}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>
          <div className="flex items-center gap-2 rounded-lg border border-dashed border-[#E5E7EB] px-4 py-2.5 text-sm text-[#6B7280] sm:ml-auto">
            <CalendarDays className="h-4 w-4 text-[#C8832A]" /> Calendar view coming soon
          </div>
        </div>

        <p className="mb-5 text-sm text-[#6B7280]">Showing <span className="font-semibold text-[#2C2C2A]">{filtered.length}</span> events</p>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((e) => (
            <div key={e.id} className="overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white shadow-[0_1px_3px_rgba(26,60,43,0.06)] transition-shadow hover:shadow-[0_12px_30px_rgba(26,60,43,0.12)]">
              <Link href={`/events/${e.slug}`} className="relative block aspect-[16/10] overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={e.image} alt={e.title} className="h-full w-full object-cover transition-transform duration-500 hover:scale-105" />
                <Badge className="absolute left-3 top-3 bg-[#C8832A] text-white">{e.type}</Badge>
                <Badge className="absolute right-3 top-3 bg-white/90 text-[#1A3C2B]">{e.price === 0 ? "Free" : `£${e.price}`}</Badge>
              </Link>
              <div className="p-5">
                <Link href={`/events/${e.slug}`} className="font-playfair text-lg font-semibold text-[#2C2C2A] hover:text-[#1A3C2B]">{e.title}</Link>
                <p className="mt-1 text-sm text-[#6B7280]">{e.farm}</p>
                <div className="mt-3 space-y-1.5 text-sm text-[#6B7280]">
                  <p className="flex items-center gap-1.5"><Calendar className="h-4 w-4 text-[#1A3C2B]" />{e.date} · {e.time}</p>
                  <p className="flex items-center gap-1.5"><MapPin className="h-4 w-4 text-[#1A3C2B]" />{e.region}</p>
                </div>
                <p className="mt-3 line-clamp-2 text-sm text-[#2C2C2A]/80">{e.description}</p>
                <Button asChild className="mt-4 w-full"><Link href={`/events/${e.slug}`}><Ticket className="h-4 w-4" /> View & Book</Link></Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

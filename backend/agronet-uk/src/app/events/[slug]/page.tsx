"use client"
import { use, useState } from "react"
import Link from "next/link"
import { notFound } from "next/navigation"
import { Calendar, MapPin, Clock, Users, Ticket, ArrowLeft, Check, Minus, Plus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { eventBySlug, EVENTS } from "@/lib/mock-data"
import { usePersistentState } from "@/lib/use-persistent-state"
import { useData } from "@/lib/context/data-context"
import { toast } from "sonner"

export default function EventDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params)
  const event = eventBySlug(slug)
  const { addNotification } = useData()
  const [bookings, setBookings] = usePersistentState<number[]>("agronet:eventBookings", [])
  const [tickets, setTickets] = useState(1)
  if (!event) notFound()

  const booked = bookings.includes(event.id)
  const more = EVENTS.filter((e) => e.id !== event.id && e.region === event.region).slice(0, 3)

  const book = () => {
    setBookings((b) => (b.includes(event.id) ? b : [...b, event.id]))
    addNotification({ type: "system", title: "Event booked 🎟️", message: `${tickets} ticket${tickets > 1 ? "s" : ""} for "${event.title}" on ${event.date}.` })
    toast.success(`Booked ${tickets} ticket${tickets > 1 ? "s" : ""} for ${event.title}!`)
  }

  return (
    <div>
      <div className="relative h-[42vh] min-h-[320px] w-full overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={event.image} alt={event.title} className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1A3C2B] via-[#1A3C2B]/40 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 mx-auto max-w-5xl px-4 pb-8 sm:px-6">
          <Badge className="bg-[#C8832A] text-white">{event.type}</Badge>
          <h1 className="mt-3 font-playfair text-3xl font-bold text-white sm:text-4xl">{event.title}</h1>
          <p className="mt-1 text-white/80">{event.farm}</p>
        </div>
      </div>

      <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
        <Link href="/events" className="mb-6 inline-flex items-center gap-1 text-sm text-[#1A3C2B] hover:underline"><ArrowLeft className="h-4 w-4" /> All events</Link>

        <div className="grid gap-8 lg:grid-cols-[1fr_340px]">
          <div>
            <div className="flex flex-wrap gap-6 border-y border-[#E5E7EB] py-4 text-sm text-[#2C2C2A]">
              <span className="flex items-center gap-1.5"><Calendar className="h-4 w-4 text-[#C8832A]" /> {event.date}</span>
              <span className="flex items-center gap-1.5"><Clock className="h-4 w-4 text-[#C8832A]" /> {event.time}</span>
              <span className="flex items-center gap-1.5"><MapPin className="h-4 w-4 text-[#C8832A]" /> {event.region}</span>
            </div>
            <h2 className="mt-6 font-playfair text-xl font-bold text-[#2C2C2A]">About this experience</h2>
            <p className="mt-2 leading-relaxed text-[#2C2C2A]/85">{event.description}</p>
            <p className="mt-3 leading-relaxed text-[#2C2C2A]/85">Hosted by {event.farm}, this is a wonderful chance to step onto a working British farm, meet the people behind your food and take home something special. Wear sturdy shoes and bring the family.</p>

            <ul className="mt-5 space-y-2">
              {["Meet the farmers and tour the land", "Family-friendly and accessible", "Refreshments included", "Free parking on site"].map((b) => (
                <li key={b} className="flex items-center gap-2 text-sm text-[#2C2C2A]/85"><Check className="h-4 w-4 text-[#4A7C59]" /> {b}</li>
              ))}
            </ul>
          </div>

          {/* Booking card */}
          <aside className="lg:sticky lg:top-24 lg:h-fit">
            <div className="rounded-2xl border border-[#E5E7EB] bg-white p-6">
              <p className="font-playfair text-3xl font-bold text-[#1A3C2B]">{event.price === 0 ? "Free" : `£${event.price}`}<span className="text-base font-normal text-[#6B7280]">{event.price === 0 ? "" : " / person"}</span></p>

              {booked ? (
                <div className="mt-4 rounded-xl bg-[#4A7C59]/10 p-4 text-center">
                  <Check className="mx-auto h-7 w-7 text-[#4A7C59]" />
                  <p className="mt-1 font-semibold text-[#2C2C2A]">You&apos;re booked in!</p>
                  <p className="text-xs text-[#6B7280]">See you on {event.date}</p>
                </div>
              ) : (
                <>
                  <div className="mt-4 flex items-center justify-between">
                    <span className="text-sm font-medium text-[#2C2C2A]">Tickets</span>
                    <div className="flex items-center rounded-lg border border-[#E5E7EB]">
                      <button onClick={() => setTickets((t) => Math.max(1, t - 1))} className="flex h-9 w-9 items-center justify-center text-[#1A3C2B] hover:bg-[#1A3C2B]/5"><Minus className="h-3.5 w-3.5" /></button>
                      <span className="w-8 text-center text-sm font-semibold">{tickets}</span>
                      <button onClick={() => setTickets((t) => t + 1)} className="flex h-9 w-9 items-center justify-center text-[#1A3C2B] hover:bg-[#1A3C2B]/5"><Plus className="h-3.5 w-3.5" /></button>
                    </div>
                  </div>
                  {event.price > 0 && (
                    <div className="mt-3 flex justify-between border-t border-[#E5E7EB] pt-3 text-sm">
                      <span className="text-[#6B7280]">Total</span>
                      <span className="font-bold text-[#1A3C2B]">£{(event.price * tickets).toFixed(2)}</span>
                    </div>
                  )}
                  <Button className="mt-4 w-full" size="lg" onClick={book}><Ticket className="h-4 w-4" /> Book now</Button>
                </>
              )}
            </div>
          </aside>
        </div>

        {more.length > 0 && (
          <div className="mt-12 border-t border-[#E5E7EB] pt-8">
            <h2 className="mb-4 font-playfair text-xl font-bold text-[#2C2C2A]">More near {event.region}</h2>
            <div className="grid gap-4 sm:grid-cols-3">
              {more.map((e) => (
                <Link key={e.id} href={`/events/${e.slug}`} className="group overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={e.image} alt={e.title} className="aspect-[16/9] w-full object-cover transition-transform group-hover:scale-105" />
                  <div className="p-3"><p className="font-playfair text-sm font-semibold text-[#2C2C2A] group-hover:text-[#1A3C2B]">{e.title}</p><p className="text-xs text-[#6B7280]">{e.date}</p></div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

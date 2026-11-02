import type { Metadata } from "next"
import Link from "next/link"
import { Repeat, Truck, FileCheck2, Sprout } from "lucide-react"
import { Button } from "@/components/ui/button"

export const metadata: Metadata = {
  title: "For restaurants and cafés",
  description:
    "Standing weekly orders from British farms near London, one consolidated delivery, and a traceability record for every order.",
}

// One example ordering week. Columns are days; spans show what happens when.
const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]
const LANES = [
  { label: "You order", start: 0, end: 3.5, tone: "order", bar: "Mon – Thu noon", note: "Your standing order renews automatically. Change it any time until the cut-off." },
  { label: "Farms harvest", start: 4, end: 5, tone: "farm", bar: "Fri", note: "Producers pick only what was ordered, then drop it at the North London hub." },
  { label: "Delivered", start: 5, end: 6, tone: "deliver", bar: "Sat", note: "One consolidated drop to your kitchen, with a record of where each item came from." },
] as const

const toneClass = {
  order: "bg-[#1A3C2B] text-white dark:bg-[#7FC0A0] dark:text-[#12201A]",
  farm: "bg-[#4A7C59] text-white",
  deliver: "bg-[#C8832A] text-white",
} as const

export default function ForKitchensPage() {
  return (
    <div>
      {/* Hero: the ordering week is the product, so it leads. */}
      <section className="border-b border-line bg-surface">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="font-playfair text-4xl font-bold leading-[1.1] text-fg text-balance sm:text-5xl">
              One weekly order from the farms near you. One delivery to your kitchen.
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-mut">
              Set a standing order with small producers within about 100 miles of London. We consolidate it,
              deliver it on your day, and pay each farm directly — so you get produce picked for you, not
              stock that has been waiting for a buyer.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild size="lg">
                <Link href="/onboarding/b2b">Set up a kitchen account</Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link href="/marketplace">Browse this week&apos;s produce</Link>
              </Button>
            </div>
          </div>

          <figure className="mt-14" aria-labelledby="week-caption">
            <figcaption id="week-caption" className="mb-4 text-sm font-medium text-fg">
              How an ordering week runs
            </figcaption>
            <div className="overflow-x-auto pb-2">
              <div className="min-w-[520px]">
                <div className="grid grid-cols-[96px_repeat(7,minmax(0,1fr))] sm:grid-cols-[140px_repeat(7,minmax(0,1fr))] text-xs text-mut">
                  <span />
                  {DAYS.map((d) => (
                    <span key={d} className="border-l border-line px-2 pb-2">{d}</span>
                  ))}
                </div>
                {LANES.map((lane) => (
                  <div key={lane.label} className="grid grid-cols-[96px_repeat(7,minmax(0,1fr))] sm:grid-cols-[140px_repeat(7,minmax(0,1fr))] items-center border-t border-line py-3">
                    <span className="pr-3 text-sm font-semibold text-fg">{lane.label}</span>
                    <div className="relative col-span-7 h-10">
                      <div
                        className={`absolute inset-y-0 flex items-center rounded-lg px-3 text-xs font-medium ${toneClass[lane.tone]}`}
                        style={{ left: `${(lane.start / 7) * 100}%`, width: `${((lane.end - lane.start) / 7) * 100}%` }}
                      >
                        <span className="truncate">{lane.bar}</span>
                      </div>
                    </div>
                  </div>
                ))}
                <div className="grid h-8 grid-cols-[96px_repeat(7,minmax(0,1fr))] sm:grid-cols-[140px_repeat(7,minmax(0,1fr))] border-t border-line text-xs">
                  <span />
                  <span className="relative col-span-7">
                    <span className="absolute bottom-full h-[11.5rem] border-l-2 border-dashed border-[#C8832A]" style={{ left: `${(3.5 / 7) * 100}%` }} aria-hidden="true" />
                    <span className="absolute top-2 whitespace-nowrap font-medium text-[#B45309] dark:text-[#F0B263]" style={{ left: `calc(${(3.5 / 7) * 100}% + 6px)` }}>
                      Cut-off: Thursday 12:00
                    </span>
                  </span>
                </div>
              </div>
            </div>
            <dl className="mt-8 grid gap-6 sm:grid-cols-3">
              {LANES.map((lane) => (
                <div key={lane.label} className="border-l-2 border-line pl-4">
                  <dt className="text-sm font-semibold text-fg">{lane.label}</dt>
                  <dd className="mt-1 text-sm leading-relaxed text-mut">{lane.note}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-6 max-w-2xl text-sm text-mut">
              Days shown are an example. Your delivery day is agreed when you set up your account.
            </p>
          </figure>
        </div>
      </section>

      {/* What a kitchen gets */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <h2 className="font-playfair text-3xl font-bold text-fg">What changes for your kitchen</h2>
        <div className="mt-10 grid gap-10 md:grid-cols-3">
          {[
            {
              icon: Repeat,
              title: "Orders that renew themselves",
              body: "Set your usual quantities once. Each week they roll into the new order window, and you only touch them to change something.",
            },
            {
              icon: Truck,
              title: "One delivery, many farms",
              body: "Everything you order from different producers arrives together, on one invoice, in a single drop.",
            },
            {
              icon: FileCheck2,
              title: "A record for every order",
              body: "Each delivery lists which farm supplied each item and when it was harvested — ready for menus, allergen checks and inspections.",
            },
          ].map((b) => (
            <div key={b.title}>
              <b.icon className="h-7 w-7 text-[#C8832A]" aria-hidden="true" />
              <h3 className="mt-4 font-playfair text-xl font-semibold text-fg">{b.title}</h3>
              <p className="mt-2 leading-relaxed text-mut">{b.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* For producers */}
      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 rounded-2xl bg-[#1A3C2B] p-8 text-white sm:p-10 md:flex-row md:items-center md:justify-between">
          <div className="max-w-xl">
            <Sprout className="h-7 w-7 text-[#C8832A]" aria-hidden="true" />
            <h2 className="mt-3 font-playfair text-2xl font-bold">Supplying kitchens as a producer?</h2>
            <p className="mt-2 text-white/80">
              You see each week&apos;s orders before you pick, drop everything at one chilled point, and get paid
              to your bank through Stripe once it&apos;s delivered.
            </p>
          </div>
          <Button asChild size="lg" className="bg-[#C8832A] text-white hover:bg-[#C8832A]/90">
            <Link href="/onboarding/farmer">Join as a producer</Link>
          </Button>
        </div>
      </section>
    </div>
  )
}

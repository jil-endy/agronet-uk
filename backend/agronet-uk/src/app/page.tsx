"use client"
import Link from "next/link"
import { motion } from "framer-motion"
import {
  ShieldCheck, Search, Sprout, Truck, ArrowRight, Leaf, Star, Heart,
  Clock, Quote, Building2, Users, MapPin,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Stars } from "@/components/shared/stars"
import { Counter } from "@/components/shared/counter"
import { Countdown } from "@/components/shared/countdown"
import { ProductCard } from "@/components/shared/product-card"
import {
  PRODUCTS, FARMS, FLASH_SALES, SEASONAL, TRUST_BADGES, TESTIMONIALS,
} from "@/lib/mock-data"

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
} as const

export default function HomePage() {
  const featuredProducts = PRODUCTS.slice(0, 6)
  const featuredFarms = FARMS.slice(0, 3)
  const flashSales = FLASH_SALES.slice(0, 3)

  return (
    <div>
      {/* ============== HERO ============== */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1920&q=80"
            alt="UK farmland at sunrise"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#1A3C2B]/95 via-[#1A3C2B]/80 to-[#1A3C2B]/40" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6 sm:py-32 lg:px-8 lg:py-40">
          <motion.div initial="hidden" animate="show" variants={fadeUp} className="max-w-2xl">
            <Badge className="mb-5 bg-[#C8832A]/90 text-white backdrop-blur">
              <Leaf className="mr-1 h-3 w-3" /> 1,200+ verified British farms
            </Badge>
            <h1 className="font-playfair text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl">
              From UK Farms, <br />
              <span className="text-[#C8832A]">To Your Table</span>
            </h1>
            <p className="mt-5 max-w-xl text-lg text-white/85">
              Skip the supermarket. Buy fresh, traceable produce direct from the farmers who grew it —
              delivered to your door at the peak of ripeness.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild size="lg" className="bg-[#C8832A] text-white hover:bg-[#C8832A]/90">
                <Link href="/marketplace">
                  Shop Now <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="border-white/40 bg-white/10 text-white backdrop-blur hover:bg-white/20">
                <Link href="/register">Sell on AgroNet</Link>
              </Button>
            </div>

            <div className="mt-12 grid max-w-lg grid-cols-3 gap-6 border-t border-white/15 pt-8">
              {[
                { to: 1200, suffix: "+", label: "Farms" },
                { to: 45000, suffix: "+", label: "Customers" },
                { to: 98, suffix: "%", label: "Fresh Guarantee" },
              ].map((s) => (
                <div key={s.label}>
                  <Counter to={s.to} suffix={s.suffix} className="font-playfair text-2xl font-bold text-white sm:text-3xl" />
                  <p className="mt-1 text-xs text-white/70">{s.label}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ============== TRUST BAR ============== */}
      <section className="border-b border-[#E5E7EB] bg-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-8 gap-y-3 px-4 py-5 sm:px-6 lg:px-8">
          <span className="text-xs font-semibold uppercase tracking-wider text-[#6B7280]">Certified &amp; trusted:</span>
          {TRUST_BADGES.map((b) => (
            <span key={b} className="flex items-center gap-1.5 text-sm font-medium text-[#1A3C2B]">
              <ShieldCheck className="h-4 w-4 text-[#C8832A]" /> {b}
            </span>
          ))}
        </div>
      </section>

      {/* ============== HOW IT WORKS ============== */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Simple &amp; transparent"
          title="How AgroNet Works"
          subtitle="Three steps between you and the freshest produce in Britain."
        />
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {[
            { icon: Search, n: "01", title: "Discover Local Farms", desc: "Browse verified farms near you and explore their seasonal produce, ratings and stories." },
            { icon: Sprout, n: "02", title: "Choose Fresh Produce", desc: "Add farm-fresh fruit, veg, dairy and pantry goods to your basket at fair, farmer-set prices." },
            { icon: Truck, n: "03", title: "Delivered to Your Door", desc: "We pick, pack and deliver within hours of harvest — at the very peak of freshness." },
          ].map((step, i) => (
            <motion.div
              key={step.n}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.3 }}
              variants={fadeUp}
              transition={{ delay: i * 0.1 }}
              className="relative rounded-2xl border border-[#E5E7EB] bg-white p-7 shadow-[0_1px_3px_rgba(26,60,43,0.06)]"
            >
              <span className="absolute right-6 top-6 font-playfair text-4xl font-bold text-[#1A3C2B]/10">{step.n}</span>
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#1A3C2B]/8">
                <step.icon className="h-6 w-6 text-[#1A3C2B]" />
              </span>
              <h3 className="mt-5 font-playfair text-xl font-semibold text-[#2C2C2A]">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#6B7280]">{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ============== FEATURED PRODUCTS ============== */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between">
            <SectionHeading align="left" eyebrow="Fresh this week" title="Featured Produce" />
            <Button asChild variant="link" className="text-[#1A3C2B]">
              <Link href="/marketplace">View all <ArrowRight className="h-4 w-4" /></Link>
            </Button>
          </div>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featuredProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </section>

      {/* ============== FEATURED FARMS ============== */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="Meet the growers" title="Featured Farms" subtitle="Real farms, real families, real food." />
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {featuredFarms.map((farm) => (
            <div key={farm.id} className="overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white shadow-[0_1px_3px_rgba(26,60,43,0.06)] transition-shadow hover:shadow-[0_12px_30px_rgba(26,60,43,0.12)]">
              <Link href={`/farms/${farm.slug}`} className="relative block aspect-[16/9] overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={farm.coverImage} alt={farm.name} className="h-full w-full object-cover" />
                <Badge className="absolute left-3 top-3 bg-white/90 text-[#1A3C2B]">{farm.type}</Badge>
              </Link>
              <div className="p-5">
                <div className="flex items-start justify-between">
                  <div>
                    <Link href={`/farms/${farm.slug}`} className="font-playfair text-lg font-semibold text-[#2C2C2A] hover:text-[#1A3C2B]">{farm.name}</Link>
                    <p className="mt-0.5 flex items-center gap-1 text-xs text-[#6B7280]"><MapPin className="h-3 w-3" />{farm.location}</p>
                  </div>
                  <Stars rating={farm.rating} showValue />
                </div>
                <div className="mt-4 flex items-center justify-between">
                  <span className="flex items-center gap-1 text-xs text-[#6B7280]"><Users className="h-3.5 w-3.5" />{farm.followers.toLocaleString()} followers</span>
                  <Button size="sm" variant="outline" className="border-[#1A3C2B]/20 text-[#1A3C2B]"><Heart className="h-3.5 w-3.5" /> Follow</Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ============== SEASONAL HIGHLIGHTS ============== */}
      <section className="bg-[#1A3C2B] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center gap-6 text-center md:flex-row md:items-center md:justify-between md:text-left">
            <div>
              <Badge className="mb-2 bg-[#C8832A] text-white">In season now · {SEASONAL.month}</Badge>
              <h2 className="font-playfair text-2xl font-bold text-white sm:text-3xl">Seasonal Highlights</h2>
              <p className="mt-1 text-white/70">At their absolute best this month — pick them while they last.</p>
            </div>
            <div className="flex flex-wrap justify-center gap-2.5">
              {SEASONAL.items.map((item) => (
                <span key={item} className="flex items-center gap-1.5 rounded-full bg-white/10 px-4 py-2 text-sm font-medium text-white">
                  <Leaf className="h-3.5 w-3.5 text-[#C8832A]" /> {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ============== FLASH SALES ============== */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between">
          <SectionHeading align="left" eyebrow="Limited time" title="Flash Sales" />
          <Button asChild variant="link" className="text-[#1A3C2B]"><Link href="/flash-sales">See all deals <ArrowRight className="h-4 w-4" /></Link></Button>
        </div>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {flashSales.map((sale) => (
            <div key={sale.id} className="overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white shadow-[0_1px_3px_rgba(26,60,43,0.06)]">
              <Link href={`/product/${sale.productId}`} className="relative block aspect-[16/10] overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={sale.image} alt={sale.name} className="h-full w-full object-cover" />
                <Badge className="absolute left-3 top-3 bg-red-600 text-white">-{sale.discountPct}%</Badge>
              </Link>
              <div className="p-5">
                <h3 className="font-playfair text-lg font-semibold text-[#2C2C2A]">{sale.name}</h3>
                <p className="text-xs text-[#6B7280]">{sale.farm}</p>
                <div className="mt-3 flex items-baseline gap-2">
                  <span className="text-xl font-bold text-[#1A3C2B]">£{sale.salePrice.toFixed(2)}</span>
                  <span className="text-sm text-[#6B7280] line-through">£{sale.originalPrice.toFixed(2)}</span>
                </div>
                <div className="mt-4 flex items-center gap-2 text-xs text-[#6B7280]">
                  <Clock className="h-3.5 w-3.5 text-[#C8832A]" /> Ends in
                  <Countdown endsAt={sale.endsAt} compact className="font-mono font-semibold text-[#1A3C2B]" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ============== CSA BOX CTA ============== */}
      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-[#1A3C2B] px-8 py-14 text-center sm:px-16">
          <div className="absolute -right-10 -top-10 h-48 w-48 rounded-full bg-[#C8832A]/20 blur-2xl" />
          <div className="relative mx-auto max-w-2xl">
            <h2 className="font-playfair text-3xl font-bold text-white sm:text-4xl">Subscribe to a Weekly Veg Box</h2>
            <p className="mt-3 text-white/80">A rotating selection of the season&apos;s best, hand-picked by our farmers and delivered to your door every week. Cancel anytime.</p>
            <Button asChild size="lg" className="mt-7 bg-[#C8832A] text-white hover:bg-[#C8832A]/90">
              <Link href="/marketplace">Start my veg box <ArrowRight className="h-4 w-4" /></Link>
            </Button>
          </div>
        </div>
      </section>

      {/* ============== IMPACT STATS ============== */}
      <section className="bg-[#14301F] py-16">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 text-center sm:grid-cols-3 sm:px-6 lg:px-8">
          {[
            { prefix: "£", to: 2.3, decimals: 1, suffix: "M", label: "Paid directly to farmers" },
            { to: 890, suffix: " t", label: "Food waste prevented" },
            { to: 12400, suffix: " t", label: "CO₂ emissions offset" },
          ].map((s) => (
            <div key={s.label}>
              <Counter to={s.to} prefix={s.prefix} suffix={s.suffix} decimals={s.decimals} className="font-playfair text-4xl font-bold text-[#C8832A]" />
              <p className="mt-2 text-sm text-white/70">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ============== TESTIMONIALS ============== */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="Loved by households" title="What Our Customers Say" />
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((t) => (
            <div key={t.id} className="rounded-2xl border border-[#E5E7EB] bg-white p-7 shadow-[0_1px_3px_rgba(26,60,43,0.06)]">
              <Quote className="h-7 w-7 text-[#C8832A]/40" />
              <p className="mt-3 text-sm leading-relaxed text-[#2C2C2A]">&ldquo;{t.quote}&rdquo;</p>
              <div className="mt-5 flex items-center gap-3">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={t.avatar} alt={t.name} className="h-11 w-11 rounded-full object-cover" />
                <div>
                  <p className="text-sm font-semibold text-[#2C2C2A]">{t.name}</p>
                  <p className="text-xs text-[#6B7280]">{t.location}</p>
                </div>
                <Stars rating={t.rating} className="ml-auto" />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ============== FOR FARMERS / ENTERPRISES ============== */}
      <section className="mx-auto max-w-7xl px-4 pb-24 sm:px-6 lg:px-8">
        <div className="grid overflow-hidden rounded-3xl md:grid-cols-2">
          <div className="bg-[#1A3C2B] p-10 sm:p-12">
            <Sprout className="h-9 w-9 text-[#C8832A]" />
            <h3 className="mt-4 font-playfair text-2xl font-bold text-white">For Farmers</h3>
            <p className="mt-2 text-white/75">Reach thousands of local customers, set your own prices and get paid fairly. Free tools for inventory, orders and analytics.</p>
            <Button asChild className="mt-6 bg-white text-[#1A3C2B] hover:bg-white/90"><Link href="/register">Become a seller</Link></Button>
          </div>
          <div className="bg-[#C8832A] p-10 sm:p-12">
            <Building2 className="h-9 w-9 text-white" />
            <h3 className="mt-4 font-playfair text-2xl font-bold text-white">For Enterprises</h3>
            <p className="mt-2 text-white/85">Restaurants, retailers and government buyers — source British produce at scale with full traceability and bulk pricing.</p>
            <Button asChild className="mt-6 bg-[#1A3C2B] text-white hover:bg-[#1A3C2B]/90"><Link href="/register">Talk to us</Link></Button>
          </div>
        </div>
      </section>
    </div>
  )
}

function SectionHeading({
  eyebrow, title, subtitle, align = "center",
}: {
  eyebrow?: string
  title: string
  subtitle?: string
  align?: "center" | "left"
}) {
  return (
    <div className={align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      {eyebrow && (
        <span
          className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C8832A]"
          dangerouslySetInnerHTML={{ __html: eyebrow }}
        />
      )}
      <h2 className="mt-2 font-playfair text-3xl font-bold text-[#2C2C2A] sm:text-4xl">{title}</h2>
      {subtitle && <p className="mt-3 text-[#6B7280]">{subtitle}</p>}
    </div>
  )
}

import Link from "next/link"
import { Search, ShoppingBasket, Truck, Leaf, ShieldCheck, HandCoins, Sprout } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

export const metadata = { title: "How It Works" }

const STEPS = [
  { icon: Search, title: "Discover local farms", desc: "Browse verified British farms and their fresh produce, filtered by what's in season near you." },
  { icon: ShoppingBasket, title: "Fill your basket", desc: "Add produce from one or many farms, build a weekly veg box, or join a harvest pool for wholesale prices." },
  { icon: Truck, title: "Delivered to your door", desc: "Choose a delivery slot. Your order is picked fresh and brought to you — often within 24 hours of harvest." },
  { icon: Leaf, title: "Taste the difference", desc: "Fresher food that lasts longer, lower food miles, and farmers paid fairly. Earn rewards as you shop." },
]

const PROMISES = [
  { icon: ShieldCheck, title: "Escrow protection", desc: "Your payment is only released to the farm once your order is delivered." },
  { icon: Leaf, title: "Carbon-light", desc: "Direct, local delivery means a fraction of the emissions of supermarket supply chains." },
  { icon: HandCoins, title: "Fair to farmers", desc: "Farms keep the lion's share of every sale — no middlemen squeezing margins." },
]

export default function HowItWorksPage() {
  return (
    <div>
      <section className="bg-[#1A3C2B] py-16">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <Badge className="mb-3 bg-[#C8832A] text-white">How It Works</Badge>
          <h1 className="font-playfair text-3xl font-bold text-white sm:text-5xl">From British soil to your table</h1>
          <p className="mx-auto mt-3 max-w-2xl text-white/80">AgroNet cuts out the middlemen, connecting you directly with the farms that grow your food. Here&apos;s how.</p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        {/* Steps */}
        <div className="grid gap-6 md:grid-cols-4">
          {STEPS.map((s, i) => (
            <div key={s.title} className="relative rounded-2xl border border-[#E5E7EB] bg-white p-6">
              <span className="absolute right-4 top-4 font-playfair text-3xl font-bold text-[#1A3C2B]/10">{i + 1}</span>
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#1A3C2B] text-white"><s.icon className="h-6 w-6" /></span>
              <h3 className="mt-4 font-playfair text-lg font-semibold text-[#2C2C2A]">{s.title}</h3>
              <p className="mt-1 text-sm text-[#6B7280]">{s.desc}</p>
            </div>
          ))}
        </div>

        {/* Promises */}
        <div className="mt-16">
          <h2 className="text-center font-playfair text-2xl font-bold text-[#2C2C2A]">Our promise</h2>
          <div className="mt-6 grid gap-6 sm:grid-cols-3">
            {PROMISES.map((p) => (
              <div key={p.title} className="rounded-2xl bg-[#1A3C2B]/[0.04] p-6 text-center">
                <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-[#4A7C59]/12 text-[#4A7C59]"><p.icon className="h-6 w-6" /></span>
                <h3 className="mt-3 font-playfair text-lg font-semibold text-[#2C2C2A]">{p.title}</h3>
                <p className="mt-1 text-sm text-[#6B7280]">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* CTAs */}
        <div className="mt-16 grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl bg-[#1A3C2B] p-8 text-white">
            <h3 className="font-playfair text-2xl font-bold">Ready to shop?</h3>
            <p className="mt-1 text-white/75">Discover fresh produce from farms near you.</p>
            <Button asChild className="mt-4 bg-[#C8832A] hover:bg-[#C8832A]/90"><Link href="/marketplace">Browse marketplace</Link></Button>
          </div>
          <div className="rounded-2xl border-2 border-[#C8832A]/30 bg-[#C8832A]/5 p-8">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#C8832A] text-white"><Sprout className="h-5 w-5" /></span>
            <h3 className="mt-3 font-playfair text-2xl font-bold text-[#2C2C2A]">Are you a farmer?</h3>
            <p className="mt-1 text-[#6B7280]">List your produce, reach new customers and get paid fairly.</p>
            <Button asChild className="mt-4"><Link href="/register">Sell on AgroNet</Link></Button>
          </div>
        </div>
      </div>
    </div>
  )
}

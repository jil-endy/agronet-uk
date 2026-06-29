"use client"
import Link from "next/link"
import { Leaf, Globe, AtSign, MessageCircle, Send, ShieldCheck } from "lucide-react"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

const COLUMNS = [
  {
    title: "About",
    links: [
      { label: "Our Story", href: "/stories" },
      { label: "Farm Stories", href: "/stories" },
      { label: "Sustainability", href: "/impact" },
      { label: "Seasonal Calendar", href: "/seasonal" },
    ],
  },
  {
    title: "Marketplace",
    links: [
      { label: "Shop All", href: "/marketplace" },
      { label: "Flash Sales", href: "/flash-sales" },
      { label: "Harvest Pools", href: "/harvest-pools" },
      { label: "Recipes", href: "/recipes" },
    ],
  },
  {
    title: "For Farmers",
    links: [
      { label: "Sell on AgroNet", href: "/register" },
      { label: "Farmer Dashboard", href: "/dashboard/farmer" },
      { label: "Veg Boxes", href: "/csa" },
      { label: "Messages", href: "/messages" },
    ],
  },
]

export function Footer() {
  return (
    <footer className="bg-[#1A3C2B] text-white">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-10 md:grid-cols-4">
          {/* Brand + Connect */}
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="flex items-center gap-2">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/10">
                <Leaf className="h-5 w-5 text-[#C8832A]" />
              </span>
              <span className="font-playfair text-xl font-bold">AgroNet UK</span>
            </Link>
            <p className="mt-4 max-w-xs text-sm text-white/70">
              The digital marketplace connecting UK farms directly to your table. Fresh, traceable, and fair.
            </p>
            <div className="mt-5 flex gap-3">
              {[Globe, AtSign, MessageCircle, Send].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-[#C8832A]"
                  aria-label="Social link"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {COLUMNS.map((col) => (
            <div key={col.title}>
              <h3 className="font-playfair text-sm font-semibold uppercase tracking-wider text-[#C8832A]">
                {col.title}
              </h3>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link href={link.href} className="text-sm text-white/70 transition-colors hover:text-white">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Newsletter */}
        <div className="mt-12 rounded-2xl bg-white/5 p-6 sm:flex sm:items-center sm:justify-between sm:gap-6">
          <div>
            <h3 className="font-playfair text-lg font-semibold">Stay in season</h3>
            <p className="text-sm text-white/70">Get seasonal recipes, offers and farm stories every week.</p>
          </div>
          <form
            className="mt-4 flex gap-2 sm:mt-0 sm:w-auto"
            onSubmit={(e) => {
              e.preventDefault()
              toast.success("Subscribed! Welcome to the AgroNet community.")
              ;(e.target as HTMLFormElement).reset()
            }}
          >
            <Input
              required
              type="email"
              placeholder="your@email.co.uk"
              className="w-full border-white/20 bg-white/10 text-white placeholder:text-white/50 sm:w-64"
            />
            <Button type="submit" className="bg-[#C8832A] text-white hover:bg-[#C8832A]/90">
              Subscribe
            </Button>
          </form>
        </div>

        {/* Certifications */}
        <div className="mt-10 flex flex-wrap items-center gap-3 border-t border-white/10 pt-8">
          <span className="text-xs uppercase tracking-wider text-white/50">Certified by</span>
          {["Soil Association", "Red Tractor", "LEAF Marque", "Fairtrade", "Carbon Neutral"].map((c) => (
            <span
              key={c}
              className="flex items-center gap-1 rounded-full border border-white/15 px-3 py-1 text-xs text-white/80"
            >
              <ShieldCheck className="h-3 w-3 text-[#C8832A]" /> {c}
            </span>
          ))}
        </div>

        <div className="mt-8 flex flex-col gap-2 text-xs text-white/50 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} AgroNet UK Ltd. Registered in England & Wales.</p>
          <div className="flex gap-4">
            <Link href="/" className="hover:text-white">Privacy</Link>
            <Link href="/" className="hover:text-white">Terms</Link>
            <Link href="/" className="hover:text-white">Cookies</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}

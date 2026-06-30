"use client"
import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Command } from "cmdk"
import {
  Search, Package, Tractor, ShoppingBasket, Heart, Flame, Sprout,
  CalendarDays, ChefHat, LayoutDashboard, ArrowRight, Bell, Gift, BookOpen, LifeBuoy, CalendarRange,
} from "lucide-react"
import { PRODUCTS, FARMS } from "@/lib/mock-data"

const PAGES = [
  { label: "Marketplace", href: "/marketplace", icon: ShoppingBasket },
  { label: "Flash Sales", href: "/flash-sales", icon: Flame },
  { label: "Harvest Pools", href: "/harvest-pools", icon: Sprout },
  { label: "Farm Events", href: "/events", icon: CalendarDays },
  { label: "Recipes", href: "/recipes", icon: ChefHat },
  { label: "In Season", href: "/seasonal", icon: CalendarRange },
  { label: "Farm Stories", href: "/stories", icon: BookOpen },
  { label: "My Wishlist", href: "/wishlist", icon: Heart },
  { label: "My Orders", href: "/orders", icon: Package },
  { label: "Notifications", href: "/notifications", icon: Bell },
  { label: "Refer a Friend", href: "/referral", icon: Gift },
  { label: "How It Works", href: "/how-it-works", icon: BookOpen },
  { label: "Help Centre", href: "/help", icon: LifeBuoy },
  { label: "Dashboard", href: "/dashboard/consumer", icon: LayoutDashboard },
]

export function CommandPalette() {
  const router = useRouter()
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault()
        setOpen((o) => !o)
      }
      if (e.key === "Escape") setOpen(false)
    }
    document.addEventListener("keydown", onKey)
    // Expose a global opener so the navbar button can trigger it too.
    ;(window as unknown as { __openCommand?: () => void }).__openCommand = () => setOpen(true)
    return () => document.removeEventListener("keydown", onKey)
  }, [])

  const go = (href: string) => {
    setOpen(false)
    router.push(href)
  }

  if (!open) return null

  return (
    <div className="fixed inset-0 z-[100] flex items-start justify-center px-4 pt-[12vh]">
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={() => setOpen(false)} />
      <Command
        label="Global search"
        className="relative z-10 w-full max-w-xl overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white shadow-2xl"
        filter={(value, search) => (value.toLowerCase().includes(search.toLowerCase()) ? 1 : 0)}
      >
        <div className="flex items-center gap-2 border-b border-[#E5E7EB] px-4">
          <Search className="h-4 w-4 text-[#9CA3AF]" />
          <Command.Input
            autoFocus
            placeholder="Search products, farms or pages…"
            className="h-12 flex-1 bg-transparent text-sm text-[#2C2C2A] outline-none placeholder:text-[#9CA3AF]"
          />
          <kbd className="rounded border border-[#E5E7EB] bg-[#FAF7F2] px-1.5 py-0.5 text-[10px] font-medium text-[#6B7280]">ESC</kbd>
        </div>

        <Command.List className="max-h-[60vh] overflow-y-auto p-2">
          <Command.Empty className="py-8 text-center text-sm text-[#6B7280]">No results found.</Command.Empty>

          <Command.Group heading="Quick links" className="[&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:text-xs [&_[cmdk-group-heading]]:font-semibold [&_[cmdk-group-heading]]:text-[#6B7280]">
            {PAGES.map((p) => (
              <Command.Item
                key={p.href}
                value={`page ${p.label}`}
                onSelect={() => go(p.href)}
                className="flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-[#2C2C2A] aria-selected:bg-[#1A3C2B]/8"
              >
                <p.icon className="h-4 w-4 text-[#1A3C2B]" /> {p.label}
                <ArrowRight className="ml-auto h-3.5 w-3.5 text-[#9CA3AF]" />
              </Command.Item>
            ))}
          </Command.Group>

          <Command.Group heading="Products" className="[&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:text-xs [&_[cmdk-group-heading]]:font-semibold [&_[cmdk-group-heading]]:text-[#6B7280]">
            {PRODUCTS.map((p) => (
              <Command.Item
                key={p.id}
                value={`product ${p.name} ${p.farm} ${p.category}`}
                onSelect={() => go(`/product/${p.id}`)}
                className="flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2 text-sm text-[#2C2C2A] aria-selected:bg-[#1A3C2B]/8"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={p.image} alt="" className="h-8 w-8 rounded-md object-cover" />
                <div className="min-w-0">
                  <p className="truncate font-medium">{p.name}</p>
                  <p className="truncate text-xs text-[#6B7280]">{p.farm} · £{p.price.toFixed(2)}</p>
                </div>
                <Package className="ml-auto h-3.5 w-3.5 text-[#9CA3AF]" />
              </Command.Item>
            ))}
          </Command.Group>

          <Command.Group heading="Farms" className="[&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:text-xs [&_[cmdk-group-heading]]:font-semibold [&_[cmdk-group-heading]]:text-[#6B7280]">
            {FARMS.map((f) => (
              <Command.Item
                key={f.id}
                value={`farm ${f.name} ${f.location} ${f.type}`}
                onSelect={() => go(`/farms/${f.slug}`)}
                className="flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2 text-sm text-[#2C2C2A] aria-selected:bg-[#1A3C2B]/8"
              >
                <Tractor className="h-4 w-4 text-[#1A3C2B]" />
                <div className="min-w-0">
                  <p className="truncate font-medium">{f.name}</p>
                  <p className="truncate text-xs text-[#6B7280]">{f.location}</p>
                </div>
              </Command.Item>
            ))}
          </Command.Group>
        </Command.List>

        <div className="flex items-center justify-between border-t border-[#E5E7EB] px-4 py-2 text-[11px] text-[#9CA3AF]">
          <span>Search AgroNet UK</span>
          <span className="flex items-center gap-1">Press <kbd className="rounded border border-[#E5E7EB] px-1">⌘</kbd><kbd className="rounded border border-[#E5E7EB] px-1">K</kbd> anytime</span>
        </div>
      </Command>
    </div>
  )
}

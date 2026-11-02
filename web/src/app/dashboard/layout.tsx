"use client"
import { useState } from "react"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import {
  ShoppingBasket, Tractor, User, Package, Settings, LogOut, Menu, X, Leaf, ScanLine, Heart,
  ShieldCheck, MessageSquare, Wallet,
} from "lucide-react"
import { cn } from "@/lib/utils"
import { Avatar } from "@/components/ui/avatar"
import { useAuth, roleLabel } from "@/lib/context/auth-context"

const ROLE_LINKS = [
  { href: "/dashboard/consumer", label: "Consumer", icon: ShoppingBasket },
  { href: "/dashboard/farmer", label: "Farmer", icon: Tractor },
  { href: "/dashboard/admin", label: "Admin", icon: ShieldCheck },
]

const TOOL_LINKS = [
  { href: "/dashboard/farmer/crop-diagnosis", label: "AI Crop Diagnosis", icon: ScanLine },
]

const QUICK_LINKS = [
  { href: "/orders", label: "Orders", icon: Package },
  { href: "/messages", label: "Messages", icon: MessageSquare },
  { href: "/wallet", label: "Wallet", icon: Wallet },
  { href: "/wishlist", label: "Wishlist", icon: Heart },
  { href: "/profile", label: "Profile", icon: User },
  { href: "/marketplace", label: "Shop", icon: Settings },
]

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const router = useRouter()
  const { user, logout } = useAuth()
  const [open, setOpen] = useState(false)

  const SidebarContent = (
    <div className="flex h-full flex-col">
      <div className="p-5">
        <Link href="/" className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#1A3C2B]"><Leaf className="h-4 w-4 text-[#C8832A]" /></span>
          <span className="font-playfair text-lg font-bold text-brand">AgroNet UK</span>
        </Link>
      </div>

      <nav className="flex-1 space-y-1 px-3">
        <p className="px-3 pb-2 pt-2 text-xs font-semibold uppercase tracking-wider text-mut">Dashboards</p>
        {ROLE_LINKS.map((l) => {
          const active = pathname.startsWith(l.href)
          return (
            <Link key={l.href} href={l.href}
              className={cn("flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors",
                active ? "bg-[#1A3C2B] text-white" : "text-fg hover:bg-[#1A3C2B]/5")}>
              <l.icon className="h-4 w-4" /> {l.label}
            </Link>
          )
        })}

        <p className="px-3 pb-2 pt-5 text-xs font-semibold uppercase tracking-wider text-mut">Tools</p>
        {TOOL_LINKS.map((l) => {
          const active = pathname === l.href
          return (
            <Link key={l.href} href={l.href}
              className={cn("flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors",
                active ? "bg-[#1A3C2B] text-white" : "text-fg hover:bg-[#1A3C2B]/5")}>
              <l.icon className="h-4 w-4" /> {l.label}
            </Link>
          )
        })}

        <p className="px-3 pb-2 pt-5 text-xs font-semibold uppercase tracking-wider text-mut">Quick links</p>
        {QUICK_LINKS.map((l) => (
          <Link key={l.href} href={l.href}
            className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-fg transition-colors hover:bg-[#1A3C2B]/5">
            <l.icon className="h-4 w-4" /> {l.label}
          </Link>
        ))}
      </nav>

      {/* User info */}
      <div className="border-t border-line p-4">
        <div className="flex items-center gap-3">
          <Avatar alt={user?.name || "Guest"} className="h-9 w-9" />
          <div className="flex-1">
            <p className="text-sm font-semibold text-fg">{user?.name || "Guest"}</p>
            <p className="text-xs text-mut">{user ? roleLabel(user.role) : "Not signed in"}</p>
          </div>
          <button onClick={() => { logout(); router.push("/login") }} className="text-mut hover:text-brand" aria-label="Logout"><LogOut className="h-4 w-4" /></button>
        </div>
      </div>
    </div>
  )

  return (
    <div className="flex min-h-[calc(100vh-4rem)] bg-appbg">
      {/* Desktop sidebar */}
      <aside className="hidden w-64 shrink-0 border-r border-line bg-surface lg:block">
        <div className="sticky top-16 h-[calc(100vh-4rem)]">{SidebarContent}</div>
      </aside>

      {/* Mobile sidebar */}
      {open && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div className="absolute inset-0 bg-black/40" onClick={() => setOpen(false)} />
          <aside className="absolute left-0 top-0 h-full w-64 bg-surface">
            <button onClick={() => setOpen(false)} className="absolute right-3 top-3 text-mut"><X className="h-5 w-5" /></button>
            {SidebarContent}
          </aside>
        </div>
      )}

      {/* Main */}
      <div className="flex-1">
        <div className="flex items-center gap-3 border-b border-line bg-surface px-4 py-3 lg:hidden">
          <button onClick={() => setOpen(true)} className="text-fg"><Menu className="h-5 w-5" /></button>
          <span className="font-playfair font-semibold text-brand">Dashboard</span>
        </div>
        <div className="p-4 sm:p-6 lg:p-8">{children}</div>
      </div>
    </div>
  )
}

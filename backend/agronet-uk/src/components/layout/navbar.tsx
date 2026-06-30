"use client"
import { useEffect, useState } from "react"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import {
  Leaf, ShoppingCart, Menu, X, User, LogIn, UserPlus, LayoutDashboard,
  Bell, Heart, LogOut, Package, Search, MessageSquare, Wallet, Trophy, Award, Gift, Truck,
} from "lucide-react"
import { cn } from "@/lib/utils"
import { useCart } from "@/lib/context/cart-context"
import { useAuth, dashboardPath, roleLabel } from "@/lib/context/auth-context"
import { useData } from "@/lib/context/data-context"
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu"

const NAV_LINKS = [
  { label: "Marketplace", href: "/marketplace" },
  { label: "Veg Boxes", href: "/csa" },
  { label: "In Season", href: "/seasonal" },
  { label: "Farms", href: "/farms" },
  { label: "Stories", href: "/stories" },
]

export function Navbar() {
  const pathname = usePathname()
  const router = useRouter()
  const { getCartItemCount } = useCart()
  const { user, isAuthenticated, logout } = useAuth()
  const { notifications, unreadCount, markAllRead, wishlist } = useData()
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const count = getCartItemCount()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => setMobileOpen(false), [pathname])

  const handleLogout = () => {
    logout()
    router.push("/")
  }

  return (
    <header
      className={cn(
        "sticky top-0 z-40 w-full transition-all duration-300",
        scrolled
          ? "border-b border-[#E5E7EB] bg-[#FAF7F2]/85 backdrop-blur-md shadow-sm"
          : "bg-[#FAF7F2]"
      )}
    >
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#1A3C2B]">
            <Leaf className="h-5 w-5 text-[#C8832A]" />
          </span>
          <span className="font-playfair text-xl font-bold tracking-tight text-[#1A3C2B]">
            AgroNet <span className="text-[#C8832A]">UK</span>
          </span>
        </Link>

        {/* Desktop nav */}
        <ul className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((link) => {
            const active = pathname === link.href
            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={cn(
                    "rounded-lg px-3.5 py-2 text-sm font-medium transition-colors",
                    active ? "text-[#1A3C2B]" : "text-[#2C2C2A]/80 hover:text-[#1A3C2B] hover:bg-[#1A3C2B]/5"
                  )}
                >
                  {link.label}
                </Link>
              </li>
            )
          })}
        </ul>

        {/* Right actions */}
        <div className="flex items-center gap-1.5">
          {/* Global search (⌘K) */}
          <button
            onClick={() => (window as unknown as { __openCommand?: () => void }).__openCommand?.()}
            className="hidden items-center gap-2 rounded-lg border border-[#E5E7EB] bg-white/60 px-3 py-2 text-sm text-[#6B7280] hover:border-[#1A3C2B]/30 lg:flex"
            aria-label="Search"
          >
            <Search className="h-4 w-4" />
            <span>Search…</span>
            <kbd className="rounded border border-[#E5E7EB] bg-[#FAF7F2] px-1.5 py-0.5 text-[10px] font-medium">⌘K</kbd>
          </button>
          <button
            onClick={() => (window as unknown as { __openCommand?: () => void }).__openCommand?.()}
            className="flex h-10 w-10 items-center justify-center rounded-lg text-[#2C2C2A] hover:bg-[#1A3C2B]/5 lg:hidden"
            aria-label="Search"
          >
            <Search className="h-5 w-5" />
          </button>

          {/* Wishlist */}
          <Link
            href="/wishlist"
            className="relative hidden h-10 w-10 items-center justify-center rounded-lg text-[#2C2C2A] hover:bg-[#1A3C2B]/5 sm:flex"
            aria-label="Wishlist"
          >
            <Heart className="h-5 w-5" />
            {wishlist.length > 0 && (
              <span className="absolute -right-0.5 -top-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#C8832A] px-1 text-[11px] font-bold text-white">
                {wishlist.length}
              </span>
            )}
          </Link>

          {/* Notifications */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button
                className="relative flex h-10 w-10 items-center justify-center rounded-lg text-[#2C2C2A] hover:bg-[#1A3C2B]/5"
                aria-label="Notifications"
                onClick={() => { if (unreadCount > 0) setTimeout(markAllRead, 1200) }}
              >
                <Bell className="h-5 w-5" />
                {unreadCount > 0 && (
                  <span className="absolute -right-0.5 -top-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#C0392B] px-1 text-[11px] font-bold text-white">
                    {unreadCount}
                  </span>
                )}
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-80">
              <div className="flex items-center justify-between px-1 py-1">
                <DropdownMenuLabel className="px-1">Notifications</DropdownMenuLabel>
                {unreadCount > 0 && (
                  <button onClick={markAllRead} className="text-xs font-medium text-[#1A3C2B] hover:underline">Mark all read</button>
                )}
              </div>
              <DropdownMenuSeparator />
              {notifications.length === 0 ? (
                <p className="px-3 py-6 text-center text-sm text-[#6B7280]">No notifications yet.</p>
              ) : (
                <div className="max-h-80 overflow-y-auto">
                  {notifications.slice(0, 8).map((n) => (
                    <div key={n.id} className={cn("flex gap-2.5 px-3 py-2.5", !n.read && "bg-[#1A3C2B]/[0.04]")}>
                      <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#1A3C2B]/8 text-[#1A3C2B]">
                        <Package className="h-3.5 w-3.5" />
                      </span>
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-[#2C2C2A]">{n.title}</p>
                        <p className="truncate text-xs text-[#6B7280]">{n.message}</p>
                        <p className="mt-0.5 text-[10px] text-[#9CA3AF]">{n.date}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
              <DropdownMenuSeparator />
              <DropdownMenuItem asChild>
                <Link href="/notifications" className="justify-center text-sm font-medium text-[#1A3C2B]">View all notifications</Link>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          {/* Cart */}
          <Link
            href="/cart"
            className="relative flex h-10 w-10 items-center justify-center rounded-lg text-[#2C2C2A] hover:bg-[#1A3C2B]/5"
            aria-label="Basket"
          >
            <ShoppingCart className="h-5 w-5" />
            {count > 0 && (
              <span className="absolute -right-0.5 -top-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#C8832A] px-1 text-[11px] font-bold text-white">
                {count}
              </span>
            )}
          </Link>

          {/* Account */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button
                className="flex h-10 items-center gap-2 rounded-lg px-2 text-[#2C2C2A] hover:bg-[#1A3C2B]/5"
                aria-label="Account"
              >
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#1A3C2B] text-xs font-bold text-white">
                  {isAuthenticated ? user!.name.charAt(0).toUpperCase() : <User className="h-4 w-4" />}
                </span>
                {isAuthenticated && (
                  <span className="hidden text-sm font-medium lg:block">{user!.name.split(" ")[0]}</span>
                )}
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56">
              {isAuthenticated ? (
                <>
                  <DropdownMenuLabel>
                    <p className="font-semibold">{user!.name}</p>
                    <p className="text-xs font-normal text-[#6B7280]">{roleLabel(user!.role)}</p>
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem asChild>
                    <Link href={dashboardPath(user!.role)} className="flex items-center gap-2">
                      <LayoutDashboard className="h-4 w-4" /> Dashboard
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/orders" className="flex items-center gap-2">
                      <Package className="h-4 w-4" /> My Orders
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/wishlist" className="flex items-center gap-2">
                      <Heart className="h-4 w-4" /> Wishlist
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/messages" className="flex items-center gap-2">
                      <MessageSquare className="h-4 w-4" /> Messages
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/wallet" className="flex items-center gap-2">
                      <Wallet className="h-4 w-4" /> Wallet
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/delivery" className="flex items-center gap-2">
                      <Truck className="h-4 w-4" /> Delivery schedule
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/gift" className="flex items-center gap-2">
                      <Gift className="h-4 w-4" /> Gift a box
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/rewards" className="flex items-center gap-2">
                      <Award className="h-4 w-4" /> Rewards
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/referral" className="flex items-center gap-2">
                      <Gift className="h-4 w-4" /> Refer a friend
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/achievements" className="flex items-center gap-2">
                      <Trophy className="h-4 w-4" /> Achievements
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/impact" className="flex items-center gap-2">
                      <Leaf className="h-4 w-4" /> My Impact
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/profile" className="flex items-center gap-2">
                      <User className="h-4 w-4" /> Profile
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={handleLogout} className="flex items-center gap-2 text-[#C0392B]">
                    <LogOut className="h-4 w-4" /> Log out
                  </DropdownMenuItem>
                </>
              ) : (
                <>
                  <DropdownMenuLabel>My Account</DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem asChild>
                    <Link href="/login" className="flex items-center gap-2">
                      <LogIn className="h-4 w-4" /> Login
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/register" className="flex items-center gap-2">
                      <UserPlus className="h-4 w-4" /> Register
                    </Link>
                  </DropdownMenuItem>
                </>
              )}
            </DropdownMenuContent>
          </DropdownMenu>

          <button
            className="flex h-10 w-10 items-center justify-center rounded-lg text-[#2C2C2A] hover:bg-[#1A3C2B]/5 md:hidden"
            onClick={() => setMobileOpen((o) => !o)}
            aria-label="Menu"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="border-t border-[#E5E7EB] bg-[#FAF7F2] md:hidden">
          <ul className="space-y-1 px-4 py-3">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={cn(
                    "block rounded-lg px-3 py-2.5 text-base font-medium",
                    pathname === link.href ? "bg-[#1A3C2B]/5 text-[#1A3C2B]" : "text-[#2C2C2A]"
                  )}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  )
}

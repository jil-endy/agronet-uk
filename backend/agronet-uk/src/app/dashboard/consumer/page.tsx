"use client"
import { useState } from "react"
import Link from "next/link"
import {
  Wallet, Package, Award, Leaf, Copy, Sprout, Bell, Heart, BookOpen, Repeat,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
import { StatusPill } from "@/app/orders/page"
import { RECIPES, PRODUCTS, LOYALTY_TIERS } from "@/lib/mock-data"
import { useAuth } from "@/lib/context/auth-context"
import { useData } from "@/lib/context/data-context"
import { toast } from "sonner"

const BADGES = [
  { name: "First Order", emoji: "🎉", earned: true },
  { name: "10 Orders", emoji: "📦", earned: true },
  { name: "Organic Lover", emoji: "🌿", earned: true },
  { name: "Zero Waste", emoji: "♻️", earned: false },
  { name: "Local Hero", emoji: "🏆", earned: false },
]

export default function ConsumerDashboard() {
  const { user } = useAuth()
  const { allOrders, wishlist, rewards, savedRecipes } = useData()
  const orders = allOrders
  const firstName = user?.name?.split(" ")[0] || "there"
  const totalSpent = orders.reduce((sum, o) => sum + o.total, 0)
  const POINTS = rewards.points
  const currentTier = LOYALTY_TIERS.slice().reverse().find((t) => POINTS >= t.min) ?? LOYALTY_TIERS[0]
  const nextTier = LOYALTY_TIERS.find((t) => t.min > POINTS)
  const tierProgress = nextTier ? ((POINTS - currentTier.min) / (nextTier.min - currentTier.min)) * 100 : 100

  return (
    <div className="mx-auto max-w-5xl">
      <h1 className="mb-1 font-playfair text-3xl font-bold text-[#2C2C2A]">Welcome back, {firstName}</h1>
      <p className="mb-6 text-[#6B7280]">Here&apos;s what&apos;s happening with your account.</p>

      <Tabs defaultValue="overview">
        <TabsList className="w-full overflow-x-auto">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="orders">Orders</TabsTrigger>
          <TabsTrigger value="subscriptions">Subscriptions</TabsTrigger>
          <TabsTrigger value="wishlist">Wishlist</TabsTrigger>
          <TabsTrigger value="recipes">Recipes</TabsTrigger>
          <TabsTrigger value="rewards">Rewards</TabsTrigger>
        </TabsList>

        {/* OVERVIEW */}
        <TabsContent value="overview" className="space-y-6">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <StatCard icon={Wallet} label="Total spent" value={`£${totalSpent.toFixed(2)}`} />
            <StatCard icon={Package} label="Orders" value={String(orders.length)} />
            <StatCard icon={Award} label="Loyalty points" value={POINTS.toLocaleString()} />
            <StatCard icon={Leaf} label="CO₂ saved" value={`${rewards.co2SavedKg} kg`} accent />
          </div>

          <div className="rounded-2xl border border-[#E5E7EB] bg-white p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-[#6B7280]">Current tier</p>
                <p className="font-playfair text-2xl font-bold text-[#1A3C2B]">{currentTier.name}</p>
              </div>
              <Badge className="bg-[#C8832A] text-white">{POINTS.toLocaleString()} pts</Badge>
            </div>
            {nextTier && (
              <div className="mt-4">
                <div className="mb-1 flex justify-between text-xs text-[#6B7280]">
                  <span>{currentTier.name}</span>
                  <span>{nextTier.min - POINTS} pts to {nextTier.name}</span>
                </div>
                <Progress value={tierProgress} indicatorClassName="bg-[#C8832A]" />
              </div>
            )}
            <div className="mt-4 flex flex-wrap gap-2">
              {BADGES.filter((b) => b.earned).map((b) => (
                <span key={b.name} className="rounded-full bg-[#1A3C2B]/6 px-3 py-1 text-xs text-[#1A3C2B]">{b.emoji} {b.name}</span>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-[#E5E7EB] bg-white p-6">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="font-playfair text-lg font-semibold text-[#2C2C2A]">Recent orders</h2>
              <Button asChild variant="link" className="text-[#1A3C2B]"><Link href="/orders">View all</Link></Button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead><tr className="border-b border-[#E5E7EB] text-left text-xs text-[#6B7280]">
                  <th className="pb-2">Order</th><th className="pb-2">Date</th><th className="pb-2">Total</th><th className="pb-2">Status</th>
                </tr></thead>
                <tbody>
                  {orders.slice(0, 4).map((o) => (
                    <tr key={o.id} className="border-b border-[#E5E7EB] last:border-0">
                      <td className="py-3 font-medium text-[#2C2C2A]">{o.ref}</td>
                      <td className="py-3 text-[#6B7280]">{o.date}</td>
                      <td className="py-3 font-semibold text-[#1A3C2B]">£{o.total.toFixed(2)}</td>
                      <td className="py-3"><StatusPill status={o.status} /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            <div className="rounded-2xl border border-[#E5E7EB] bg-white p-6">
              <h2 className="flex items-center gap-2 font-playfair text-lg font-semibold text-[#2C2C2A]"><Repeat className="h-5 w-5 text-[#C8832A]" /> Active subscriptions</h2>
              <div className="mt-4 flex items-center gap-3 rounded-xl bg-[#1A3C2B]/5 p-4">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#1A3C2B] text-2xl">🥬</span>
                <div className="flex-1">
                  <p className="text-sm font-semibold text-[#2C2C2A]">Weekly Veg Box · Medium</p>
                  <p className="text-xs text-[#6B7280]">Next delivery: Mon 30 Jun · £18.50</p>
                </div>
                <Badge className="bg-[#4A7C59] text-white">Active</Badge>
              </div>
            </div>
            <div className="rounded-2xl border border-[#C8832A]/30 bg-[#C8832A]/5 p-6">
              <h2 className="flex items-center gap-2 font-playfair text-lg font-semibold text-[#2C2C2A]"><Bell className="h-5 w-5 text-[#C8832A]" /> Seasonal alert</h2>
              <p className="mt-3 text-sm text-[#2C2C2A]">🍓 Strawberries from Highland Croft are back in season! Order now for peak sweetness.</p>
              <Button asChild size="sm" className="mt-4 bg-[#C8832A] hover:bg-[#C8832A]/90"><Link href="/product/1">Shop strawberries</Link></Button>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="orders"><OrdersList /></TabsContent>

        <TabsContent value="subscriptions">
          <div className="rounded-2xl border border-[#E5E7EB] bg-white p-6">
            <h2 className="font-playfair text-lg font-semibold text-[#2C2C2A]">Your subscriptions</h2>
            <div className="mt-4 flex items-center gap-3 rounded-xl bg-[#1A3C2B]/5 p-4">
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#1A3C2B] text-2xl">🥬</span>
              <div className="flex-1">
                <p className="text-sm font-semibold text-[#2C2C2A]">Weekly Veg Box · Medium</p>
                <p className="text-xs text-[#6B7280]">£18.50 / week · Next: Mon 30 Jun</p>
              </div>
              <Button asChild variant="outline" size="sm"><Link href="/csa">Manage</Link></Button>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="wishlist">
          {wishlist.length === 0 ? (
            <div className="flex flex-col items-center rounded-2xl border border-dashed border-[#E5E7EB] bg-white py-14 text-center">
              <Heart className="h-9 w-9 text-[#1A3C2B]/30" />
              <p className="mt-3 text-[#6B7280]">No saved items yet. Tap the heart on any product to save it.</p>
              <Button asChild className="mt-4"><Link href="/marketplace">Browse Marketplace</Link></Button>
            </div>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {PRODUCTS.filter((p) => wishlist.includes(p.id)).map((p) => (
                <div key={p.id} className="flex items-center gap-3 rounded-2xl border border-[#E5E7EB] bg-white p-4">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={p.image} alt={p.name} className="h-16 w-16 rounded-xl object-cover" />
                  <div className="flex-1">
                    <Link href={`/product/${p.id}`} className="text-sm font-semibold text-[#2C2C2A]">{p.name}</Link>
                    <p className="text-xs text-[#6B7280]">{p.farm}</p>
                    <p className="text-sm font-bold text-[#1A3C2B]">£{p.price.toFixed(2)}</p>
                  </div>
                  <Heart className="h-5 w-5 fill-[#C8832A] text-[#C8832A]" />
                </div>
              ))}
            </div>
          )}
        </TabsContent>

        <TabsContent value="recipes">
          {savedRecipes.length === 0 ? (
            <div className="flex flex-col items-center rounded-2xl border border-dashed border-[#E5E7EB] bg-white py-14 text-center">
              <BookOpen className="h-9 w-9 text-[#1A3C2B]/30" />
              <p className="mt-3 text-[#6B7280]">No saved recipes yet. Bookmark recipes to find them here.</p>
              <Button asChild className="mt-4"><Link href="/recipes">Browse recipes</Link></Button>
            </div>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {RECIPES.filter((r) => savedRecipes.includes(r.id)).map((r) => (
                <Link key={r.id} href="/recipes" className="overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white transition-shadow hover:shadow-md">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={r.image} alt={r.title} className="aspect-[16/9] w-full object-cover" />
                  <div className="p-4">
                    <p className="flex items-center gap-1 text-xs text-[#6B7280]"><BookOpen className="h-3 w-3" />by {r.farm}</p>
                    <h3 className="mt-1 font-playfair font-semibold text-[#2C2C2A]">{r.title}</h3>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </TabsContent>

        <TabsContent value="rewards" className="space-y-6">
          <div className="rounded-2xl bg-[#1A3C2B] p-6 text-white">
            <p className="text-sm text-white/70">Points balance</p>
            <p className="font-playfair text-4xl font-bold text-[#C8832A]">{POINTS.toLocaleString()}</p>
            <p className="mt-1 text-sm text-white/70">{currentTier.name} tier · {currentTier.perk}</p>
          </div>

          <div className="rounded-2xl border border-[#E5E7EB] bg-white p-6">
            <h2 className="font-playfair text-lg font-semibold text-[#2C2C2A]">Tier benefits</h2>
            <div className="mt-4 space-y-2">
              {LOYALTY_TIERS.map((t) => (
                <div key={t.name} className={`flex items-center justify-between rounded-xl p-3 ${t.name === currentTier.name ? "bg-[#1A3C2B]/8" : ""}`}>
                  <div className="flex items-center gap-2"><Sprout className="h-4 w-4 text-[#4A7C59]" /><span className="text-sm font-semibold text-[#2C2C2A]">{t.name}</span></div>
                  <span className="text-sm text-[#6B7280]">{t.perk}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-[#E5E7EB] bg-white p-6">
            <h2 className="font-playfair text-lg font-semibold text-[#2C2C2A]">Refer a friend</h2>
            <p className="text-sm text-[#6B7280]">Give £10, get £10 when they place their first order.</p>
            <div className="mt-3 flex gap-2">
              <code className="flex flex-1 items-center rounded-lg border border-[#E5E7EB] bg-[#FAF7F2] px-4 py-2.5 font-mono text-sm text-[#1A3C2B]">ALEX-FRESH-2026</code>
              <Button onClick={() => { navigator.clipboard?.writeText("ALEX-FRESH-2026"); toast.success("Referral code copied!") }}><Copy className="h-4 w-4" /> Copy</Button>
            </div>
          </div>

          <div className="rounded-2xl border border-[#E5E7EB] bg-white p-6">
            <h2 className="font-playfair text-lg font-semibold text-[#2C2C2A]">Badges</h2>
            <div className="mt-4 grid grid-cols-3 gap-3 sm:grid-cols-5">
              {BADGES.map((b) => (
                <div key={b.name} className={`flex flex-col items-center rounded-xl border p-4 text-center ${b.earned ? "border-[#C8832A]/40 bg-[#C8832A]/5" : "border-[#E5E7EB] opacity-50"}`}>
                  <span className="text-2xl">{b.emoji}</span>
                  <span className="mt-1 text-xs font-medium text-[#2C2C2A]">{b.name}</span>
                </div>
              ))}
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}

function StatCard({ icon: Icon, label, value, accent }: { icon: typeof Wallet; label: string; value: string; accent?: boolean }) {
  return (
    <div className="rounded-2xl border border-[#E5E7EB] bg-white p-5">
      <span className={`flex h-10 w-10 items-center justify-center rounded-xl ${accent ? "bg-[#4A7C59]/12 text-[#4A7C59]" : "bg-[#1A3C2B]/8 text-[#1A3C2B]"}`}><Icon className="h-5 w-5" /></span>
      <p className="mt-3 font-playfair text-2xl font-bold text-[#2C2C2A]">{value}</p>
      <p className="text-xs text-[#6B7280]">{label}</p>
    </div>
  )
}

function OrdersList() {
  const { allOrders } = useData()
  const [filter, setFilter] = useState("All")
  const filters = ["All", "Pending", "Confirmed", "Dispatched", "Delivered", "Cancelled"]
  const list = filter === "All" ? allOrders : allOrders.filter((o) => o.status === filter)
  return (
    <div>
      <div className="mb-4 flex flex-wrap gap-2">
        {filters.map((f) => (
          <button key={f} onClick={() => setFilter(f)}
            className={`rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors ${filter === f ? "bg-[#1A3C2B] text-white" : "border border-[#E5E7EB] bg-white text-[#2C2C2A]"}`}>{f}</button>
        ))}
      </div>
      <div className="space-y-3">
        {list.map((o) => (
          <div key={o.id} className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#E5E7EB] bg-white p-4">
            <div>
              <div className="flex items-center gap-2"><span className="font-semibold text-[#2C2C2A]">{o.ref}</span><StatusPill status={o.status} /></div>
              <p className="text-xs text-[#6B7280]">{o.date} · {o.items.length} items · {o.farm}</p>
            </div>
            <div className="flex items-center gap-4">
              <span className="font-bold text-[#1A3C2B]">£{o.total.toFixed(2)}</span>
              <Button asChild variant="outline" size="sm"><Link href="/orders">Details</Link></Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

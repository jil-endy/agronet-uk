"use client"
import Link from "next/link"
import { Trophy, Lock, Sparkles } from "lucide-react"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { useData } from "@/lib/context/data-context"
import { LOYALTY_TIERS } from "@/lib/mock-data"

export default function AchievementsPage() {
  const { allOrders, wishlist, follows, reviews, joinedPools, csaSubscriptions, rewards } = useData()
  const totalSpent = allOrders.reduce((s, o) => s + o.total, 0)

  const badges = [
    { id: "first", name: "First Harvest", emoji: "🌱", desc: "Place your first order", current: allOrders.length, target: 1 },
    { id: "regular", name: "Regular", emoji: "📦", desc: "Place 5 orders", current: allOrders.length, target: 5 },
    { id: "spender", name: "Big Basket", emoji: "💷", desc: "Spend £100 with farms", current: Math.round(totalSpent), target: 100 },
    { id: "wish", name: "Wishlister", emoji: "❤️", desc: "Save 3 products", current: wishlist.length, target: 3 },
    { id: "follow", name: "Farm Friend", emoji: "🤝", desc: "Follow a farm", current: follows.length, target: 1 },
    { id: "review", name: "Critic", emoji: "✍️", desc: "Write a review", current: reviews.length, target: 1 },
    { id: "pool", name: "Pool Party", emoji: "🧺", desc: "Join a harvest pool", current: joinedPools.length, target: 1 },
    { id: "box", name: "Box Fresh", emoji: "🥬", desc: "Start a veg box", current: csaSubscriptions.length, target: 1 },
    { id: "climate", name: "Climate Hero", emoji: "🌍", desc: "Save 50kg of CO₂", current: Math.round(rewards.co2SavedKg), target: 50 },
    { id: "points", name: "Point Collector", emoji: "⭐", desc: "Earn 2,000 points", current: rewards.points, target: 2000 },
  ]

  const unlocked = badges.filter((b) => b.current >= b.target).length
  const completion = Math.round((unlocked / badges.length) * 100)
  const tier = LOYALTY_TIERS.slice().reverse().find((t) => rewards.points >= t.min) ?? LOYALTY_TIERS[0]

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8 flex items-center gap-3">
        <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#C8832A]/15 text-[#C8832A]"><Trophy className="h-6 w-6" /></span>
        <div>
          <h1 className="font-playfair text-3xl font-bold text-[#2C2C2A]">Achievements</h1>
          <p className="text-[#6B7280]">Unlock badges as you shop, save and support British farms.</p>
        </div>
      </div>

      {/* Summary */}
      <div className="mb-8 grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl bg-[#1A3C2B] p-5 text-white sm:col-span-2">
          <div className="flex items-center justify-between">
            <p className="text-sm text-white/70">Badges unlocked</p>
            <Badge className="bg-[#C8832A] text-white"><Sparkles className="mr-1 h-3 w-3" />{tier.name} tier</Badge>
          </div>
          <p className="mt-1 font-playfair text-4xl font-bold">{unlocked}<span className="text-2xl text-white/50">/{badges.length}</span></p>
          <Progress value={completion} className="mt-3 bg-white/15" indicatorClassName="bg-[#C8832A]" />
          <p className="mt-2 text-xs text-white/60">{completion}% complete — keep going to unlock them all!</p>
        </div>
        <div className="rounded-2xl border border-[#E5E7EB] bg-white p-5 text-center">
          <p className="text-sm text-[#6B7280]">Loyalty points</p>
          <p className="font-playfair text-4xl font-bold text-[#1A3C2B]">{rewards.points.toLocaleString()}</p>
          <Button asChild variant="outline" size="sm" className="mt-3"><Link href="/impact">View impact</Link></Button>
        </div>
      </div>

      {/* Badge grid */}
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
        {badges.map((b) => {
          const done = b.current >= b.target
          const pct = Math.min(100, (b.current / b.target) * 100)
          return (
            <div key={b.id} className={`relative overflow-hidden rounded-2xl border p-4 text-center transition-all ${done ? "border-[#C8832A]/40 bg-[#C8832A]/5" : "border-[#E5E7EB] bg-white"}`}>
              <div className={`mx-auto flex h-14 w-14 items-center justify-center rounded-full text-3xl ${done ? "bg-[#C8832A]/15" : "bg-[#1A3C2B]/5 grayscale"}`}>
                {done ? b.emoji : <Lock className="h-5 w-5 text-[#9CA3AF]" />}
              </div>
              <p className="mt-2 text-sm font-semibold text-[#2C2C2A]">{b.name}</p>
              <p className="mt-0.5 text-[11px] text-[#6B7280]">{b.desc}</p>
              {done ? (
                <Badge className="mt-2 bg-[#4A7C59] text-white">Unlocked</Badge>
              ) : (
                <div className="mt-2">
                  <Progress value={pct} className="h-1.5" indicatorClassName="bg-[#C8832A]" />
                  <p className="mt-1 text-[10px] text-[#9CA3AF]">{Math.min(b.current, b.target)}/{b.target}</p>
                </div>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}

"use client"
import Link from "next/link"
import { Gift, Truck, Percent, TreePine, Sparkles, Crown, Award } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { useData } from "@/lib/context/data-context"
import { LOYALTY_TIERS } from "@/lib/mock-data"
import { toast } from "sonner"

const REWARDS = [
  { id: "delivery", name: "Free Delivery", desc: "Free delivery on your next order", cost: 300, icon: Truck },
  { id: "fiver", name: "£5 Off", desc: "£5 credit toward any order", cost: 500, icon: Percent },
  { id: "tree", name: "Plant a Tree", desc: "We plant a tree in a UK woodland", cost: 400, icon: TreePine },
  { id: "tenner", name: "£10 Off", desc: "£10 credit toward any order", cost: 950, icon: Gift },
  { id: "box", name: "Surprise Veg Box", desc: "A free medium seasonal box", cost: 1800, icon: Sparkles },
  { id: "vip", name: "VIP Early Access", desc: "Shop new drops 24h early for a month", cost: 1200, icon: Crown },
]

export default function RewardsPage() {
  const { rewards, redeemPoints, addNotification } = useData()
  const points = rewards.points
  const tier = LOYALTY_TIERS.slice().reverse().find((t) => points >= t.min) ?? LOYALTY_TIERS[0]
  const nextTier = LOYALTY_TIERS.find((t) => t.min > points)
  const tierPct = nextTier ? ((points - tier.min) / (nextTier.min - tier.min)) * 100 : 100

  const redeem = (r: (typeof REWARDS)[number]) => {
    if (redeemPoints(r.cost)) {
      addNotification({ type: "system", title: "Reward redeemed", message: `You redeemed "${r.name}" for ${r.cost} points.` })
      toast.success(`Redeemed ${r.name}! 🎉`)
    } else {
      toast.error(`You need ${(r.cost - points).toLocaleString()} more points`)
    }
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8 flex items-center gap-3">
        <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#C8832A]/15 text-[#C8832A]"><Award className="h-6 w-6" /></span>
        <div>
          <h1 className="font-playfair text-3xl font-bold text-[#2C2C2A]">Rewards</h1>
          <p className="text-[#6B7280]">Turn your loyalty points into perks.</p>
        </div>
      </div>

      {/* Balance + tier */}
      <div className="mb-8 grid gap-4 sm:grid-cols-[1fr_1.4fr]">
        <div className="rounded-2xl bg-[#1A3C2B] p-6 text-white">
          <p className="text-sm text-white/70">Points balance</p>
          <p className="font-playfair text-5xl font-bold text-[#C8832A]">{points.toLocaleString()}</p>
          <Badge className="mt-2 bg-white/15 text-white">{tier.name} tier · {tier.perk}</Badge>
        </div>
        <div className="rounded-2xl border border-[#E5E7EB] bg-white p-6">
          <div className="flex items-center justify-between">
            <p className="font-semibold text-[#2C2C2A]">Progress to {nextTier?.name ?? "max tier"}</p>
            <span className="text-sm text-[#6B7280]">{nextTier ? `${(nextTier.min - points).toLocaleString()} pts to go` : "Top tier reached 🎉"}</span>
          </div>
          <Progress value={tierPct} className="mt-3" indicatorClassName="bg-[#C8832A]" />
          <div className="mt-4 grid grid-cols-4 gap-2">
            {LOYALTY_TIERS.map((t) => (
              <div key={t.name} className={`rounded-lg p-2 text-center text-xs ${points >= t.min ? "bg-[#1A3C2B]/8 font-semibold text-[#1A3C2B]" : "text-[#9CA3AF]"}`}>{t.name}</div>
            ))}
          </div>
        </div>
      </div>

      {/* Catalog */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {REWARDS.map((r) => {
          const affordable = points >= r.cost
          return (
            <div key={r.id} className="flex flex-col rounded-2xl border border-[#E5E7EB] bg-white p-5">
              <span className={`flex h-12 w-12 items-center justify-center rounded-xl ${affordable ? "bg-[#4A7C59]/12 text-[#4A7C59]" : "bg-[#1A3C2B]/5 text-[#9CA3AF]"}`}><r.icon className="h-6 w-6" /></span>
              <h3 className="mt-3 font-playfair text-lg font-semibold text-[#2C2C2A]">{r.name}</h3>
              <p className="mt-0.5 flex-1 text-sm text-[#6B7280]">{r.desc}</p>
              <div className="mt-4 flex items-center justify-between">
                <span className="font-bold text-[#1A3C2B]">{r.cost.toLocaleString()} pts</span>
                <Button size="sm" disabled={!affordable} onClick={() => redeem(r)}>{affordable ? "Redeem" : "Locked"}</Button>
              </div>
            </div>
          )
        })}
      </div>

      <p className="mt-8 text-center text-sm text-[#6B7280]">Earn 10 points for every £1 you spend. <Link href="/marketplace" className="font-semibold text-[#1A3C2B] hover:underline">Start shopping</Link></p>
    </div>
  )
}

"use client"
import Link from "next/link"
import { Leaf, Recycle, TreePine, Truck, Droplets, Award, TrendingUp } from "lucide-react"
import {
  AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, RadialBarChart, RadialBar, PolarAngleAxis,
} from "recharts"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { useData } from "@/lib/context/data-context"

const MONTHLY = [
  { m: "Jan", co2: 3.2 }, { m: "Feb", co2: 4.1 }, { m: "Mar", co2: 5.6 },
  { m: "Apr", co2: 6.8 }, { m: "May", co2: 8.9 }, { m: "Jun", co2: 11.4 },
]

export default function ImpactPage() {
  const { rewards } = useData()
  const trees = Math.max(1, Math.round(rewards.co2SavedKg / 21))
  const miles = Math.round(rewards.co2SavedKg * 2.6)
  const water = Math.round(rewards.foodRescuedKg * 50)

  const nextMilestone = 100
  const milestonePct = Math.min(100, (rewards.co2SavedKg / nextMilestone) * 100)

  const radial = [{ name: "co2", value: milestonePct, fill: "#4A7C59" }]

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden bg-[#1A3C2B] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="inline-flex items-center gap-1 rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-[#C8832A]"><Leaf className="h-3 w-3" />Your sustainability impact</span>
          <h1 className="mt-3 font-playfair text-4xl font-bold text-white sm:text-5xl">Every order grows a greener Britain</h1>
          <p className="mt-3 max-w-2xl text-white/80">Buying direct from local farms cuts food miles, slashes packaging and rescues surplus harvest. Here&apos;s the difference you&apos;ve made.</p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        {/* Headline stats */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <ImpactStat icon={Leaf} value={`${rewards.co2SavedKg} kg`} label="CO₂ emissions saved" tint="#4A7C59" />
          <ImpactStat icon={Recycle} value={`${rewards.foodRescuedKg} kg`} label="Food waste rescued" tint="#C8832A" />
          <ImpactStat icon={TreePine} value={`${trees}`} label="Trees-worth of CO₂" tint="#1A3C2B" />
          <ImpactStat icon={Truck} value={`${miles} mi`} label="Food miles avoided" tint="#4A7C59" />
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_360px]">
          {/* Trend chart */}
          <div className="rounded-2xl border border-[#E5E7EB] bg-white p-6">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="font-playfair text-lg font-semibold text-[#2C2C2A]">CO₂ saved over time</h2>
              <span className="flex items-center gap-1 text-sm text-[#4A7C59]"><TrendingUp className="h-4 w-4" />+28% this month</span>
            </div>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={MONTHLY} margin={{ left: -20, right: 8, top: 8 }}>
                  <defs>
                    <linearGradient id="co2grad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#4A7C59" stopOpacity={0.4} />
                      <stop offset="100%" stopColor="#4A7C59" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="m" tick={{ fontSize: 12, fill: "#6B7280" }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 12, fill: "#6B7280" }} axisLine={false} tickLine={false} />
                  <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid #E5E7EB" }} formatter={(value) => [`${value as number} kg`, "CO₂ saved"]} />
                  <Area type="monotone" dataKey="co2" stroke="#4A7C59" strokeWidth={2.5} fill="url(#co2grad)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Milestone ring */}
          <div className="rounded-2xl border border-[#E5E7EB] bg-white p-6 text-center">
            <h2 className="font-playfair text-lg font-semibold text-[#2C2C2A]">Next milestone</h2>
            <div className="relative mx-auto mt-2 h-48 w-48">
              <ResponsiveContainer width="100%" height="100%">
                <RadialBarChart innerRadius="72%" outerRadius="100%" data={radial} startAngle={90} endAngle={-270}>
                  <PolarAngleAxis type="number" domain={[0, 100]} tick={false} />
                  <RadialBar dataKey="value" cornerRadius={20} background={{ fill: "#1A3C2B11" }} />
                </RadialBarChart>
              </ResponsiveContainer>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="font-playfair text-3xl font-bold text-[#1A3C2B]">{Math.round(milestonePct)}%</span>
                <span className="text-xs text-[#6B7280]">to {nextMilestone}kg</span>
              </div>
            </div>
            <p className="mt-2 text-sm text-[#6B7280]">{(nextMilestone - rewards.co2SavedKg).toFixed(1)} kg of CO₂ until your <strong className="text-[#2C2C2A]">Climate Champion</strong> badge.</p>
            <div className="mt-3 flex items-center justify-center gap-1 text-sm text-[#4A7C59]"><Droplets className="h-4 w-4" />{water.toLocaleString()} L of water saved too</div>
          </div>
        </div>

        {/* Equivalences */}
        <div className="mt-8 rounded-2xl border border-[#C8832A]/30 bg-[#C8832A]/5 p-6">
          <h2 className="font-playfair text-lg font-semibold text-[#2C2C2A]">What that means in the real world</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-3">
            <Equivalence emoji="🌳" text={`Same CO₂ as ${trees} mature trees absorb in a year`} />
            <Equivalence emoji="🚗" text={`Like taking a car off the road for ${miles} miles`} />
            <Equivalence emoji="🥗" text={`Enough rescued food for ~${Math.round(rewards.foodRescuedKg * 2.5)} meals`} />
          </div>
        </div>

        {/* Badges */}
        <div className="mt-8 rounded-2xl border border-[#E5E7EB] bg-white p-6">
          <h2 className="mb-4 flex items-center gap-2 font-playfair text-lg font-semibold text-[#2C2C2A]"><Award className="h-5 w-5 text-[#C8832A]" /> Impact milestones</h2>
          <div className="space-y-4">
            {[
              { label: "First 10kg CO₂ saved", at: 10 },
              { label: "Eco Shopper — 25kg", at: 25 },
              { label: "Green Guardian — 50kg", at: 50 },
              { label: "Climate Champion — 100kg", at: 100 },
            ].map((m) => {
              const pct = Math.min(100, (rewards.co2SavedKg / m.at) * 100)
              const done = rewards.co2SavedKg >= m.at
              return (
                <div key={m.label}>
                  <div className="mb-1 flex justify-between text-sm">
                    <span className={done ? "font-semibold text-[#1A3C2B]" : "text-[#6B7280]"}>{done ? "✓ " : ""}{m.label}</span>
                    <span className="text-[#6B7280]">{Math.min(rewards.co2SavedKg, m.at).toFixed(0)}/{m.at}kg</span>
                  </div>
                  <Progress value={pct} indicatorClassName={done ? "bg-[#4A7C59]" : "bg-[#C8832A]"} />
                </div>
              )
            })}
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-4 rounded-2xl bg-[#1A3C2B] p-8 text-center sm:flex-row sm:text-left">
          <div>
            <h3 className="font-playfair text-2xl font-bold text-white">Keep the momentum going</h3>
            <p className="mt-1 text-white/75">Every local order pushes you closer to your next badge.</p>
          </div>
          <Button asChild size="lg" className="bg-[#C8832A] hover:bg-[#C8832A]/90"><Link href="/marketplace">Shop sustainably</Link></Button>
        </div>
      </div>
    </div>
  )
}

function ImpactStat({ icon: Icon, value, label, tint }: { icon: typeof Leaf; value: string; label: string; tint: string }) {
  return (
    <div className="rounded-2xl border border-[#E5E7EB] bg-white p-5">
      <span className="flex h-11 w-11 items-center justify-center rounded-xl" style={{ background: `${tint}1a`, color: tint }}><Icon className="h-5 w-5" /></span>
      <p className="mt-3 font-playfair text-3xl font-bold text-[#2C2C2A]">{value}</p>
      <p className="text-sm text-[#6B7280]">{label}</p>
    </div>
  )
}

function Equivalence({ emoji, text }: { emoji: string; text: string }) {
  return (
    <div className="flex items-center gap-3 rounded-xl bg-white p-4">
      <span className="text-3xl">{emoji}</span>
      <p className="text-sm text-[#2C2C2A]">{text}</p>
    </div>
  )
}

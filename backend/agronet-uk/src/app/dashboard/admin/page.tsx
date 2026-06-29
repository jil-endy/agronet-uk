"use client"
import { useMemo } from "react"
import {
  PoundSterling, ShoppingBag, Tractor, Percent, TrendingUp, Users, ShieldCheck,
} from "lucide-react"
import {
  AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, Tooltip, ResponsiveContainer,
} from "recharts"
import { Badge } from "@/components/ui/badge"
import { StatusPill } from "@/app/orders/page"
import { useData } from "@/lib/context/data-context"
import { FARMS, PRODUCTS } from "@/lib/mock-data"

const PALETTE = ["#1A3C2B", "#C8832A", "#4A7C59", "#6B7280", "#A8543B"]
const GMV_TREND = [
  { m: "Jan", gmv: 18400 }, { m: "Feb", gmv: 21200 }, { m: "Mar", gmv: 24800 },
  { m: "Apr", gmv: 28900 }, { m: "May", gmv: 33600 }, { m: "Jun", gmv: 39800 },
]

export default function AdminDashboard() {
  const { allOrders } = useData()

  const gmv = useMemo(() => allOrders.reduce((s, o) => s + o.total, 0), [allOrders])
  const commission = gmv * 0.12
  const avgOrder = allOrders.length ? gmv / allOrders.length : 0

  const byStatus = useMemo(() => {
    const m: Record<string, number> = {}
    allOrders.forEach((o) => { m[o.status] = (m[o.status] || 0) + 1 })
    return Object.entries(m).map(([name, value]) => ({ name, value }))
  }, [allOrders])

  const topFarms = useMemo(() => {
    const m: Record<string, number> = {}
    allOrders.forEach((o) => { m[o.farm] = (m[o.farm] || 0) + o.total })
    return Object.entries(m).map(([name, revenue]) => ({ name, revenue })).sort((a, b) => b.revenue - a.revenue).slice(0, 5)
  }, [allOrders])

  return (
    <div className="mx-auto max-w-6xl">
      <div className="mb-1 flex items-center gap-2">
        <h1 className="font-playfair text-3xl font-bold text-[#2C2C2A]">Platform Overview</h1>
        <Badge className="bg-[#C0392B] text-white">Admin</Badge>
      </div>
      <p className="mb-6 text-[#6B7280]">Marketplace health at a glance.</p>

      {/* Stat cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        <Stat icon={PoundSterling} label="GMV" value={`£${(gmv / 1000).toFixed(1)}k`} accent />
        <Stat icon={ShoppingBag} label="Orders" value={String(allOrders.length)} />
        <Stat icon={Percent} label="Commission" value={`£${commission.toFixed(0)}`} />
        <Stat icon={Tractor} label="Active farms" value={String(FARMS.length)} />
        <Stat icon={Users} label="Avg order" value={`£${avgOrder.toFixed(2)}`} />
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_360px]">
        {/* GMV trend */}
        <div className="rounded-2xl border border-[#E5E7EB] bg-white p-6">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-playfair text-lg font-semibold text-[#2C2C2A]">Gross merchandise value</h2>
            <span className="flex items-center gap-1 text-sm text-[#4A7C59]"><TrendingUp className="h-4 w-4" />+18.5% MoM</span>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={GMV_TREND} margin={{ left: -8, right: 8, top: 8 }}>
                <defs>
                  <linearGradient id="gmv" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#1A3C2B" stopOpacity={0.35} />
                    <stop offset="100%" stopColor="#1A3C2B" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="m" tick={{ fontSize: 12, fill: "#6B7280" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 12, fill: "#6B7280" }} axisLine={false} tickLine={false} tickFormatter={(v) => `£${(v as number) / 1000}k`} />
                <Tooltip formatter={(value) => [`£${(value as number).toLocaleString()}`, "GMV"]} contentStyle={{ borderRadius: 12, border: "1px solid #E5E7EB" }} />
                <Area type="monotone" dataKey="gmv" stroke="#1A3C2B" strokeWidth={2.5} fill="url(#gmv)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Orders by status */}
        <div className="rounded-2xl border border-[#E5E7EB] bg-white p-6">
          <h2 className="font-playfair text-lg font-semibold text-[#2C2C2A]">Orders by status</h2>
          <div className="h-52">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={byStatus} dataKey="value" nameKey="name" innerRadius={48} outerRadius={80} paddingAngle={2}>
                  {byStatus.map((_, i) => <Cell key={i} fill={PALETTE[i % PALETTE.length]} />)}
                </Pie>
                <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid #E5E7EB" }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1">
            {byStatus.map((s, i) => (
              <span key={s.name} className="flex items-center gap-1.5 text-xs text-[#6B7280]">
                <span className="h-2.5 w-2.5 rounded-full" style={{ background: PALETTE[i % PALETTE.length] }} />{s.name} ({s.value})
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Top farms */}
      <div className="mt-6 rounded-2xl border border-[#E5E7EB] bg-white p-6">
        <h2 className="mb-4 font-playfair text-lg font-semibold text-[#2C2C2A]">Top farms by revenue</h2>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={topFarms} layout="vertical" margin={{ left: 40, right: 16 }}>
              <XAxis type="number" tick={{ fontSize: 12, fill: "#6B7280" }} axisLine={false} tickLine={false} tickFormatter={(v) => `£${v}`} />
              <YAxis type="category" dataKey="name" width={120} tick={{ fontSize: 12, fill: "#2C2C2A" }} axisLine={false} tickLine={false} />
              <Tooltip formatter={(value) => [`£${(value as number).toFixed(2)}`, "Revenue"]} contentStyle={{ borderRadius: 12, border: "1px solid #E5E7EB" }} />
              <Bar dataKey="revenue" fill="#C8832A" radius={[0, 6, 6, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        {/* KYC queue */}
        <div className="rounded-2xl border border-[#E5E7EB] bg-white p-6">
          <h2 className="mb-4 flex items-center gap-2 font-playfair text-lg font-semibold text-[#2C2C2A]"><ShieldCheck className="h-5 w-5 text-[#C8832A]" /> Farm verification queue</h2>
          <div className="space-y-2">
            {FARMS.slice(0, 3).map((f) => (
              <div key={f.id} className="flex items-center gap-3 rounded-xl border border-[#E5E7EB] p-3">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={f.logoImage} alt="" className="h-9 w-9 rounded-lg object-cover" />
                <div className="flex-1">
                  <p className="text-sm font-semibold text-[#2C2C2A]">{f.name}</p>
                  <p className="text-xs text-[#6B7280]">{f.location}</p>
                </div>
                <Badge className={f.verified ? "bg-[#4A7C59] text-white" : "bg-amber-100 text-amber-800"}>{f.verified ? "Verified" : "Pending"}</Badge>
              </div>
            ))}
          </div>
        </div>

        {/* Recent orders */}
        <div className="rounded-2xl border border-[#E5E7EB] bg-white p-6">
          <h2 className="mb-4 font-playfair text-lg font-semibold text-[#2C2C2A]">Recent orders</h2>
          <div className="space-y-2">
            {allOrders.slice(0, 5).map((o) => (
              <div key={o.id} className="flex items-center justify-between text-sm">
                <span className="font-medium text-[#2C2C2A]">{o.ref}</span>
                <span className="text-[#6B7280]">{o.farm}</span>
                <span className="font-semibold text-[#1A3C2B]">£{o.total.toFixed(2)}</span>
                <StatusPill status={o.status} />
              </div>
            ))}
          </div>
        </div>
      </div>

      <p className="mt-6 text-center text-xs text-[#9CA3AF]">Showing live platform data · {PRODUCTS.length} products listed across {FARMS.length} farms</p>
    </div>
  )
}

function Stat({ icon: Icon, label, value, accent }: { icon: typeof Users; label: string; value: string; accent?: boolean }) {
  return (
    <div className="rounded-2xl border border-[#E5E7EB] bg-white p-5">
      <span className={`flex h-10 w-10 items-center justify-center rounded-xl ${accent ? "bg-[#C8832A]/15 text-[#C8832A]" : "bg-[#1A3C2B]/8 text-[#1A3C2B]"}`}><Icon className="h-5 w-5" /></span>
      <p className="mt-3 font-playfair text-2xl font-bold text-[#2C2C2A]">{value}</p>
      <p className="text-xs text-[#6B7280]">{label}</p>
    </div>
  )
}

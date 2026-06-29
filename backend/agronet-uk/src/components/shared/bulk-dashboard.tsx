"use client"
import Link from "next/link"
import {
  Wallet, ShoppingBag, Building2, TrendingUp, FileText, Truck, Boxes,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { StatusPill } from "@/app/orders/page"
import { ORDERS, FARMS } from "@/lib/mock-data"

export function BulkDashboard({
  title,
  subtitle,
  icon: Icon,
  stats,
}: {
  title: string
  subtitle: string
  icon: typeof Building2
  stats: { label: string; value: string }[]
}) {
  return (
    <div className="mx-auto max-w-5xl">
      <div className="mb-6 flex items-center gap-3">
        <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#1A3C2B]"><Icon className="h-6 w-6 text-[#C8832A]" /></span>
        <div>
          <h1 className="font-playfair text-3xl font-bold text-[#2C2C2A]">{title}</h1>
          <p className="text-sm text-[#6B7280]">{subtitle}</p>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((s, i) => (
          <div key={s.label} className="rounded-2xl border border-[#E5E7EB] bg-white p-5">
            <span className={`flex h-10 w-10 items-center justify-center rounded-xl ${i === 3 ? "bg-[#C8832A]/12 text-[#C8832A]" : "bg-[#1A3C2B]/8 text-[#1A3C2B]"}`}>
              {[Wallet, ShoppingBag, Boxes, TrendingUp][i % 4] && (() => { const I = [Wallet, ShoppingBag, Boxes, TrendingUp][i % 4]; return <I className="h-5 w-5" /> })()}
            </span>
            <p className="mt-3 font-playfair text-2xl font-bold text-[#2C2C2A]">{s.value}</p>
            <p className="text-xs text-[#6B7280]">{s.label}</p>
          </div>
        ))}
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_320px]">
        <div className="rounded-2xl border border-[#E5E7EB] bg-white p-6">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-playfair text-lg font-semibold text-[#2C2C2A]">Recent procurement</h2>
            <Button asChild variant="link" className="text-[#1A3C2B]"><Link href="/orders">View all</Link></Button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead><tr className="border-b border-[#E5E7EB] text-left text-xs text-[#6B7280]">
                <th className="pb-2">Order</th><th className="pb-2">Supplier</th><th className="pb-2">Total</th><th className="pb-2">Status</th>
              </tr></thead>
              <tbody>
                {ORDERS.slice(0, 5).map((o) => (
                  <tr key={o.id} className="border-b border-[#E5E7EB] last:border-0">
                    <td className="py-3 font-medium text-[#2C2C2A]">{o.ref}</td>
                    <td className="py-3 text-[#6B7280]">{o.farm}</td>
                    <td className="py-3 font-semibold text-[#1A3C2B]">£{o.total.toFixed(2)}</td>
                    <td className="py-3"><StatusPill status={o.status} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="space-y-6">
          <div className="rounded-2xl border border-[#E5E7EB] bg-white p-6">
            <h2 className="font-playfair text-lg font-semibold text-[#2C2C2A]">Preferred suppliers</h2>
            <ul className="mt-3 space-y-3">
              {FARMS.slice(0, 3).map((f) => (
                <li key={f.id} className="flex items-center gap-3">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={f.logoImage} alt={f.name} className="h-9 w-9 rounded-lg object-cover" />
                  <div className="flex-1">
                    <Link href={`/farms/${f.slug}`} className="text-sm font-semibold text-[#2C2C2A]">{f.name}</Link>
                    <p className="text-xs text-[#6B7280]">{f.region}</p>
                  </div>
                  <Badge className="bg-[#4A7C59] text-white">Verified</Badge>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-[#E5E7EB] bg-white p-6">
            <h2 className="font-playfair text-lg font-semibold text-[#2C2C2A]">Quick actions</h2>
            <div className="mt-3 space-y-2">
              <Button asChild className="w-full justify-start"><Link href="/marketplace"><ShoppingBag className="h-4 w-4" /> Browse bulk catalogue</Link></Button>
              <Button variant="outline" className="w-full justify-start"><FileText className="h-4 w-4" /> Request a quote</Button>
              <Button variant="outline" className="w-full justify-start"><Truck className="h-4 w-4" /> Schedule delivery</Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

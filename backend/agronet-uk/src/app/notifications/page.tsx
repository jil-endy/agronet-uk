"use client"
import { useState } from "react"
import Link from "next/link"
import { Bell, Package, Tag, Sprout, Award, CheckCheck, Inbox } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { useData } from "@/lib/context/data-context"

const ICONS: Record<string, typeof Bell> = {
  order_confirmed: Package, order_delivered: Package, payout_processed: Award,
  harvest_alert: Sprout, price_drop: Tag, flash_sale: Tag, subscription_reminder: Sprout, system: Bell,
}

export default function NotificationsPage() {
  const { notifications, unreadCount, markAllRead } = useData()
  const [filter, setFilter] = useState<"all" | "unread">("all")
  const list = filter === "unread" ? notifications.filter((n) => !n.read) : notifications

  return (
    <div className="mx-auto max-w-2xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="relative flex h-11 w-11 items-center justify-center rounded-xl bg-[#1A3C2B]/8 text-[#1A3C2B]">
            <Bell className="h-5 w-5" />
            {unreadCount > 0 && <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#C0392B] px-1 text-[11px] font-bold text-white">{unreadCount}</span>}
          </span>
          <div>
            <h1 className="font-playfair text-3xl font-bold text-[#2C2C2A]">Notifications</h1>
            <p className="text-sm text-[#6B7280]">{unreadCount} unread</p>
          </div>
        </div>
        {unreadCount > 0 && <Button variant="outline" size="sm" onClick={markAllRead}><CheckCheck className="h-4 w-4" /> Mark all read</Button>}
      </div>

      <div className="mb-5 flex gap-2">
        {(["all", "unread"] as const).map((f) => (
          <button key={f} onClick={() => setFilter(f)}
            className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${filter === f ? "bg-[#1A3C2B] text-white" : "border border-[#E5E7EB] bg-white text-[#2C2C2A]"}`}>
            {f === "all" ? "All" : "Unread"}
          </button>
        ))}
      </div>

      {list.length === 0 ? (
        <div className="flex flex-col items-center rounded-2xl border border-dashed border-[#E5E7EB] bg-white py-16 text-center">
          <Inbox className="h-10 w-10 text-[#1A3C2B]/30" />
          <p className="mt-3 text-[#6B7280]">You&apos;re all caught up.</p>
          <Button asChild className="mt-4"><Link href="/marketplace">Browse marketplace</Link></Button>
        </div>
      ) : (
        <div className="space-y-2">
          {list.map((n) => {
            const Icon = ICONS[n.type] ?? Bell
            return (
              <div key={n.id} className={`flex gap-3 rounded-2xl border p-4 ${n.read ? "border-[#E5E7EB] bg-white" : "border-[#1A3C2B]/15 bg-[#1A3C2B]/[0.04]"}`}>
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#1A3C2B]/8 text-[#1A3C2B]"><Icon className="h-5 w-5" /></span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <p className="font-semibold text-[#2C2C2A]">{n.title}</p>
                    {!n.read && <Badge className="bg-[#C0392B] text-white">New</Badge>}
                  </div>
                  <p className="text-sm text-[#6B7280]">{n.message}</p>
                  <p className="mt-1 text-xs text-[#9CA3AF]">{n.date}</p>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}

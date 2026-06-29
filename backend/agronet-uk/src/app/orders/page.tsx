"use client"
import { useState } from "react"
import Link from "next/link"
import { Package, MapPin, MessageSquare, Send } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Input } from "@/components/ui/input"
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger,
} from "@/components/ui/dialog"
import { useRouter } from "next/navigation"
import { RotateCcw } from "lucide-react"
import { toast } from "sonner"
import { type MockOrder, productById } from "@/lib/mock-data"
import { useData } from "@/lib/context/data-context"
import { useCart } from "@/lib/context/cart-context"

const FILTERS = ["All", "Pending", "Confirmed", "Dispatched", "Delivered", "Cancelled"] as const

const statusStyle: Record<string, string> = {
  Pending: "bg-amber-100 text-amber-800",
  Confirmed: "bg-blue-100 text-blue-800",
  Dispatched: "bg-indigo-100 text-indigo-800",
  Delivered: "bg-green-100 text-green-800",
  Cancelled: "bg-red-100 text-red-700",
}

export function StatusPill({ status }: { status: string }) {
  return <Badge className={statusStyle[status] || "bg-gray-100 text-gray-700"}>{status}</Badge>
}

function useReorder() {
  const { addItem } = useCart()
  const router = useRouter()
  return (order: MockOrder) => {
    let added = 0
    order.items.forEach((item) => {
      const p = productById(item.productId)
      if (p) { addItem(p, item.quantity); added++ }
    })
    if (added === 0) { toast.error("These items are no longer available."); return }
    toast.success(`${added} item${added > 1 ? "s" : ""} added back to your basket`)
    router.push("/cart")
  }
}

export default function OrdersPage() {
  const { allOrders } = useData()
  const reorder = useReorder()
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All")
  const orders = filter === "All" ? allOrders : allOrders.filter((o) => o.status === filter)

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
      <h1 className="mb-2 font-playfair text-3xl font-bold text-[#2C2C2A]">My Orders</h1>
      <p className="mb-8 text-[#6B7280]">Track and manage all your AgroNet orders.</p>

      {/* Filter tabs */}
      <div className="mb-8 flex flex-wrap gap-2">
        {FILTERS.map((f) => (
          <button key={f} onClick={() => setFilter(f)}
            className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${filter === f ? "bg-[#1A3C2B] text-white" : "bg-white text-[#2C2C2A] border border-[#E5E7EB] hover:border-[#1A3C2B]"}`}>
            {f}
          </button>
        ))}
      </div>

      {orders.length === 0 ? (
        <div className="flex flex-col items-center rounded-2xl border border-dashed border-[#E5E7EB] bg-white py-16 text-center">
          <Package className="h-10 w-10 text-[#1A3C2B]/40" />
          <p className="mt-3 text-[#6B7280]">No {filter.toLowerCase()} orders.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map((order) => (
            <div key={order.id} className="rounded-2xl border border-[#E5E7EB] bg-white p-5">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-[#2C2C2A]">{order.ref}</span>
                    <StatusPill status={order.status} />
                  </div>
                  <p className="mt-0.5 text-sm text-[#6B7280]">{order.date} · {order.farm}</p>
                </div>
                <span className="font-playfair text-xl font-bold text-[#1A3C2B]">£{order.total.toFixed(2)}</span>
              </div>

              {/* Items preview */}
              <div className="mt-4 flex items-center gap-2">
                {order.items.slice(0, 4).map((item) => (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img key={item.productId} src={item.image} alt={item.name} className="h-12 w-12 rounded-lg object-cover" />
                ))}
                <span className="ml-1 text-sm text-[#6B7280]">{order.items.reduce((n, i) => n + i.quantity, 0)} items</span>
              </div>

              <div className="mt-4 flex justify-end gap-2">
                <Button variant="outline" size="sm" onClick={() => reorder(order)}>
                  <RotateCcw className="h-4 w-4" /> Reorder
                </Button>
                <OrderDetailDialog order={order} />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

function OrderDetailDialog({ order }: { order: MockOrder }) {
  const [messages, setMessages] = useState<{ from: "you" | "farm"; text: string }[]>([
    { from: "farm", text: `Hi! Your order ${order.ref} is being prepared with care. Let us know if you have any questions.` },
  ])
  const [draft, setDraft] = useState("")

  const send = () => {
    if (!draft.trim()) return
    setMessages((m) => [...m, { from: "you", text: draft.trim() }])
    setDraft("")
    setTimeout(() => setMessages((m) => [...m, { from: "farm", text: "Thanks for your message — we'll get right back to you!" }]), 800)
  }

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline" size="sm">View Details</Button>
      </DialogTrigger>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle>Order {order.ref}</DialogTitle>
        </DialogHeader>

        <div className="flex items-center justify-between text-sm">
          <StatusPill status={order.status} />
          <span className="text-[#6B7280]">{order.date}</span>
        </div>

        <div className="space-y-3">
          {order.items.map((item) => (
            <div key={item.productId} className="flex items-center gap-3">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={item.image} alt={item.name} className="h-12 w-12 rounded-lg object-cover" />
              <div className="flex-1">
                <p className="text-sm font-semibold text-[#2C2C2A]">{item.name}</p>
                <p className="text-xs text-[#6B7280]">Qty {item.quantity} · £{item.price.toFixed(2)}</p>
              </div>
              <span className="text-sm font-semibold text-[#1A3C2B]">£{(item.price * item.quantity).toFixed(2)}</span>
            </div>
          ))}
        </div>

        <Separator />
        <div className="flex justify-between text-sm">
          <span className="text-[#6B7280]">Total</span>
          <span className="font-bold text-[#1A3C2B]">£{order.total.toFixed(2)}</span>
        </div>
        <p className="flex items-center gap-1.5 text-sm text-[#6B7280]"><MapPin className="h-4 w-4" />{order.address}</p>

        {/* Farmer messaging */}
        <Separator />
        <div>
          <p className="mb-2 flex items-center gap-1.5 text-sm font-semibold text-[#2C2C2A]"><MessageSquare className="h-4 w-4 text-[#C8832A]" /> Message {order.farm}</p>
          <div className="max-h-40 space-y-2 overflow-y-auto rounded-xl bg-[#1A3C2B]/5 p-3">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.from === "you" ? "justify-end" : "justify-start"}`}>
                <span className={`max-w-[80%] rounded-2xl px-3 py-2 text-sm ${m.from === "you" ? "bg-[#1A3C2B] text-white" : "bg-white text-[#2C2C2A] border border-[#E5E7EB]"}`}>{m.text}</span>
              </div>
            ))}
          </div>
          <div className="mt-2 flex gap-2">
            <Input value={draft} onChange={(e) => setDraft(e.target.value)} onKeyDown={(e) => e.key === "Enter" && send()} placeholder="Type a message..." />
            <Button onClick={send} size="icon"><Send className="h-4 w-4" /></Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}

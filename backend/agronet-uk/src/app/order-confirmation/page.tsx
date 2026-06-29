"use client"
import Link from "next/link"
import { motion } from "framer-motion"
import { Check, Package, Truck, Home, MapPin, Globe, MessageCircle, Share2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { ORDERS } from "@/lib/mock-data"
import { useData } from "@/lib/context/data-context"

const TIMELINE = [
  { label: "Order placed", icon: Check, done: true, date: "Just now" },
  { label: "Farmer confirms", icon: Package, done: false, date: "Within 2 hours" },
  { label: "Out for delivery", icon: Truck, done: false, date: "Tomorrow morning" },
  { label: "Delivered", icon: Home, done: false, date: "Tomorrow, 8am–12pm" },
]

export default function OrderConfirmationPage() {
  const { latestOrder } = useData()
  const order = latestOrder ?? ORDERS[0]
  const orderRef = order.ref
  return (
    <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="text-center">
        <motion.div
          initial={{ scale: 0, rotate: -90 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: "spring", stiffness: 200, damping: 15 }}
          className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-[#4A7C59]"
        >
          <Check className="h-12 w-12 text-white" strokeWidth={3} />
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
          <h1 className="mt-6 font-playfair text-3xl font-bold text-[#2C2C2A]">Thank you for your order!</h1>
          <p className="mt-2 text-[#6B7280]">Your farm-fresh produce is on its way. We&apos;ve emailed your receipt.</p>
          <p className="mt-4 inline-block rounded-full bg-[#1A3C2B]/8 px-4 py-1.5 text-sm font-semibold text-[#1A3C2B]">
            Order reference: {orderRef}
          </p>
        </motion.div>
      </div>

      {/* Summary */}
      <div className="mt-10 rounded-2xl border border-[#E5E7EB] bg-white p-6">
        <h2 className="font-playfair text-lg font-semibold text-[#2C2C2A]">Order summary</h2>
        <div className="mt-4 space-y-3">
          {order.items.map((item) => (
            <div key={item.productId} className="flex items-center gap-3">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={item.image} alt={item.name} className="h-14 w-14 rounded-lg object-cover" />
              <div className="flex-1">
                <p className="text-sm font-semibold text-[#2C2C2A]">{item.name}</p>
                <p className="text-xs text-[#6B7280]">Qty {item.quantity}</p>
              </div>
              <span className="text-sm font-semibold text-[#1A3C2B]">£{(item.price * item.quantity).toFixed(2)}</span>
            </div>
          ))}
        </div>
        <Separator className="my-4" />
        <div className="flex items-baseline justify-between">
          <span className="font-semibold text-[#2C2C2A]">Total paid</span>
          <span className="font-playfair text-xl font-bold text-[#1A3C2B]">£{order.total.toFixed(2)}</span>
        </div>
      </div>

      {/* Delivery timeline */}
      <div className="mt-8 rounded-2xl border border-[#E5E7EB] bg-white p-6">
        <h2 className="font-playfair text-lg font-semibold text-[#2C2C2A]">Delivery timeline</h2>
        <div className="mt-5 space-y-5">
          {TIMELINE.map((t, i) => (
            <div key={i} className="flex gap-4">
              <div className="flex flex-col items-center">
                <span className={`flex h-9 w-9 items-center justify-center rounded-full ${t.done ? "bg-[#4A7C59] text-white" : "bg-[#1A3C2B]/8 text-[#6B7280]"}`}>
                  <t.icon className="h-4 w-4" />
                </span>
                {i < TIMELINE.length - 1 && <span className="my-1 h-6 w-0.5 bg-[#E5E7EB]" />}
              </div>
              <div className="pb-1">
                <p className={`text-sm font-semibold ${t.done ? "text-[#2C2C2A]" : "text-[#6B7280]"}`}>{t.label}</p>
                <p className="text-xs text-[#6B7280]">{t.date}</p>
              </div>
            </div>
          ))}
        </div>
        <p className="mt-4 flex items-center gap-1.5 rounded-xl bg-[#1A3C2B]/5 px-4 py-3 text-sm text-[#2C2C2A]">
          <MapPin className="h-4 w-4 text-[#1A3C2B]" /> Delivering to {order.address}
        </p>
      </div>

      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Button asChild size="lg" className="flex-1"><Link href="/order-tracking">Track Your Order</Link></Button>
        <Button asChild size="lg" variant="outline" className="flex-1"><Link href="/marketplace">Continue Shopping</Link></Button>
      </div>

      {/* Share */}
      <div className="mt-8 text-center">
        <p className="text-sm text-[#6B7280]">Loved your order? Share AgroNet with friends.</p>
        <div className="mt-3 flex justify-center gap-3">
          {[Globe, MessageCircle, Share2].map((Icon, i) => (
            <button key={i} className="flex h-10 w-10 items-center justify-center rounded-full bg-[#1A3C2B]/8 text-[#1A3C2B] transition-colors hover:bg-[#1A3C2B] hover:text-white">
              <Icon className="h-4 w-4" />
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

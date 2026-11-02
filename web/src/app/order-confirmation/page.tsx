"use client"
import { Suspense, useEffect, useState } from "react"
import Link from "next/link"
import { useSearchParams } from "next/navigation"
import { motion, useReducedMotion } from "framer-motion"
import { Check, Package, Truck, Home, Clock, Share2, Loader2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { useData } from "@/lib/context/data-context"
import { useCart } from "@/lib/context/cart-context"
import { toast } from "sonner"

interface SummaryItem { name: string; quantity: number; total: number; image?: string }
interface Summary {
  ref: string
  status: string
  paid: boolean
  items: SummaryItem[]
  total: number
  slot?: string | null
  address?: string
}

const STATUS_LABEL: Record<string, string> = {
  PENDING_PAYMENT: "Awaiting payment",
  PAID: "Paid",
  CONFIRMED: "Confirmed by the farm",
  PACKED: "Packed",
  OUT_FOR_DELIVERY: "Out for delivery",
  DELIVERED: "Delivered",
  CANCELLED: "Cancelled",
}

export default function OrderConfirmationPage() {
  return (
    <Suspense fallback={<Waiting />}>
      <Confirmation />
    </Suspense>
  )
}

function Waiting() {
  return (
    <div className="flex min-h-[50vh] items-center justify-center gap-2 text-mut">
      <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" /> Loading your order…
    </div>
  )
}

function Confirmation() {
  const ref = useSearchParams().get("ref")
  const { latestOrder } = useData()
  const { clearCart } = useCart()
  const reduceMotion = useReducedMotion()
  const [remote, setRemote] = useState<Summary | null>(null)
  const [state, setState] = useState<"loading" | "ready" | "missing">(ref ? "loading" : "ready")

  useEffect(() => {
    if (!ref) return
    let cancelled = false
    let attempts = 0
    // After Stripe redirects back, the webhook may take a moment to mark the order paid.
    const load = async () => {
      const res = await fetch(`/api/orders/${encodeURIComponent(ref)}`)
      if (cancelled) return
      if (!res.ok) { setState("missing"); return }
      const o = await res.json()
      setRemote({
        ref: o.ref,
        status: o.status,
        paid: o.status !== "PENDING_PAYMENT" && o.status !== "CANCELLED",
        items: o.items.map((i: { name: string; quantity: number; lineTotalCents: number }) => ({ name: i.name, quantity: i.quantity, total: i.lineTotalCents / 100 })),
        total: o.totalCents / 100,
        slot: o.deliverySlot,
      })
      setState("ready")
      if (o.status === "PENDING_PAYMENT" && attempts++ < 5) setTimeout(load, 2000)
    }
    load()
    clearCart() // the basket was paid for on Stripe's page
    return () => { cancelled = true }
  }, [ref, clearCart])

  if (state === "loading") return <Waiting />

  const order: Summary | null =
    remote ??
    (latestOrder && !ref
      ? {
          ref: latestOrder.ref,
          status: "DEMO",
          paid: false,
          items: latestOrder.items.map((i) => ({ name: i.name, quantity: i.quantity, total: i.price * i.quantity, image: i.image })),
          total: latestOrder.total,
          address: latestOrder.address,
        }
      : null)

  if (!order) {
    return (
      <div className="mx-auto max-w-xl px-4 py-24 text-center">
        <h1 className="font-playfair text-3xl font-bold text-fg">We couldn&apos;t find that order</h1>
        <p className="mt-2 text-mut">Check the link in your confirmation email, or browse your past orders.</p>
        <div className="mt-6 flex justify-center gap-3">
          <Button asChild><Link href="/orders">My orders</Link></Button>
          <Button asChild variant="outline"><Link href="/marketplace">Marketplace</Link></Button>
        </div>
      </div>
    )
  }

  const awaitingPayment = order.status === "PENDING_PAYMENT"
  const timeline = [
    { label: awaitingPayment ? "Order placed — payment pending" : "Order placed", icon: awaitingPayment ? Clock : Check, done: true },
    { label: "Farm confirms and packs", icon: Package, done: ["CONFIRMED", "PACKED", "OUT_FOR_DELIVERY", "DELIVERED"].includes(order.status) },
    { label: "Out for delivery", icon: Truck, done: ["OUT_FOR_DELIVERY", "DELIVERED"].includes(order.status) },
    { label: "Delivered", icon: Home, done: order.status === "DELIVERED" },
  ]

  const share = async () => {
    const data = { title: "AgroNet UK", text: "Fresh produce straight from British farms", url: window.location.origin }
    try {
      if (navigator.share) await navigator.share(data)
      else { await navigator.clipboard.writeText(data.url); toast.success("Link copied") }
    } catch { /* user dismissed the share sheet */ }
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="text-center">
        <motion.div
          initial={reduceMotion ? false : { scale: 0.6, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", stiffness: 220, damping: 18 }}
          className={`mx-auto flex h-20 w-20 items-center justify-center rounded-full ${awaitingPayment ? "bg-[#C8832A]" : "bg-[#4A7C59]"}`}
        >
          {awaitingPayment ? <Clock className="h-10 w-10 text-white" aria-hidden="true" /> : <Check className="h-10 w-10 text-white" strokeWidth={3} aria-hidden="true" />}
        </motion.div>
        <h1 className="mt-6 font-playfair text-3xl font-bold text-fg">
          {awaitingPayment ? "Order received" : "Thank you for your order!"}
        </h1>
        <p className="mt-2 text-mut">
          {awaitingPayment
            ? "We're waiting for payment confirmation. This page updates automatically."
            : order.status === "DEMO"
              ? "Demo order — no payment was taken."
              : "The farms have your order. We've emailed your receipt."}
        </p>
        <p className="mt-4 inline-block rounded-full bg-brand/10 px-4 py-1.5 text-sm font-semibold text-brand">
          Order reference: {order.ref}
        </p>
      </div>

      <section className="mt-10 rounded-2xl border border-line bg-surface p-6" aria-labelledby="summary-heading">
        <h2 id="summary-heading" className="font-playfair text-lg font-semibold text-fg">Order summary</h2>
        <ul className="mt-4 space-y-3">
          {order.items.map((item) => (
            <li key={item.name} className="flex items-center gap-3">
              {item.image && (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={item.image} alt="" className="h-14 w-14 rounded-lg object-cover" />
              )}
              <div className="flex-1">
                <p className="text-sm font-semibold text-fg">{item.name}</p>
                <p className="text-xs text-mut">Qty {item.quantity}</p>
              </div>
              <span className="text-sm font-semibold text-brand">£{item.total.toFixed(2)}</span>
            </li>
          ))}
        </ul>
        <Separator className="my-4" />
        <div className="flex items-baseline justify-between">
          <span className="font-semibold text-fg">{order.paid ? "Total paid" : "Order total"}</span>
          <span className="font-playfair text-xl font-bold text-brand">£{order.total.toFixed(2)}</span>
        </div>
        {STATUS_LABEL[order.status] && <p className="mt-1 text-right text-xs text-mut">Status: {STATUS_LABEL[order.status]}</p>}
      </section>

      <section className="mt-8 rounded-2xl border border-line bg-surface p-6" aria-labelledby="timeline-heading">
        <h2 id="timeline-heading" className="font-playfair text-lg font-semibold text-fg">What happens next</h2>
        <ol className="mt-5 space-y-5">
          {timeline.map((t, i) => (
            <li key={t.label} className="flex gap-4">
              <div className="flex flex-col items-center">
                <span className={`flex h-9 w-9 items-center justify-center rounded-full ${t.done ? "bg-[#4A7C59] text-white" : "bg-brand/10 text-mut"}`}>
                  <t.icon className="h-4 w-4" aria-hidden="true" />
                </span>
                {i < timeline.length - 1 && <span className="my-1 h-6 w-0.5 bg-line" />}
              </div>
              <p className={`pt-2 text-sm font-semibold ${t.done ? "text-fg" : "text-mut"}`}>{t.label}</p>
            </li>
          ))}
        </ol>
        {(order.slot || order.address) && (
          <p className="mt-4 rounded-xl bg-brand/5 px-4 py-3 text-sm text-fg">
            {order.address ? `Delivering to ${order.address}` : `Delivery slot: ${order.slot}`}
          </p>
        )}
      </section>

      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Button asChild size="lg" className="flex-1"><Link href="/order-tracking">Track your order</Link></Button>
        <Button asChild size="lg" variant="outline" className="flex-1"><Link href="/marketplace">Continue shopping</Link></Button>
      </div>

      <div className="mt-8 text-center">
        <Button type="button" variant="ghost" onClick={share} className="text-brand">
          <Share2 className="h-4 w-4" aria-hidden="true" /> Share AgroNet with a friend
        </Button>
      </div>
    </div>
  )
}

"use client"
import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Check, Truck, CreditCard, ClipboardCheck, Sun, Sunset, Moon, Gift, Tag, Award, Wallet } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import { useCart } from "@/lib/context/cart-context"
import { useData } from "@/lib/context/data-context"
import { toast } from "sonner"

const STEPS = [
  { id: 1, label: "Delivery", icon: Truck },
  { id: 2, label: "Payment", icon: CreditCard },
  { id: 3, label: "Review", icon: ClipboardCheck },
]

const SLOTS = [
  { id: "morning", label: "Morning", time: "8am – 12pm", icon: Sun },
  { id: "afternoon", label: "Afternoon", time: "12pm – 5pm", icon: Sunset },
  { id: "evening", label: "Evening", time: "5pm – 9pm", icon: Moon },
]

export default function CheckoutPage() {
  const router = useRouter()
  const { cartItems, getCartTotal, clearCart } = useCart()
  const { placeOrder, rewards, redeemPoints, walletBalance, payWithWallet } = useData()
  const [step, setStep] = useState(1)
  const [slot, setSlot] = useState("morning")
  const [promo, setPromo] = useState("")
  const [promoApplied, setPromoApplied] = useState(false)
  const [usePoints, setUsePoints] = useState(false)
  const [useWallet, setUseWallet] = useState(false)
  const [giftWrap, setGiftWrap] = useState(false)

  const GIFT_WRAP_FEE = 3.5
  const subtotal = getCartTotal()
  const discount = promoApplied ? subtotal * 0.1 : 0
  const delivery = subtotal > 25 ? 0 : 3.49
  const wrapFee = giftWrap ? GIFT_WRAP_FEE : 0
  // Loyalty: 100 points = £1, capped so it never exceeds the remaining basket value.
  const maxPointsValue = Math.min(Math.floor(rewards.points / 100), Math.floor(subtotal - discount))
  const pointsDiscount = usePoints ? maxPointsValue : 0
  const total = Math.max(0, subtotal - discount - pointsDiscount + delivery + wrapFee)
  const canUseWallet = walletBalance >= total

  if (cartItems.length === 0) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-24 text-center">
        <h1 className="font-playfair text-3xl font-bold text-[#2C2C2A]">Nothing to check out</h1>
        <p className="mt-2 text-[#6B7280]">Your basket is empty.</p>
        <Button asChild className="mt-6"><Link href="/marketplace">Browse Marketplace</Link></Button>
      </div>
    )
  }

  const handlePlaceOrder = () => {
    if (usePoints && pointsDiscount > 0) redeemPoints(pointsDiscount * 100)
    if (useWallet && canUseWallet) payWithWallet(total)
    placeOrder({
      items: cartItems,
      address: "14 Rosemount Place, Aberdeen",
      slotLabel: SLOTS.find((s) => s.id === slot)?.label || "",
      total,
    })
    clearCart()
    toast.success(useWallet && canUseWallet ? "Paid with wallet — order placed!" : "Order placed successfully!")
    router.push("/order-confirmation")
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
      <h1 className="mb-8 font-playfair text-3xl font-bold text-[#2C2C2A]">Checkout</h1>

      {/* Progress */}
      <div className="mb-10 flex items-center justify-between">
        {STEPS.map((s, i) => (
          <div key={s.id} className="flex flex-1 items-center">
            <div className="flex flex-col items-center">
              <span className={`flex h-11 w-11 items-center justify-center rounded-full border-2 transition-colors ${step >= s.id ? "border-[#1A3C2B] bg-[#1A3C2B] text-white" : "border-[#E5E7EB] bg-white text-[#6B7280]"}`}>
                {step > s.id ? <Check className="h-5 w-5" /> : <s.icon className="h-5 w-5" />}
              </span>
              <span className={`mt-2 text-xs font-medium ${step >= s.id ? "text-[#1A3C2B]" : "text-[#6B7280]"}`}>{s.label}</span>
            </div>
            {i < STEPS.length - 1 && <div className={`mx-2 h-0.5 flex-1 ${step > s.id ? "bg-[#1A3C2B]" : "bg-[#E5E7EB]"}`} />}
          </div>
        ))}
      </div>

      <div className="grid gap-8 lg:grid-cols-[1fr_320px]">
        <div className="rounded-2xl border border-[#E5E7EB] bg-white p-6">
          {/* STEP 1 — DELIVERY */}
          {step === 1 && (
            <div className="space-y-5">
              <h2 className="font-playfair text-xl font-semibold text-[#2C2C2A]">Delivery details</h2>
              <div className="grid gap-4 sm:grid-cols-2">
                <div><Label className="mb-1.5 block">Full name</Label><Input defaultValue="Alex Morgan" /></div>
                <div><Label className="mb-1.5 block">Phone</Label><Input defaultValue="07700 900123" /></div>
              </div>
              <div><Label className="mb-1.5 block">Address line 1</Label><Input defaultValue="14 Rosemount Place" /></div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div><Label className="mb-1.5 block">Town / City</Label><Input defaultValue="Aberdeen" /></div>
                <div><Label className="mb-1.5 block">Postcode</Label><Input defaultValue="AB25 2YA" /></div>
              </div>

              <div>
                <Label className="mb-2 block">Delivery slot</Label>
                <div className="grid gap-3 sm:grid-cols-3">
                  {SLOTS.map((s) => (
                    <button key={s.id} onClick={() => setSlot(s.id)}
                      className={`flex flex-col items-center rounded-xl border-2 p-4 transition-colors ${slot === s.id ? "border-[#1A3C2B] bg-[#1A3C2B]/5" : "border-[#E5E7EB]"}`}>
                      <s.icon className={`h-6 w-6 ${slot === s.id ? "text-[#1A3C2B]" : "text-[#6B7280]"}`} />
                      <span className="mt-2 text-sm font-semibold text-[#2C2C2A]">{s.label}</span>
                      <span className="text-xs text-[#6B7280]">{s.time}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <Label className="mb-1.5 flex items-center gap-1.5"><Gift className="h-4 w-4 text-[#C8832A]" /> Gift message (optional)</Label>
                <textarea rows={3} placeholder="Add a message for the recipient..."
                  className="w-full rounded-lg border border-[#E5E7EB] bg-white px-3.5 py-2.5 text-sm focus:border-[#1A3C2B] focus:outline-none focus:ring-2 focus:ring-[#1A3C2B]/20" />
              </div>

              {/* Gift wrap */}
              <button type="button" onClick={() => setGiftWrap((v) => !v)}
                className={`flex w-full items-center justify-between rounded-xl border-2 p-4 text-left transition-colors ${giftWrap ? "border-[#1A3C2B] bg-[#1A3C2B]/5" : "border-[#E5E7EB]"}`}>
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#C8832A]/15 text-[#C8832A]"><Gift className="h-5 w-5" /></span>
                  <div>
                    <p className="text-sm font-semibold text-[#2C2C2A]">Add gift wrapping</p>
                    <p className="text-xs text-[#6B7280]">Eco-friendly recycled wrap + ribbon · +£{GIFT_WRAP_FEE.toFixed(2)}</p>
                  </div>
                </div>
                <span className={`relative h-6 w-11 rounded-full transition-colors ${giftWrap ? "bg-[#4A7C59]" : "bg-gray-300"}`}>
                  <span className={`absolute top-0.5 h-5 w-5 rounded-full bg-white transition-transform ${giftWrap ? "translate-x-5" : "translate-x-0.5"}`} />
                </span>
              </button>

              <Button className="w-full" size="lg" onClick={() => setStep(2)}>Continue to Payment</Button>
            </div>
          )}

          {/* STEP 2 — PAYMENT */}
          {step === 2 && (
            <div className="space-y-5">
              <h2 className="font-playfair text-xl font-semibold text-[#2C2C2A]">Payment</h2>
              <div><Label className="mb-1.5 block">Card number</Label><Input placeholder="1234 5678 9012 3456" /></div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div><Label className="mb-1.5 block">Expiry</Label><Input placeholder="MM / YY" /></div>
                <div><Label className="mb-1.5 block">CVC</Label><Input placeholder="123" /></div>
              </div>
              <div><Label className="mb-1.5 block">Name on card</Label><Input placeholder="Alex Morgan" /></div>

              <div>
                <Label className="mb-1.5 flex items-center gap-1.5"><Tag className="h-4 w-4 text-[#C8832A]" /> Promo code</Label>
                <div className="flex gap-2">
                  <Input value={promo} onChange={(e) => setPromo(e.target.value)} placeholder="Try FRESH10" />
                  <Button variant="outline" onClick={() => {
                    if (promo.trim().toUpperCase() === "FRESH10") { setPromoApplied(true); toast.success("10% discount applied!") }
                    else toast.error("Invalid promo code")
                  }}>Apply</Button>
                </div>
                {promoApplied && <p className="mt-1.5 text-xs text-[#4A7C59]">✓ FRESH10 applied — 10% off</p>}
              </div>

              {/* Pay with wallet */}
              <button type="button" onClick={() => canUseWallet && setUseWallet((v) => !v)} disabled={!canUseWallet}
                className={`flex w-full items-center justify-between rounded-xl border-2 p-4 text-left transition-colors ${useWallet ? "border-[#1A3C2B] bg-[#1A3C2B]/5" : "border-[#E5E7EB]"} ${!canUseWallet ? "opacity-60" : ""}`}>
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#1A3C2B]/8 text-[#1A3C2B]"><Wallet className="h-5 w-5" /></span>
                  <div>
                    <p className="text-sm font-semibold text-[#2C2C2A]">Pay with AgroNet Wallet</p>
                    <p className="text-xs text-[#6B7280]">£{walletBalance.toFixed(2)} available{!canUseWallet && " · top up to use"}</p>
                  </div>
                </div>
                <span className={`relative h-6 w-11 rounded-full transition-colors ${useWallet ? "bg-[#4A7C59]" : "bg-gray-300"}`}>
                  <span className={`absolute top-0.5 h-5 w-5 rounded-full bg-white transition-transform ${useWallet ? "translate-x-5" : "translate-x-0.5"}`} />
                </span>
              </button>

              {/* Loyalty points */}
              {maxPointsValue > 0 && (
                <button type="button" onClick={() => setUsePoints((v) => !v)}
                  className={`flex w-full items-center justify-between rounded-xl border-2 p-4 text-left transition-colors ${usePoints ? "border-[#1A3C2B] bg-[#1A3C2B]/5" : "border-[#E5E7EB]"}`}>
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#C8832A]/15 text-[#C8832A]"><Award className="h-5 w-5" /></span>
                    <div>
                      <p className="text-sm font-semibold text-[#2C2C2A]">Use loyalty points</p>
                      <p className="text-xs text-[#6B7280]">{rewards.points.toLocaleString()} points available · save up to £{maxPointsValue.toFixed(2)}</p>
                    </div>
                  </div>
                  <span className={`relative h-6 w-11 rounded-full transition-colors ${usePoints ? "bg-[#4A7C59]" : "bg-gray-300"}`}>
                    <span className={`absolute top-0.5 h-5 w-5 rounded-full bg-white transition-transform ${usePoints ? "translate-x-5" : "translate-x-0.5"}`} />
                  </span>
                </button>
              )}

              <div className="flex gap-3">
                <Button variant="outline" className="flex-1" onClick={() => setStep(1)}>Back</Button>
                <Button className="flex-1" onClick={() => setStep(3)}>Review Order</Button>
              </div>
            </div>
          )}

          {/* STEP 3 — REVIEW */}
          {step === 3 && (
            <div className="space-y-5">
              <h2 className="font-playfair text-xl font-semibold text-[#2C2C2A]">Review your order</h2>
              <div className="space-y-3">
                {cartItems.map((item) => (
                  <div key={item.id} className="flex items-center gap-3">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={item.image || item.imageUrl} alt={item.name} className="h-14 w-14 rounded-lg object-cover" />
                    <div className="flex-1">
                      <p className="text-sm font-semibold text-[#2C2C2A]">{item.name}</p>
                      <p className="text-xs text-[#6B7280]">Qty {item.quantity} · {item.farm}</p>
                    </div>
                    <span className="text-sm font-semibold text-[#1A3C2B]">£{(item.price * item.quantity).toFixed(2)}</span>
                  </div>
                ))}
              </div>
              <Separator />
              <div className="rounded-xl bg-[#1A3C2B]/5 p-4 text-sm text-[#2C2C2A]">
                Delivery to <strong>14 Rosemount Place, Aberdeen</strong> · <strong>{SLOTS.find((s) => s.id === slot)?.label}</strong> slot
              </div>
              <div className="flex gap-3">
                <Button variant="outline" className="flex-1" onClick={() => setStep(2)}>Back</Button>
                <Button className="flex-1 bg-[#C8832A] hover:bg-[#C8832A]/90" onClick={handlePlaceOrder}>Place Order · £{total.toFixed(2)}</Button>
              </div>
            </div>
          )}
        </div>

        {/* Summary */}
        <aside className="lg:sticky lg:top-24 lg:h-fit">
          <div className="rounded-2xl border border-[#E5E7EB] bg-white p-6">
            <h2 className="font-playfair text-lg font-semibold text-[#2C2C2A]">Summary</h2>
            <dl className="mt-4 space-y-2.5 text-sm">
              <div className="flex justify-between"><dt className="text-[#6B7280]">Subtotal</dt><dd className="font-medium">£{subtotal.toFixed(2)}</dd></div>
              {promoApplied && <div className="flex justify-between"><dt className="text-[#6B7280]">Discount</dt><dd className="font-medium text-[#4A7C59]">-£{discount.toFixed(2)}</dd></div>}
              {pointsDiscount > 0 && <div className="flex justify-between"><dt className="text-[#6B7280]">Loyalty points</dt><dd className="font-medium text-[#4A7C59]">-£{pointsDiscount.toFixed(2)}</dd></div>}
              {giftWrap && <div className="flex justify-between"><dt className="text-[#6B7280]">Gift wrap</dt><dd className="font-medium">£{GIFT_WRAP_FEE.toFixed(2)}</dd></div>}
              <div className="flex justify-between"><dt className="text-[#6B7280]">Delivery</dt><dd className="font-medium">{delivery === 0 ? <span className="text-[#4A7C59]">Free</span> : `£${delivery.toFixed(2)}`}</dd></div>
            </dl>
            <Separator className="my-4" />
            <div className="flex items-baseline justify-between">
              <span className="font-semibold text-[#2C2C2A]">Total</span>
              <span className="font-playfair text-xl font-bold text-[#1A3C2B]">£{total.toFixed(2)}</span>
            </div>
          </div>
        </aside>
      </div>
    </div>
  )
}

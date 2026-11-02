"use client"
import { Suspense, useEffect, useRef, useState } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import Link from "next/link"
import { Check, Truck, ClipboardCheck, Sun, Sunset, Moon, Gift, Tag, Loader2, Lock, AlertCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import { useCart } from "@/lib/context/cart-context"
import { useData } from "@/lib/context/data-context"
import { useAuth } from "@/lib/context/auth-context"
import { toast } from "sonner"

const STEPS = [
  { id: 1, label: "Delivery", icon: Truck },
  { id: 2, label: "Review & pay", icon: ClipboardCheck },
]

const SLOTS = [
  { id: "morning", label: "Morning", time: "8am – 12pm", icon: Sun },
  { id: "afternoon", label: "Afternoon", time: "12pm – 5pm", icon: Sunset },
  { id: "evening", label: "Evening", time: "5pm – 9pm", icon: Moon },
] as const
type SlotId = (typeof SLOTS)[number]["id"]

const GIFT_WRAP_FEE = 3.5
const PROMOS: Record<string, number> = { FRESH10: 0.1 }

type Field = "name" | "email" | "phone" | "addressLine1" | "city" | "postcode"
const FIELD_ORDER: Field[] = ["name", "email", "phone", "addressLine1", "city", "postcode"]

const POSTCODE_RE = /^[A-Z]{1,2}\d[A-Z\d]?\s*\d[A-Z]{2}$/i
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function validate(field: Field, value: string): string | null {
  const v = value.trim()
  switch (field) {
    case "name": return v.length >= 2 ? null : "Enter the full name for delivery"
    case "email": return EMAIL_RE.test(v) ? null : "Enter an email like name@example.com"
    case "phone": return !v || /^[\d\s+()-]{7,20}$/.test(v) ? null : "Enter a phone number, e.g. 07700 900123"
    case "addressLine1": return v.length >= 3 ? null : "Enter the first line of your address"
    case "city": return v.length >= 2 ? null : "Enter your town or city"
    case "postcode": return POSTCODE_RE.test(v) ? null : "Enter a UK postcode, e.g. NW4 4BT"
  }
}

export default function CheckoutPage() {
  return (
    <Suspense>
      <Checkout />
    </Suspense>
  )
}

function Checkout() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const { cartItems, getCartTotal, clearCart } = useCart()
  const { placeOrder } = useData()
  const { user } = useAuth()

  const [step, setStep] = useState(1)
  // Only what the user has typed; account details fill any field they haven't touched.
  const [typed, setTyped] = useState<Partial<Record<Field, string>>>({})
  const accountDefaults: Partial<Record<Field, string>> = { name: user?.name, email: user?.email }
  const values = Object.fromEntries(
    FIELD_ORDER.map((f) => [f, typed[f] ?? accountDefaults[f] ?? ""])
  ) as Record<Field, string>
  const [touched, setTouched] = useState<Partial<Record<Field, boolean>>>({})
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({})
  const [slot, setSlot] = useState<SlotId>("morning")
  const [giftMessage, setGiftMessage] = useState("")
  const [giftWrap, setGiftWrap] = useState(false)
  const [promoInput, setPromoInput] = useState("")
  const [promo, setPromo] = useState<string | null>(null)
  const [promoError, setPromoError] = useState<string | null>(null)
  const [submitting, setSubmitting] = useState(false)
  const [formError, setFormError] = useState<string | null>(null)
  const refs = useRef<Partial<Record<Field, HTMLInputElement | null>>>({})

  useEffect(() => {
    if (searchParams.get("cancelled")) toast.info("Payment cancelled — your basket is still here.")
  }, [searchParams])

  const subtotal = getCartTotal()
  const discount = promo ? subtotal * (PROMOS[promo] ?? 0) : 0
  const delivery = subtotal > 25 ? 0 : 3.49
  const wrapFee = giftWrap ? GIFT_WRAP_FEE : 0
  const total = Math.max(0, subtotal - discount + delivery + wrapFee)
  const slotInfo = SLOTS.find((s) => s.id === slot)!

  if (cartItems.length === 0) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-24 text-center">
        <h1 className="font-playfair text-3xl font-bold text-fg">Nothing to check out</h1>
        <p className="mt-2 text-mut">Your basket is empty.</p>
        <Button asChild className="mt-6"><Link href="/marketplace">Browse the marketplace</Link></Button>
      </div>
    )
  }

  const setValue = (f: Field, v: string) => {
    setTyped((s) => ({ ...s, [f]: v }))
    // Once a field has been left, keep it honest as the user corrects it.
    if (touched[f]) setErrors((e) => ({ ...e, [f]: validate(f, v) ?? undefined }))
  }
  const onBlur = (f: Field) => {
    setTouched((t) => ({ ...t, [f]: true }))
    setErrors((e) => ({ ...e, [f]: validate(f, values[f]) ?? undefined }))
  }
  const onFocus = (f: Field) => {
    if (errors[f]) setErrors((e) => ({ ...e, [f]: undefined }))
  }

  const continueToReview = () => {
    const next: Partial<Record<Field, string>> = {}
    for (const f of FIELD_ORDER) {
      const err = validate(f, values[f])
      if (err) next[f] = err
    }
    setTouched(Object.fromEntries(FIELD_ORDER.map((f) => [f, true])))
    setErrors(next)
    const first = FIELD_ORDER.find((f) => next[f])
    if (first) {
      refs.current[first]?.focus()
      refs.current[first]?.scrollIntoView({ behavior: "smooth", block: "center" })
      return
    }
    setStep(2)
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  const applyPromo = () => {
    const code = promoInput.trim().toUpperCase()
    if (!code) { setPromoError("Enter a promo code"); return }
    if (PROMOS[code] === undefined) { setPromoError("That code isn't valid. Check the spelling and try again."); return }
    setPromo(code)
    setPromoError(null)
    toast.success(`${code} applied`)
  }

  const fallbackToDemo = () => {
    placeOrder({
      items: cartItems,
      address: `${values.addressLine1}, ${values.city} ${values.postcode.toUpperCase()}`,
      slotLabel: slotInfo.label,
      total,
    })
    clearCart()
    router.push("/order-confirmation")
  }

  const placeAndPay = async () => {
    if (submitting) return
    setSubmitting(true)
    setFormError(null)
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: cartItems.map((i) => ({ productId: i.id, quantity: i.quantity })),
          ...values,
          slot,
          giftMessage,
          giftWrap,
          promoCode: promo ?? "",
        }),
      })
      const data = await res.json().catch(() => ({}))

      if (res.status === 503 && data.mode === "demo") return fallbackToDemo()
      if (!res.ok) {
        if (data.fieldErrors) {
          setErrors(data.fieldErrors)
          setStep(1)
        }
        setFormError(data.error ?? "Something went wrong. Please try again.")
        return
      }
      if (data.mode === "stripe" && data.url) {
        window.location.assign(data.url) // Stripe-hosted payment page
        return
      }
      clearCart()
      router.push(`/order-confirmation?ref=${encodeURIComponent(data.ref)}`)
    } catch {
      setFormError("We couldn't reach the server. Check your connection and try again.")
    } finally {
      setSubmitting(false)
    }
  }

  const field = (f: Field, label: string, props: React.InputHTMLAttributes<HTMLInputElement> = {}, hint?: string) => {
    const err = errors[f]
    const describedBy = err ? `${f}-error` : hint ? `${f}-hint` : undefined
    return (
      <div>
        <Label htmlFor={f} className="mb-1.5 block">
          {label}
          {props.required === false && <span className="ml-1 font-normal text-mut">(optional)</span>}
        </Label>
        <Input
          id={f}
          name={f}
          ref={(el) => { refs.current[f] = el }}
          value={values[f]}
          onChange={(e) => setValue(f, e.target.value)}
          onBlur={() => onBlur(f)}
          onFocus={() => onFocus(f)}
          aria-invalid={err ? true : undefined}
          aria-describedby={describedBy}
          className={err ? "border-[#C0392B] focus-visible:ring-[#C0392B]/30" : undefined}
          {...props}
          required={props.required !== false}
        />
        {err ? (
          <p id={`${f}-error`} className="mt-1.5 flex items-center gap-1 text-xs text-[#C0392B] dark:text-[#F28B82]">
            <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" /> {err}
          </p>
        ) : hint ? (
          <p id={`${f}-hint`} className="mt-1.5 text-xs text-mut">{hint}</p>
        ) : null}
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
      <h1 className="mb-8 font-playfair text-3xl font-bold text-fg">Checkout</h1>

      {/* Progress */}
      <ol className="mb-10 flex items-center" aria-label="Checkout progress">
        {STEPS.map((s, i) => (
          <li key={s.id} className="flex flex-1 items-center last:flex-none">
            <div className="flex items-center gap-3">
              <span
                aria-current={step === s.id ? "step" : undefined}
                className={`flex h-10 w-10 items-center justify-center rounded-full border-2 transition-colors ${step >= s.id ? "border-brand bg-brand text-white dark:text-[#12201A]" : "border-line bg-surface text-mut"}`}
              >
                {step > s.id ? <Check className="h-5 w-5" /> : <s.icon className="h-5 w-5" />}
              </span>
              <span className={`text-sm font-medium ${step >= s.id ? "text-fg" : "text-mut"}`}>{s.label}</span>
            </div>
            {i < STEPS.length - 1 && <div className={`mx-4 h-0.5 flex-1 ${step > s.id ? "bg-brand" : "bg-line"}`} />}
          </li>
        ))}
      </ol>

      <div className="grid gap-8 lg:grid-cols-[1fr_320px]">
        <div className="rounded-2xl border border-line bg-surface p-6">
          {/* STEP 1 — DELIVERY */}
          {step === 1 && (
            <form
              noValidate
              className="space-y-5"
              onSubmit={(e) => { e.preventDefault(); continueToReview() }}
            >
              <h2 className="font-playfair text-xl font-semibold text-fg">Delivery details</h2>
              <div className="grid gap-4 sm:grid-cols-2">
                {field("name", "Full name", { autoComplete: "name" })}
                {field("email", "Email", { type: "email", autoComplete: "email", inputMode: "email" }, "For your receipt and delivery updates")}
              </div>
              {field("addressLine1", "Address", { autoComplete: "address-line1" })}
              <div className="grid gap-4 sm:grid-cols-3">
                {field("city", "Town or city", { autoComplete: "address-level2" })}
                {field("postcode", "Postcode", { autoComplete: "postal-code", autoCapitalize: "characters" })}
                {field("phone", "Phone", { type: "tel", autoComplete: "tel", inputMode: "tel", required: false })}
              </div>

              <fieldset>
                <legend className="mb-2 text-sm font-medium text-fg">Delivery slot</legend>
                <div className="grid gap-3 sm:grid-cols-3" role="radiogroup">
                  {SLOTS.map((s) => (
                    <button
                      key={s.id}
                      type="button"
                      role="radio"
                      aria-checked={slot === s.id}
                      onClick={() => setSlot(s.id)}
                      className={`flex flex-col items-center rounded-xl border-2 p-4 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8832A] ${slot === s.id ? "border-brand bg-brand/5" : "border-line hover:border-brand/40"}`}
                    >
                      <s.icon className={`h-6 w-6 ${slot === s.id ? "text-brand" : "text-mut"}`} aria-hidden="true" />
                      <span className="mt-2 text-sm font-semibold text-fg">{s.label}</span>
                      <span className="text-xs text-mut">{s.time}</span>
                    </button>
                  ))}
                </div>
              </fieldset>

              <div>
                <Label htmlFor="gift-message" className="mb-1.5 flex items-center gap-1.5">
                  <Gift className="h-4 w-4 text-[#C8832A]" aria-hidden="true" /> Gift message <span className="font-normal text-mut">(optional)</span>
                </Label>
                <textarea
                  id="gift-message"
                  rows={3}
                  maxLength={300}
                  value={giftMessage}
                  onChange={(e) => setGiftMessage(e.target.value)}
                  placeholder="Add a message for the recipient…"
                  className="w-full rounded-lg border border-line bg-surface px-3.5 py-2.5 text-sm text-fg focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20"
                />
              </div>

              <label className={`flex cursor-pointer items-center justify-between rounded-xl border-2 p-4 transition-colors ${giftWrap ? "border-brand bg-brand/5" : "border-line"}`}>
                <span className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#C8832A]/15 text-[#C8832A]"><Gift className="h-5 w-5" aria-hidden="true" /></span>
                  <span>
                    <span className="block text-sm font-semibold text-fg">Add gift wrapping</span>
                    <span className="block text-xs text-mut">Recycled wrap and ribbon · +£{GIFT_WRAP_FEE.toFixed(2)}</span>
                  </span>
                </span>
                <input type="checkbox" checked={giftWrap} onChange={(e) => setGiftWrap(e.target.checked)} className="h-5 w-5 accent-[#1A3C2B]" />
              </label>

              <Button type="submit" className="w-full" size="lg">Continue to review</Button>
            </form>
          )}

          {/* STEP 2 — REVIEW & PAY */}
          {step === 2 && (
            <div className="space-y-5">
              <h2 className="font-playfair text-xl font-semibold text-fg">Review your order</h2>
              <ul className="space-y-3">
                {cartItems.map((item) => (
                  <li key={item.id} className="flex items-center gap-3">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={item.image || item.imageUrl} alt="" className="h-14 w-14 rounded-lg object-cover" />
                    <div className="flex-1">
                      <p className="text-sm font-semibold text-fg">{item.name}</p>
                      <p className="text-xs text-mut">Qty {item.quantity} · {item.farm}</p>
                    </div>
                    <span className="text-sm font-semibold text-brand">£{(item.price * item.quantity).toFixed(2)}</span>
                  </li>
                ))}
              </ul>
              <Separator />
              <div className="flex items-start justify-between gap-4 rounded-xl bg-brand/5 p-4 text-sm text-fg">
                <p>
                  Delivering to <strong>{values.name}</strong>, {values.addressLine1}, {values.city} {values.postcode.toUpperCase()}
                  <br />
                  <span className="text-mut">{slotInfo.label} slot ({slotInfo.time})</span>
                </p>
                <button type="button" onClick={() => setStep(1)} className="shrink-0 font-medium text-brand underline-offset-2 hover:underline">Edit</button>
              </div>

              <div>
                <Label htmlFor="promo" className="mb-1.5 flex items-center gap-1.5"><Tag className="h-4 w-4 text-[#C8832A]" aria-hidden="true" /> Promo code</Label>
                <div className="flex gap-2">
                  <Input
                    id="promo"
                    value={promoInput}
                    onChange={(e) => { setPromoInput(e.target.value); setPromoError(null) }}
                    onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); applyPromo() } }}
                    aria-invalid={promoError ? true : undefined}
                    aria-describedby={promoError ? "promo-error" : undefined}
                    autoCapitalize="characters"
                  />
                  <Button type="button" variant="outline" onClick={applyPromo}>Apply</Button>
                </div>
                {promoError && <p id="promo-error" className="mt-1.5 text-xs text-[#C0392B] dark:text-[#F28B82]">{promoError}</p>}
                {promo && <p className="mt-1.5 text-xs text-[#4A7C59]">{promo} applied — {Math.round((PROMOS[promo] ?? 0) * 100)}% off</p>}
              </div>

              {formError && (
                <div role="alert" className="flex items-start gap-2 rounded-xl border border-[#C0392B]/30 bg-[#C0392B]/5 p-3 text-sm text-fg">
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#C0392B]" aria-hidden="true" /> {formError}
                </div>
              )}

              <div className="flex gap-3">
                <Button type="button" variant="outline" className="flex-1" onClick={() => setStep(1)}>Back</Button>
                <Button type="button" className="flex-1 bg-[#C8832A] text-white hover:bg-[#C8832A]/90" onClick={placeAndPay} aria-busy={submitting}>
                  {submitting ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> : <Lock className="h-4 w-4" aria-hidden="true" />}
                  {submitting ? "Starting secure payment…" : `Pay £${total.toFixed(2)}`}
                </Button>
              </div>
              <p className="text-center text-xs text-mut">You&apos;ll enter card details on Stripe&apos;s secure payment page. AgroNet never sees your card number.</p>
            </div>
          )}
        </div>

        {/* Summary */}
        <aside className="lg:sticky lg:top-24 lg:h-fit">
          <div className="rounded-2xl border border-line bg-surface p-6">
            <h2 className="font-playfair text-lg font-semibold text-fg">Summary</h2>
            <dl className="mt-4 space-y-2.5 text-sm">
              <div className="flex justify-between"><dt className="text-mut">Subtotal</dt><dd className="font-medium text-fg">£{subtotal.toFixed(2)}</dd></div>
              {discount > 0 && <div className="flex justify-between"><dt className="text-mut">Discount ({promo})</dt><dd className="font-medium text-[#4A7C59]">-£{discount.toFixed(2)}</dd></div>}
              {giftWrap && <div className="flex justify-between"><dt className="text-mut">Gift wrap</dt><dd className="font-medium text-fg">£{GIFT_WRAP_FEE.toFixed(2)}</dd></div>}
              <div className="flex justify-between"><dt className="text-mut">Delivery</dt><dd className="font-medium text-fg">{delivery === 0 ? <span className="text-[#4A7C59]">Free</span> : `£${delivery.toFixed(2)}`}</dd></div>
            </dl>
            {delivery > 0 && (
              <p className="mt-2 text-xs text-mut">Add £{(25.01 - subtotal).toFixed(2)} more for free delivery.</p>
            )}
            <Separator className="my-4" />
            <div className="flex items-baseline justify-between">
              <span className="font-semibold text-fg">Total</span>
              <span className="font-playfair text-xl font-bold text-brand">£{total.toFixed(2)}</span>
            </div>
            <p className="mt-1 text-xs text-mut">Final prices are confirmed against current stock when you pay.</p>
          </div>
        </aside>
      </div>
    </div>
  )
}

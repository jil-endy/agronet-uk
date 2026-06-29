"use client"
import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import {
  Leaf, ShoppingBasket, Tractor, Building2, Briefcase, Landmark, ArrowLeft, ArrowRight, Check,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { toast } from "sonner"
import { useAuth, type Role } from "@/lib/context/auth-context"

const ROLES = [
  { id: "consumer", label: "Consumer", icon: ShoppingBasket, desc: "Buy fresh produce direct from UK farms for your home.", dest: "/dashboard/consumer" },
  { id: "farmer", label: "Farmer", icon: Tractor, desc: "Sell your produce, manage orders and grow your business.", dest: "/dashboard/farmer" },
  { id: "b2b", label: "B2B Business", icon: Briefcase, desc: "Source produce for your restaurant, cafe or shop at scale.", dest: "/dashboard/b2b" },
  { id: "enterprise", label: "Enterprise", icon: Building2, desc: "Large-scale procurement with full traceability and reporting.", dest: "/dashboard/enterprise" },
  { id: "government", label: "Government Buyer", icon: Landmark, desc: "Procure British produce for schools, hospitals and councils.", dest: "/dashboard/government" },
]

export default function RegisterPage() {
  const router = useRouter()
  const { register } = useAuth()
  const [step, setStep] = useState(1)
  const [role, setRole] = useState<string | null>(null)
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [organisation, setOrganisation] = useState("")
  const selected = ROLES.find((r) => r.id === role)

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault()
    if (!selected) return
    register({ name, email, role: selected.id as Role, organisation: organisation || undefined })
    toast.success("Account created! Welcome to AgroNet.")
    router.push(selected.dest)
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="text-center">
        <Link href="/" className="inline-flex items-center gap-2">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#1A3C2B]"><Leaf className="h-5 w-5 text-[#C8832A]" /></span>
          <span className="font-playfair text-2xl font-bold text-[#1A3C2B]">AgroNet UK</span>
        </Link>
        <h1 className="mt-6 font-playfair text-3xl font-bold text-[#2C2C2A]">Create your account</h1>
        <p className="mt-1 text-[#6B7280]">Join the marketplace connecting British farms to tables.</p>
      </div>

      {/* Progress indicator */}
      <div className="mx-auto mt-8 flex max-w-xs items-center">
        {[1, 2].map((n, i) => (
          <div key={n} className="flex flex-1 items-center">
            <span className={`flex h-9 w-9 items-center justify-center rounded-full border-2 text-sm font-semibold ${step >= n ? "border-[#1A3C2B] bg-[#1A3C2B] text-white" : "border-[#E5E7EB] bg-white text-[#6B7280]"}`}>
              {step > n ? <Check className="h-4 w-4" /> : n}
            </span>
            {i === 0 && <span className={`mx-2 h-0.5 flex-1 ${step > 1 ? "bg-[#1A3C2B]" : "bg-[#E5E7EB]"}`} />}
          </div>
        ))}
      </div>
      <div className="mx-auto mt-2 flex max-w-xs justify-between text-xs font-medium text-[#6B7280]">
        <span>Choose role</span><span>Your details</span>
      </div>

      {/* Step 1: role selection */}
      {step === 1 && (
        <div className="mt-10">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {ROLES.map((r) => (
              <button key={r.id} onClick={() => setRole(r.id)}
                className={`flex flex-col rounded-2xl border-2 p-6 text-left transition-all ${role === r.id ? "border-[#1A3C2B] bg-[#1A3C2B]/5 shadow-sm" : "border-[#E5E7EB] bg-white hover:border-[#1A3C2B]/40"}`}>
                <span className={`flex h-12 w-12 items-center justify-center rounded-xl ${role === r.id ? "bg-[#1A3C2B] text-white" : "bg-[#1A3C2B]/8 text-[#1A3C2B]"}`}>
                  <r.icon className="h-6 w-6" />
                </span>
                <h3 className="mt-4 font-playfair text-lg font-semibold text-[#2C2C2A]">{r.label}</h3>
                <p className="mt-1 text-sm text-[#6B7280]">{r.desc}</p>
              </button>
            ))}
          </div>
          <div className="mt-8 flex justify-center">
            <Button size="lg" disabled={!role} onClick={() => setStep(2)}>Continue <ArrowRight className="h-4 w-4" /></Button>
          </div>
        </div>
      )}

      {/* Step 2: details */}
      {step === 2 && selected && (
        <div className="mx-auto mt-10 max-w-md">
          <div className="mb-6 flex items-center gap-3 rounded-xl bg-[#1A3C2B]/5 p-4">
            <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#1A3C2B] text-white"><selected.icon className="h-5 w-5" /></span>
            <div>
              <p className="text-sm font-semibold text-[#2C2C2A]">Registering as {selected.label}</p>
              <button onClick={() => setStep(1)} className="text-xs text-[#1A3C2B] hover:underline">Change role</button>
            </div>
          </div>

          <form className="space-y-5" onSubmit={handleRegister}>
            <div><Label className="mb-1.5 block">Full name</Label><Input required placeholder="Alex Morgan" value={name} onChange={(e) => setName(e.target.value)} /></div>
            {role !== "consumer" && (
              <div><Label className="mb-1.5 block">{role === "farmer" ? "Farm name" : "Organisation name"}</Label><Input required placeholder={role === "farmer" ? "Greendale Organics" : "Your organisation"} value={organisation} onChange={(e) => setOrganisation(e.target.value)} /></div>
            )}
            <div><Label className="mb-1.5 block">Email</Label><Input required type="email" placeholder="you@email.co.uk" value={email} onChange={(e) => setEmail(e.target.value)} /></div>
            <div><Label className="mb-1.5 block">Password</Label><Input required type="password" placeholder="Create a password" /></div>

            <label className="flex cursor-pointer items-start gap-2 text-sm text-[#6B7280]">
              <input required type="checkbox" className="mt-0.5 h-4 w-4 accent-[#1A3C2B]" />
              I agree to AgroNet&apos;s <Link href="/" className="text-[#1A3C2B] hover:underline">Terms</Link> and <Link href="/" className="text-[#1A3C2B] hover:underline">Privacy Policy</Link>.
            </label>

            <div className="flex gap-3">
              <Button type="button" variant="outline" onClick={() => setStep(1)}><ArrowLeft className="h-4 w-4" /> Back</Button>
              <Button type="submit" className="flex-1">Create account</Button>
            </div>
          </form>

          <p className="mt-6 text-center text-sm text-[#6B7280]">
            Already have an account? <Link href="/login" className="font-semibold text-[#1A3C2B] hover:underline">Sign in</Link>
          </p>
        </div>
      )}
    </div>
  )
}

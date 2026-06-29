"use client"
import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Leaf, Mail, Lock, Eye, EyeOff } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { toast } from "sonner"
import { useAuth, dashboardPath } from "@/lib/context/auth-context"

export default function LoginPage() {
  const router = useRouter()
  const { login } = useAuth()
  const [showPwd, setShowPwd] = useState(false)
  const [email, setEmail] = useState("alex@email.co.uk")

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    // Demo accounts: prefix the email to sign in with a specific role,
    // e.g. farmer@…, b2b@…, enterprise@…, gov@… — anything else is a consumer.
    const local = email.toLowerCase()
    const role =
      local.startsWith("farmer") ? "farmer" :
      local.startsWith("b2b") || local.startsWith("wholesale") ? "b2b" :
      local.startsWith("enterprise") ? "enterprise" :
      local.startsWith("gov") ? "government" :
      local.startsWith("admin") ? "admin" : "consumer"
    const user = login(email, role)
    toast.success(`Welcome back, ${user.name}!`)
    const next = new URLSearchParams(window.location.search).get("next")
    router.push(next || dashboardPath(user.role))
  }

  return (
    <div className="grid min-h-[calc(100vh-4rem)] lg:grid-cols-2">
      {/* Brand panel */}
      <div className="relative hidden overflow-hidden bg-[#1A3C2B] lg:block">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="https://images.unsplash.com/photo-1464226184884-fa280b87c399?auto=format&fit=crop&w=1200&q=80" alt="UK farm field" className="absolute inset-0 h-full w-full object-cover opacity-25" />
        <div className="relative flex h-full flex-col justify-between p-12">
          <Link href="/" className="flex items-center gap-2">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10"><Leaf className="h-5 w-5 text-[#C8832A]" /></span>
            <span className="font-playfair text-2xl font-bold text-white">AgroNet UK</span>
          </Link>
          <div>
            <h2 className="font-playfair text-4xl font-bold leading-tight text-white">Welcome back to the table.</h2>
            <p className="mt-4 max-w-md text-white/75">Sign in to track orders, manage your weekly veg box and discover what&apos;s fresh from your favourite farms.</p>
          </div>
          <p className="text-sm text-white/50">© {new Date().getFullYear()} AgroNet UK Ltd.</p>
        </div>
      </div>

      {/* Form */}
      <div className="flex items-center justify-center px-4 py-12 sm:px-6">
        <div className="w-full max-w-sm">
          <h1 className="font-playfair text-3xl font-bold text-[#2C2C2A]">Sign in</h1>
          <p className="mt-1 text-[#6B7280]">Enter your details to access your account.</p>

          <form className="mt-8 space-y-5" onSubmit={handleLogin}>
            <div>
              <Label htmlFor="email" className="mb-1.5 block">Email</Label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#9CA3AF]" />
                <Input id="email" type="email" required placeholder="you@email.co.uk" className="pl-10" value={email} onChange={(e) => setEmail(e.target.value)} />
              </div>
              <p className="mt-1.5 text-xs text-[#6B7280]">Tip: try <code className="rounded bg-[#1A3C2B]/5 px-1">farmer@demo.uk</code> to sign in as a farmer.</p>
            </div>
            <div>
              <div className="mb-1.5 flex items-center justify-between">
                <Label htmlFor="password">Password</Label>
                <Link href="/login" className="text-xs text-[#1A3C2B] hover:underline">Forgot password?</Link>
              </div>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#9CA3AF]" />
                <Input id="password" type={showPwd ? "text" : "password"} required placeholder="••••••••" className="pl-10 pr-10" defaultValue="password" />
                <button type="button" onClick={() => setShowPwd((v) => !v)} className="absolute right-3 top-1/2 -translate-y-1/2 text-[#9CA3AF]">
                  {showPwd ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            <label className="flex cursor-pointer items-center gap-2 text-sm text-[#2C2C2A]">
              <input type="checkbox" className="h-4 w-4 accent-[#1A3C2B]" defaultChecked /> Remember me
            </label>

            <Button type="submit" size="lg" className="w-full">Sign in</Button>
          </form>

          <div className="my-6 flex items-center gap-3">
            <span className="h-px flex-1 bg-[#E5E7EB]" />
            <span className="text-xs text-[#6B7280]">OR</span>
            <span className="h-px flex-1 bg-[#E5E7EB]" />
          </div>

          <Button variant="outline" size="lg" className="w-full" onClick={() => toast.message("Google sign-in (demo)")}>
            <svg className="h-4 w-4" viewBox="0 0 24 24"><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.27-4.74 3.27-8.1Z"/><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84A11 11 0 0 0 12 23Z"/><path fill="#FBBC05" d="M5.84 14.1a6.6 6.6 0 0 1 0-4.2V7.06H2.18a11 11 0 0 0 0 9.88l3.66-2.84Z"/><path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84C6.71 7.31 9.14 5.38 12 5.38Z"/></svg>
            Continue with Google
          </Button>

          <p className="mt-6 text-center text-sm text-[#6B7280]">
            New to AgroNet? <Link href="/register" className="font-semibold text-[#1A3C2B] hover:underline">Create an account</Link>
          </p>
        </div>
      </div>
    </div>
  )
}

"use client"
import { useState } from "react"
import { Gift, Copy, Mail, Users, HandCoins, Check, Send } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { useAuth } from "@/lib/context/auth-context"
import { usePersistentState } from "@/lib/use-persistent-state"
import { toast } from "sonner"

export default function ReferralPage() {
  const { user } = useAuth()
  const code = (user ? `${user.name.split(" ")[0].toUpperCase()}` : "AGRONET") + "-FRESH"
  const link = `https://agronet-uk-web.vercel.app/register?ref=${code}`
  const [invites, setInvites] = usePersistentState<string[]>("agronet:invites", [])
  const [email, setEmail] = useState("")

  const copy = (text: string, label: string) => {
    navigator.clipboard?.writeText(text)
    toast.success(`${label} copied!`)
  }

  const invite = () => {
    if (!email.includes("@")) { toast.error("Enter a valid email"); return }
    setInvites((list) => (list.includes(email) ? list : [email, ...list]))
    toast.success(`Invite sent to ${email}`)
    setEmail("")
  }

  const earned = invites.length * 10

  return (
    <div>
      <section className="bg-[#1A3C2B] py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Badge className="mb-3 bg-[#C8832A] text-white"><Gift className="mr-1 h-3 w-3" />Refer a friend</Badge>
          <h1 className="font-playfair text-3xl font-bold text-white sm:text-4xl">Give £10, get £10</h1>
          <p className="mt-2 max-w-xl text-white/80">Share AgroNet with friends. They get £10 off their first order, and you get £10 credit when they shop.</p>
        </div>
      </section>

      <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
        {/* Stats */}
        <div className="mb-8 grid gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-[#E5E7EB] bg-white p-5 text-center">
            <span className="mx-auto flex h-11 w-11 items-center justify-center rounded-xl bg-[#1A3C2B]/8 text-[#1A3C2B]"><Users className="h-5 w-5" /></span>
            <p className="mt-2 font-playfair text-3xl font-bold text-[#2C2C2A]">{invites.length}</p>
            <p className="text-xs text-[#6B7280]">Friends invited</p>
          </div>
          <div className="rounded-2xl border border-[#E5E7EB] bg-white p-5 text-center">
            <span className="mx-auto flex h-11 w-11 items-center justify-center rounded-xl bg-[#4A7C59]/12 text-[#4A7C59]"><HandCoins className="h-5 w-5" /></span>
            <p className="mt-2 font-playfair text-3xl font-bold text-[#2C2C2A]">£{earned}</p>
            <p className="text-xs text-[#6B7280]">Credit earned</p>
          </div>
          <div className="rounded-2xl border border-[#E5E7EB] bg-white p-5 text-center">
            <span className="mx-auto flex h-11 w-11 items-center justify-center rounded-xl bg-[#C8832A]/15 text-[#C8832A]"><Gift className="h-5 w-5" /></span>
            <p className="mt-2 font-playfair text-3xl font-bold text-[#2C2C2A]">£10</p>
            <p className="text-xs text-[#6B7280]">Per referral</p>
          </div>
        </div>

        {/* Code + link */}
        <div className="rounded-2xl border border-[#E5E7EB] bg-white p-6">
          <p className="text-sm font-semibold text-[#2C2C2A]">Your referral code</p>
          <div className="mt-2 flex gap-2">
            <code className="flex flex-1 items-center rounded-lg border border-[#E5E7EB] bg-[#FAF7F2] px-4 py-3 font-mono text-lg font-bold text-[#1A3C2B]">{code}</code>
            <Button onClick={() => copy(code, "Code")}><Copy className="h-4 w-4" /> Copy</Button>
          </div>
          <p className="mt-4 text-sm font-semibold text-[#2C2C2A]">Your referral link</p>
          <div className="mt-2 flex gap-2">
            <Input readOnly value={link} className="flex-1 text-xs" />
            <Button variant="outline" onClick={() => copy(link, "Link")}><Copy className="h-4 w-4" /></Button>
          </div>
        </div>

        {/* Invite by email */}
        <div className="mt-6 rounded-2xl border border-[#E5E7EB] bg-white p-6">
          <p className="flex items-center gap-1.5 text-sm font-semibold text-[#2C2C2A]"><Mail className="h-4 w-4 text-[#C8832A]" /> Invite by email</p>
          <div className="mt-3 flex gap-2">
            <Input type="email" value={email} onChange={(e) => setEmail(e.target.value)} onKeyDown={(e) => e.key === "Enter" && invite()} placeholder="friend@email.co.uk" className="flex-1" />
            <Button onClick={invite}><Send className="h-4 w-4" /> Send</Button>
          </div>

          {invites.length > 0 && (
            <div className="mt-4 space-y-2">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#6B7280]">Invited</p>
              {invites.map((e) => (
                <div key={e} className="flex items-center gap-2 rounded-lg bg-[#1A3C2B]/[0.04] px-3 py-2 text-sm text-[#2C2C2A]">
                  <Check className="h-4 w-4 text-[#4A7C59]" /> {e}<span className="ml-auto text-xs text-[#6B7280]">Pending</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

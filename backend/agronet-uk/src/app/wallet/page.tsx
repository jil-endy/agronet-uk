"use client"
import { useState } from "react"
import { Wallet, Plus, Gift, ArrowUpRight, ArrowDownLeft, CreditCard, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { useData } from "@/lib/context/data-context"
import { toast } from "sonner"

const TOPUPS = [10, 25, 50, 100]

const txIcon: Record<string, typeof Plus> = {
  topup: Plus,
  giftcard: Gift,
  payment: ArrowUpRight,
  refund: ArrowDownLeft,
}

export default function WalletPage() {
  const { walletBalance, walletTxns, topUpWallet, redeemGiftCard } = useData()
  const [giftCode, setGiftCode] = useState("")

  const redeem = () => {
    const amount = redeemGiftCard(giftCode)
    if (amount > 0) { toast.success(`£${amount.toFixed(2)} added to your wallet!`); setGiftCode("") }
    else toast.error("Enter a gift card code")
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      <h1 className="mb-2 font-playfair text-3xl font-bold text-[#2C2C2A]">Wallet</h1>
      <p className="mb-8 text-[#6B7280]">Top up, redeem gift cards and pay faster at checkout.</p>

      {/* Balance card */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#1A3C2B] to-[#2d5942] p-6 text-white shadow-lg">
        <div className="absolute -right-8 -top-8 h-40 w-40 rounded-full bg-[#C8832A]/20" />
        <div className="relative">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-2 text-sm text-white/70"><Wallet className="h-4 w-4" /> AgroNet Wallet</span>
            <Sparkles className="h-5 w-5 text-[#C8832A]" />
          </div>
          <p className="mt-3 font-playfair text-5xl font-bold">£{walletBalance.toFixed(2)}</p>
          <p className="mt-1 text-sm text-white/60">Available balance</p>
          <div className="mt-5 flex items-center gap-2 text-xs text-white/70">
            <CreditCard className="h-4 w-4" /> •••• •••• •••• {String(2026).padStart(4, "0")}
          </div>
        </div>
      </div>

      <div className="mt-6 grid gap-6 sm:grid-cols-2">
        {/* Top up */}
        <div className="rounded-2xl border border-[#E5E7EB] bg-white p-6">
          <h2 className="flex items-center gap-2 font-playfair text-lg font-semibold text-[#2C2C2A]"><Plus className="h-5 w-5 text-[#4A7C59]" /> Top up</h2>
          <div className="mt-4 grid grid-cols-2 gap-3">
            {TOPUPS.map((amt) => (
              <button key={amt} onClick={() => { topUpWallet(amt); toast.success(`£${amt} added to wallet`) }}
                className="rounded-xl border-2 border-[#E5E7EB] py-3 font-semibold text-[#1A3C2B] transition-colors hover:border-[#1A3C2B] hover:bg-[#1A3C2B]/5">
                +£{amt}
              </button>
            ))}
          </div>
        </div>

        {/* Gift card */}
        <div className="rounded-2xl border border-[#E5E7EB] bg-white p-6">
          <h2 className="flex items-center gap-2 font-playfair text-lg font-semibold text-[#2C2C2A]"><Gift className="h-5 w-5 text-[#C8832A]" /> Redeem gift card</h2>
          <p className="mt-1 text-sm text-[#6B7280]">Enter a gift card code to add credit.</p>
          <div className="mt-4 flex gap-2">
            <Input value={giftCode} onChange={(e) => setGiftCode(e.target.value)} placeholder="e.g. AGRO25-XXXX" onKeyDown={(e) => e.key === "Enter" && redeem()} />
            <Button onClick={redeem}>Redeem</Button>
          </div>
          <p className="mt-2 text-xs text-[#9CA3AF]">Try <code className="rounded bg-[#1A3C2B]/5 px-1">AGRO25-GIFT</code> for £25.</p>
        </div>
      </div>

      {/* Transactions */}
      <div className="mt-6 rounded-2xl border border-[#E5E7EB] bg-white p-6">
        <h2 className="mb-4 font-playfair text-lg font-semibold text-[#2C2C2A]">Transactions</h2>
        <div className="space-y-1">
          {walletTxns.map((t) => {
            const Icon = txIcon[t.type] ?? Plus
            const credit = t.amount >= 0
            return (
              <div key={t.id} className="flex items-center gap-3 rounded-xl px-2 py-3 hover:bg-[#FAF7F2]">
                <span className={`flex h-9 w-9 items-center justify-center rounded-full ${credit ? "bg-[#4A7C59]/10 text-[#4A7C59]" : "bg-[#C0392B]/10 text-[#C0392B]"}`}>
                  <Icon className="h-4 w-4" />
                </span>
                <div className="flex-1">
                  <p className="text-sm font-medium text-[#2C2C2A]">{t.label}</p>
                  <p className="text-xs text-[#6B7280]">{t.date}</p>
                </div>
                <Badge className={credit ? "bg-[#4A7C59] text-white" : "bg-[#C0392B] text-white"}>
                  {credit ? "+" : "−"}£{Math.abs(t.amount).toFixed(2)}
                </Badge>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

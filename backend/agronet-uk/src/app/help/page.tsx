"use client"
import { useState } from "react"
import Link from "next/link"
import { LifeBuoy, ChevronDown, MessageSquare, Mail, BookOpen } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { FAQS } from "@/lib/mock-data"

export default function HelpPage() {
  const [open, setOpen] = useState<number | null>(0)

  return (
    <div>
      <section className="bg-[#1A3C2B] py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Badge className="mb-3 bg-[#C8832A] text-white"><LifeBuoy className="mr-1 h-3 w-3" />Help Centre</Badge>
          <h1 className="font-playfair text-3xl font-bold text-white sm:text-4xl">How can we help?</h1>
          <p className="mt-2 max-w-xl text-white/80">Answers to the questions we hear most. Can&apos;t find what you need? Get in touch.</p>
        </div>
      </section>

      <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
        <h2 className="mb-4 font-playfair text-2xl font-bold text-fg">Frequently asked questions</h2>
        <div className="space-y-3">
          {FAQS.map((f, i) => {
            const isOpen = open === i
            return (
              <div key={i} className="overflow-hidden rounded-2xl border border-line bg-surface">
                <button onClick={() => setOpen(isOpen ? null : i)} className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left">
                  <span className="font-semibold text-fg">{f.q}</span>
                  <ChevronDown className={`h-5 w-5 shrink-0 text-brand transition-transform ${isOpen ? "rotate-180" : ""}`} />
                </button>
                {isOpen && <p className="border-t border-line px-5 py-4 text-sm leading-relaxed text-mut">{f.a}</p>}
              </div>
            )
          })}
        </div>

        {/* Contact options */}
        <div className="mt-10 grid gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-line bg-surface p-5 text-center">
            <span className="mx-auto flex h-11 w-11 items-center justify-center rounded-xl bg-[#1A3C2B]/8 text-brand"><MessageSquare className="h-5 w-5" /></span>
            <p className="mt-3 font-semibold text-fg">Message a farm</p>
            <Button asChild variant="link" className="text-brand"><Link href="/messages">Open messages</Link></Button>
          </div>
          <div className="rounded-2xl border border-line bg-surface p-5 text-center">
            <span className="mx-auto flex h-11 w-11 items-center justify-center rounded-xl bg-[#1A3C2B]/8 text-brand"><Mail className="h-5 w-5" /></span>
            <p className="mt-3 font-semibold text-fg">Email support</p>
            <a href="mailto:hello@agronet.uk" className="text-sm font-medium text-brand hover:underline">hello@agronet.uk</a>
          </div>
          <div className="rounded-2xl border border-line bg-surface p-5 text-center">
            <span className="mx-auto flex h-11 w-11 items-center justify-center rounded-xl bg-[#1A3C2B]/8 text-brand"><BookOpen className="h-5 w-5" /></span>
            <p className="mt-3 font-semibold text-fg">How it works</p>
            <Button asChild variant="link" className="text-brand"><Link href="/how-it-works">Learn more</Link></Button>
          </div>
        </div>
      </div>
    </div>
  )
}

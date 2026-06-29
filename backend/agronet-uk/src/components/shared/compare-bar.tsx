"use client"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Scale, X, ArrowRight } from "lucide-react"
import { useData } from "@/lib/context/data-context"
import { productById } from "@/lib/mock-data"
import { Button } from "@/components/ui/button"

export function CompareBar() {
  const pathname = usePathname()
  const { compareList, toggleCompare, clearCompare } = useData()

  // Hide on the compare page itself, and when nothing is selected.
  if (compareList.length === 0 || pathname === "/compare") return null

  const items = compareList.map((id) => productById(id)).filter((p): p is NonNullable<typeof p> => !!p)

  return (
    <div className="fixed inset-x-0 bottom-4 z-40 flex justify-center px-4">
      <div className="flex w-full max-w-2xl items-center gap-3 rounded-2xl border border-[#E5E7EB] bg-white p-3 shadow-[0_8px_30px_rgba(26,60,43,0.18)]">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#1A3C2B] text-white"><Scale className="h-4 w-4" /></span>
        <div className="flex flex-1 items-center gap-2 overflow-x-auto">
          {items.map((p) => (
            <div key={p.id} className="relative shrink-0">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={p.image} alt={p.name} className="h-11 w-11 rounded-lg object-cover" />
              <button onClick={() => toggleCompare(p.id)} className="absolute -right-1.5 -top-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-[#2C2C2A] text-white"><X className="h-3 w-3" /></button>
            </div>
          ))}
          {Array.from({ length: 4 - items.length }).map((_, i) => (
            <div key={i} className="h-11 w-11 shrink-0 rounded-lg border-2 border-dashed border-[#E5E7EB]" />
          ))}
        </div>
        <button onClick={clearCompare} className="hidden text-sm text-[#6B7280] hover:text-[#2C2C2A] sm:block">Clear</button>
        <Button asChild disabled={items.length < 2}>
          <Link href="/compare">Compare <ArrowRight className="h-4 w-4" /></Link>
        </Button>
      </div>
    </div>
  )
}

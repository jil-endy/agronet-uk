"use client"
import { useEffect, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { X, ShoppingBag } from "lucide-react"
import { PRODUCTS } from "@/lib/mock-data"

const PEOPLE = [
  ["Sophie", "Leeds"], ["James", "Bristol"], ["Aisha", "Birmingham"], ["Tom", "Manchester"],
  ["Grace", "Edinburgh"], ["Mohammed", "London"], ["Ella", "Cardiff"], ["Noah", "Glasgow"],
  ["Priya", "Sheffield"], ["Daniel", "Newcastle"], ["Chloe", "Brighton"], ["Liam", "Norwich"],
]

interface Activity { person: string; city: string; product: string; image: string; ago: string }

function randomActivity(): Activity {
  const [person, city] = PEOPLE[Math.floor(Math.random() * PEOPLE.length)]
  const p = PRODUCTS[Math.floor(Math.random() * PRODUCTS.length)]
  const ago = Math.floor(Math.random() * 12) + 1
  return { person, city, product: p.name, image: p.image ?? p.images[0], ago: `${ago} min ago` }
}

export function LiveActivity() {
  const [activity, setActivity] = useState<Activity | null>(null)
  const [dismissed, setDismissed] = useState(false)

  useEffect(() => {
    if (dismissed) return
    let timeout: ReturnType<typeof setTimeout>
    const cycle = () => {
      setActivity(randomActivity())
      timeout = setTimeout(() => {
        setActivity(null)
        timeout = setTimeout(cycle, 6000) // gap between pops
      }, 5000) // visible duration
    }
    const first = setTimeout(cycle, 4000) // initial delay
    return () => { clearTimeout(first); clearTimeout(timeout) }
  }, [dismissed])

  if (dismissed) return null

  return (
    <div className="pointer-events-none fixed bottom-4 left-4 z-30 hidden sm:block">
      <AnimatePresence>
        {activity && (
          <motion.div
            initial={{ opacity: 0, x: -24, scale: 0.95 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: -24, scale: 0.95 }}
            transition={{ type: "spring", stiffness: 220, damping: 22 }}
            className="pointer-events-auto flex max-w-xs items-center gap-3 rounded-2xl border border-[#E5E7EB] bg-white p-3 shadow-[0_8px_30px_rgba(26,60,43,0.15)]"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={activity.image} alt="" className="h-11 w-11 rounded-xl object-cover" />
            <div className="min-w-0 flex-1">
              <p className="text-sm text-[#2C2C2A]">
                <span className="font-semibold">{activity.person}</span> from {activity.city}
              </p>
              <p className="flex items-center gap-1 text-xs text-[#6B7280]">
                <ShoppingBag className="h-3 w-3 text-[#4A7C59]" /> ordered {activity.product}
              </p>
              <p className="text-[10px] text-[#9CA3AF]">{activity.ago}</p>
            </div>
            <button onClick={() => setDismissed(true)} aria-label="Dismiss" className="text-[#9CA3AF] hover:text-[#2C2C2A]"><X className="h-3.5 w-3.5" /></button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

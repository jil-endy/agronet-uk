"use client"
import { useState } from "react"
import Link from "next/link"
import { Sun, Snowflake, Leaf, Flower2, CalendarDays } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"]

type Item = { name: string; emoji: string; peak?: boolean }

const SEASONAL: Item[][] = [
  // Jan
  [{ name: "Leeks", emoji: "🧅", peak: true }, { name: "Kale", emoji: "🥬", peak: true }, { name: "Swede", emoji: "🥔" }, { name: "Brussels Sprouts", emoji: "🌱" }, { name: "Parsnips", emoji: "🥕" }, { name: "Beetroot", emoji: "🫐" }],
  // Feb
  [{ name: "Purple Sprouting Broccoli", emoji: "🥦", peak: true }, { name: "Leeks", emoji: "🧅" }, { name: "Cauliflower", emoji: "🥬" }, { name: "Forced Rhubarb", emoji: "🌹", peak: true }, { name: "Chicory", emoji: "🥬" }],
  // Mar
  [{ name: "Purple Sprouting Broccoli", emoji: "🥦", peak: true }, { name: "Spring Onions", emoji: "🧅" }, { name: "Rhubarb", emoji: "🌹", peak: true }, { name: "Watercress", emoji: "🌿" }, { name: "Cauliflower", emoji: "🥬" }],
  // Apr
  [{ name: "Asparagus", emoji: "🌱", peak: true }, { name: "Spring Greens", emoji: "🥬", peak: true }, { name: "Radishes", emoji: "🔴" }, { name: "Rhubarb", emoji: "🌹" }, { name: "Watercress", emoji: "🌿" }],
  // May
  [{ name: "Asparagus", emoji: "🌱", peak: true }, { name: "New Potatoes", emoji: "🥔", peak: true }, { name: "Strawberries", emoji: "🍓" }, { name: "Peas", emoji: "🟢" }, { name: "Spinach", emoji: "🥬" }, { name: "Rocket", emoji: "🌿" }],
  // Jun
  [{ name: "Strawberries", emoji: "🍓", peak: true }, { name: "Asparagus", emoji: "🌱", peak: true }, { name: "New Potatoes", emoji: "🥔", peak: true }, { name: "Peas", emoji: "🟢", peak: true }, { name: "Broad Beans", emoji: "🫛" }, { name: "Cherries", emoji: "🍒" }, { name: "Courgettes", emoji: "🥒" }, { name: "Lettuce", emoji: "🥬" }],
  // Jul
  [{ name: "Raspberries", emoji: "🍇", peak: true }, { name: "Tomatoes", emoji: "🍅", peak: true }, { name: "Courgettes", emoji: "🥒", peak: true }, { name: "Strawberries", emoji: "🍓" }, { name: "Blackcurrants", emoji: "🫐" }, { name: "Runner Beans", emoji: "🫛" }, { name: "Cucumber", emoji: "🥒" }],
  // Aug
  [{ name: "Sweetcorn", emoji: "🌽", peak: true }, { name: "Tomatoes", emoji: "🍅", peak: true }, { name: "Blackberries", emoji: "🫐", peak: true }, { name: "Plums", emoji: "🟣" }, { name: "Aubergine", emoji: "🍆" }, { name: "Runner Beans", emoji: "🫛" }, { name: "Courgettes", emoji: "🥒" }],
  // Sep
  [{ name: "Apples", emoji: "🍎", peak: true }, { name: "Pears", emoji: "🍐", peak: true }, { name: "Plums", emoji: "🟣", peak: true }, { name: "Sweetcorn", emoji: "🌽" }, { name: "Squash", emoji: "🎃" }, { name: "Blackberries", emoji: "🫐" }, { name: "Beetroot", emoji: "🫐" }],
  // Oct
  [{ name: "Pumpkin", emoji: "🎃", peak: true }, { name: "Apples", emoji: "🍎", peak: true }, { name: "Squash", emoji: "🎃", peak: true }, { name: "Wild Mushrooms", emoji: "🍄" }, { name: "Pears", emoji: "🍐" }, { name: "Kale", emoji: "🥬" }, { name: "Chestnuts", emoji: "🌰" }],
  // Nov
  [{ name: "Brussels Sprouts", emoji: "🌱", peak: true }, { name: "Parsnips", emoji: "🥕", peak: true }, { name: "Squash", emoji: "🎃" }, { name: "Leeks", emoji: "🧅" }, { name: "Cranberries", emoji: "🔴" }, { name: "Kale", emoji: "🥬" }, { name: "Chestnuts", emoji: "🌰" }],
  // Dec
  [{ name: "Brussels Sprouts", emoji: "🌱", peak: true }, { name: "Parsnips", emoji: "🥕", peak: true }, { name: "Red Cabbage", emoji: "🥬", peak: true }, { name: "Leeks", emoji: "🧅" }, { name: "Cranberries", emoji: "🔴" }, { name: "Clementines", emoji: "🍊" }, { name: "Swede", emoji: "🥔" }],
]

const SEASON_OF = (m: number) => (m <= 1 || m === 11 ? "Winter" : m <= 4 ? "Spring" : m <= 7 ? "Summer" : "Autumn")
const SEASON_ICON: Record<string, typeof Sun> = { Winter: Snowflake, Spring: Flower2, Summer: Sun, Autumn: Leaf }

export default function SeasonalPage() {
  const [month, setMonth] = useState(5) // June
  const items = SEASONAL[month]
  const season = SEASON_OF(month)
  const SeasonIcon = SEASON_ICON[season]

  return (
    <div>
      <section className="bg-[#1A3C2B] py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Badge className="mb-3 bg-[#C8832A] text-white"><CalendarDays className="mr-1 h-3 w-3" />Eat with the seasons</Badge>
          <h1 className="font-playfair text-3xl font-bold text-white sm:text-4xl">Seasonal Calendar</h1>
          <p className="mt-2 max-w-2xl text-white/80">Food tastes best — and costs less — when it&apos;s in season. See what British farms are harvesting right now.</p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        {/* Month selector */}
        <div className="mb-8 flex flex-wrap gap-2">
          {MONTHS.map((m, i) => (
            <button key={m} onClick={() => setMonth(i)}
              className={`rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors ${i === month ? "bg-[#1A3C2B] text-white" : "border border-[#E5E7EB] bg-white text-[#2C2C2A] hover:border-[#1A3C2B]"}`}>
              {m.slice(0, 3)}
            </button>
          ))}
        </div>

        <div className="mb-6 flex items-center gap-3">
          <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#1A3C2B]/8 text-[#1A3C2B]"><SeasonIcon className="h-6 w-6" /></span>
          <div>
            <h2 className="font-playfair text-2xl font-bold text-[#2C2C2A]">{MONTHS[month]}</h2>
            <p className="text-sm text-[#6B7280]">{season} · {items.length} crops in season</p>
          </div>
        </div>

        {/* Produce grid */}
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {items.map((item) => (
            <div key={item.name} className={`relative overflow-hidden rounded-2xl border p-5 text-center transition-all hover:-translate-y-1 hover:shadow-md ${item.peak ? "border-[#C8832A]/40 bg-[#C8832A]/5" : "border-[#E5E7EB] bg-white"}`}>
              {item.peak && <span className="absolute right-2 top-2 rounded-full bg-[#C8832A] px-2 py-0.5 text-[10px] font-bold text-white">PEAK</span>}
              <span className="text-4xl">{item.emoji}</span>
              <p className="mt-2 font-semibold text-[#2C2C2A]">{item.name}</p>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 rounded-2xl bg-[#4A7C59]/10 p-6 text-center sm:flex-row sm:text-left">
          <div>
            <h3 className="font-playfair text-xl font-bold text-[#2C2C2A]">Shop what&apos;s fresh this month</h3>
            <p className="mt-1 text-sm text-[#6B7280]">Seasonal produce is fresher, cheaper and lower-carbon.</p>
          </div>
          <Button asChild className="bg-[#1A3C2B] hover:bg-[#1A3C2B]/90"><Link href="/marketplace">Browse marketplace</Link></Button>
        </div>
      </div>
    </div>
  )
}

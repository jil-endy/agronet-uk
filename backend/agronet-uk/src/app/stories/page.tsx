"use client"
import { useState } from "react"
import Link from "next/link"
import { Clock, BookOpen, ArrowRight } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { STORIES } from "@/lib/mock-data"

const CATEGORIES = ["All", "Farm Life", "Sustainability", "Producers"]

export default function StoriesPage() {
  const [cat, setCat] = useState("All")
  const stories = cat === "All" ? STORIES : STORIES.filter((s) => s.category === cat)
  const [featured, ...rest] = stories

  return (
    <div>
      <section className="bg-[#1A3C2B] py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Badge className="mb-3 bg-[#C8832A] text-white"><BookOpen className="mr-1 h-3 w-3" />The Field Journal</Badge>
          <h1 className="font-playfair text-3xl font-bold text-white sm:text-4xl">Farm Stories</h1>
          <p className="mt-2 max-w-2xl text-white/80">Meet the growers, makers and stewards behind your food — and the ideas shaping a better food system.</p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-wrap gap-2">
          {CATEGORIES.map((c) => (
            <button key={c} onClick={() => setCat(c)}
              className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${cat === c ? "bg-[#1A3C2B] text-white" : "border border-[#E5E7EB] bg-white text-[#2C2C2A] hover:border-[#1A3C2B]"}`}>
              {c}
            </button>
          ))}
        </div>

        {featured && (
          <Link href={`/stories/${featured.slug}`} className="group mb-10 grid overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white md:grid-cols-2">
            <div className="relative aspect-[16/10] overflow-hidden md:aspect-auto">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={featured.image} alt={featured.title} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
            </div>
            <div className="flex flex-col justify-center p-8">
              <Badge className="w-fit bg-[#1A3C2B]/8 text-[#1A3C2B]">{featured.category}</Badge>
              <h2 className="mt-3 font-playfair text-3xl font-bold text-[#2C2C2A] group-hover:text-[#1A3C2B]">{featured.title}</h2>
              <p className="mt-2 text-[#6B7280]">{featured.excerpt}</p>
              <div className="mt-4 flex items-center gap-3 text-sm text-[#6B7280]">
                <span>{featured.author}</span><span>·</span>
                <span className="flex items-center gap-1"><Clock className="h-3.5 w-3.5" />{featured.readMins} min read</span>
              </div>
              <span className="mt-4 flex items-center gap-1 font-semibold text-[#1A3C2B]">Read story <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></span>
            </div>
          </Link>
        )}

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {rest.map((s) => (
            <Link key={s.id} href={`/stories/${s.slug}`} className="group overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white shadow-[0_1px_3px_rgba(26,60,43,0.06)] transition-shadow hover:shadow-[0_12px_30px_rgba(26,60,43,0.12)]">
              <div className="relative aspect-[16/10] overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={s.image} alt={s.title} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                <Badge className="absolute left-3 top-3 bg-white/90 text-[#1A3C2B]">{s.category}</Badge>
              </div>
              <div className="p-5">
                <h3 className="font-playfair text-lg font-semibold text-[#2C2C2A] group-hover:text-[#1A3C2B]">{s.title}</h3>
                <p className="mt-1 line-clamp-2 text-sm text-[#6B7280]">{s.excerpt}</p>
                <div className="mt-3 flex items-center gap-2 text-xs text-[#6B7280]">
                  <span>{s.date}</span><span>·</span><span className="flex items-center gap-1"><Clock className="h-3 w-3" />{s.readMins} min</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}

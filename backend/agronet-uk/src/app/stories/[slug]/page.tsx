"use client"
import { use } from "react"
import Link from "next/link"
import { notFound } from "next/navigation"
import { Clock, ArrowLeft, ArrowRight } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Avatar } from "@/components/ui/avatar"
import { storyBySlug, STORIES } from "@/lib/mock-data"

export default function StoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params)
  const story = storyBySlug(slug)
  if (!story) notFound()

  const more = STORIES.filter((s) => s.id !== story.id).slice(0, 2)

  return (
    <article>
      {/* Hero */}
      <div className="relative h-[42vh] min-h-[320px] w-full overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={story.image} alt={story.title} className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1A3C2B] via-[#1A3C2B]/40 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 mx-auto max-w-3xl px-4 pb-8 sm:px-6">
          <Badge className="bg-[#C8832A] text-white">{story.category}</Badge>
          <h1 className="mt-3 font-playfair text-3xl font-bold text-white sm:text-4xl">{story.title}</h1>
        </div>
      </div>

      <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
        <Link href="/stories" className="mb-6 inline-flex items-center gap-1 text-sm text-[#1A3C2B] hover:underline"><ArrowLeft className="h-4 w-4" /> All stories</Link>

        {/* Author row */}
        <div className="flex items-center gap-3 border-b border-[#E5E7EB] pb-6">
          <Avatar alt={story.author} className="h-11 w-11" />
          <div>
            <p className="text-sm font-semibold text-[#2C2C2A]">{story.author}</p>
            <p className="flex items-center gap-2 text-xs text-[#6B7280]">{story.farm} · {story.date} · <span className="flex items-center gap-1"><Clock className="h-3 w-3" />{story.readMins} min read</span></p>
          </div>
        </div>

        {/* Body */}
        <div className="prose mt-6 space-y-5">
          <p className="text-lg font-medium leading-relaxed text-[#2C2C2A]">{story.excerpt}</p>
          {story.body.map((p, i) => (
            <p key={i} className="leading-relaxed text-[#2C2C2A]/85">{p}</p>
          ))}
        </div>

        {/* More */}
        <div className="mt-12 border-t border-[#E5E7EB] pt-8">
          <h2 className="mb-4 font-playfair text-xl font-bold text-[#2C2C2A]">More stories</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {more.map((s) => (
              <Link key={s.id} href={`/stories/${s.slug}`} className="group flex gap-3 rounded-2xl border border-[#E5E7EB] bg-white p-3 hover:border-[#1A3C2B]/30">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={s.image} alt={s.title} className="h-16 w-16 rounded-lg object-cover" />
                <div className="min-w-0">
                  <p className="line-clamp-2 text-sm font-semibold text-[#2C2C2A] group-hover:text-[#1A3C2B]">{s.title}</p>
                  <span className="mt-1 flex items-center gap-1 text-xs text-[#1A3C2B]">Read <ArrowRight className="h-3 w-3" /></span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </article>
  )
}

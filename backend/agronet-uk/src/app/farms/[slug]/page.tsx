"use client"
import { use } from "react"
import Link from "next/link"
import { notFound } from "next/navigation"
import {
  MapPin, ShieldCheck, Heart, Share2, Calendar, Ruler, CheckCircle2, Star,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar } from "@/components/ui/avatar"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
import { Stars } from "@/components/shared/stars"
import { ProductCard } from "@/components/shared/product-card"
import { toast } from "sonner"
import { useData } from "@/lib/context/data-context"
import {
  farmBySlug, productsByFarm, eventsForFarm, recipesForFarm, reviewsForFarm,
} from "@/lib/mock-data"

export default function FarmPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params)
  const farm = farmBySlug(slug)
  const { isFollowing, toggleFollow } = useData()

  if (!farm) notFound()

  const following = isFollowing(farm.id)

  const products = productsByFarm(farm.id)
  const events = eventsForFarm(farm.id)
  const recipes = recipesForFarm(farm.id)
  const reviews = reviewsForFarm(farm.id)

  const ratingBreakdown = [5, 4, 3, 2, 1].map((stars) => {
    const count = reviews.filter((r) => Math.round(r.rating) === stars).length
    return { stars, count, pct: reviews.length ? (count / reviews.length) * 100 : 0 }
  })

  return (
    <div>
      {/* Hero */}
      <section className="relative h-72 sm:h-80">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={farm.coverImage} alt={farm.name} className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1A3C2B]/90 to-[#1A3C2B]/20" />
        <div className="absolute bottom-0 left-0 right-0">
          <div className="mx-auto flex max-w-7xl items-end gap-4 px-4 pb-6 sm:px-6 lg:px-8">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={farm.logoImage} alt={`${farm.name} logo`} className="h-20 w-20 rounded-2xl border-4 border-white object-cover shadow-lg" />
            <div className="flex-1 pb-1">
              <div className="flex items-center gap-2">
                <h1 className="font-playfair text-2xl font-bold text-white sm:text-3xl">{farm.name}</h1>
                {farm.verified && <CheckCircle2 className="h-5 w-5 text-[#C8832A]" />}
              </div>
              <p className="mt-1 flex items-center gap-3 text-sm text-white/85">
                <span className="flex items-center gap-1"><MapPin className="h-4 w-4" />{farm.location}</span>
                <span className="flex items-center gap-1"><Star className="h-4 w-4 fill-[#C8832A] text-[#C8832A]" />{farm.rating} ({farm.reviewCount})</span>
              </p>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Action row */}
        <div className="mb-8 flex flex-wrap items-center gap-3">
          <Button onClick={() => { toggleFollow(farm.id); toast.success(following ? "Unfollowed" : `Following ${farm.name}`) }}
            className={following ? "bg-[#C8832A] hover:bg-[#C8832A]/90" : ""}>
            <Heart className={`h-4 w-4 ${following ? "fill-white" : ""}`} /> {following ? "Following" : "Follow farm"}
          </Button>
          <Button variant="outline" onClick={() => toast.success("Share link copied!")}>
            <Share2 className="h-4 w-4" /> Share
          </Button>
          <Badge className="bg-[#1A3C2B]/8 text-[#1A3C2B]">{farm.type}</Badge>
        </div>

        <div className="grid gap-8 lg:grid-cols-[1fr_300px]">
          {/* Main */}
          <div>
            <Tabs defaultValue="products">
              <TabsList className="w-full overflow-x-auto">
                <TabsTrigger value="products">Products ({products.length})</TabsTrigger>
                <TabsTrigger value="events">Events ({events.length})</TabsTrigger>
                <TabsTrigger value="recipes">Recipes ({recipes.length})</TabsTrigger>
                <TabsTrigger value="about">About</TabsTrigger>
                <TabsTrigger value="reviews">Reviews ({reviews.length})</TabsTrigger>
              </TabsList>

              <TabsContent value="products">
                <div className="grid gap-6 sm:grid-cols-2">
                  {products.map((p) => <ProductCard key={p.id} product={p} />)}
                </div>
              </TabsContent>

              <TabsContent value="events">
                <div className="space-y-4">
                  {events.length === 0 && <p className="text-sm text-[#6B7280]">No upcoming events.</p>}
                  {events.map((e) => (
                    <div key={e.id} className="flex gap-4 overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={e.image} alt={e.title} className="h-28 w-40 shrink-0 object-cover" />
                      <div className="flex flex-1 flex-col justify-center py-3 pr-4">
                        <Badge className="mb-1 w-fit bg-[#C8832A] text-white">{e.type}</Badge>
                        <h3 className="font-playfair text-lg font-semibold text-[#2C2C2A]">{e.title}</h3>
                        <p className="text-sm text-[#6B7280]">{e.date} · {e.time}</p>
                        <p className="mt-1 text-sm font-semibold text-[#1A3C2B]">{e.price === 0 ? "Free" : `£${e.price}`}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="recipes">
                <div className="grid gap-6 sm:grid-cols-2">
                  {recipes.map((r) => (
                    <div key={r.id} className="overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={r.image} alt={r.title} className="aspect-[16/9] w-full object-cover" />
                      <div className="p-4">
                        <Badge className="mb-1 bg-[#4A7C59] text-white">{r.difficulty}</Badge>
                        <h3 className="font-playfair text-lg font-semibold text-[#2C2C2A]">{r.title}</h3>
                        <p className="text-xs text-[#6B7280]">{r.prepMins + r.cookMins} min · serves {r.serves}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="about">
                <div className="rounded-2xl border border-[#E5E7EB] bg-white p-6">
                  <h3 className="font-playfair text-xl font-semibold text-[#2C2C2A]">Our Story</h3>
                  <p className="mt-3 leading-relaxed text-[#2C2C2A]/85">{farm.story}</p>

                  <h4 className="mt-7 font-semibold text-[#2C2C2A]">Certifications</h4>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {farm.certifications.map((c) => (
                      <span key={c} className="flex items-center gap-1 rounded-full bg-[#1A3C2B]/6 px-3 py-1 text-sm text-[#1A3C2B]">
                        <ShieldCheck className="h-3.5 w-3.5 text-[#C8832A]" /> {c}
                      </span>
                    ))}
                  </div>

                  <h4 className="mt-7 font-semibold text-[#2C2C2A]">The Team</h4>
                  <div className="mt-3 flex flex-wrap gap-5">
                    {farm.team.map((m) => (
                      <div key={m.name} className="flex items-center gap-3">
                        <Avatar src={m.avatar} alt={m.name} className="h-12 w-12" />
                        <div>
                          <p className="text-sm font-semibold text-[#2C2C2A]">{m.name}</p>
                          <p className="text-xs text-[#6B7280]">{m.role}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="reviews">
                <div className="rounded-2xl border border-[#E5E7EB] bg-white p-6">
                  <div className="flex flex-col gap-6 sm:flex-row">
                    <div className="text-center sm:w-48">
                      <p className="font-playfair text-5xl font-bold text-[#1A3C2B]">{farm.rating}</p>
                      <Stars rating={farm.rating} className="mt-2 justify-center" />
                      <p className="mt-1 text-sm text-[#6B7280]">{farm.reviewCount} reviews</p>
                    </div>
                    <div className="flex-1 space-y-1.5">
                      {ratingBreakdown.map((b) => (
                        <div key={b.stars} className="flex items-center gap-2 text-sm">
                          <span className="w-3 text-[#6B7280]">{b.stars}</span>
                          <Star className="h-3.5 w-3.5 fill-[#C8832A] text-[#C8832A]" />
                          <Progress value={b.pct} className="h-2 flex-1" indicatorClassName="bg-[#C8832A]" />
                          <span className="w-6 text-right text-xs text-[#6B7280]">{b.count}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 space-y-4 border-t border-[#E5E7EB] pt-6">
                    {reviews.map((r) => (
                      <div key={r.id} className="flex gap-3">
                        <Avatar src={r.avatar} alt={r.author} />
                        <div>
                          <div className="flex items-center gap-2">
                            <p className="text-sm font-semibold text-[#2C2C2A]">{r.author}</p>
                            <Stars rating={r.rating} size={12} />
                            <span className="text-xs text-[#6B7280]">{r.date}</span>
                          </div>
                          <p className="mt-0.5 text-sm font-medium text-[#2C2C2A]">{r.title}</p>
                          <p className="text-sm text-[#6B7280]">{r.body}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </TabsContent>
            </Tabs>
          </div>

          {/* Sidebar — Farm Journey */}
          <aside className="lg:sticky lg:top-24 lg:h-fit">
            <div className="rounded-2xl border border-[#E5E7EB] bg-white p-6">
              <h3 className="font-playfair text-lg font-semibold text-[#2C2C2A]">Farm Journey</h3>
              <dl className="mt-4 space-y-4 text-sm">
                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#1A3C2B]/8"><Calendar className="h-4 w-4 text-[#1A3C2B]" /></span>
                  <div><dt className="text-[#6B7280]">Established</dt><dd className="font-semibold text-[#2C2C2A]">{farm.established}</dd></div>
                </div>
                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#1A3C2B]/8"><Ruler className="h-4 w-4 text-[#1A3C2B]" /></span>
                  <div><dt className="text-[#6B7280]">Farm size</dt><dd className="font-semibold text-[#2C2C2A]">{farm.sizeAcres} acres</dd></div>
                </div>
                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#1A3C2B]/8"><ShieldCheck className="h-4 w-4 text-[#1A3C2B]" /></span>
                  <div><dt className="text-[#6B7280]">Certifications</dt><dd className="font-semibold text-[#2C2C2A]">{farm.certifications.length} held</dd></div>
                </div>
              </dl>
              <div className="mt-5 rounded-xl bg-[#1A3C2B]/5 p-4">
                <p className="text-xs text-[#6B7280]">Trusted by</p>
                <p className="font-playfair text-2xl font-bold text-[#1A3C2B]">{farm.followers.toLocaleString()}</p>
                <p className="text-xs text-[#6B7280]">followers on AgroNet</p>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  )
}

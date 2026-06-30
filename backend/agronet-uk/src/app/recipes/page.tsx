"use client"
import { useMemo, useState } from "react"
import Link from "next/link"
import { Clock, Users, Bookmark, ChefHat, ShoppingBasket } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select"
import { toast } from "sonner"
import { RECIPES, productsByFarm } from "@/lib/mock-data"
import { useCart } from "@/lib/context/cart-context"
import { useData } from "@/lib/context/data-context"

const SEASONS = ["Spring", "Summer", "Autumn", "Winter", "All year"]
const DIFFICULTIES = ["Easy", "Medium", "Hard"]

const diffColor: Record<string, string> = {
  Easy: "bg-[#4A7C59] text-white",
  Medium: "bg-[#C8832A] text-white",
  Hard: "bg-[#1A3C2B] text-white",
}

export default function RecipesPage() {
  const { addItem } = useCart()
  const { savedRecipes, toggleSavedRecipe } = useData()
  const [season, setSeason] = useState("all")
  const [difficulty, setDifficulty] = useState("all")

  const shopIngredients = (farmId: number, title: string) => {
    const items = productsByFarm(farmId).slice(0, 4)
    if (items.length === 0) { toast.error("No matching produce available right now."); return }
    items.forEach((p) => addItem(p, 1))
    toast.success(`Added ${items.length} ingredients for "${title}" to your basket`)
  }

  const filtered = useMemo(
    () =>
      RECIPES.filter((r) => {
        if (season !== "all" && r.season !== season) return false
        if (difficulty !== "all" && r.difficulty !== difficulty) return false
        return true
      }),
    [season, difficulty]
  )

  const toggleSave = (id: number, title: string) => {
    const wasSaved = savedRecipes.includes(id)
    toggleSavedRecipe(id)
    if (!wasSaved) toast.success(`Saved "${title}" to your recipes`)
  }

  return (
    <div>
      {/* Hero */}
      <section className="bg-[#1A3C2B] py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Badge className="mb-3 bg-[#C8832A] text-white"><ChefHat className="mr-1 h-3 w-3" />From our farms</Badge>
          <h1 className="font-playfair text-3xl font-bold text-white sm:text-4xl">Seasonal Recipes</h1>
          <p className="mt-2 max-w-xl text-white/80">Cook the season with recipes created by the farmers who grow the ingredients.</p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        {/* Filters */}
        <div className="mb-8 flex flex-col gap-3 sm:flex-row">
          <div className="w-full sm:w-56">
            <Select value={season} onValueChange={setSeason}>
              <SelectTrigger><SelectValue placeholder="All seasons" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All seasons</SelectItem>
                {SEASONS.map((s) => <SelectItem key={s} value={s}>{s}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>
          <div className="w-full sm:w-56">
            <Select value={difficulty} onValueChange={setDifficulty}>
              <SelectTrigger><SelectValue placeholder="All difficulties" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All difficulties</SelectItem>
                {DIFFICULTIES.map((d) => <SelectItem key={d} value={d}>{d}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>
        </div>

        <p className="mb-5 text-sm text-[#6B7280]">Showing <span className="font-semibold text-[#2C2C2A]">{filtered.length}</span> recipes</p>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((r) => (
            <div key={r.id} className="group overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white shadow-[0_1px_3px_rgba(26,60,43,0.06)] transition-shadow hover:shadow-[0_12px_30px_rgba(26,60,43,0.12)]">
              <div className="relative aspect-[16/10] overflow-hidden">
                <Link href={`/recipes/${r.slug}`}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={r.image} alt={r.title} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                </Link>
                <Badge className={`absolute left-3 top-3 ${diffColor[r.difficulty]}`}>{r.difficulty}</Badge>
                <button onClick={() => toggleSave(r.id, r.title)}
                  className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-[#1A3C2B] transition-colors hover:bg-white">
                  <Bookmark className={`h-4 w-4 ${savedRecipes.includes(r.id) ? "fill-[#C8832A] text-[#C8832A]" : ""}`} />
                </button>
              </div>
              <div className="p-5">
                <Badge className="mb-2 bg-[#1A3C2B]/8 text-[#1A3C2B]">{r.season}</Badge>
                <Link href={`/recipes/${r.slug}`} className="font-playfair text-lg font-semibold text-[#2C2C2A] hover:text-[#1A3C2B]">{r.title}</Link>
                <p className="mt-0.5 text-xs text-[#6B7280]">by {r.farm}</p>
                <p className="mt-2 line-clamp-2 text-sm text-[#2C2C2A]/80">{r.description}</p>
                <div className="mt-4 flex items-center gap-4 text-sm text-[#6B7280]">
                  <span className="flex items-center gap-1"><Clock className="h-4 w-4 text-[#C8832A]" />{r.prepMins + r.cookMins} min</span>
                  <span className="flex items-center gap-1"><Users className="h-4 w-4 text-[#C8832A]" />Serves {r.serves}</span>
                </div>
                <Button onClick={() => shopIngredients(r.farmId, r.title)} variant="outline" size="sm" className="mt-4 w-full">
                  <ShoppingBasket className="h-4 w-4" /> Shop ingredients
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

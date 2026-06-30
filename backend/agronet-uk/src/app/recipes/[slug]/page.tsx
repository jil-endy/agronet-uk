"use client"
import { use } from "react"
import Link from "next/link"
import { notFound } from "next/navigation"
import { Clock, Users, ChefHat, ShoppingBasket, Bookmark, ArrowLeft, Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { recipeBySlug, recipeDetail, recipesForFarm, productsByFarm, RECIPES } from "@/lib/mock-data"
import { useCart } from "@/lib/context/cart-context"
import { useData } from "@/lib/context/data-context"
import { toast } from "sonner"

const diffColor: Record<string, string> = { Easy: "bg-[#4A7C59] text-white", Medium: "bg-[#C8832A] text-white", Hard: "bg-[#1A3C2B] text-white" }

export default function RecipeDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params)
  const recipe = recipeBySlug(slug)
  const { addItem } = useCart()
  const { savedRecipes, toggleSavedRecipe } = useData()
  if (!recipe) notFound()

  const { ingredients, steps } = recipeDetail(recipe.id)
  const saved = savedRecipes.includes(recipe.id)
  const more = RECIPES.filter((r) => r.id !== recipe.id).slice(0, 3)

  const shopIngredients = () => {
    const items = productsByFarm(recipe.farmId).slice(0, 4)
    items.forEach((p) => addItem(p, 1))
    toast.success(`Added ${items.length} ingredients to your basket`)
  }

  return (
    <article>
      <div className="relative h-[40vh] min-h-[300px] w-full overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={recipe.image} alt={recipe.title} className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1A3C2B] via-[#1A3C2B]/30 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 mx-auto max-w-4xl px-4 pb-8 sm:px-6">
          <Badge className={diffColor[recipe.difficulty]}>{recipe.difficulty}</Badge>
          <h1 className="mt-3 font-playfair text-3xl font-bold text-white sm:text-4xl">{recipe.title}</h1>
          <p className="mt-1 text-white/80">by {recipe.farm}</p>
        </div>
      </div>

      <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
        <Link href="/recipes" className="mb-6 inline-flex items-center gap-1 text-sm text-[#1A3C2B] hover:underline"><ArrowLeft className="h-4 w-4" /> All recipes</Link>

        {/* Meta */}
        <div className="flex flex-wrap items-center gap-6 border-y border-[#E5E7EB] py-4 text-sm text-[#2C2C2A]">
          <span className="flex items-center gap-1.5"><Clock className="h-4 w-4 text-[#C8832A]" /> Prep {recipe.prepMins}m</span>
          <span className="flex items-center gap-1.5"><ChefHat className="h-4 w-4 text-[#C8832A]" /> Cook {recipe.cookMins}m</span>
          <span className="flex items-center gap-1.5"><Users className="h-4 w-4 text-[#C8832A]" /> Serves {recipe.serves}</span>
          <Badge className="bg-[#1A3C2B]/8 text-[#1A3C2B]">{recipe.season}</Badge>
          <div className="ml-auto flex gap-2">
            <Button variant="outline" size="sm" onClick={() => { const was = saved; toggleSavedRecipe(recipe.id); toast.success(was ? "Removed" : "Saved to your recipes") }}>
              <Bookmark className={`h-4 w-4 ${saved ? "fill-[#C8832A] text-[#C8832A]" : ""}`} /> {saved ? "Saved" : "Save"}
            </Button>
            <Button size="sm" onClick={shopIngredients}><ShoppingBasket className="h-4 w-4" /> Shop ingredients</Button>
          </div>
        </div>

        <p className="mt-6 text-lg leading-relaxed text-[#2C2C2A]">{recipe.description}</p>

        <div className="mt-8 grid gap-10 md:grid-cols-[260px_1fr]">
          {/* Ingredients */}
          <div className="md:sticky md:top-24 md:h-fit">
            <h2 className="font-playfair text-xl font-bold text-[#2C2C2A]">Ingredients</h2>
            <ul className="mt-3 space-y-2">
              {ingredients.map((ing, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-[#2C2C2A]/85">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#4A7C59]" /> {ing}
                </li>
              ))}
            </ul>
          </div>

          {/* Method */}
          <div>
            <h2 className="font-playfair text-xl font-bold text-[#2C2C2A]">Method</h2>
            <ol className="mt-3 space-y-4">
              {steps.map((step, i) => (
                <li key={i} className="flex gap-3">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#1A3C2B] text-sm font-bold text-white">{i + 1}</span>
                  <p className="pt-0.5 leading-relaxed text-[#2C2C2A]/85">{step}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>

        {/* More recipes */}
        <div className="mt-12 border-t border-[#E5E7EB] pt-8">
          <h2 className="mb-4 font-playfair text-xl font-bold text-[#2C2C2A]">More recipes</h2>
          <div className="grid gap-4 sm:grid-cols-3">
            {more.map((r) => (
              <Link key={r.id} href={`/recipes/${r.slug}`} className="group overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={r.image} alt={r.title} className="aspect-[16/9] w-full object-cover transition-transform group-hover:scale-105" />
                <div className="p-3"><p className="font-playfair text-sm font-semibold text-[#2C2C2A] group-hover:text-[#1A3C2B]">{r.title}</p></div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </article>
  )
}

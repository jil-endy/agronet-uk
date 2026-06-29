import Link from "next/link"
import { Leaf, Home, ShoppingBasket } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-lg flex-col items-center px-4 py-24 text-center">
      <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#1A3C2B]">
        <Leaf className="h-8 w-8 text-[#C8832A]" />
      </span>
      <p className="mt-6 font-playfair text-7xl font-bold text-[#1A3C2B]">404</p>
      <h1 className="mt-2 font-playfair text-2xl font-bold text-[#2C2C2A]">This field lies fallow</h1>
      <p className="mt-2 text-[#6B7280]">
        The page you&apos;re looking for has been harvested or never grew here. Let&apos;s get you back to fresh produce.
      </p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Button asChild size="lg"><Link href="/"><Home className="h-4 w-4" /> Back home</Link></Button>
        <Button asChild size="lg" variant="outline"><Link href="/marketplace"><ShoppingBasket className="h-4 w-4" /> Browse marketplace</Link></Button>
      </div>
    </div>
  )
}

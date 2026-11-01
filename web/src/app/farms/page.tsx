import type { Metadata } from "next"
import { getFarms } from "@/lib/catalog"
import FarmsClient from "./farms-client"

export const metadata: Metadata = {
  title: "Farms",
  description: "Meet the British farms and producers selling on AgroNet UK.",
}

export const dynamic = "force-dynamic"

export default async function FarmsPage() {
  return <FarmsClient farms={await getFarms()} />
}

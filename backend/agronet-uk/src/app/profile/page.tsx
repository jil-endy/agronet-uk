"use client"
import { useState, useEffect } from "react"
import { Camera, MapPin, Plus, Pencil, Trash2, AlertTriangle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import { Avatar } from "@/components/ui/avatar"
import { useAuth, roleLabel } from "@/lib/context/auth-context"
import { usePersistentState } from "@/lib/use-persistent-state"
import { toast } from "sonner"

const DIET = ["Vegan", "Vegetarian", "Organic only", "Gluten-free", "Dairy-free"]
const NOTIFS = [
  { id: "orders", label: "Order updates", desc: "Status changes and delivery alerts" },
  { id: "seasonal", label: "Seasonal highlights", desc: "What's fresh from your farms" },
  { id: "offers", label: "Offers & flash sales", desc: "Deals you don't want to miss" },
  { id: "newsletter", label: "Weekly newsletter", desc: "Recipes and farm stories" },
]

export default function ProfilePage() {
  const { user, updateUser } = useAuth()
  const [diet, setDiet] = usePersistentState<string[]>("agronet:diet", ["Organic only"])
  const [notifs, setNotifs] = usePersistentState<string[]>("agronet:notifs", ["orders", "seasonal"])
  const [phone, setPhone] = usePersistentState<string>("agronet:phone", "07700 900123")
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")

  useEffect(() => {
    if (user) { setName(user.name); setEmail(user.email) }
  }, [user])

  const saveProfile = (e: React.FormEvent) => {
    e.preventDefault()
    updateUser({ name, email })
    toast.success("Profile updated")
  }

  const [addresses, setAddresses] = useState([
    { id: 1, label: "Home", line: "14 Rosemount Place, Aberdeen, AB25 2YA", default: true },
    { id: 2, label: "Work", line: "Union Square, Aberdeen, AB11 5RG", default: false },
  ])

  const toggle = (arr: string[], v: string, set: (a: string[]) => void) =>
    set(arr.includes(v) ? arr.filter((x) => x !== v) : [...arr, v])

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      <h1 className="mb-8 font-playfair text-3xl font-bold text-[#2C2C2A]">My Profile</h1>

      {/* Photo + personal info */}
      <section className="rounded-2xl border border-[#E5E7EB] bg-white p-6">
        <div className="flex items-center gap-5">
          <div className="relative">
            <Avatar alt={user?.name || "You"} className="h-20 w-20 text-xl" />
            <button onClick={() => toast.message("Photo upload coming soon")} className="absolute -bottom-1 -right-1 flex h-8 w-8 items-center justify-center rounded-full bg-[#1A3C2B] text-white shadow-sm">
              <Camera className="h-4 w-4" />
            </button>
          </div>
          <div>
            <p className="font-playfair text-xl font-semibold text-[#2C2C2A]">{user?.name || "Your profile"}</p>
            <p className="text-sm text-[#6B7280]">{user ? `${roleLabel(user.role)} · ${user.email}` : "Sign in to manage your profile"}</p>
          </div>
        </div>

        <Separator className="my-6" />

        <form className="grid gap-5 sm:grid-cols-2" onSubmit={saveProfile}>
          <div><Label className="mb-1.5 block">Full name</Label><Input value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" /></div>
          <div><Label className="mb-1.5 block">Phone</Label><Input value={phone} onChange={(e) => setPhone(e.target.value)} /></div>
          <div className="sm:col-span-2"><Label className="mb-1.5 block">Email</Label><Input type="email" value={email} onChange={(e) => setEmail(e.target.value)} /></div>
          <div className="sm:col-span-2"><Button type="submit">Save changes</Button></div>
        </form>
      </section>

      {/* Addresses */}
      <section className="mt-6 rounded-2xl border border-[#E5E7EB] bg-white p-6">
        <div className="flex items-center justify-between">
          <h2 className="font-playfair text-xl font-semibold text-[#2C2C2A]">Delivery addresses</h2>
          <Button variant="outline" size="sm" onClick={() => {
            setAddresses((a) => [...a, { id: Date.now(), label: "New address", line: "Add details...", default: false }])
            toast.success("Address added")
          }}><Plus className="h-4 w-4" /> Add</Button>
        </div>
        <div className="mt-4 space-y-3">
          {addresses.map((addr) => (
            <div key={addr.id} className="flex items-start gap-3 rounded-xl border border-[#E5E7EB] p-4">
              <MapPin className="mt-0.5 h-5 w-5 text-[#1A3C2B]" />
              <div className="flex-1">
                <p className="flex items-center gap-2 text-sm font-semibold text-[#2C2C2A]">
                  {addr.label}
                  {addr.default && <span className="rounded-full bg-[#4A7C59]/10 px-2 py-0.5 text-xs text-[#4A7C59]">Default</span>}
                </p>
                <p className="text-sm text-[#6B7280]">{addr.line}</p>
              </div>
              <div className="flex gap-1">
                <button onClick={() => toast.message("Edit address (demo)")} className="rounded-md p-2 text-[#6B7280] hover:bg-[#1A3C2B]/5"><Pencil className="h-4 w-4" /></button>
                <button onClick={() => { setAddresses((a) => a.filter((x) => x.id !== addr.id)); toast.success("Address removed") }} className="rounded-md p-2 text-[#6B7280] hover:bg-red-50 hover:text-red-600"><Trash2 className="h-4 w-4" /></button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Dietary preferences */}
      <section className="mt-6 rounded-2xl border border-[#E5E7EB] bg-white p-6">
        <h2 className="font-playfair text-xl font-semibold text-[#2C2C2A]">Dietary preferences</h2>
        <p className="text-sm text-[#6B7280]">We&apos;ll highlight produce that matches your diet.</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {DIET.map((d) => (
            <button key={d} onClick={() => toggle(diet, d, setDiet)}
              className={`rounded-full border px-4 py-2 text-sm font-medium transition-colors ${diet.includes(d) ? "border-[#1A3C2B] bg-[#1A3C2B] text-white" : "border-[#E5E7EB] text-[#2C2C2A] hover:border-[#1A3C2B]"}`}>
              {d}
            </button>
          ))}
        </div>
      </section>

      {/* Notification preferences */}
      <section className="mt-6 rounded-2xl border border-[#E5E7EB] bg-white p-6">
        <h2 className="font-playfair text-xl font-semibold text-[#2C2C2A]">Notifications</h2>
        <div className="mt-4 space-y-3">
          {NOTIFS.map((n) => {
            const on = notifs.includes(n.id)
            return (
              <div key={n.id} className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm font-semibold text-[#2C2C2A]">{n.label}</p>
                  <p className="text-xs text-[#6B7280]">{n.desc}</p>
                </div>
                <button onClick={() => toggle(notifs, n.id, setNotifs)}
                  className={`relative h-6 w-11 shrink-0 rounded-full transition-colors ${on ? "bg-[#4A7C59]" : "bg-gray-300"}`}>
                  <span className={`absolute top-0.5 h-5 w-5 rounded-full bg-white transition-transform ${on ? "translate-x-5" : "translate-x-0.5"}`} />
                </button>
              </div>
            )
          })}
        </div>
      </section>

      {/* Danger zone */}
      <section className="mt-6 rounded-2xl border border-red-200 bg-red-50/50 p-6">
        <h2 className="flex items-center gap-2 font-playfair text-xl font-semibold text-red-700"><AlertTriangle className="h-5 w-5" /> Danger zone</h2>
        <p className="mt-1 text-sm text-red-600/80">Deleting your account is permanent and cannot be undone.</p>
        <Button variant="destructive" className="mt-4" onClick={() => toast.error("Account deletion requires confirmation (demo)")}>Delete account</Button>
      </section>
    </div>
  )
}

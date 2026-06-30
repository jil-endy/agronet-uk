"use client"
import { useState } from "react"
import {
  TrendingUp, ShoppingBag, Boxes, Star, Wallet, Plus, Zap, Users2,
  AlertTriangle, Pencil, Trash2, Leaf,
} from "lucide-react"
import {
  LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis,
  CartesianGrid, Tooltip, ResponsiveContainer,
} from "recharts"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
import {
  Dialog, DialogContent, DialogHeader, DialogTitle,
} from "@/components/ui/dialog"
import { StatusPill } from "@/app/orders/page"
import { ORDERS, productsByFarm } from "@/lib/mock-data"
import { useData } from "@/lib/context/data-context"
import { toast } from "sonner"

const NEW_PRODUCT_IMG = "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=200&q=80"

const FARM_ID = 1
const REVENUE = [
  { month: "Jan", revenue: 4200 }, { month: "Feb", revenue: 3800 }, { month: "Mar", revenue: 5100 },
  { month: "Apr", revenue: 6300 }, { month: "May", revenue: 7800 }, { month: "Jun", revenue: 9200 },
]
const TOP_PRODUCTS = [
  { name: "Strawberries", sales: 320 }, { name: "New Potatoes", sales: 280 },
  { name: "Peas", sales: 210 }, { name: "Tomatoes", sales: 160 }, { name: "Flour", sales: 120 },
]
const CATEGORY_SPLIT = [
  { name: "Vegetables", value: 45, color: "#1A3C2B" },
  { name: "Fruit", value: 30, color: "#C8832A" },
  { name: "Dairy", value: 15, color: "#4A7C59" },
  { name: "Pantry", value: 10, color: "#9CA3AF" },
]

export default function FarmerDashboard() {
  const { farmerProducts, addFarmerProduct, removeFarmerProduct, farmerFlashSales, addFarmerFlashSale, removeFarmerFlashSale, farmerPools, addFarmerPool, removeFarmerPool } = useData()
  const seedProducts = productsByFarm(FARM_ID)
  const productRows = [
    ...farmerProducts.map((p) => ({ id: p.id, name: p.name, price: p.price, quantity: p.quantity, unit: p.unit, image: p.image, added: true })),
    ...seedProducts.map((p) => ({ id: p.id, name: p.name, price: p.price, quantity: p.quantity, unit: p.unit, image: p.image ?? p.images[0], added: false })),
  ]
  const [orders, setOrders] = useState(ORDERS.slice(0, 5))
  const [addOpen, setAddOpen] = useState(false)
  const [flashOpen, setFlashOpen] = useState(false)
  const [poolOpen, setPoolOpen] = useState(false)

  const advance = (id: number) => {
    const flow: Record<string, string> = { Pending: "Confirmed", Confirmed: "Dispatched", Dispatched: "Delivered" }
    setOrders((os) => os.map((o) => (o.id === id && flow[o.status] ? { ...o, status: flow[o.status] as typeof o.status } : o)))
    toast.success("Order status updated")
  }

  return (
    <div className="mx-auto max-w-6xl">
      <div className="mb-6 flex items-center gap-3">
        <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#1A3C2B]"><Leaf className="h-6 w-6 text-[#C8832A]" /></span>
        <div>
          <h1 className="font-playfair text-3xl font-bold text-[#2C2C2A]">Greendale Organics</h1>
          <p className="text-sm text-[#6B7280]">Farmer dashboard</p>
        </div>
      </div>

      <Tabs defaultValue="overview">
        <TabsList className="w-full overflow-x-auto">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="orders">Orders</TabsTrigger>
          <TabsTrigger value="products">Products</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
        </TabsList>

        {/* OVERVIEW */}
        <TabsContent value="overview" className="space-y-6">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            <StatCard icon={Wallet} label="Revenue (Jun)" value="£9,200" />
            <StatCard icon={ShoppingBag} label="Orders today" value="14" />
            <StatCard icon={Boxes} label="Active products" value={String(productRows.length)} />
            <StatCard icon={Star} label="Avg rating" value="4.8" />
            <StatCard icon={TrendingUp} label="Pending payout" value="£1,840" accent />
          </div>

          {/* Revenue chart */}
          <div className="rounded-2xl border border-[#E5E7EB] bg-white p-6">
            <h2 className="mb-4 font-playfair text-lg font-semibold text-[#2C2C2A]">Revenue — last 6 months</h2>
            <ResponsiveContainer width="100%" height={280}>
              <LineChart data={REVENUE} margin={{ left: -10, right: 10 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                <XAxis dataKey="month" stroke="#6B7280" fontSize={12} />
                <YAxis stroke="#6B7280" fontSize={12} tickFormatter={(v) => `£${v / 1000}k`} />
                <Tooltip formatter={(v: any) => [`£${v.toLocaleString()}`, "Revenue"]} contentStyle={{ borderRadius: 12, border: "1px solid #E5E7EB" }} />
                <Line type="monotone" dataKey="revenue" stroke="#1A3C2B" strokeWidth={3} dot={{ fill: "#C8832A", r: 4 }} activeDot={{ r: 6 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>

          <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
            {/* Recent orders w/ actions */}
            <div className="rounded-2xl border border-[#E5E7EB] bg-white p-6">
              <h2 className="mb-4 font-playfair text-lg font-semibold text-[#2C2C2A]">Recent orders</h2>
              <div className="space-y-3">
                {orders.map((o) => (
                  <div key={o.id} className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#E5E7EB] p-3">
                    <div>
                      <div className="flex items-center gap-2"><span className="text-sm font-semibold text-[#2C2C2A]">{o.ref}</span><StatusPill status={o.status} /></div>
                      <p className="text-xs text-[#6B7280]">£{o.total.toFixed(2)} · {o.items.length} items</p>
                    </div>
                    {["Pending", "Confirmed", "Dispatched"].includes(o.status) && (
                      <Button size="sm" onClick={() => advance(o.id)}>
                        {o.status === "Pending" ? "Confirm" : o.status === "Confirmed" ? "Pack & Dispatch" : "Mark Delivered"}
                      </Button>
                    )}
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-6">
              {/* Low stock */}
              <div className="rounded-2xl border border-amber-200 bg-amber-50/60 p-6">
                <h2 className="flex items-center gap-2 font-playfair text-lg font-semibold text-amber-800"><AlertTriangle className="h-5 w-5" /> Low stock</h2>
                <ul className="mt-3 space-y-2 text-sm">
                  {seedProducts.filter((p) => p.quantity > 0 && p.quantity < 100).slice(0, 3).map((p) => (
                    <li key={p.id} className="flex justify-between"><span className="text-[#2C2C2A]">{p.name}</span><span className="font-semibold text-amber-700">{p.quantity} left</span></li>
                  ))}
                  {seedProducts.some((p) => p.quantity === 0) && <li className="flex justify-between"><span className="text-[#2C2C2A]">Cherry Tomatoes</span><span className="font-semibold text-red-600">Sold out</span></li>}
                </ul>
              </div>

              {/* Quick actions */}
              <div className="rounded-2xl border border-[#E5E7EB] bg-white p-6">
                <h2 className="font-playfair text-lg font-semibold text-[#2C2C2A]">Quick actions</h2>
                <div className="mt-3 space-y-2">
                  <Button className="w-full justify-start" onClick={() => setAddOpen(true)}><Plus className="h-4 w-4" /> Add Product</Button>
                  <Button variant="outline" className="w-full justify-start" onClick={() => setFlashOpen(true)}><Zap className="h-4 w-4" /> Create Flash Sale</Button>
                  <Button variant="outline" className="w-full justify-start" onClick={() => setPoolOpen(true)}><Users2 className="h-4 w-4" /> Start Harvest Pool</Button>
                </div>
              </div>

              {/* Active flash sales */}
              {farmerFlashSales.length > 0 && (
                <div className="rounded-2xl border border-[#C8832A]/30 bg-[#C8832A]/5 p-6">
                  <h2 className="flex items-center gap-2 font-playfair text-lg font-semibold text-[#2C2C2A]"><Zap className="h-5 w-5 text-[#C8832A]" /> Your flash sales</h2>
                  <div className="mt-3 space-y-2">
                    {farmerFlashSales.map((s) => (
                      <div key={s.id} className="flex items-center justify-between gap-2 rounded-xl bg-white p-3">
                        <div>
                          <p className="text-sm font-semibold text-[#2C2C2A]">{s.productName}</p>
                          <p className="text-xs text-[#6B7280]"><span className="line-through">£{s.originalPrice.toFixed(2)}</span> <span className="font-semibold text-[#C0392B]">£{s.salePrice.toFixed(2)}</span> · ends in {s.hours}h</p>
                        </div>
                        <button onClick={() => { removeFarmerFlashSale(s.id); toast.success("Flash sale ended") }} className="rounded-md p-2 text-[#6B7280] hover:bg-red-50 hover:text-red-600"><Trash2 className="h-4 w-4" /></button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Active harvest pools */}
              {farmerPools.length > 0 && (
                <div className="rounded-2xl border border-[#4A7C59]/30 bg-[#4A7C59]/5 p-6">
                  <h2 className="flex items-center gap-2 font-playfair text-lg font-semibold text-[#2C2C2A]"><Users2 className="h-5 w-5 text-[#4A7C59]" /> Your harvest pools</h2>
                  <div className="mt-3 space-y-2">
                    {farmerPools.map((p) => (
                      <div key={p.id} className="flex items-center justify-between gap-2 rounded-xl bg-white p-3">
                        <div>
                          <p className="text-sm font-semibold text-[#2C2C2A]">{p.productName}</p>
                          <p className="text-xs text-[#6B7280]">Target {p.targetQty} {p.unit} · £{p.pricePerUnit.toFixed(2)}/{p.unit}</p>
                        </div>
                        <button onClick={() => { removeFarmerPool(p.id); toast.success("Pool closed") }} className="rounded-md p-2 text-[#6B7280] hover:bg-red-50 hover:text-red-600"><Trash2 className="h-4 w-4" /></button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </TabsContent>

        {/* ORDERS */}
        <TabsContent value="orders">
          <div className="rounded-2xl border border-[#E5E7EB] bg-white p-6">
            <h2 className="mb-4 font-playfair text-lg font-semibold text-[#2C2C2A]">All orders</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead><tr className="border-b border-[#E5E7EB] text-left text-xs text-[#6B7280]">
                  <th className="pb-2">Order</th><th className="pb-2">Items</th><th className="pb-2">Total</th><th className="pb-2">Status</th><th className="pb-2">Action</th>
                </tr></thead>
                <tbody>
                  {orders.map((o) => (
                    <tr key={o.id} className="border-b border-[#E5E7EB] last:border-0">
                      <td className="py-3 font-medium text-[#2C2C2A]">{o.ref}</td>
                      <td className="py-3 text-[#6B7280]">{o.items.length}</td>
                      <td className="py-3 font-semibold text-[#1A3C2B]">£{o.total.toFixed(2)}</td>
                      <td className="py-3"><StatusPill status={o.status} /></td>
                      <td className="py-3">
                        {["Pending", "Confirmed", "Dispatched"].includes(o.status)
                          ? <Button size="sm" variant="outline" onClick={() => advance(o.id)}>Advance</Button>
                          : <span className="text-xs text-[#6B7280]">—</span>}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </TabsContent>

        {/* PRODUCTS */}
        <TabsContent value="products">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-playfair text-lg font-semibold text-[#2C2C2A]">Your products</h2>
            <Button onClick={() => setAddOpen(true)}><Plus className="h-4 w-4" /> Add New Product</Button>
          </div>
          <div className="overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white">
            <table className="w-full text-sm">
              <thead><tr className="border-b border-[#E5E7EB] bg-[#FAF7F2] text-left text-xs text-[#6B7280]">
                <th className="p-4">Product</th><th className="p-4">Price</th><th className="p-4">Stock</th><th className="p-4 text-right">Actions</th>
              </tr></thead>
              <tbody>
                {productRows.map((p) => (
                  <tr key={p.id} className="border-b border-[#E5E7EB] last:border-0">
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={p.image} alt={p.name} className="h-10 w-10 rounded-lg object-cover" />
                        <span className="font-medium text-[#2C2C2A]">{p.name}</span>
                        {p.added && <Badge className="bg-[#4A7C59] text-white">New</Badge>}
                      </div>
                    </td>
                    <td className="p-4 text-[#2C2C2A]">£{p.price.toFixed(2)}</td>
                    <td className="p-4">
                      {p.quantity === 0
                        ? <Badge className="bg-red-100 text-red-700">Sold out</Badge>
                        : p.quantity < 100
                        ? <Badge className="bg-amber-100 text-amber-800">{p.quantity} low</Badge>
                        : <Badge className="bg-green-100 text-green-800">{p.quantity}</Badge>}
                    </td>
                    <td className="p-4">
                      <div className="flex justify-end gap-1">
                        <button onClick={() => toast.message("Edit coming soon")} className="rounded-md p-2 text-[#6B7280] hover:bg-[#1A3C2B]/5"><Pencil className="h-4 w-4" /></button>
                        <button
                          onClick={() => p.added ? (removeFarmerProduct(p.id), toast.success("Product removed")) : toast.message("Sample product — add your own to manage it")}
                          className="rounded-md p-2 text-[#6B7280] hover:bg-red-50 hover:text-red-600"><Trash2 className="h-4 w-4" /></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </TabsContent>

        {/* ANALYTICS */}
        <TabsContent value="analytics" className="space-y-6">
          <div className="grid gap-6 lg:grid-cols-2">
            <div className="rounded-2xl border border-[#E5E7EB] bg-white p-6">
              <h2 className="mb-4 font-playfair text-lg font-semibold text-[#2C2C2A]">Top products</h2>
              <ResponsiveContainer width="100%" height={260}>
                <BarChart data={TOP_PRODUCTS} margin={{ left: -10 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                  <XAxis dataKey="name" stroke="#6B7280" fontSize={11} />
                  <YAxis stroke="#6B7280" fontSize={12} />
                  <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid #E5E7EB" }} />
                  <Bar dataKey="sales" fill="#C8832A" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div className="rounded-2xl border border-[#E5E7EB] bg-white p-6">
              <h2 className="mb-4 font-playfair text-lg font-semibold text-[#2C2C2A]">Orders by category</h2>
              <ResponsiveContainer width="100%" height={260}>
                <PieChart>
                  <Pie data={CATEGORY_SPLIT} dataKey="value" nameKey="name" innerRadius={55} outerRadius={90} paddingAngle={2}>
                    {CATEGORY_SPLIT.map((c) => <Cell key={c.name} fill={c.color} />)}
                  </Pie>
                  <Tooltip formatter={(v: any) => `${v}%`} contentStyle={{ borderRadius: 12, border: "1px solid #E5E7EB" }} />
                </PieChart>
              </ResponsiveContainer>
              <div className="mt-2 flex flex-wrap justify-center gap-3">
                {CATEGORY_SPLIT.map((c) => (
                  <span key={c.name} className="flex items-center gap-1.5 text-xs text-[#6B7280]"><span className="h-3 w-3 rounded-full" style={{ background: c.color }} />{c.name}</span>
                ))}
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-[#E5E7EB] bg-white p-6">
            <h2 className="mb-4 font-playfair text-lg font-semibold text-[#2C2C2A]">Revenue trend</h2>
            <ResponsiveContainer width="100%" height={240}>
              <LineChart data={REVENUE} margin={{ left: -10 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                <XAxis dataKey="month" stroke="#6B7280" fontSize={12} />
                <YAxis stroke="#6B7280" fontSize={12} tickFormatter={(v) => `£${v / 1000}k`} />
                <Tooltip formatter={(v: any) => [`£${v.toLocaleString()}`, "Revenue"]} contentStyle={{ borderRadius: 12, border: "1px solid #E5E7EB" }} />
                <Line type="monotone" dataKey="revenue" stroke="#4A7C59" strokeWidth={3} dot={{ fill: "#1A3C2B", r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </TabsContent>
      </Tabs>

      <AddProductDialog open={addOpen} onOpenChange={setAddOpen} onAdd={addFarmerProduct} />
      <FlashSaleDialog open={flashOpen} onOpenChange={setFlashOpen} onAdd={addFarmerFlashSale} />
      <PoolDialog open={poolOpen} onOpenChange={setPoolOpen} onAdd={addFarmerPool} />
    </div>
  )
}

function StatCard({ icon: Icon, label, value, accent }: { icon: typeof Wallet; label: string; value: string; accent?: boolean }) {
  return (
    <div className="rounded-2xl border border-[#E5E7EB] bg-white p-5">
      <span className={`flex h-10 w-10 items-center justify-center rounded-xl ${accent ? "bg-[#C8832A]/12 text-[#C8832A]" : "bg-[#1A3C2B]/8 text-[#1A3C2B]"}`}><Icon className="h-5 w-5" /></span>
      <p className="mt-3 font-playfair text-2xl font-bold text-[#2C2C2A]">{value}</p>
      <p className="text-xs text-[#6B7280]">{label}</p>
    </div>
  )
}

function AddProductDialog({ open, onOpenChange, onAdd }: {
  open: boolean
  onOpenChange: (o: boolean) => void
  onAdd: (p: { name: string; price: number; quantity: number; unit: string; image: string }) => void
}) {
  const [name, setName] = useState("")
  const [price, setPrice] = useState("")
  const [stock, setStock] = useState("")
  const [unit, setUnit] = useState("")

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    onAdd({ name, price: parseFloat(price) || 0, quantity: parseInt(stock) || 0, unit: unit || "item", image: NEW_PRODUCT_IMG })
    toast.success(`${name} added to your shop`)
    setName(""); setPrice(""); setStock(""); setUnit("")
    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader><DialogTitle>Add a new product</DialogTitle></DialogHeader>
        <form className="space-y-4" onSubmit={submit}>
          <div><Label className="mb-1.5 block">Product name</Label><Input required value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Heritage Carrots" /></div>
          <div className="grid grid-cols-2 gap-4">
            <div><Label className="mb-1.5 block">Price (£)</Label><Input required type="number" step="0.01" value={price} onChange={(e) => setPrice(e.target.value)} placeholder="2.50" /></div>
            <div><Label className="mb-1.5 block">Stock</Label><Input required type="number" value={stock} onChange={(e) => setStock(e.target.value)} placeholder="100" /></div>
          </div>
          <div><Label className="mb-1.5 block">Unit</Label><Input required value={unit} onChange={(e) => setUnit(e.target.value)} placeholder="e.g. 500g bunch" /></div>
          <div className="flex justify-end gap-2">
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>Cancel</Button>
            <Button type="submit">Add product</Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}

function FlashSaleDialog({ open, onOpenChange, onAdd }: {
  open: boolean
  onOpenChange: (o: boolean) => void
  onAdd: (s: { productName: string; originalPrice: number; salePrice: number; hours: number }) => void
}) {
  const [productName, setProductName] = useState("")
  const [originalPrice, setOriginalPrice] = useState("")
  const [salePrice, setSalePrice] = useState("")
  const [hours, setHours] = useState("24")

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    onAdd({ productName, originalPrice: parseFloat(originalPrice) || 0, salePrice: parseFloat(salePrice) || 0, hours: parseInt(hours) || 24 })
    toast.success(`Flash sale started for ${productName}!`)
    setProductName(""); setOriginalPrice(""); setSalePrice(""); setHours("24")
    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader><DialogTitle>Create a flash sale</DialogTitle></DialogHeader>
        <form className="space-y-4" onSubmit={submit}>
          <div><Label className="mb-1.5 block">Product</Label><Input required value={productName} onChange={(e) => setProductName(e.target.value)} placeholder="e.g. Cherry Tomatoes" /></div>
          <div className="grid grid-cols-2 gap-4">
            <div><Label className="mb-1.5 block">Original (£)</Label><Input required type="number" step="0.01" value={originalPrice} onChange={(e) => setOriginalPrice(e.target.value)} placeholder="2.65" /></div>
            <div><Label className="mb-1.5 block">Sale (£)</Label><Input required type="number" step="0.01" value={salePrice} onChange={(e) => setSalePrice(e.target.value)} placeholder="1.45" /></div>
          </div>
          <div><Label className="mb-1.5 block">Ends in (hours)</Label><Input required type="number" value={hours} onChange={(e) => setHours(e.target.value)} placeholder="24" /></div>
          <div className="flex justify-end gap-2">
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>Cancel</Button>
            <Button type="submit">Start sale</Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}

function PoolDialog({ open, onOpenChange, onAdd }: {
  open: boolean
  onOpenChange: (o: boolean) => void
  onAdd: (p: { productName: string; targetQty: number; pricePerUnit: number; unit: string }) => void
}) {
  const [productName, setProductName] = useState("")
  const [targetQty, setTargetQty] = useState("")
  const [pricePerUnit, setPricePerUnit] = useState("")
  const [unit, setUnit] = useState("")

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    onAdd({ productName, targetQty: parseInt(targetQty) || 0, pricePerUnit: parseFloat(pricePerUnit) || 0, unit: unit || "unit" })
    toast.success(`Harvest pool started for ${productName}!`)
    setProductName(""); setTargetQty(""); setPricePerUnit(""); setUnit("")
    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader><DialogTitle>Start a harvest pool</DialogTitle></DialogHeader>
        <form className="space-y-4" onSubmit={submit}>
          <div><Label className="mb-1.5 block">Product</Label><Input required value={productName} onChange={(e) => setProductName(e.target.value)} placeholder="e.g. Bulk New Potatoes" /></div>
          <div className="grid grid-cols-2 gap-4">
            <div><Label className="mb-1.5 block">Target qty</Label><Input required type="number" value={targetQty} onChange={(e) => setTargetQty(e.target.value)} placeholder="200" /></div>
            <div><Label className="mb-1.5 block">Unit</Label><Input required value={unit} onChange={(e) => setUnit(e.target.value)} placeholder="5kg sack" /></div>
          </div>
          <div><Label className="mb-1.5 block">Price per unit (£)</Label><Input required type="number" step="0.01" value={pricePerUnit} onChange={(e) => setPricePerUnit(e.target.value)} placeholder="1.90" /></div>
          <div className="flex justify-end gap-2">
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>Cancel</Button>
            <Button type="submit">Start pool</Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}

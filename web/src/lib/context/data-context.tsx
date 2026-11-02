"use client"
import { createContext, useContext, useCallback, useMemo, ReactNode } from "react"
import { usePersistentState } from "@/lib/use-persistent-state"
import { ORDERS, type MockOrder, type MockOrderItem } from "@/lib/mock-data"

/* ---------- types ---------- */
export interface AppNotification {
  id: string
  type: string
  title: string
  message: string
  date: string
  read: boolean
}

export interface UserReview {
  id: string
  productId: number
  author: string
  rating: number
  text: string
  date: string
}

export interface PoolMembership {
  poolId: number
  qty: number
}

export interface Rewards {
  points: number
  co2SavedKg: number
  foodRescuedKg: number
}

export interface CsaSubscription {
  id: string
  boxType: string
  size: string
  frequency: string
  pricePerDelivery: number
  nextDelivery: string
  status: "active" | "paused"
}

export interface ChatMessage {
  id: string
  from: "you" | "farm"
  text: string
  time: string
}

export interface Conversation {
  id: string
  farmId: number
  farmName: string
  farmLogo: string
  messages: ChatMessage[]
}

export interface WalletTxn {
  id: string
  type: "topup" | "giftcard" | "payment" | "refund"
  amount: number // positive = credit, negative = debit
  label: string
  date: string
}

export interface FarmerProduct {
  id: number
  name: string
  price: number
  quantity: number
  unit: string
  image: string
}

export interface FarmerFlashSale {
  id: number
  productName: string
  originalPrice: number
  salePrice: number
  hours: number
}

export interface FarmerPool {
  id: number
  productName: string
  targetQty: number
  pricePerUnit: number
  unit: string
}

const REWARD_SEED: Rewards = { points: 1840, co2SavedKg: 58, foodRescuedKg: 35 }

const img100 = (id: string) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=100&q=80`

const SEED_CONVERSATIONS: Conversation[] = [
  {
    id: "c1", farmId: 1, farmName: "Greendale Organics", farmLogo: img100("photo-1560493676-04071c5f467b"),
    messages: [
      { id: "m1", from: "farm", text: "Hi! Thanks for your order — the heritage tomatoes were picked this morning. 🍅", time: "09:14" },
      { id: "m2", from: "you", text: "Amazing, can't wait! Do you do the rainbow carrots weekly?", time: "09:20" },
      { id: "m3", from: "farm", text: "We do — every Tuesday and Friday harvest. I'll pop a bunch in with your next box.", time: "09:22" },
    ],
  },
  {
    id: "c2", farmId: 4, farmName: "Highland Croft", farmLogo: img100("photo-1471193945509-9ad0617afabf"),
    messages: [
      { id: "m4", from: "farm", text: "Your strawberries are dispatched 🚚 enjoy! Let us know what you think.", time: "Yesterday" },
    ],
  },
]

const WALLET_SEED = 25
const SEED_WALLET_TXNS: WalletTxn[] = [
  { id: "w1", type: "topup", amount: 25, label: "Welcome credit", date: "20 Jun 2026" },
]

interface PlaceOrderInput {
  items: { id: number; name: string; price: number; quantity: number; farm?: string; image?: string; imageUrl?: string; images?: string[] }[]
  address: string
  slotLabel: string
  total: number
}

interface DataContextType {
  // Orders (user-placed, persisted) merged with seed mock orders for display.
  myOrders: MockOrder[]
  allOrders: MockOrder[]
  placeOrder: (input: PlaceOrderInput) => MockOrder
  latestOrder: MockOrder | null

  // Wishlist (product ids)
  wishlist: number[]
  isWishlisted: (productId: number) => boolean
  toggleWishlist: (productId: number) => void

  // Farm follows (farm ids)
  follows: number[]
  isFollowing: (farmId: number) => boolean
  toggleFollow: (farmId: number) => void

  // Reviews submitted by the user
  reviews: UserReview[]
  addReview: (r: Omit<UserReview, "id" | "date">) => void
  reviewsForProduct: (productId: number) => UserReview[]

  // Notifications
  notifications: AppNotification[]
  unreadCount: number
  addNotification: (n: { type: string; title: string; message: string }) => void
  markAllRead: () => void

  // Recently viewed products
  recentlyViewed: number[]
  addRecentlyViewed: (productId: number) => void

  // Harvest pool participation
  joinedPools: PoolMembership[]
  isPoolJoined: (poolId: number) => boolean
  poolQty: (poolId: number) => number
  joinPool: (poolId: number, qty: number, name: string) => void
  leavePool: (poolId: number) => void

  // Loyalty / impact
  rewards: Rewards
  redeemPoints: (amount: number) => boolean

  // Product comparison (product ids, max 4)
  compareList: number[]
  isComparing: (productId: number) => boolean
  toggleCompare: (productId: number) => void
  clearCompare: () => void

  // CSA veg-box subscriptions
  csaSubscriptions: CsaSubscription[]
  addCsaSubscription: (sub: Omit<CsaSubscription, "id" | "status">) => void
  cancelCsaSubscription: (id: string) => void
  toggleCsaPause: (id: string) => void

  // Messaging
  conversations: Conversation[]
  sendMessage: (conversationId: string, text: string, from?: "you" | "farm") => void
  totalUnreadMessages: number

  // Wallet & gift cards
  walletBalance: number
  walletTxns: WalletTxn[]
  topUpWallet: (amount: number) => void
  redeemGiftCard: (code: string) => number
  payWithWallet: (amount: number) => boolean

  // Saved recipes
  savedRecipes: number[]
  isRecipeSaved: (recipeId: number) => boolean
  toggleSavedRecipe: (recipeId: number) => void

  // Farmer-listed products (persisted)
  farmerProducts: FarmerProduct[]
  addFarmerProduct: (p: Omit<FarmerProduct, "id">) => void
  removeFarmerProduct: (id: number) => void

  // Farmer flash sales (persisted)
  farmerFlashSales: FarmerFlashSale[]
  addFarmerFlashSale: (s: Omit<FarmerFlashSale, "id">) => void
  removeFarmerFlashSale: (id: number) => void

  // Farmer harvest pools (persisted)
  farmerPools: FarmerPool[]
  addFarmerPool: (p: Omit<FarmerPool, "id">) => void
  removeFarmerPool: (id: number) => void

  hydrated: boolean
}

const DataContext = createContext<DataContextType | undefined>(undefined)

const today = () =>
  new Date().toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" })

const uid = () => Math.random().toString(36).slice(2, 11)

const SEED_NOTIFICATIONS: AppNotification[] = [
  { id: "seed1", type: "system", title: "Welcome to AgroNet UK", message: "Discover fresh produce from British farms near you.", date: "28 Jun 2026", read: false },
  { id: "seed2", type: "harvest_alert", title: "Strawberries are in season", message: "Highland Croft just listed sun-ripened Scottish strawberries.", date: "28 Jun 2026", read: false },
]

export function DataProvider({ children }: { children: ReactNode }) {
  const [myOrders, setMyOrders, h1] = usePersistentState<MockOrder[]>("agronet:orders", [])
  const [wishlist, setWishlist, h2] = usePersistentState<number[]>("agronet:wishlist", [])
  const [follows, setFollows, h3] = usePersistentState<number[]>("agronet:follows", [])
  const [reviews, setReviews] = usePersistentState<UserReview[]>("agronet:reviews", [])
  const [notifications, setNotifications] = usePersistentState<AppNotification[]>(
    "agronet:notifications",
    SEED_NOTIFICATIONS
  )
  const [recentlyViewed, setRecentlyViewed] = usePersistentState<number[]>("agronet:recent", [])
  const [joinedPools, setJoinedPools] = usePersistentState<PoolMembership[]>("agronet:pools", [])
  const [rewards, setRewards] = usePersistentState<Rewards>("agronet:rewards", REWARD_SEED)
  const [compareList, setCompareList] = usePersistentState<number[]>("agronet:compare", [])
  const [csaSubscriptions, setCsaSubscriptions] = usePersistentState<CsaSubscription[]>("agronet:csa", [])
  const [savedRecipes, setSavedRecipes] = usePersistentState<number[]>("agronet:savedRecipes", [])
  const [farmerProducts, setFarmerProducts] = usePersistentState<FarmerProduct[]>("agronet:farmerProducts", [])
  const [farmerFlashSales, setFarmerFlashSales] = usePersistentState<FarmerFlashSale[]>("agronet:farmerFlash", [])
  const [farmerPools, setFarmerPools] = usePersistentState<FarmerPool[]>("agronet:farmerPools", [])
  const [conversations, setConversations] = usePersistentState<Conversation[]>("agronet:conversations", SEED_CONVERSATIONS)
  const [walletBalance, setWalletBalance] = usePersistentState<number>("agronet:wallet", WALLET_SEED)
  const [walletTxns, setWalletTxns] = usePersistentState<WalletTxn[]>("agronet:wallet-txns", SEED_WALLET_TXNS)

  const addNotification = useCallback(
    (n: { type: string; title: string; message: string }) => {
      setNotifications((list) => [
        { id: uid(), date: today(), read: false, ...n },
        ...list,
      ])
    },
    [setNotifications]
  )

  const placeOrder = useCallback(
    (input: PlaceOrderInput): MockOrder => {
      const ref = "AGN-" + Math.floor(10000 + Math.random() * 89999)
      const items: MockOrderItem[] = input.items.map((ci) => ({
        productId: ci.id,
        name: ci.name,
        image: ci.image || ci.imageUrl || ci.images?.[0] || "",
        quantity: ci.quantity,
        price: ci.price,
      }))
      const order: MockOrder = {
        id: Date.now(),
        ref,
        date: today(),
        status: "Pending",
        total: input.total,
        farm: input.items[0]?.farm || "AgroNet",
        address: input.address,
        items,
      }
      setMyOrders((o) => [order, ...o])

      // Loyalty engine: 10 points per £1, plus CO2 + food-waste impact.
      const earnedPoints = Math.round(input.total * 10)
      const co2 = Math.round(input.total * 0.12 * 10) / 10
      const rescued = Math.round(input.items.reduce((n, i) => n + i.quantity, 0) * 0.3 * 10) / 10
      setRewards((r) => ({
        points: r.points + earnedPoints,
        co2SavedKg: Math.round((r.co2SavedKg + co2) * 10) / 10,
        foodRescuedKg: Math.round((r.foodRescuedKg + rescued) * 10) / 10,
      }))

      setNotifications((list) => [
        { id: uid(), type: "payout_processed", title: `+${earnedPoints} loyalty points`, message: `Earned on order ${ref}. Keep it up to reach the next tier!`, date: today(), read: false },
        { id: uid(), type: "order_confirmed", title: "Order placed", message: `${ref} confirmed — we'll notify you as it progresses.`, date: today(), read: false },
        ...list,
      ])
      return order
    },
    [setMyOrders, setNotifications, setRewards]
  )

  const toggleWishlist = useCallback(
    (productId: number) =>
      setWishlist((w) => (w.includes(productId) ? w.filter((id) => id !== productId) : [...w, productId])),
    [setWishlist]
  )

  const toggleFollow = useCallback(
    (farmId: number) =>
      setFollows((f) => (f.includes(farmId) ? f.filter((id) => id !== farmId) : [...f, farmId])),
    [setFollows]
  )

  const addReview = useCallback(
    (r: Omit<UserReview, "id" | "date">) =>
      setReviews((list) => [{ id: uid(), date: today(), ...r }, ...list]),
    [setReviews]
  )

  const markAllRead = useCallback(
    () => setNotifications((list) => list.map((n) => ({ ...n, read: true }))),
    [setNotifications]
  )

  const isWishlisted = useCallback((id: number) => wishlist.includes(id), [wishlist])
  const isFollowing = useCallback((id: number) => follows.includes(id), [follows])
  const reviewsForProduct = useCallback(
    (id: number) => reviews.filter((r) => r.productId === id),
    [reviews]
  )

  const addRecentlyViewed = useCallback(
    (id: number) => setRecentlyViewed((list) => [id, ...list.filter((x) => x !== id)].slice(0, 10)),
    [setRecentlyViewed]
  )

  const isPoolJoined = useCallback((poolId: number) => joinedPools.some((p) => p.poolId === poolId), [joinedPools])
  const poolQty = useCallback((poolId: number) => joinedPools.find((p) => p.poolId === poolId)?.qty ?? 0, [joinedPools])
  const joinPool = useCallback(
    (poolId: number, qty: number, name: string) => {
      setJoinedPools((list) => {
        const existing = list.find((p) => p.poolId === poolId)
        if (existing) return list.map((p) => (p.poolId === poolId ? { ...p, qty } : p))
        return [...list, { poolId, qty }]
      })
      addNotification({ type: "harvest_alert", title: "Joined a harvest pool", message: `You reserved ${qty} units of ${name}. We'll notify you when it fills.` })
    },
    [setJoinedPools, addNotification]
  )
  const leavePool = useCallback((poolId: number) => setJoinedPools((list) => list.filter((p) => p.poolId !== poolId)), [setJoinedPools])

  const redeemPoints = useCallback(
    (amount: number) => {
      if (rewards.points < amount) return false
      setRewards((r) => ({ ...r, points: Math.max(0, r.points - amount) }))
      return true
    },
    [rewards.points, setRewards]
  )

  const isComparing = useCallback((id: number) => compareList.includes(id), [compareList])
  const toggleCompare = useCallback(
    (id: number) =>
      setCompareList((list) =>
        list.includes(id) ? list.filter((x) => x !== id) : list.length >= 4 ? list : [...list, id]
      ),
    [setCompareList]
  )
  const clearCompare = useCallback(() => setCompareList([]), [setCompareList])

  const addCsaSubscription = useCallback(
    (sub: Omit<CsaSubscription, "id" | "status">) => {
      setCsaSubscriptions((list) => [{ id: uid(), status: "active", ...sub }, ...list])
      addNotification({ type: "subscription_reminder", title: "Veg box subscribed", message: `Your ${sub.size} ${sub.boxType} box (${sub.frequency}) is set up. First delivery ${sub.nextDelivery}.` })
    },
    [setCsaSubscriptions, addNotification]
  )
  const cancelCsaSubscription = useCallback(
    (id: string) => setCsaSubscriptions((list) => list.filter((s) => s.id !== id)),
    [setCsaSubscriptions]
  )
  const toggleCsaPause = useCallback(
    (id: string) => setCsaSubscriptions((list) => list.map((s) => (s.id === id ? { ...s, status: s.status === "active" ? "paused" : "active" } : s))),
    [setCsaSubscriptions]
  )

  const isRecipeSaved = useCallback((id: number) => savedRecipes.includes(id), [savedRecipes])
  const toggleSavedRecipe = useCallback(
    (id: number) => setSavedRecipes((list) => (list.includes(id) ? list.filter((x) => x !== id) : [...list, id])),
    [setSavedRecipes]
  )

  const addFarmerProduct = useCallback(
    (p: Omit<FarmerProduct, "id">) => setFarmerProducts((list) => [{ id: Date.now(), ...p }, ...list]),
    [setFarmerProducts]
  )
  const removeFarmerProduct = useCallback(
    (id: number) => setFarmerProducts((list) => list.filter((p) => p.id !== id)),
    [setFarmerProducts]
  )

  const addFarmerFlashSale = useCallback(
    (s: Omit<FarmerFlashSale, "id">) => setFarmerFlashSales((list) => [{ id: Date.now(), ...s }, ...list]),
    [setFarmerFlashSales]
  )
  const removeFarmerFlashSale = useCallback(
    (id: number) => setFarmerFlashSales((list) => list.filter((s) => s.id !== id)),
    [setFarmerFlashSales]
  )

  const addFarmerPool = useCallback(
    (p: Omit<FarmerPool, "id">) => setFarmerPools((list) => [{ id: Date.now(), ...p }, ...list]),
    [setFarmerPools]
  )
  const removeFarmerPool = useCallback(
    (id: number) => setFarmerPools((list) => list.filter((p) => p.id !== id)),
    [setFarmerPools]
  )

  const sendMessage = useCallback(
    (conversationId: string, text: string, from: "you" | "farm" = "you") => {
      const time = new Date().toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" })
      setConversations((list) =>
        list.map((c) =>
          c.id === conversationId
            ? { ...c, messages: [...c.messages, { id: uid(), from, text, time }] }
            : c
        )
      )
    },
    [setConversations]
  )

  const topUpWallet = useCallback(
    (amount: number) => {
      setWalletBalance((b) => Math.round((b + amount) * 100) / 100)
      setWalletTxns((t) => [{ id: uid(), type: "topup", amount, label: "Top up", date: today() }, ...t])
      addNotification({ type: "system", title: "Wallet topped up", message: `£${amount.toFixed(2)} added to your AgroNet wallet.` })
    },
    [setWalletBalance, setWalletTxns, addNotification]
  )

  const redeemGiftCard = useCallback(
    (code: string) => {
      const trimmed = code.trim()
      if (!trimmed) return 0
      // Demo: gift cards are worth £10 (or £25 for codes starting with AGRO25).
      const amount = trimmed.toUpperCase().startsWith("AGRO25") ? 25 : 10
      setWalletBalance((b) => Math.round((b + amount) * 100) / 100)
      setWalletTxns((t) => [{ id: uid(), type: "giftcard", amount, label: `Gift card ${trimmed.toUpperCase()}`, date: today() }, ...t])
      addNotification({ type: "system", title: "Gift card redeemed", message: `£${amount.toFixed(2)} added to your wallet from gift card.` })
      return amount
    },
    [setWalletBalance, setWalletTxns, addNotification]
  )

  const payWithWallet = useCallback(
    (amount: number) => {
      if (walletBalance < amount) return false
      setWalletBalance((b) => Math.round((b - amount) * 100) / 100)
      setWalletTxns((t) => [{ id: uid(), type: "payment", amount: -amount, label: "Order payment", date: today() }, ...t])
      return true
    },
    [walletBalance, setWalletBalance, setWalletTxns]
  )

  const allOrders = useMemo(() => [...myOrders, ...ORDERS], [myOrders])
  const unreadCount = useMemo(() => notifications.filter((n) => !n.read).length, [notifications])

  const value: DataContextType = {
    myOrders,
    allOrders,
    placeOrder,
    latestOrder: myOrders[0] ?? null,
    wishlist,
    isWishlisted,
    toggleWishlist,
    follows,
    isFollowing,
    toggleFollow,
    reviews,
    addReview,
    reviewsForProduct,
    notifications,
    unreadCount,
    addNotification,
    markAllRead,
    recentlyViewed,
    addRecentlyViewed,
    joinedPools,
    isPoolJoined,
    poolQty,
    joinPool,
    leavePool,
    rewards,
    redeemPoints,
    compareList,
    isComparing,
    toggleCompare,
    clearCompare,
    csaSubscriptions,
    addCsaSubscription,
    cancelCsaSubscription,
    toggleCsaPause,
    conversations,
    sendMessage,
    totalUnreadMessages: 1,
    walletBalance,
    walletTxns,
    topUpWallet,
    redeemGiftCard,
    payWithWallet,
    savedRecipes,
    isRecipeSaved,
    toggleSavedRecipe,
    farmerProducts,
    addFarmerProduct,
    removeFarmerProduct,
    farmerFlashSales,
    addFarmerFlashSale,
    removeFarmerFlashSale,
    farmerPools,
    addFarmerPool,
    removeFarmerPool,
    hydrated: h1 && h2 && h3,
  }

  return <DataContext.Provider value={value}>{children}</DataContext.Provider>
}

export function useData() {
  const ctx = useContext(DataContext)
  if (!ctx) throw new Error("useData must be used within a DataProvider")
  return ctx
}

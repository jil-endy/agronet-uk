import type { Product } from '@/types/product'

/* ============================================================
   AgroNet UK — Mock Data
   Realistic UK farm-to-table marketplace data.
   All images use Unsplash source URLs.
   ============================================================ */

const img = (id: string, w = 800) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`

export type FreshnessGrade = 'A+' | 'A' | 'B'

export interface Farm {
  id: number
  slug: string
  name: string
  type: string
  location: string
  region: string
  rating: number
  reviewCount: number
  followers: number
  yearsActive: number
  established: number
  verified: boolean
  certifications: string[]
  coverImage: string
  logoImage: string
  story: string
  sizeAcres: number
  team: { name: string; role: string; avatar: string }[]
}

export interface Review {
  id: number
  productId?: number
  farmId?: number
  author: string
  avatar: string
  rating: number
  date: string
  title: string
  body: string
}

export interface FarmEvent {
  id: number
  slug: string
  title: string
  farmId: number
  farm: string
  type: string
  date: string
  time: string
  region: string
  price: number
  image: string
  description: string
}

export interface FlashSale {
  id: number
  productId: number
  name: string
  farm: string
  image: string
  originalPrice: number
  salePrice: number
  discountPct: number
  endsAt: string
  totalStock: number
  remaining: number
}

export interface HarvestPool {
  id: number
  productName: string
  farm: string
  farmId: number
  image: string
  pricePerUnit: number
  unit: string
  targetQty: number
  currentQty: number
  participants: number
  deadline: string
}

export interface Recipe {
  id: number
  slug: string
  title: string
  farmId: number
  farm: string
  image: string
  difficulty: 'Easy' | 'Medium' | 'Hard'
  prepMins: number
  cookMins: number
  season: string
  serves: number
  description: string
}

export interface ProductExtra {
  freshness: FreshnessGrade
  images: string[]
  nutrition: { label: string; value: string }[]
  storage: string
  journey: { stage: string; date: string; done: boolean }[]
  freshnessWindowDays: number
}

/* ---------------- FARMS ---------------- */
export const FARMS: Farm[] = [
  {
    id: 1,
    slug: 'greendale-organics',
    name: 'Greendale Organics',
    type: 'Mixed Organic',
    location: 'Totnes, Devon',
    region: 'South West',
    rating: 4.9,
    reviewCount: 412,
    followers: 3820,
    yearsActive: 18,
    established: 2007,
    verified: true,
    certifications: ['Soil Association Organic', 'LEAF Marque', 'Carbon Neutral'],
    coverImage: img('photo-1500382017468-9049fed747ef', 1400),
    logoImage: img('photo-1560493676-04071c5f467b', 200),
    story:
      'Greendale Organics has farmed the rich red soils of the South Hams since 2007. Three generations of the Hartley family tend 240 acres of certified organic vegetables, soft fruit and heritage grains, working in harmony with the Devon landscape.',
    sizeAcres: 240,
    team: [
      { name: 'Sarah Hartley', role: 'Head Grower', avatar: img('photo-1494790108377-be9c29b29330', 100) },
      { name: 'Tom Hartley', role: 'Field Manager', avatar: img('photo-1500648767791-00dcc994a43e', 100) },
    ],
  },
  {
    id: 2,
    slug: 'pennine-pastures',
    name: 'Pennine Pastures',
    type: 'Livestock & Dairy',
    location: 'Hawes, North Yorkshire',
    region: 'Yorkshire',
    rating: 4.8,
    reviewCount: 287,
    followers: 2640,
    yearsActive: 32,
    established: 1993,
    verified: true,
    certifications: ['Red Tractor', 'RSPCA Assured', 'Pasture for Life'],
    coverImage: img('photo-1444858345149-8c0eea7c0e0e', 1400),
    logoImage: img('photo-1516467508483-a7212febe31a', 200),
    story:
      'High in the Yorkshire Dales, Pennine Pastures rears native-breed cattle and sheep on herb-rich upland meadows. Our award-winning Wensleydale-style cheeses are made daily in our on-farm dairy.',
    sizeAcres: 580,
    team: [
      { name: 'James Metcalfe', role: 'Farm Owner', avatar: img('photo-1507003211169-0a1dd7228f2d', 100) },
      { name: 'Emma Metcalfe', role: 'Head Cheesemaker', avatar: img('photo-1438761681033-6461ffad8d80', 100) },
    ],
  },
  {
    id: 3,
    slug: 'fenland-fields',
    name: 'Fenland Fields',
    type: 'Arable & Veg',
    location: 'Wisbech, Cambridgeshire',
    region: 'East of England',
    rating: 4.7,
    reviewCount: 198,
    followers: 1910,
    yearsActive: 24,
    established: 2001,
    verified: true,
    certifications: ['Red Tractor', 'LEAF Marque'],
    coverImage: img('photo-1523741543316-beb7fc7023d8', 1400),
    logoImage: img('photo-1574323347407-f5e1ad6d020b', 200),
    story:
      'The black peat soils of the Cambridgeshire Fens grow some of the finest field vegetables in Britain. Fenland Fields specialises in asparagus, brassicas, leeks and salad crops, picked and packed within hours.',
    sizeAcres: 410,
    team: [
      { name: 'David Cole', role: 'Managing Partner', avatar: img('photo-1472099645785-5658abf4ff4e', 100) },
    ],
  },
  {
    id: 4,
    slug: 'highland-croft',
    name: 'Highland Croft',
    type: 'Soft Fruit & Honey',
    location: 'Blairgowrie, Perthshire',
    region: 'Scotland',
    rating: 4.9,
    reviewCount: 156,
    followers: 2230,
    yearsActive: 12,
    established: 2013,
    verified: true,
    certifications: ['Soil Association Organic', 'Fairtrade', 'Carbon Neutral'],
    coverImage: img('photo-1464226184884-fa280b87c399', 1400),
    logoImage: img('photo-1471193945509-9ad0617afabf', 200),
    story:
      'Nestled in the berry-growing heartland of Perthshire, Highland Croft grows raspberries, strawberries and blackcurrants alongside 60 hives of native black bees producing heather and clover honey.',
    sizeAcres: 95,
    team: [
      { name: 'Fiona MacLeod', role: 'Crofter & Beekeeper', avatar: img('photo-1534528741775-53994a69daeb', 100) },
    ],
  },
]

export const farmById = (id: number) => FARMS.find((f) => f.id === id)
export const farmBySlug = (slug: string) => FARMS.find((f) => f.slug === slug)

/* ---------------- PRODUCTS ---------------- */
const now = new Date('2026-06-28')
const daysAgo = (n: number) => new Date(now.getTime() - n * 86400000)

export type FullProduct = Product & ProductExtra

const mk = (
  p: Omit<Product, 'description' | 'createdAt' | 'updatedAt' | 'isAvailable' | 'image' | 'imageUrl'> &
    ProductExtra & { description: string }
): FullProduct => ({
  ...p,
  image: p.images[0],
  imageUrl: p.images[0],
  isAvailable: p.quantity > 0,
  createdAt: daysAgo(10),
  updatedAt: daysAgo(1),
})

export const PRODUCTS: FullProduct[] = [
  mk({
    id: 1, name: 'Organic Strawberries', price: 3.95, category: 'Fruit', quantity: 120, unit: '400g punnet',
    location: 'Blairgowrie, Perthshire', farmerId: 4, farm: 'Highland Croft', region: 'Scotland',
    rating: 4.9, reviewCount: 88, organic: true, harvestDate: daysAgo(1), freshness: 'A+', freshnessWindowDays: 4,
    description: 'Sun-ripened Scottish strawberries, picked at peak sweetness this morning. Bursting with flavour and grown without pesticides.',
    images: [img('photo-1464965911861-746a04b4bca6'), img('photo-1518635017498-87f514b751ba'), img('photo-1543528176-61b239494933')],
    nutrition: [{ label: 'Energy', value: '32 kcal' }, { label: 'Sugars', value: '4.9g' }, { label: 'Vitamin C', value: '59mg' }, { label: 'Fibre', value: '2g' }],
    storage: 'Keep refrigerated. Best eaten within 3 days. Do not wash until ready to eat.',
    journey: [
      { stage: 'Planted', date: 'Mar 2026', done: true },
      { stage: 'Harvested', date: '27 Jun', done: true },
      { stage: 'Packed', date: '27 Jun', done: true },
      { stage: 'In transit', date: '28 Jun', done: false },
    ],
  }),
  mk({
    id: 2, name: 'Devon Asparagus', price: 4.50, category: 'Vegetables', quantity: 60, unit: 'bunch (250g)',
    location: 'Wisbech, Cambridgeshire', farmerId: 3, farm: 'Fenland Fields', region: 'East of England',
    rating: 4.8, reviewCount: 64, organic: false, harvestDate: daysAgo(1), freshness: 'A+', freshnessWindowDays: 5,
    description: 'Tender British asparagus spears, hand-cut at dawn. The taste of early summer — delicious griddled with butter.',
    images: [img('photo-1515471209610-8845c1019f0a'), img('photo-1599639668273-01a8a3b87e88')],
    nutrition: [{ label: 'Energy', value: '20 kcal' }, { label: 'Protein', value: '2.2g' }, { label: 'Folate', value: '52µg' }, { label: 'Fibre', value: '2.1g' }],
    storage: 'Stand upright in a little water in the fridge, or wrap in damp kitchen paper. Use within 5 days.',
    journey: [
      { stage: 'Planted', date: '2023', done: true },
      { stage: 'Harvested', date: '27 Jun', done: true },
      { stage: 'Packed', date: '27 Jun', done: true },
      { stage: 'In transit', date: '28 Jun', done: false },
    ],
  }),
  mk({
    id: 3, name: 'Wensleydale Cheese', price: 6.25, category: 'Dairy', quantity: 40, unit: '250g wedge',
    location: 'Hawes, North Yorkshire', farmerId: 2, farm: 'Pennine Pastures', region: 'Yorkshire',
    rating: 4.9, reviewCount: 132, organic: false, harvestDate: daysAgo(14), freshness: 'A', freshnessWindowDays: 21,
    description: 'Crumbly, honeyed Wensleydale-style cheese made daily from the milk of our pasture-fed herd. A Yorkshire classic.',
    images: [img('photo-1486297678162-eb2a19b0a32d'), img('photo-1452195100486-9cc805987862')],
    nutrition: [{ label: 'Energy', value: '380 kcal' }, { label: 'Fat', value: '32g' }, { label: 'Protein', value: '23g' }, { label: 'Calcium', value: '720mg' }],
    storage: 'Keep refrigerated, wrapped in waxed paper. Best within 3 weeks. Bring to room temperature before serving.',
    journey: [
      { stage: 'Milked', date: '12 Jun', done: true },
      { stage: 'Made', date: '14 Jun', done: true },
      { stage: 'Aged', date: '14–28 Jun', done: true },
      { stage: 'Dispatched', date: '28 Jun', done: false },
    ],
  }),
  mk({
    id: 4, name: 'Heritage New Potatoes', price: 2.80, category: 'Vegetables', quantity: 200, unit: '1kg bag',
    location: 'Totnes, Devon', farmerId: 1, farm: 'Greendale Organics', region: 'South West',
    rating: 4.7, reviewCount: 51, organic: true, harvestDate: daysAgo(2), freshness: 'A+', freshnessWindowDays: 14,
    description: 'Waxy, buttery Charlotte new potatoes lifted from our Devon fields. Simply boiled with mint they are a summer treat.',
    images: [img('photo-1518977676601-b53f82aba655'), img('photo-1592924357228-91a4daadcfea')],
    nutrition: [{ label: 'Energy', value: '77 kcal' }, { label: 'Carbs', value: '17g' }, { label: 'Potassium', value: '425mg' }, { label: 'Vitamin C', value: '19mg' }],
    storage: 'Store in a cool, dark place in paper, not plastic. Use within 2 weeks.',
    journey: [
      { stage: 'Planted', date: 'Mar 2026', done: true },
      { stage: 'Harvested', date: '26 Jun', done: true },
      { stage: 'Packed', date: '26 Jun', done: true },
      { stage: 'In transit', date: '28 Jun', done: false },
    ],
  }),
  mk({
    id: 5, name: 'Garden Peas', price: 3.20, category: 'Vegetables', quantity: 85, unit: '500g',
    location: 'Totnes, Devon', farmerId: 1, farm: 'Greendale Organics', region: 'South West',
    rating: 4.8, reviewCount: 43, organic: true, harvestDate: daysAgo(1), freshness: 'A+', freshnessWindowDays: 4,
    description: 'Sweet, plump garden peas in the pod. Pod them yourself for the freshest, sweetest peas of the season.',
    images: [img('photo-1587049352846-4a222e784d38'), img('photo-1564591589-e4c63b88aef0')],
    nutrition: [{ label: 'Energy', value: '81 kcal' }, { label: 'Protein', value: '5.4g' }, { label: 'Fibre', value: '5.7g' }, { label: 'Vitamin C', value: '40mg' }],
    storage: 'Refrigerate and use within 3–4 days for best sweetness. Freezes well.',
    journey: [
      { stage: 'Planted', date: 'Apr 2026', done: true },
      { stage: 'Harvested', date: '27 Jun', done: true },
      { stage: 'Packed', date: '27 Jun', done: true },
      { stage: 'In transit', date: '28 Jun', done: false },
    ],
  }),
  mk({
    id: 6, name: 'Heather Honey', price: 8.95, category: 'Pantry', quantity: 70, unit: '340g jar',
    location: 'Blairgowrie, Perthshire', farmerId: 4, farm: 'Highland Croft', region: 'Scotland',
    rating: 5.0, reviewCount: 76, organic: true, harvestDate: daysAgo(40), freshness: 'A', freshnessWindowDays: 365,
    description: 'Rich, aromatic Scottish heather honey from our native black bees. Thick-set with a distinctive, lingering flavour.',
    images: [img('photo-1587049352851-8d4e89133924'), img('photo-1558642452-9d2a7deb7f62')],
    nutrition: [{ label: 'Energy', value: '304 kcal' }, { label: 'Sugars', value: '82g' }, { label: 'Antioxidants', value: 'High' }],
    storage: 'Store at room temperature. Natural crystallisation is a sign of purity — warm gently to re-liquify.',
    journey: [
      { stage: 'Foraged', date: 'May 2026', done: true },
      { stage: 'Extracted', date: '19 May', done: true },
      { stage: 'Jarred', date: '20 May', done: true },
      { stage: 'In stock', date: 'Now', done: true },
    ],
  }),
  mk({
    id: 7, name: 'Rainbow Chard', price: 2.40, category: 'Vegetables', quantity: 90, unit: 'bunch',
    location: 'Wisbech, Cambridgeshire', farmerId: 3, farm: 'Fenland Fields', region: 'East of England',
    rating: 4.6, reviewCount: 29, organic: false, harvestDate: daysAgo(1), freshness: 'A', freshnessWindowDays: 6,
    description: 'Vibrant rainbow chard with jewel-coloured stems. Earthy leaves and crunchy stalks, wonderful sautéed or in a gratin.',
    images: [img('photo-1576045057995-568f588f82fb'), img('photo-1540420773420-3366772f4999')],
    nutrition: [{ label: 'Energy', value: '19 kcal' }, { label: 'Vitamin K', value: '830µg' }, { label: 'Vitamin A', value: '306µg' }, { label: 'Iron', value: '1.8mg' }],
    storage: 'Refrigerate in a loose bag. Use leaves within 4 days, stems last longer.',
    journey: [
      { stage: 'Planted', date: 'Apr 2026', done: true },
      { stage: 'Harvested', date: '27 Jun', done: true },
      { stage: 'Packed', date: '27 Jun', done: true },
      { stage: 'In transit', date: '28 Jun', done: false },
    ],
  }),
  mk({
    id: 8, name: 'Pasture-Reared Eggs', price: 2.95, category: 'Dairy', quantity: 150, unit: 'box of 6',
    location: 'Hawes, North Yorkshire', farmerId: 2, farm: 'Pennine Pastures', region: 'Yorkshire',
    rating: 4.9, reviewCount: 104, organic: true, harvestDate: daysAgo(1), freshness: 'A+', freshnessWindowDays: 21,
    description: 'Golden-yolked eggs from hens that roam our Dales pastures. Rich, deep flavour you can taste.',
    images: [img('photo-1582722872445-44dc5f7e3c8f'), img('photo-1518569656558-1f25e69d93d7')],
    nutrition: [{ label: 'Energy', value: '78 kcal' }, { label: 'Protein', value: '6.3g' }, { label: 'Fat', value: '5.3g' }, { label: 'Vitamin D', value: '1.1µg' }],
    storage: 'Keep refrigerated, pointed end down. Best before 21 days from lay.',
    journey: [
      { stage: 'Laid', date: '27 Jun', done: true },
      { stage: 'Collected', date: '27 Jun', done: true },
      { stage: 'Boxed', date: '27 Jun', done: true },
      { stage: 'In transit', date: '28 Jun', done: false },
    ],
  }),
  mk({
    id: 9, name: 'Raspberries', price: 3.50, category: 'Fruit', quantity: 95, unit: '225g punnet',
    location: 'Blairgowrie, Perthshire', farmerId: 4, farm: 'Highland Croft', region: 'Scotland',
    rating: 4.8, reviewCount: 57, organic: true, harvestDate: daysAgo(1), freshness: 'A+', freshnessWindowDays: 3,
    description: 'Plump, fragrant Scottish raspberries grown in the cool Perthshire air. Intensely flavoured and never travel far.',
    images: [img('photo-1577069861033-55d04cec4ef5'), img('photo-1571575173700-afb9492e6a50')],
    nutrition: [{ label: 'Energy', value: '52 kcal' }, { label: 'Fibre', value: '6.5g' }, { label: 'Vitamin C', value: '26mg' }, { label: 'Manganese', value: '0.7mg' }],
    storage: 'Refrigerate and eat within 2 days. Do not wash until serving.',
    journey: [
      { stage: 'Planted', date: '2022', done: true },
      { stage: 'Harvested', date: '27 Jun', done: true },
      { stage: 'Packed', date: '27 Jun', done: true },
      { stage: 'In transit', date: '28 Jun', done: false },
    ],
  }),
  mk({
    id: 10, name: 'Cos Lettuce', price: 1.20, category: 'Salad', quantity: 130, unit: 'each',
    location: 'Wisbech, Cambridgeshire', farmerId: 3, farm: 'Fenland Fields', region: 'East of England',
    rating: 4.5, reviewCount: 22, organic: false, harvestDate: daysAgo(1), freshness: 'A', freshnessWindowDays: 7,
    description: 'Crisp, sweet cos lettuce with a satisfying crunch. The backbone of any great summer salad.',
    images: [img('photo-1622206151226-18ca2c9ab4a1'), img('photo-1556801712-76c8eb07bbc9')],
    nutrition: [{ label: 'Energy', value: '17 kcal' }, { label: 'Vitamin K', value: '102µg' }, { label: 'Folate', value: '136µg' }, { label: 'Vitamin A', value: '290µg' }],
    storage: 'Refrigerate in the salad drawer. Use within 5–7 days.',
    journey: [
      { stage: 'Planted', date: 'May 2026', done: true },
      { stage: 'Harvested', date: '27 Jun', done: true },
      { stage: 'Packed', date: '27 Jun', done: true },
      { stage: 'In transit', date: '28 Jun', done: false },
    ],
  }),
  mk({
    id: 11, name: 'Stoneground Wholemeal Flour', price: 3.10, category: 'Pantry', quantity: 110, unit: '1.5kg',
    location: 'Totnes, Devon', farmerId: 1, farm: 'Greendale Organics', region: 'South West',
    rating: 4.7, reviewCount: 38, organic: true, harvestDate: daysAgo(30), freshness: 'A', freshnessWindowDays: 120,
    description: 'Organic heritage wheat, stoneground on the farm for a nutty, full-bodied wholemeal flour. Perfect for rustic loaves.',
    images: [img('photo-1509440159596-0249088772ff'), img('photo-1612187209234-99e244f0e4d2')],
    nutrition: [{ label: 'Energy', value: '340 kcal' }, { label: 'Protein', value: '13g' }, { label: 'Fibre', value: '11g' }, { label: 'Iron', value: '3.6mg' }],
    storage: 'Store in an airtight container in a cool, dry place. Use within 4 months.',
    journey: [
      { stage: 'Grown', date: '2025', done: true },
      { stage: 'Milled', date: 'May 2026', done: true },
      { stage: 'Bagged', date: 'May 2026', done: true },
      { stage: 'In stock', date: 'Now', done: true },
    ],
  }),
  mk({
    id: 12, name: 'Cherry Tomatoes', price: 2.65, category: 'Vegetables', quantity: 0, unit: '300g',
    location: 'Totnes, Devon', farmerId: 1, farm: 'Greendale Organics', region: 'South West',
    rating: 4.8, reviewCount: 47, organic: true, harvestDate: daysAgo(2), freshness: 'A', freshnessWindowDays: 8,
    description: 'Sweet, sun-warmed cherry tomatoes on the vine. Grown in our polytunnels and full of summer flavour.',
    images: [img('photo-1592841200221-a6898f307baa'), img('photo-1561136594-7f68413baa99')],
    nutrition: [{ label: 'Energy', value: '18 kcal' }, { label: 'Vitamin C', value: '23mg' }, { label: 'Lycopene', value: 'High' }, { label: 'Potassium', value: '237mg' }],
    storage: 'Keep at room temperature out of direct sun for best flavour. Use within a week.',
    journey: [
      { stage: 'Planted', date: 'Mar 2026', done: true },
      { stage: 'Harvested', date: '26 Jun', done: true },
      { stage: 'Packed', date: '26 Jun', done: true },
      { stage: 'In transit', date: '28 Jun', done: false },
    ],
  }),
]

export const productById = (id: number) => PRODUCTS.find((p) => p.id === id)
export const productsByFarm = (farmId: number) => PRODUCTS.filter((p) => p.farmerId === farmId)

export const CATEGORIES = ['Fruit', 'Vegetables', 'Salad', 'Dairy', 'Pantry']
export const REGIONS = ['South West', 'Yorkshire', 'East of England', 'Scotland']
export const FRESHNESS_GRADES: FreshnessGrade[] = ['A+', 'A', 'B']

/* ---------------- ORDERS ---------------- */
export interface MockOrderItem {
  productId: number
  name: string
  image: string
  quantity: number
  price: number
}
export interface MockOrder {
  id: number
  ref: string
  date: string
  status: 'Pending' | 'Confirmed' | 'Dispatched' | 'Delivered' | 'Cancelled'
  total: number
  items: MockOrderItem[]
  farm: string
  address: string
}

const oi = (productId: number, quantity: number): MockOrderItem => {
  const p = productById(productId)!
  return { productId, name: p.name, image: p.images[0], quantity, price: p.price }
}

export const ORDERS: MockOrder[] = [
  { id: 1, ref: 'AGN-10428', date: '27 Jun 2026', status: 'Pending', total: 18.35, farm: 'Highland Croft', address: '14 Rosemount Pl, Aberdeen', items: [oi(1, 2), oi(9, 1), oi(6, 1)] },
  { id: 2, ref: 'AGN-10415', date: '25 Jun 2026', status: 'Confirmed', total: 23.10, farm: 'Greendale Organics', address: '14 Rosemount Pl, Aberdeen', items: [oi(4, 3), oi(5, 2), oi(11, 1)] },
  { id: 3, ref: 'AGN-10390', date: '22 Jun 2026', status: 'Dispatched', total: 15.45, farm: 'Pennine Pastures', address: '14 Rosemount Pl, Aberdeen', items: [oi(3, 1), oi(8, 3)] },
  { id: 4, ref: 'AGN-10362', date: '18 Jun 2026', status: 'Delivered', total: 12.20, farm: 'Fenland Fields', address: '14 Rosemount Pl, Aberdeen', items: [oi(2, 2), oi(7, 1), oi(10, 1)] },
  { id: 5, ref: 'AGN-10341', date: '14 Jun 2026', status: 'Delivered', total: 27.80, farm: 'Greendale Organics', address: '14 Rosemount Pl, Aberdeen', items: [oi(4, 2), oi(12, 2), oi(5, 3)] },
  { id: 6, ref: 'AGN-10299', date: '08 Jun 2026', status: 'Cancelled', total: 8.95, farm: 'Highland Croft', address: '14 Rosemount Pl, Aberdeen', items: [oi(6, 1)] },
]

/* ---------------- REVIEWS ---------------- */
const av = (id: string) => img(id, 100)
export const REVIEWS: Review[] = [
  { id: 1, productId: 1, farmId: 4, author: 'Hannah W.', avatar: av('photo-1544005313-94ddf0286df2'), rating: 5, date: '24 Jun 2026', title: 'Best strawberries all year', body: 'Arrived next morning, sweet and perfect. You can taste the difference from supermarket fruit.' },
  { id: 2, productId: 3, farmId: 2, author: 'Michael T.', avatar: av('photo-1633332755192-727a05c4013d'), rating: 5, date: '20 Jun 2026', title: 'Proper Yorkshire cheese', body: 'Crumbly and full of flavour. Reminds me of my grandmother\'s cheese.' },
  { id: 3, productId: 2, farmId: 3, author: 'Priya S.', avatar: av('photo-1438761681033-6461ffad8d80'), rating: 4, date: '19 Jun 2026', title: 'Lovely asparagus', body: 'Really fresh and tender. Slightly pricey but worth it for the season.' },
  { id: 4, farmId: 1, author: 'George B.', avatar: av('photo-1507003211169-0a1dd7228f2d'), rating: 5, date: '15 Jun 2026', title: 'A wonderful farm', body: 'Everything we\'ve ordered from Greendale has been exceptional. Our weekly box is the highlight.' },
  { id: 5, farmId: 4, author: 'Aisha K.', avatar: av('photo-1531123897727-8f129e1688ce'), rating: 5, date: '12 Jun 2026', title: 'Honey heaven', body: 'The heather honey is unlike anything from a shop. Rich and complex.' },
  { id: 6, productId: 8, farmId: 2, author: 'Daniel R.', avatar: av('photo-1500648767791-00dcc994a43e'), rating: 5, date: '10 Jun 2026', title: 'Golden yolks', body: 'These eggs are a different class. Bright orange yolks and brilliant for baking.' },
]
export const reviewsForProduct = (id: number) => REVIEWS.filter((r) => r.productId === id)
export const reviewsForFarm = (id: number) => REVIEWS.filter((r) => r.farmId === id)

/* ---------------- EVENTS ---------------- */
export const EVENTS: FarmEvent[] = [
  { id: 1, slug: 'strawberry-picking-day', title: 'Strawberry Picking Day', farmId: 4, farm: 'Highland Croft', type: 'Pick Your Own', date: '5 Jul 2026', time: '10:00–16:00', region: 'Scotland', price: 6, image: img('photo-1518635017498-87f514b751ba'), description: 'Bring the family for a day in the berry fields. Pick as much as you like and enjoy a cream tea in the barn.' },
  { id: 2, slug: 'cheese-making-workshop', title: 'Artisan Cheese-Making Workshop', farmId: 2, farm: 'Pennine Pastures', type: 'Workshop', date: '12 Jul 2026', time: '09:30–14:00', region: 'Yorkshire', price: 65, image: img('photo-1452195100486-9cc805987862'), description: 'Hands-on day learning to make Wensleydale-style cheese with our head cheesemaker. Includes lunch and cheese to take home.' },
  { id: 3, slug: 'farm-to-fork-supper', title: 'Farm-to-Fork Summer Supper', farmId: 1, farm: 'Greendale Organics', type: 'Dining', date: '19 Jul 2026', time: '18:30–22:00', region: 'South West', price: 48, image: img('photo-1414235077428-338989a2e8c0'), description: 'A long-table feast in the orchard, cooked entirely from the farm\'s harvest. Bring your own wine.' },
  { id: 4, slug: 'beekeeping-taster', title: 'Beekeeping Taster Session', farmId: 4, farm: 'Highland Croft', type: 'Workshop', date: '26 Jul 2026', time: '11:00–13:00', region: 'Scotland', price: 30, image: img('photo-1587049352851-8d4e89133924'), description: 'Suit up and meet the bees. Learn the basics of beekeeping and taste honey straight from the comb.' },
  { id: 5, slug: 'harvest-open-day', title: 'Harvest Open Day', farmId: 3, farm: 'Fenland Fields', type: 'Open Day', date: '2 Aug 2026', time: '10:00–17:00', region: 'East of England', price: 0, image: img('photo-1523741543316-beb7fc7023d8'), description: 'A free family day out. Tractor rides, a farmers\' market, and live demonstrations of how we grow your veg.' },
  { id: 6, slug: 'dairy-tour', title: 'Dales Dairy Tour & Tasting', farmId: 2, farm: 'Pennine Pastures', type: 'Tour', date: '9 Aug 2026', time: '14:00–16:00', region: 'Yorkshire', price: 18, image: img('photo-1516467508483-a7212febe31a'), description: 'Walk the pastures, meet the herd and finish with a guided tasting of our full cheese range.' },
]
export const eventBySlug = (slug: string) => EVENTS.find((e) => e.slug === slug)
export const eventsForFarm = (id: number) => EVENTS.filter((e) => e.farmId === id)

/* ---------------- FLASH SALES ---------------- */
export const FLASH_SALES: FlashSale[] = [
  { id: 1, productId: 12, name: 'Cherry Tomatoes', farm: 'Greendale Organics', image: img('photo-1592841200221-a6898f307baa'), originalPrice: 2.65, salePrice: 1.45, discountPct: 45, endsAt: '2026-06-29T20:00:00', totalStock: 80, remaining: 23 },
  { id: 2, productId: 7, name: 'Rainbow Chard', farm: 'Fenland Fields', image: img('photo-1576045057995-568f588f82fb'), originalPrice: 2.40, salePrice: 1.20, discountPct: 50, endsAt: '2026-06-28T22:00:00', totalStock: 60, remaining: 12 },
  { id: 3, productId: 11, name: 'Wholemeal Flour', farm: 'Greendale Organics', image: img('photo-1509440159596-0249088772ff'), originalPrice: 3.10, salePrice: 1.85, discountPct: 40, endsAt: '2026-06-30T18:00:00', totalStock: 100, remaining: 64 },
  { id: 4, productId: 10, name: 'Cos Lettuce', farm: 'Fenland Fields', image: img('photo-1622206151226-18ca2c9ab4a1'), originalPrice: 1.20, salePrice: 0.60, discountPct: 50, endsAt: '2026-06-29T12:00:00', totalStock: 120, remaining: 41 },
  { id: 5, productId: 9, name: 'Raspberries', farm: 'Highland Croft', image: img('photo-1577069861033-55d04cec4ef5'), originalPrice: 3.50, salePrice: 1.40, discountPct: 60, endsAt: '2026-06-28T21:00:00', totalStock: 50, remaining: 7 },
  { id: 6, productId: 8, name: 'Pasture Eggs', farm: 'Pennine Pastures', image: img('photo-1582722872445-44dc5f7e3c8f'), originalPrice: 2.95, salePrice: 1.95, discountPct: 34, endsAt: '2026-07-01T10:00:00', totalStock: 150, remaining: 88 },
]

/* ---------------- HARVEST POOLS ---------------- */
export const HARVEST_POOLS: HarvestPool[] = [
  { id: 1, productName: 'Bulk New Potatoes', farm: 'Greendale Organics', farmId: 1, image: img('photo-1518977676601-b53f82aba655'), pricePerUnit: 1.90, unit: '5kg sack', targetQty: 200, currentQty: 142, participants: 38, deadline: '2026-07-03T23:59:00' },
  { id: 2, productName: 'Strawberry Glut Box', farm: 'Highland Croft', farmId: 4, image: img('photo-1464965911861-746a04b4bca6'), pricePerUnit: 12.00, unit: '2kg flat', targetQty: 120, currentQty: 97, participants: 52, deadline: '2026-06-30T23:59:00' },
  { id: 3, productName: 'Whole Cheese Truckle', farm: 'Pennine Pastures', farmId: 2, image: img('photo-1486297678162-eb2a19b0a32d'), pricePerUnit: 28.00, unit: '1.2kg truckle', targetQty: 60, currentQty: 21, participants: 19, deadline: '2026-07-08T23:59:00' },
  { id: 4, productName: 'Asparagus Bundle', farm: 'Fenland Fields', farmId: 3, image: img('photo-1515471209610-8845c1019f0a'), pricePerUnit: 16.00, unit: '5 bunches', targetQty: 90, currentQty: 88, participants: 44, deadline: '2026-06-29T23:59:00' },
]

/* ---------------- RECIPES ---------------- */
export const RECIPES: Recipe[] = [
  { id: 1, slug: 'strawberry-eton-mess', title: 'Strawberry Eton Mess', farmId: 4, farm: 'Highland Croft', image: img('photo-1488477181946-6428a0291777'), difficulty: 'Easy', prepMins: 15, cookMins: 0, season: 'Summer', serves: 4, description: 'A classic British pudding of crushed meringue, cream and ripe strawberries.' },
  { id: 2, slug: 'asparagus-tart', title: 'Asparagus & Goat\'s Cheese Tart', farmId: 3, farm: 'Fenland Fields', image: img('photo-1565299624946-b28f40a0ae38'), difficulty: 'Medium', prepMins: 25, cookMins: 30, season: 'Spring', serves: 6, description: 'Buttery puff pastry topped with asparagus spears and tangy goat\'s cheese.' },
  { id: 3, slug: 'new-potato-salad', title: 'Minted New Potato Salad', farmId: 1, farm: 'Greendale Organics', image: img('photo-1518977676601-b53f82aba655'), difficulty: 'Easy', prepMins: 10, cookMins: 20, season: 'Summer', serves: 4, description: 'Waxy new potatoes tossed in a fresh mint and mustard dressing.' },
  { id: 4, slug: 'cheese-souffle', title: 'Twice-Baked Cheese Soufflé', farmId: 2, farm: 'Pennine Pastures', image: img('photo-1486297678162-eb2a19b0a32d'), difficulty: 'Hard', prepMins: 30, cookMins: 35, season: 'Autumn', serves: 4, description: 'An impressive, airy soufflé made with our crumbly Wensleydale-style cheese.' },
  { id: 5, slug: 'pea-risotto', title: 'Fresh Pea & Mint Risotto', farmId: 1, farm: 'Greendale Organics', image: img('photo-1587049352846-4a222e784d38'), difficulty: 'Medium', prepMins: 10, cookMins: 30, season: 'Summer', serves: 4, description: 'Creamy risotto studded with sweet garden peas and a hit of fresh mint.' },
  { id: 6, slug: 'honey-cake', title: 'Heather Honey Loaf Cake', farmId: 4, farm: 'Highland Croft', image: img('photo-1565958011703-44f9829ba187'), difficulty: 'Easy', prepMins: 20, cookMins: 45, season: 'All year', serves: 8, description: 'A moist, fragrant loaf cake sweetened entirely with our heather honey.' },
]
export const recipeBySlug = (slug: string) => RECIPES.find((r) => r.slug === slug)
export const recipesForFarm = (id: number) => RECIPES.filter((r) => r.farmId === id)

/* ---------------- SEASONAL ---------------- */
export const SEASONAL = {
  month: 'June',
  items: ['Strawberries', 'Asparagus', 'Garden Peas', 'New Potatoes', 'Raspberries', 'Rainbow Chard'],
}

export const TRUST_BADGES = [
  'Soil Association Organic',
  'Red Tractor',
  'LEAF Marque',
  'Fairtrade',
  'Carbon Neutral',
]

export const TESTIMONIALS = [
  { id: 1, name: 'Charlotte Evans', location: 'Bristol', avatar: av('photo-1544005313-94ddf0286df2'), rating: 5, quote: 'AgroNet has completely changed how we eat. The produce arrives so fresh it lasts twice as long, and we love knowing exactly which farm it came from.' },
  { id: 2, name: 'Raj Patel', location: 'Manchester', avatar: av('photo-1507003211169-0a1dd7228f2d'), rating: 5, quote: 'The weekly veg box is brilliant value and the quality is consistently superb. Supporting British farmers directly feels good too.' },
  { id: 3, name: 'Lucy Bennett', location: 'Edinburgh', avatar: av('photo-1438761681033-6461ffad8d80'), rating: 5, quote: 'I\'ve discovered farms and products I never knew existed. The strawberries from Highland Croft are out of this world.' },
]

export const LOYALTY_TIERS = [
  { name: 'Seed', min: 0, perk: 'Welcome rewards' },
  { name: 'Sprout', min: 500, perk: 'Free delivery over £25' },
  { name: 'Harvest', min: 1500, perk: '5% off every order' },
  { name: 'Champion', min: 3500, perk: 'Early access & 10% off' },
]

/* ---------------- STORIES / BLOG ---------------- */
export interface Story {
  id: number
  slug: string
  title: string
  excerpt: string
  category: string
  author: string
  farm: string
  image: string
  date: string
  readMins: number
  body: string[]
}

export const STORIES: Story[] = [
  {
    id: 1, slug: 'a-day-in-the-life-greendale', title: 'A Day in the Life at Greendale Organics',
    excerpt: 'From the 5am harvest to the evening pack-down, we follow the Hartley family through a midsummer day on their Devon farm.',
    category: 'Farm Life', author: 'Sarah Hartley', farm: 'Greendale Organics',
    image: img('photo-1500382017468-9049fed747ef', 1200), date: '24 Jun 2026', readMins: 6,
    body: [
      'The day begins before sunrise. By 5am, the first crates are already filling with dew-fresh salad leaves, picked while the air is still cool and the plants at their crispest.',
      'Three generations of the Hartley family work these 240 acres of red Devon soil. Everything is grown to certified organic standards — no synthetic pesticides, no shortcuts, just careful rotation and a deep respect for the land.',
      '“People taste the difference,” says Sarah, “because it was in the ground this morning, not in a lorry for a week.” It is this immediacy that AgroNet was built to protect: the shortest possible journey from soil to plate.',
      'By evening, every box is packed and labelled, ready for the local drivers. Tomorrow it starts again — but that, says Sarah, is exactly the point.',
    ],
  },
  {
    id: 2, slug: 'why-seasonal-eating-matters', title: 'Why Seasonal Eating Matters More Than Ever',
    excerpt: 'Eating with the seasons isn’t just nostalgia — it’s better for flavour, your wallet and the planet. Here’s the science.',
    category: 'Sustainability', author: 'AgroNet Team', farm: 'AgroNet UK',
    image: img('photo-1542838132-92c53300491e', 1200), date: '20 Jun 2026', readMins: 4,
    body: [
      'Produce grown in season, close to home, needs no heated greenhouses or long-haul freight — slashing its carbon footprint dramatically compared with out-of-season imports.',
      'It tastes better, too. A June strawberry ripened in the sun bears little resemblance to one picked unripe and shipped halfway across the world.',
      'And it’s cheaper: gluts of seasonal produce mean lower prices for shoppers and fairer margins for farmers. Everybody wins.',
      'Our seasonal calendar makes it easy to cook with what’s at its peak right now.',
    ],
  },
  {
    id: 3, slug: 'meet-the-bees-highland-croft', title: 'Meet the Bees of Highland Croft',
    excerpt: 'Sixty hives of native black bees produce the heather honey that has made this Perthshire croft famous. Beekeeper Fiona explains.',
    category: 'Producers', author: 'Fiona MacLeod', farm: 'Highland Croft',
    image: img('photo-1587049352851-8d4e89133924', 1200), date: '15 Jun 2026', readMins: 5,
    body: [
      'High in the Perthshire hills, the heather blooms purple in late summer and the bees get to work. The result is a dark, complex honey unlike anything from a supermarket shelf.',
      'Native black bees are hardy and well-suited to the Scottish climate, says Fiona, who tends sixty hives alongside the croft’s soft-fruit fields.',
      'Beyond the honey, the bees are vital pollinators for the raspberries and strawberries that thrive here — a perfect example of a farm working with nature, not against it.',
    ],
  },
  {
    id: 4, slug: 'reducing-food-waste-harvest-pools', title: 'How Harvest Pools Cut Food Waste',
    excerpt: 'Group buying isn’t just cheaper — it helps farms sell gluts that would otherwise be ploughed back in. Here’s how it works.',
    category: 'Sustainability', author: 'AgroNet Team', farm: 'AgroNet UK',
    image: img('photo-1523741543316-beb7fc7023d8', 1200), date: '10 Jun 2026', readMins: 3,
    body: [
      'When a crop comes good all at once, farms often can’t sell it fast enough — and perfectly good food is wasted.',
      'Harvest pools fix this. Shoppers club together to buy a glut at wholesale prices; once the pool fills, the farm harvests to order and we deliver to everyone at once.',
      'Less waste, better prices, fresher food. Since launch, AgroNet harvest pools have rescued hundreds of tonnes of produce that might otherwise have gone to compost.',
    ],
  },
]
export const storyBySlug = (slug: string) => STORIES.find((s) => s.slug === slug)

/* ---------------- RECIPE DETAILS ---------------- */
export const RECIPE_DETAILS: Record<number, { ingredients: string[]; steps: string[] }> = {
  1: {
    ingredients: ["400g ripe strawberries", "300ml double cream", "2 tbsp icing sugar", "4 meringue nests", "1 tsp vanilla extract", "Fresh mint to garnish"],
    steps: ["Hull and quarter the strawberries; set a few aside for the top.", "Whip the cream with icing sugar and vanilla to soft peaks.", "Roughly crush the meringues and fold through the cream with the strawberries.", "Spoon into glasses, top with reserved berries and mint, and serve immediately."],
  },
  2: {
    ingredients: ["1 sheet all-butter puff pastry", "2 bunches asparagus, trimmed", "150g soft goat's cheese", "1 egg, beaten", "Zest of 1 lemon", "Olive oil, salt & pepper"],
    steps: ["Heat oven to 200°C. Score a 2cm border on the pastry and prick the centre.", "Spread goat's cheese inside the border and arrange asparagus on top.", "Brush the border with egg, drizzle the asparagus with oil and season.", "Bake 25–30 min until golden. Finish with lemon zest and serve warm."],
  },
  3: {
    ingredients: ["750g new potatoes", "3 tbsp natural yoghurt", "1 tbsp wholegrain mustard", "Small bunch fresh mint, chopped", "2 spring onions, sliced", "Salt & pepper"],
    steps: ["Boil the potatoes in salted water for 15–18 min until tender; drain and cool slightly.", "Whisk the yoghurt, mustard and most of the mint into a dressing.", "Halve any larger potatoes and toss through the dressing while still warm.", "Scatter with spring onions and remaining mint to serve."],
  },
  4: {
    ingredients: ["50g butter, plus extra", "50g plain flour", "300ml whole milk", "150g crumbly cheese, grated", "3 eggs, separated", "Pinch of nutmeg, salt & pepper"],
    steps: ["Make a roux with butter and flour, whisk in milk to a thick sauce.", "Off the heat, stir in cheese, yolks and seasoning; fold in whisked whites.", "Bake in buttered ramekins at 190°C for 15 min until risen, then cool.", "Turn out, top with a little cream and cheese, and bake again for 10 min to serve."],
  },
  5: {
    ingredients: ["300g risotto rice", "1.2L warm vegetable stock", "200g fresh peas", "1 onion, finely diced", "100ml white wine", "50g parmesan", "Handful of mint"],
    steps: ["Soften the onion in butter, add rice and toast for 1 min.", "Pour in the wine, then add stock a ladle at a time, stirring, for ~18 min.", "Stir through the peas for the last 5 min until tender.", "Finish with parmesan and torn mint; rest 2 min before serving."],
  },
  6: {
    ingredients: ["200g butter, softened", "150g heather honey", "3 eggs", "250g self-raising flour", "1 tsp baking powder", "2 tbsp milk"],
    steps: ["Heat oven to 170°C and line a loaf tin.", "Cream the butter and honey, then beat in the eggs one at a time.", "Fold in the flour and baking powder, loosening with milk to a dropping consistency.", "Bake 45 min until a skewer comes out clean. Drizzle with extra honey to finish."],
  },
}
export const recipeDetail = (id: number) =>
  RECIPE_DETAILS[id] ?? { ingredients: ["Fresh seasonal ingredients from the farm"], steps: ["Full method coming soon — ask the farm for their tips!"] }

/* ---------------- FAQ ---------------- */
export const FAQS = [
  { q: "How fresh is the produce?", a: "Most items are harvested within 24–48 hours of delivery. Each product shows a freshness grade and a 'best enjoyed within' window." },
  { q: "Where do you deliver?", a: "We deliver across mainland UK. Local farms offer next-day delivery within their radius; national delivery is available on selected items." },
  { q: "How does the weekly veg box work?", a: "Build a box by type, size and frequency on the Veg Boxes page. You can skip, pause or cancel anytime — there's no contract." },
  { q: "What are Harvest Pools?", a: "Group buys that unlock wholesale prices. When enough people join, the farm harvests to order and we deliver to everyone at once — less waste, better prices." },
  { q: "How do loyalty points work?", a: "Earn 10 points for every £1 spent. Redeem them at checkout or in the Rewards catalogue, and climb tiers for extra perks." },
  { q: "Can I sell my own produce?", a: "Yes! Register as a Farmer to list products, manage orders and get paid. We charge a simple commission per sale." },
  { q: "Is my payment secure?", a: "Payments are held in escrow and only released to the farm once your order is delivered, so you're always protected." },
  { q: "How do I track my order?", a: "Every order has live tracking with a delivery timeline and ETA. You'll also get notifications at each stage." },
]

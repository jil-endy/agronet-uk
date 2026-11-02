# 🌱 AgroNet UK

**The farm-to-table marketplace connecting British farms directly with your kitchen.**

AgroNet UK is a full-featured marketplace where consumers, farmers, B2B buyers, enterprises and government procurement teams trade fresh, traceable, sustainable produce — direct from UK farms.

> Forest Green `#1A3C2B` · Harvest Gold `#C8832A` · Cream Linen `#FAF7F2`

---

## ✨ Features

### For shoppers
- **Marketplace** with live search, category / price / region / organic / freshness filters and sorting
- **⌘K command palette** — instant global search across products, farms and pages
- **Product pages** with image galleries, nutrition, farm-to-fork journey, reviews & freshness countdown
- **Product comparison** — compare up to 4 products side by side with a floating compare bar
- **Wishlist** with saved items, plus **recently viewed** tracking
- **Persistent cart & escrow checkout** (delivery slots, gift messages, promo codes)
- **Loyalty rewards** — earn points on every order, redeem at checkout, climb tiers
- **CSA veg-box builder** — build a weekly box (type · size · frequency) with live pricing
- **Harvest pools** — group-buy produce at wholesale prices with live progress
- **Flash sales** with countdown timers
- **Live order tracking** with animated route, ETA and stage timeline
- **One-click reorder** from order history
- **Sustainability impact dashboard** — CO₂ saved, food rescued, milestones (charts)
- **Recipes** from farms with one-click "shop ingredients"
- **Interactive UK farm map** & farm directory with follow

### For farmers
- Full dashboard: revenue, orders, products, analytics, payouts
- **AI Crop Diagnosis** — upload a crop photo for an AI diagnosis, severity, treatment & prevention plan
- Flash sales, harvest pools, events and recipe management
- Reviews with farmer responses

### Platform
- Role-based access (consumer · farmer · B2B · enterprise · government · admin)
- Client-side auth with route protection middleware
- In-app notifications, messaging, and a fully responsive, mobile-first UI

---

## 🛠 Tech Stack

| Layer | Tech |
|-------|------|
| Framework | Next.js 16 (App Router, Turbopack) + React 19 |
| Language | TypeScript |
| Data | PostgreSQL (Supabase) via Prisma 7 |
| Payments | Stripe Checkout + Stripe Connect (separate charges and transfers) |
| Styling | Tailwind CSS 4 + custom design system |
| UI | Radix UI primitives, Lucide icons, Recharts, Framer Motion |

---

## 🚀 Getting Started

The web app lives in `web/`.

```bash
cd web
npm install                 # also generates the Prisma client
cp .env.example .env.local  # everything is optional
npm run dev                 # http://localhost:3000
```

With no environment variables the app runs on bundled demo data and checkout
runs in demo mode. To use a real database and payments:

```bash
# 1. Database (Supabase or any Postgres)
#    set DATABASE_URL in .env.local, then:
npm run db:migrate -- --name init   # creates prisma/migrations and the tables
npm run db:seed                     # loads the demo farms and products

# 2. Stripe (test mode)
#    set STRIPE_SECRET_KEY, then forward webhooks while developing:
stripe listen --forward-to localhost:3000/api/stripe/webhook
#    and put the printed whsec_… into STRIPE_WEBHOOK_SECRET
```

### How an order flows

1. `POST /api/checkout` validates the form, re-prices the basket from the
   database, checks stock and creates a `PENDING_PAYMENT` order.
2. The buyer pays on Stripe's hosted page (card details never reach AgroNet).
3. `POST /api/stripe/webhook` marks the order `PAID` once, reduces stock, and
   transfers each farm its share minus the platform fee (`PLATFORM_FEE_BPS`)
   to the farm's connected Stripe account.

Farms need a `stripeAccountId` (a Stripe Connect account) to receive transfers.
Until a farm finishes onboarding, its share stays in the platform balance.

### Not done yet

- **Accounts are still demo-only.** Login is client-side; Supabase Auth is the
  next step, then farm Stripe onboarding and order history per user.
- Reviews, events, recipes, rewards and the wallet still use demo data.

### Legacy NestJS API

The original NestJS service is kept in `legacy/nest-api` for reference and is
no longer used by the web app.

---

## 📁 Project Structure

```
agronet-uk/
├─ web/                     # Next.js app (the product)
│  ├─ prisma/               # schema.prisma, seed.ts
│  ├─ src/app/              # routes, pages and API routes (api/checkout, api/stripe/webhook)
│  ├─ src/components/       # UI, layout & shared components
│  ├─ src/lib/              # db, catalog, orders, stripe, contexts, demo data
│  └─ src/proxy.ts          # route protection (Next.js 16 "proxy")
├─ legacy/nest-api/         # retired NestJS API
└─ README.md
```

---

## 🔑 Demo logins

On the login page, the email prefix picks a role:

- `farmer@demo.uk` → farmer dashboard
- `b2b@demo.uk`, `enterprise@demo.uk`, `gov@demo.uk`
- anything else → consumer

---

## 📋 Scripts (web app)

| Command | Description |
|---------|-------------|
| `npm run dev` | Start dev server |
| `npm run build` | Production build |
| `npm run start` | Run production build |
| `npm run lint` | Lint |
| `npm run typecheck` | TypeScript check |
| `npm run db:migrate` | Create/apply migrations (dev) |
| `npm run db:deploy` | Apply migrations (production) |
| `npm run db:seed` | Load demo farms and products |

---

🤖 Built with [Claude Code](https://claude.com/claude-code)

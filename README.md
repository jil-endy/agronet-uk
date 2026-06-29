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
| Framework | Next.js (App Router, Turbopack) + React 19 |
| Language | TypeScript |
| Styling | Tailwind CSS + custom design system |
| UI | Radix UI primitives, custom components, Lucide icons |
| Charts | Recharts |
| Animation | Framer Motion |
| Search | cmdk |
| State | React Context + localStorage persistence |
| Backend (optional API) | NestJS + TypeORM + PostgreSQL |

---

## 🚀 Getting Started

The web app lives in `backend/agronet-uk`.

```bash
cd backend/agronet-uk
npm install
cp .env.example .env.local   # fill in if you wire up Supabase/Stripe
npm run dev                  # http://localhost:3000
```

Production build:

```bash
npm run build
npm run start
```

> The app runs fully on rich mock data out of the box — no backend or database required for the demo.

### Optional NestJS API

```bash
cd backend
npm install
npm run start:dev            # requires a local PostgreSQL
```

---

## 📁 Project Structure

```
agronet-uk/
├─ backend/
│  ├─ agronet-uk/          # Next.js web app (the main product)
│  │  ├─ src/app/          # routes & pages
│  │  ├─ src/components/   # UI, layout & shared components
│  │  ├─ src/lib/          # contexts, mock data, utils
│  │  └─ middleware.ts     # route protection
│  └─ src/                 # NestJS API (auth, products, orders…)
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

---

🤖 Built with [Claude Code](https://claude.com/claude-code)

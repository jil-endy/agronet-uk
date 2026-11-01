# AgroNet UK

AgroNet UK is the digital operating system for UK agriculture. It connects farmers, consumers, wholesalers, restaurants, logistics providers, enterprises, and government buyers on a single transparent marketplace.

## Table of Contents
- [Overview](#overview)
- [Technology Stack](#technology-stack)
- [Getting Started](#getting-started)
- [Project Structure](#project-structure)
- [Architecture Decisions](#architecture-decisions)
- [Contributing](#contributing)
- [License](#license)

## Overview

AgroNet UK is building a production-ready SaaS platform for UK agriculture using:
- Next.js 16 (App Router) with TypeScript
- Supabase for database, auth, storage, and realtime
- Stripe for payments and Connect for farmer payouts
- Anthropic Claude API for AI features
- Mapbox GL JS for maps
- TailwindCSS + shadcn/ui for styling

## Technology Stack

### Frontend
- Next.js 16 (App Router)
- React 18 with TypeScript
- TailwindCSS with custom AgroNet UK design system
- shadcn/ui for accessible components
- Framer Motion for animations
- Lucide React for icons
- date-fns for date handling
- Recharts for data visualization
- @react-pdf/renderer for PDF generation
- Mapbox GL JS for interactive maps
- Vercel AI SDK for Anthropic Claude integration
- TanStack Query (React Query) for state management
- React Hook Form with Zod for form handling

### Backend & Infrastructure
- Supabase (PostgreSQL) for database
- Supabase Auth for authentication
- Supabase Storage for file uploads
- Supabase Realtime for realtime updates
- Vercel for hosting and serverless functions
- Vercel Cron jobs for scheduled tasks
- Stripe for payment processing
- Stripe Connect for farmer payouts
- Anthropic Claude API (claude-sonnet-4-6) for AI
- Mapbox GL JS for maps
- Resend for email notifications
- Twilio for SMS notifications
- Prisma ORM for database access

## Getting Started

1. Clone the repository:
   git clone https://github.com/yourusername/agronet-uk.git
   cd agronet-uk

2. Install dependencies:
   npm install

3. Set up environment variables:
   cp .env.example .env.local
   # Edit .env.local with your Supabase and API keys

4. Set up the database:
   npx prisma db push

5. Start the development server:
   npm run dev

6. Open http://localhost:3000 in your browser

## Architecture Decisions

All architectural decisions are documented in [DECISIONS.md](./DECISIONS.md). Key decisions include:

- Framework: Next.js 16 with App Router
- Database: Supabase (PostgreSQL) with Prisma ORM
- Authentication: Supabase Auth with email/password + Google OAuth
- Styling: TailwindCSS + shadcn/ui with custom AgroNet UK design system
- AI Features: Anthropic Claude API (claude-sonnet-4-6) via Vercel AI SDK
- Payments: Stripe with Connect for farmer payouts
- Maps: Mapbox GL JS
- Notifications: Supabase Realtime + Resend email + Twilio SMS
- Deployment: Vercel with Edge Functions and Cron jobs

## Contributing

Please read [CONTRIBUTING.md](CONTRIBUTING.md) for details on our code of conduct, and the process for submitting pull requests to us.

## License

This project is licensed under the MIT License - see the [LICENSE.md](LICENSE.md) file for details

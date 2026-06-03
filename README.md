# MSG Financials

A financial education and trading signals platform built with Next.js 14, Supabase, and Tailwind CSS. Features a public-facing site with live market data, a blog, courses, and a member area for trading signals, alongside a full admin dashboard.

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS + Radix UI
- **Backend / Auth / Storage**: Supabase
- **Deployment**: Vercel

## Features

- Live market ticker
- Blog with dynamic `[slug]` pages
- Courses and member-gated trading signals
- Admin dashboard (posts, signals, users, subscriptions, videos, settings)
- i18n language toggle
- Supabase Storage for images

## Getting Started

### 1. Clone and install

```bash
git clone <repo-url>
cd msg_financials
npm install
```

### 2. Configure environment variables

Copy `.env.example` to `.env.local` and fill in your Supabase credentials:

```bash
cp .env.example .env.local
```

| Variable | Description |
|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | Your Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase anon/public key |
| `SUPABASE_SERVICE_ROLE_KEY` | Supabase service role key (server-side only) |

### 3. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
src/
├── app/              # Next.js App Router pages
│   ├── admin/        # Admin dashboard routes
│   ├── blog/         # Blog listing and post pages
│   ├── courses/      # Courses page
│   └── api/          # API routes
├── components/
│   ├── home/         # Landing page sections
│   ├── blog/         # Blog components
│   ├── member/       # Member-gated components
│   ├── layout/       # Shared layout (Ticker, etc.)
│   └── ui/           # Base UI primitives
└── lib/
    ├── supabase/     # Supabase client setup
    ├── i18n/         # Translation context
    └── utils.ts      # Shared utilities
```

## Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint |

## Supabase Setup

1. Create a project at [supabase.com](https://supabase.com)
2. Run the migrations from the `supabase/` directory
3. Add your project URL and keys to `.env.local`

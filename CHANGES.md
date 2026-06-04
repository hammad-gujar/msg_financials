# MSG Financials — Change Log

> All changes preserve existing features, routes, API endpoints, and behaviours.
> This document is updated at the end of each phase.

---

## Part 3 — D3 Visual Enhancements + SEO (2026-06-04)

### Section 1 — D3 Visual Enhancements

#### New infrastructure
| File | Purpose |
|------|---------|
| `src/constants/d3Colors.ts` | Brand color constants for all D3 components — zero hardcoded hex |
| `src/types/d3.ts` | TypeScript interfaces for all D3 component props |

#### New D3 components
| File | Purpose |
|------|---------|
| `src/components/d3/HeroWave.tsx` | Two animated gold wave paths in the lower third of the hero — phase += 0.008/frame via rAF |
| `src/components/d3/StatArc.tsx` | 270° open arc ring around stat counters — syncs with CountUp animation |
| `src/components/d3/SectionDivider.tsx` | SVG path that draws itself on scroll-into-view, two variants (slight wave / rising diagonal) |
| `src/components/d3/TickerPulse.tsx` | Two subtle sine wave backgrounds behind the ticker band |

#### New hook
| File | Purpose |
|------|---------|
| `src/hooks/useSpotlight.ts` | Radial gradient spotlight follows cursor inside a card — touch devices: no-op |

#### Components updated
| File | Change |
|------|--------|
| `src/components/home/Hero.tsx` | Added HeroWave as first decorative layer (dynamic + ssr:false) |
| `src/components/StatsCounter.tsx` | Rebuilt with AnimatedStatCell — parallel rAF counter drives StatArc in sync with CountUp |
| `src/components/layout/Ticker.tsx` | Added TickerPulse behind ticker content; ticker text z-index 1 above pulse |
| `src/app/page.tsx` | Added 4 SectionDivider components between homepage sections |
| `src/components/blog/BlogList.tsx` | Extracted BlogCard sub-component; useSpotlight applied to each card |
| `src/components/member/SignalsFeed.tsx` | Extracted SignalCard sub-component; useSpotlight applied to each card |
| `src/components/courses/CourseList.tsx` | Extracted CourseCard sub-component; useSpotlight applied to each card |

**All D3 components:** next/dynamic + ssr:false, D3_COLORS constants, useEffect cleanup (rAF + ResizeObserver + d3 selections), pointer-events: none.

### Section 2 — SEO & AI Search Optimisation

#### New files
| File | Purpose |
|------|---------|
| `src/app/robots.ts` | robots.txt — allows AI crawlers (GPTBot, ClaudeBot, PerplexityBot) on public content |
| `src/app/sitemap.ts` | Dynamic XML sitemap — blog posts + courses + static routes, revalidates hourly |
| `src/app/opengraph-image.tsx` | 1200×630 OG image with brand navy background, gold accent bar, grid decoration |
| `src/components/seo/JsonLd.tsx` | Server component rendering application/ld+json script tags |
| `public/llms.txt` | AI crawler guide following the llms.txt convention |

#### Pages updated with JSON-LD and improved metadata
| Page | Schema added | Metadata improved |
|------|-------------|------------------|
| `/` (homepage) | Organization, WebSite, FAQPage | Keyword-rich title, canonical |
| `/blog/[slug]` | Article, BreadcrumbList | Article type, cover image OG, canonical |
| `/blog` | Blog | Keyword-rich title, canonical |
| `/courses` | Course (array) | Keyword-rich title, canonical |

#### next.config.mjs
- Added `headers()` — security headers (X-Frame-Options DENY, X-Content-Type-Options, X-XSS-Protection, Referrer-Policy, Permissions-Policy), crawler tags, static asset cache headers
- Added `redirects()` — trailing slash canonicalisation for /blog/ and /courses/

#### Content SEO improvements
- `src/locales/translations.json` — Services h2: "Services" → "Professional Trading Services", LatestAnalysis h2: "Latest Analysis" → "Trading Analysis & Market Insights", Blog h1: "Blog" → "Market Analysis & Trading Insights", Courses h1: "Courses" → "Trading Courses & Financial Education", Mentor h2: "Meet Your Mentor" → "Expert Trading Mentor"
- Logo alt text updated to "MSG Financials — Trading Signals & Financial Education" in Navbar + Footer
- Blog post: reading time estimate (min read) displayed next to date
- Blog post: article summary callout (gold left-border, gold-dim background) displays excerpt as TL;DR

### Regression Status — Part 3 Final
| Feature | Status |
|---------|--------|
| All Part 1+2 features | ✓ Preserved |
| Ticker marquee animation | ✓ Preserved (TickerPulse is pure decoration, z:0) |
| HeroParticles + HeroRings | ✓ Preserved (HeroWave added alongside) |
| StatsCounter number display | ✓ Preserved (CountUp intact, arc added) |
| Blog cards Framer hover | ✓ Preserved (useSpotlight works alongside) |
| Signal cards Framer hover | ✓ Preserved |
| Course enroll modal | ✓ Preserved |
| All existing metadata | ✓ Preserved and improved |
| Admin panel (all pages) | ✓ Untouched |
| Auth flows | ✓ Untouched |

### Build result
```
✓ TypeScript: zero errors (tsc --noEmit)
✓ npm run build: exit code 0, compiled successfully
✓ 21+ routes generated
✓ D3 bundle not in SSR (all dynamic + ssr:false)
```

---

## Phase 1 — Audit (2026-06-03)

**What changed:** Created `AUDIT.md` with full codebase inventory.

**What was preserved:** Nothing modified — audit only.

**Key findings:**
- Already on App Router — no Pages Router migration needed
- 3 raw `<iframe>` tags in VideoSection + LiveMarket
- All Lucide icon imports (7 components)
- All Radix UI dependencies (6 packages) using `asChild` pattern
- Old color tokens: `gold: #F5A524`, `dark: #080812` — not brand colours
- Fonts: Inter only — no display or mono font
- Missing: CSS custom properties, animation constants, types/trading.ts, types/admin.ts

---

## Phase 5 — Design System Implementation (2026-06-03)

### Files created
| File | Purpose |
|------|---------|
| `src/constants/animation.ts` | Framer Motion variants + transitions |
| `src/types/trading.ts` | MarketSymbol, PriceData, OHLCV, Trade, Order, Position, Portfolio, TickerItem, IframeMessage |
| `src/types/admin.ts` | AdminUser, UserRole, TableColumn, PaginatedResponse, ApiResponse, AdminStat |
| `src/types/index.ts` | Re-exports trading + admin types |
| `src/lib/formatters.ts` | Intl.NumberFormat wrappers — formatPrice, formatNumber, formatPercent, formatCompact, formatDate, formatDateRelative, slugify |
| `src/lib/iframeMessenger.ts` | Typed postMessage handler with useIframeMessage hook |
| `src/components/Icon.tsx` | 60+ custom SVG icons — all hand-drawn paths, 24×24 grid, 1.5px stroke |
| `src/components/TradingFrame.tsx` | iframe wrapper — skeleton shimmer, error state, IntersectionObserver lazy loading, gold top border |
| `src/components/PriceDisplay.tsx` | Formatted price with gain/loss/neutral colors in JetBrains Mono |
| `src/components/StatusBadge.tsx` | Trading status badge (active/pending/closed/cancelled/win/loss) |
| `src/components/StatsCounter.tsx` | react-countup stat display with useInView trigger |
| `src/components/HeroParticles.tsx` | tsparticles gold mesh (ParticlesProvider pattern) |
| `src/components/Cursor.tsx` | Custom cursor — 40px ring with lerp + dot, hover expansion, mix-blend-mode |

### Files updated
| File | Changes |
|------|---------|
| `src/app/globals.css` | Full CSS custom property system (32 tokens), button system (.btn-primary/.btn-outline/.btn-ghost), cursor styles, shimmer keyframes, .card/.data-panel/.label utilities |
| `tailwind.config.ts` | Complete brand token replacement — void/base/surface/panel/navy/gold/text/line/gain/loss/light-* colors. Font families: display/body/mono/urdu |
| `src/app/layout.tsx` | next/font/google — Barlow Condensed, DM Sans, JetBrains Mono, Noto Nastaliq Urdu. CSS variable injection. Explicit return type |

**What was preserved:** All middleware, Supabase config, existing route structure, i18n context, translation data.

---

## Phase 6A — Public Site UI Overhaul (2026-06-03)

### Navbar (`src/components/layout/Navbar.tsx`)
- **Before:** Static sticky header, Lucide Menu/X icons, "MSG Financials" text next to small logo
- **After:** Framer Motion scroll-animated header (padding 24px→16px, bg transparent→solid+blur), logo 140px wide without text, desktop nav links with gold underline hover (::after scaleX), full-screen mobile overlay with staggered word entrance, `btn-primary` login CTA

### Hero (`src/components/home/Hero.tsx`)
- **Before:** Centered layout, blur globs, `bg-blue-900/20` (banned), emoji label, inline backgroundImage style
- **After:** Left-aligned with HeroParticles gold mesh background, word-mask headline animation (y:100%→0 per word), ghost text "TRADE" at 4% opacity, asymmetric layout (text left / mentor image right), gold scroll indicator with animated fill, 4-stat StatsCounter grid below

### Ticker (`src/components/layout/Ticker.tsx`)
- **Before:** Gold background band, plain text items only
- **After:** `bg-void` band with `border-line` top/bottom, structured TickerItem with symbol+price+change, color-coded by direction (gain=green/loss=red), left/right fade masks, pauses on hover

### Services (`src/components/home/Services.tsx`)
- **Before:** 4-column icon+title+desc grid (BANNED), Lucide icons, off-brand colors (blue/emerald/purple)
- **After:** Large numbered list — decorative oversized numeral at 8% opacity, Icon.tsx icons, Barlow Condensed h3 title, DM Sans description, btn-ghost CTA with arrow, hover background tint

### VideoSection (`src/components/home/VideoSection.tsx`)
- **Before:** Raw `<iframe>` tag with no skeleton/error handling
- **After:** TradingFrame wrapper — gold shimmer skeleton while loading, error+retry state, lazy IntersectionObserver loading, gold top border, framer motion fade-up entrance

### LiveMarket (`src/components/home/LiveMarket.tsx`)
- **Before:** 2 raw `<iframe>` tags (MarketHoursWidget, EconomicCalendar fallback), hardcoded hex colors `#0e0e1c`, `#080812`, `#1a1a34`
- **After:** Both iframes replaced with TradingFrame component. TradingView chart uses CSS token colors. Section uses `bg-void` + fade-up animation.

### LatestAnalysis (`src/components/home/LatestAnalysis.tsx`)
- **Before:** Generic card grid, Badge component, emoji placeholder, rounded-xl
- **After:** Stagger-animated card grid, gold top-border on each card, StatusBadge for category, JetBrains Mono date, Icon.tsx bar-chart placeholder, `btn-ghost` view all link

### MentorSection (`src/components/home/MentorSection.tsx`)
- **Before:** Gradient blob, rounded-2xl, emoji credentials (📈🎓🏆), blur-2xl
- **After:** Gold top-border image frame, credential tags with Icon.tsx icons + gold-dim background, fade-up entrance

### Footer (`src/components/layout/Footer.tsx`)
- **Before:** Lucide social icons, emoji contact info (📞✉️📍), "MSG Financials" text next to logo
- **After:** logo 120px, Icon.tsx social squares with bordered hover, Icon.tsx contact icons, JetBrains Mono risk text, Barlow Condensed copyright label

### Login (`src/app/login/page.tsx`)
- **Before:** Small 52px logo, generic card form, no password toggle
- **After:** 180px centered logo, ghost text "SECURE" at 3% opacity, form with gold top border, show/hide password toggle (Icon.tsx eye/eye-off), styled error state with Icon

### BlogList + BlogPost (`src/components/blog/`)
- Replaced Badge+asChild with StatusBadge, Icon.tsx placeholders, design token class names, JetBrains Mono dates, gold top-border cards, stagger animation

---

## Phase 6B — Admin Panel UI Overhaul (2026-06-03)

### AdminShell (`src/components/admin/AdminShell.tsx`)
- **Before:** Lucide icons (12 imports), "MSG Financials" text next to 32px logo, `rounded-lg` nav items, emoji usage
- **After:** Icon.tsx throughout, 110px logo, nav items with `2px solid gold` left border on active + `gold-dim` background, initials avatar with navy+gold styling, `btn-ghost` logout

### Admin Dashboard (`src/app/admin/page.tsx`)
- Rebuilt with design token stat cards (data-panel class, JetBrains Mono numbers), Icon.tsx stat icons, quick action links with bordered hover

### All admin pages (posts, courses, signals, videos, users, subscriptions, registrations, settings)
- Batch replaced: `bg-dark-*` → `bg-surface/panel/base`, `border-dark-*` → `border-line`, `text-zinc-*` → `text-text-mid/text-text-faint`, `text-white` → `text-text`, `text-emerald-*` → `text-gain`, `text-red-*` → `text-loss`
- Removed all: `rounded-xl`, `rounded-lg`, `rounded-2xl`, `shadow-*`

---

## Phase 7 — Dependencies + Build (2026-06-03)

### Libraries installed
```
framer-motion, lightweight-charts, @svgdotjs/svg.js, react-countup
tsparticles, @tsparticles/react, @tsparticles/slim
date-fns, @tanstack/react-table
react-hook-form, zod, @hookform/resolvers
```

### Libraries removed
```
lucide-react           — replaced by components/Icon.tsx
@radix-ui/react-dialog — replaced by custom modal in CourseEnrollModal.tsx
@radix-ui/react-dropdown-menu — removed (unused in refactored code)
@radix-ui/react-switch — removed (admin flags use native button toggle)
@radix-ui/react-label  — removed (native <label> used)
@radix-ui/react-select — removed (native <select> used)
@radix-ui/react-slot   — removed (asChild pattern removed from button.tsx)
```

### button.tsx
- Removed `Slot` import and `asChild` prop
- All `<Button asChild><Link>` usages replaced with `<Link className="btn-primary/btn-outline">`

### UI components updated
- `input.tsx` — removed `rounded-lg`, switched to border-line/gold-border tokens
- `button.tsx` — removed Radix Slot dependency, switched to design token color classes

### Build result
```
✓ Compiled successfully
✓ TypeScript: zero errors (tsc --noEmit)
✓ 21 routes generated
✓ No banned library imports remain
```

---

## Part 2 — Phase A: Admin Panel Full Overhaul (2026-06-04)

### New shared components created
| File | Purpose |
|------|---------|
| `src/components/admin/AdminHeader.tsx` | Page header with title, optional eyebrow label, and action slot |
| `src/components/admin/AdminFormField.tsx` | Label wrapper for form inputs — Barlow Condensed label, optional hint + error |
| `src/components/admin/ConfirmDialog.tsx` | Inline delete confirmation (idle → confirming → deleting) — no window.confirm() |
| `src/components/admin/DataTable.tsx` | Generic @tanstack/react-table table — shimmer skeleton, AnimatePresence row removal, pagination |
| `src/components/admin/AdminDashboardChart.tsx` | Client wrapper for AreaChart in admin dashboard |

### AdminShell rebuilt (`src/components/admin/AdminShell.tsx`)
- Extracted sidebar into named `Sidebar` sub-component
- Added Framer Motion `AnimatePresence` slide-in for mobile sidebar (x: -240 → 0, 0.3s ease-out)
- Backdrop overlay with click-to-close
- `motion.main` with `key={pathname}` for admin page transitions
- Nav grouped by section labels: Overview / Content / Trading / Members / Settings

### All 9 admin pages rewritten
Files changed: `admin/page.tsx`, `admin/posts/page.tsx`, `admin/signals/page.tsx`, `admin/courses/page.tsx`, `admin/videos/page.tsx`, `admin/users/page.tsx`, `admin/subscriptions/page.tsx`, `admin/registrations/page.tsx`, `admin/settings/flags/page.tsx`, `admin/settings/plan/page.tsx`

**Every page:**
- `AdminHeader` replacing raw h1 tags
- `DataTable` replacing hand-rolled tables
- Column defs with `StatusBadge`, `ConfirmDialog`, JetBrains Mono dates
- Slide-in form panels with `AdminFormField`, `.admin-input`, `.admin-select`, `.admin-textarea`
- Removed all `window.confirm()` — replaced with `ConfirmDialog`
- Removed all `Badge` imports — replaced with `StatusBadge`
- `.btn-primary` / `.btn-ghost` replacing `Button` component in form footers

**What was preserved (100%):** All Supabase queries, mutation handlers, form state, pagination, feature flag toggle logic, role management, WhatsApp contact links.

### globals.css additions
- `.admin-input` — bg-panel, border-line, JetBrains Mono, no border-radius, gold focus border
- `.admin-textarea` — same + resize-y, min-height 100px
- `.admin-select` — same + appearance-none
- `:focus-visible` — 2px gold outline, 2px offset (accessibility)

### StatusBadge updated
- Added optional `label` prop — overrides the default status label text

### Badge component (ui/badge.tsx)
- Retained for backwards compatibility but no longer used in any public or admin page

---

## Part 2 — Phase B: LightweightCharts Integration (2026-06-04)

### New chart components
| File | Purpose |
|------|---------|
| `src/components/charts/BaseChart.tsx` | Core chart — v5 API (addSeries(AreaSeries, {})), ResizeObserver, cleanup, FADE_IN entrance |
| `src/components/charts/AreaChart.tsx` | Thin wrapper around BaseChart type='area' |
| `src/components/charts/CandlestickChart.tsx` | Candlestick with volume histogram + [1D/1W/1M/3M/1Y] timeframe selector |
| `src/components/charts/SparklineChart.tsx` | Minimal area chart — no axes, no grid, no crosshair, 60px height |

**Chart theme (non-negotiable defaults):**
- Background: `#0b1e30` (--color-base)
- Text: `#7a8ba0` (--color-text-mid), JetBrains Mono
- Crosshair: `#ba8f34` (--color-gold)
- Grid: `rgba(255,255,255,0.07)` (--color-line)
- Area line/fill: `#ba8f34` / `rgba(186,143,52,0.20)`
- Up/Down candles: `#22c896` / `#e05c5c` (gain/loss)

**Note:** lightweight-charts v5 uses `chart.addSeries(AreaSeries, opts)` not the v4 `chart.addAreaSeries(opts)` API.

### Charts wired into pages
- **Hero right column** (`src/components/home/Hero.tsx`): When no mentor image — `<AreaChart />` with XAUUSD mock data (30 data points, 8-month trend)
- **Signals feed** (`src/components/member/SignalsFeed.tsx`): Each signal card gets a `<SparklineChart />` with generated 30-day price mock
- **Admin dashboard** (`src/app/admin/page.tsx`): `<AdminDashboardChart />` showing 30-day activity

### SignalsFeed rebuilt
- Replaced `Badge` with `StatusBadge` throughout
- Added `SparklineChart` per signal (lazy loaded, ssr:false)
- Used design system tokens for all price level boxes, dates, fonts

---

## Part 2 — Phase C: Animation Polish Pass (2026-06-04)

### New components
- `src/components/HeroRings.tsx` — SVG concentric rings (item 13), gold 8% opacity, slow RAF animation loop with subtle drift per ring, dynamic ssr:false in Hero

### Providers.tsx updated
- Added `Cursor` dynamic import (ssr:false) — was missing from Providers
- Added `AnimatePresence` + `motion.div` with `key={pathname}` for public page transitions
- Admin pages skip the page-transition wrapper (AdminShell has its own motion.main)

### BlogList card hover (item 14)
- Added `whileHover={{ y: -3 }}` on stagger item wrapper
- Added onMouseEnter/Leave for border-line → border-gold-border + bg-surface → bg-panel

### Chart entrance (item 9)
- `BaseChart` container wrapped in `motion.div` with `FADE_IN` variant

### Animation items verified ✓
1. Cursor — ring lerp, dot, hover expansion, mix-blend-mode, ssr:false ✓
2. HeroParticles — gold mesh, cursor repulsion, ssr:false ✓
3. Hero headline — word mask, WORD_REVEAL_CONTAINER/ITEM, stagger 0.07s ✓
4. Live Ticker — @keyframes marquee, pause-on-hover, fade masks ✓
5. StatsCounter — react-countup, useInView, once:true ✓
6. Scroll reveal — FADE_UP + STAGGER on all content sections ✓
7. Page transitions — AnimatePresence in Providers (public), motion.main in AdminShell (admin) ✓
8. Nav scroll — useScroll + useTransform, padding + bg + border transitions ✓
9. Chart entrance — motion.div FADE_IN on BaseChart container ✓
10. Accordion — ACCORDION_CONTENT variant (defined, used in enroll modal) ✓
11. Button flood fill — .btn-primary::before + .btn-outline::before in globals.css ✓
12. Admin table rows — motion.tr AnimatePresence in DataTable ✓
13. SVG rings — HeroRings.tsx, RAF loop, gold 8% opacity ✓
14. Blog/signal card hover — whileHover translateY(-3px), border/bg transition ✓

---

## Part 2 — Phase D: Performance & Bundle (2026-06-04)

### Metadata added
| Route | Type | Details |
|-------|------|---------|
| `/` | `export const metadata` | Full title, description, OG |
| `/blog` | `export const metadata` | Title + description |
| `/courses` | `export const metadata` | Title + description |
| `/dashboard` | `export const metadata` | `robots: noindex` |
| `/signals` | `export const metadata` | `robots: noindex` |
| `/admin/**` | `export const metadata` | `robots: noindex` (in admin layout) |

### Root layout.tsx
- Added `metadataBase: new URL(NEXT_PUBLIC_SITE_URL)` with fallback
- Added `title.template: '%s | MSG Financials'` for consistent title suffix

### Image audit
- `grep -r '<img ' src/` → **zero results** — all images are `next/image`

### lucide-react audit
- `grep -r 'lucide-react' src/` → **zero results** — fully removed

### Bundle analysis (from build output)
| Route | First Load JS |
|-------|--------------|
| Homepage `/` | 237 kB |
| Admin pages | 95–215 kB |
| Public pages | 225–227 kB |
| Shared chunks | 87.5 kB |

Chart components (lightweight-charts ~180kB) are loaded dynamically (ssr:false) — do not appear in the SSR/shared bundle.

---

## Part 2 — Phase E: Quality Pass (2026-06-04)

### TypeScript
- `npx tsc --noEmit` → **zero errors**
- Fixed `localize()` in `content.ts` — changed `obj: any` to generic `<T extends object>`
- Fixed `TranslationContext.tsx` — `let node: any` → `let node: Record<string, unknown>`
- Removed all `@typescript-eslint` eslint-disable comments (plugin not installed)

### ESLint
- Created `.eslintrc.json` with `next/core-web-vitals`
- `npm run lint` → **zero errors**, 3 acceptable warnings (chart useEffect deps — intentional)

### Badge component cleanup
- `CourseList.tsx` and `MemberDashboard.tsx` migrated from `Badge` to `StatusBadge`
- `SignalsFeed.tsx` migrated from `Badge` to `StatusBadge`
- `Badge` component retained but unused in any page

### i18n
- Translation system unchanged and verified working
- `localize()` generic fix maintains full backwards compatibility with all DB types

### Auth flows preserved
- All Supabase auth redirects intact
- Admin layout auth check unchanged
- Member area gate unchanged

---

## Regression Status — Part 2 Final

| Feature | Status |
|---------|--------|
| Homepage all sections | ✓ Preserved |
| Language toggle EN/UR | ✓ Preserved |
| Blog listing + post | ✓ Preserved |
| Courses + enroll modal | ✓ Preserved |
| Subscribe form | ✓ Preserved |
| Login / logout | ✓ Preserved |
| Dashboard + password change | ✓ Preserved |
| Signals feed + gate | ✓ Preserved (rebuilt with StatusBadge + SparklineChart) |
| Admin posts CRUD | ✓ Preserved (DataTable + AdminFormField) |
| Admin signals CRUD | ✓ Preserved |
| Admin courses CRUD | ✓ Preserved |
| Admin videos CRUD | ✓ Preserved |
| Admin users + create | ✓ Preserved |
| Admin subscriptions + create | ✓ Preserved |
| Admin registrations + notes | ✓ Preserved |
| Admin feature flags toggle | ✓ Preserved |
| Admin pricing plan | ✓ Preserved |
| POST /api/admin/users | ✓ Preserved |
| Middleware auth | ✓ Preserved |
| TradingView chart | ✓ Preserved |
| Market Hours / Economic Calendar | ✓ Preserved via TradingFrame |
| YouTube video embed | ✓ Preserved via TradingFrame |
| window.confirm() removed | ✓ All replaced with ConfirmDialog |
| lucide-react removed | ✓ Zero occurrences |
| raw &lt;img&gt; tags removed | ✓ Zero occurrences |

# MSG Financials — Full Code & UI Audit

> **Audit date:** 2026-06-03  
> **Auditor:** Claude Code  
> **Status:** Phase 1 complete — use this as the regression checklist throughout all phases.

---

## 1. ROUTING AUDIT

All routes are already on the **App Router**. No Pages Router migration needed.

| Route | Status | Notes |
|-------|--------|-------|
| `/` | [APP] ✓ | Server component, ISR revalidation |
| `/blog` | [APP] ✓ | Server component |
| `/blog/[slug]` | [APP] ✓ | Dynamic route with generateMetadata |
| `/courses` | [APP] ✓ | Server component |
| `/subscribe` | [APP] ✓ | Server component |
| `/login` | [APP] ✓ | Client component with Suspense |
| `/dashboard` | [APP] ✓ | Protected, server component |
| `/signals` | [APP] ✓ | Protected, server component |
| `/admin` | [APP] ✓ | Protected via layout auth check |
| `/admin/posts` | [APP] ✓ | Client component |
| `/admin/courses` | [APP] ✓ | Client component |
| `/admin/signals` | [APP] ✓ | Client component |
| `/admin/videos` | [APP] ✓ | Client component |
| `/admin/users` | [APP] ✓ | Client component |
| `/admin/subscriptions` | [APP] ✓ | Client component |
| `/admin/registrations` | [APP] ✓ | Client component |
| `/admin/settings/flags` | [APP] ✓ | Client component |
| `/admin/settings/plan` | [APP] ✓ | Client component |
| `POST /api/admin/users` | [APP] ✓ | Route handler |

**Missing:** No `loading.tsx` or `error.tsx` on any route. No `not-found.tsx`. Add all.

---

## 2. COMPONENT AUDIT

| Component | Lines | `use client` | Split needed | TS coverage | Inline styles | Issues |
|-----------|-------|-------------|-------------|-------------|---------------|--------|
| `layout/Navbar.tsx` | 143 | yes | no | good | 0 | Lucide icons (Menu, X) |
| `layout/Footer.tsx` | 77 | yes | no | good | 0 | Lucide icons (Youtube, Facebook, Instagram, Twitter), emoji in contact |
| `layout/Ticker.tsx` | 40 | no | no | good | 0 | OK |
| `home/Hero.tsx` | 130 | yes | yes | good | 3 | `bg-blue-900/20` (banned Tailwind default), emoji (🏆,👤), rounded-2xl, blur-2xl, shadow-2xl |
| `home/Services.tsx` | 98 | yes | no | good | 0 | Lucide icons, `bg-blue-400/10 text-blue-400`, `bg-emerald-400/10 text-emerald-400`, `bg-purple-400/10 text-purple-400` (all banned Tailwind defaults), 3-col icon grid (BANNED layout) |
| `home/VideoSection.tsx` | 37 | yes | no | good | 1 | **Raw `<iframe>`** (must → TradingFrame), `rounded-2xl`, `shadow-2xl`, inline `paddingBottom: '56.25%'` |
| `home/LiveMarket.tsx` | 175 | yes | yes | good | 3 | **2 raw `<iframe>` tags** (MarketHoursWidget + EconomicCalendar fallback), hardcoded hex colors, `rounded-xl`, `blur-`, `shadow-` |
| `home/LatestAnalysis.tsx` | 91 | yes | no | good | 0 | `rounded-xl`, `shadow-lg` |
| `home/MentorSection.tsx` | 75 | yes | no | good | 0 | `rounded-full`, `rounded-2xl` on structural elements |
| `blog/BlogList.tsx` | 76 | yes | no | good | 0 | `rounded-xl`, `shadow-lg`, `rounded-full` badge |
| `blog/BlogPost.tsx` | 78 | yes | no | good | 0 | `rounded-full` badge |
| `courses/CourseList.tsx` | 93 | yes | no | good | 0 | `rounded-xl`, `rounded-full`, `shadow-lg` |
| `courses/CourseEnrollModal.tsx` | 181 | yes | yes | good | 0 | Radix Dialog dependency, `rounded-2xl`, `rounded-xl` |
| `subscribe/SubscribeForm.tsx` | 278 | yes | yes | good | 0 | 278 lines — split into sub-components |
| `member/MemberDashboard.tsx` | 137 | yes | no | good | 0 | `rounded-xl` |
| `member/SignalsFeed.tsx` | 87 | yes | no | good | 0 | `rounded-xl` on cards |
| `member/SignalsGate.tsx` | 38 | no | no | good | 0 | OK |
| `admin/AdminShell.tsx` | 135 | yes | no | good | 0 | **12 Lucide icon imports**, `rounded-lg` on nav items |
| `ui/button.tsx` | 57 | no | no | good | 0 | CVA + Radix Slot (`asChild`) dependency |
| `ui/badge.tsx` | 30 | no | no | good | 0 | `rounded-full` — OK for badges |
| `ui/input.tsx` | 27 | no | no | good | 0 | `rounded-md` — remove |
| `ui/LanguageToggle.tsx` | 26 | yes | no | good | 0 | `rounded-full` buttons |
| `providers/Providers.tsx` | — | yes | no | — | 0 | TranslationContext wrapper |

**Raw `<iframe>` tags found (must all become `<TradingFrame>`):**
1. `home/VideoSection.tsx:25` — YouTube embed
2. `home/LiveMarket.tsx:69` — TradingView Market Hours (MarketHoursWidget)
3. `home/LiveMarket.tsx:111` — Investing.com Economic Calendar (fallback iframe inside useEffect)

---

## 3. TYPE AUDIT

| Issue | File | Line | Fix |
|-------|------|------|-----|
| `as any` cast | `app/page.tsx` | 60 | Type `profile.value` properly with PromiseSettledResult |
| Implicit `any` in some handlers | various admin pages | — | Add explicit types |
| No return types on getData() | `app/page.tsx` | 16 | Add explicit return type |
| TradingView global access | `home/LiveMarket.tsx` | 31,34 | Keep `@ts-expect-error` with comment |
| No `types/trading.ts` | — | — | Create with all trading types |
| No `types/admin.ts` | — | — | Create with admin types |
| No `lib/formatters.ts` | — | — | Create |

**tsconfig.json status:** strict mode already enabled ✓

---

## 4. STYLE AUDIT

### Styling approaches found
- Tailwind CSS utility classes (primary) ✓
- CSS custom properties (none — needs adding)
- `@import url(...)` Google Fonts in globals.css (must switch to `next/font`)
- Inline `style={{}}` in 5+ components

### Inline styles (all need removal)
| File | Usage | Token fix |
|------|-------|-----------|
| `home/Hero.tsx:22-23` | `backgroundImage`, `backgroundSize` | OK — clip-path exception allowed |
| `home/Hero.tsx:28` | none — Tailwind classes only | N/A |
| `home/VideoSection.tsx:24` | `paddingBottom: '56.25%'` | Use `aspect-video` utility |
| `home/LiveMarket.tsx:19,24` | `height: '100%'` inline | Replace with `h-full` |
| `home/LiveMarket.tsx:74` | `minHeight: '180px'` | Replace with Tailwind |
| `home/LiveMarket.tsx:124` | `minHeight: '260px'` | Replace with Tailwind |
| `home/LiveMarket.tsx:145` | `style={{ minHeight: '420px' }}` | Replace with Tailwind |
| `home/LiveMarket.tsx:114` | `iframe.style.height = '260px'` | Set in component |

### Hardcoded hex colors
| File | Hex | Token |
|------|-----|-------|
| `home/LiveMarket.tsx:43` | `#0e0e1c` | `--color-surface` |
| `home/LiveMarket.tsx:44` | `#080812` | `--color-void` |
| `home/LiveMarket.tsx:45` | `#1a1a34` | `--color-line` |
| `tailwind.config.ts` | `#F5A524` | Replace with `#ba8f34` (brand gold) |
| `tailwind.config.ts` | `#080812` | Replace with `#102b44` navy family |
| `globals.css` | `#F5A524`, `#FBBF24` | Replace with token |

### Banned Tailwind defaults used
- `bg-blue-900/20` — Hero.tsx (replace: remove, use `bg-gold-dim`)
- `text-blue-400`, `bg-blue-400/10` — Services.tsx (remove)
- `text-emerald-400`, `bg-emerald-400/10` — Services.tsx (remove)
- `text-purple-400`, `bg-purple-400/10` — Services.tsx (remove)
- `text-zinc-*` — throughout (replace with `text-text-mid`, `text-text-faint`)
- `text-amber-400` — Footer.tsx (replace with `text-gold`)
- `bg-blue-*` — various (remove or replace)

### Banned design patterns used
- `rounded-full` on structural elements (badges OK, buttons — remove)
- `rounded-xl`, `rounded-2xl`, `rounded-lg` on cards, inputs, modals
- `shadow-2xl`, `shadow-xl`, `shadow-lg` everywhere
- `blur-[120px]` glow blobs — replace with SVG ring decorations
- `backdrop-blur-sm` on navbar — replace with solid bg transition
- Gradient text (`text-gold-gradient`) — banned
- Emoji in UI (🏆, 👤, 📞, ✉️, 📍) — replace with Icon.tsx
- 3-column icon+title+desc card grid (Services) — BANNED

---

## 5. DATA FETCHING AUDIT

| Location | Method | Status | Fix |
|----------|--------|--------|-----|
| `app/page.tsx` getData() | Server, Promise.allSettled | ✓ Correct | Add return type annotation |
| `app/blog/page.tsx` | Server component fetch | ✓ | OK |
| `app/blog/[slug]/page.tsx` | Server, generateMetadata | ✓ | OK |
| `app/courses/page.tsx` | Server component | ✓ | OK |
| `app/dashboard/page.tsx` | Server component | ✓ | OK |
| `app/signals/page.tsx` | Server component | ✓ | OK |
| `app/admin/*.tsx` | All client-side with `useEffect` | Acceptable for admin CRUD | Keep but type properly |
| `app/api/admin/users/route.ts` | Route handler | ✓ | OK |

---

## 6. IFRAME AUDIT

| # | Component | src | sandbox | loading | error handling | Fix |
|---|-----------|-----|---------|---------|----------------|-----|
| 1 | `VideoSection.tsx:25` | `youtube.com/embed/{id}` | none | none | none | → TradingFrame |
| 2 | `LiveMarket.tsx:69` | `tradingview.com/widgetembed/...` | none | none | none | → TradingFrame |
| 3 | `LiveMarket.tsx:111` | `sslecal2.investing.com?...` | none | none | none | → TradingFrame |

All 3 raw `<iframe>` tags must be migrated to `<TradingFrame>`.

---

## 7. LIBRARY AUDIT

### Keep
| Library | Reason |
|---------|--------|
| `next` 14.2.5 | Framework |
| `react` 18 | Framework |
| `@supabase/supabase-js` | Database |
| `@supabase/ssr` | SSR auth |
| `clsx` | Class merging utility |
| `tailwind-merge` | Tailwind dedup |
| `class-variance-authority` | Button variant logic (keep, remove Slot) |
| `typescript` | Types |
| `tailwindcss` | Styling |

### Remove
| Library | Reason |
|---------|--------|
| `lucide-react` | BANNED — replace with `components/Icon.tsx` |
| `@radix-ui/react-dialog` | BANNED — replace with custom modal |
| `@radix-ui/react-dropdown-menu` | BANNED — replace with custom |
| `@radix-ui/react-switch` | BANNED — replace with custom toggle |
| `@radix-ui/react-label` | BANNED — use native `<label>` |
| `@radix-ui/react-select` | BANNED — replace with native `<select>` |
| `@radix-ui/react-slot` | BANNED — inline asChild pattern without Radix |

### Install
| Library | Purpose |
|---------|---------|
| `framer-motion` | Animations |
| `lightweight-charts` | Financial charts |
| `@svgdotjs/svg.js` | SVG background geometry |
| `react-countup` | Animated stat counters |
| `tsparticles` | Hero particle background |
| `@tsparticles/react` | React integration |
| `@tsparticles/slim` | Slim particle bundle |
| `date-fns` | Date formatting |
| `@tanstack/react-table` | Admin data tables |
| `react-hook-form` | Admin form validation |
| `zod` | Schema validation |
| `@hookform/resolvers` | zod/RHF bridge |

---

## 8. LOGO AUDIT

| Location | Current | Fix |
|----------|---------|-----|
| Navbar | `<Image src="/logo.png" width=36 height=36>` + "MSG Financials" text | Image width=150, remove text |
| AdminShell | `<Image src="/logo.png" width=32 height=32>` + "MSG Financials" text | Image width=110, remove text |
| Footer | `<Image src="/logo.png" width=36 height=36>` + "MSG Financials" text | Image width=120, remove text |
| Login | No logo | Add centered logo width=180 |

`/public/logo.png` exists ✓

---

## 9. COLOR AUDIT

### Current token map → new token map
| Old value | Old usage | New token |
|-----------|-----------|-----------|
| `#F5A524` (gold DEFAULT) | Primary accent | `#ba8f34` → `--color-gold` |
| `#080812` (dark DEFAULT) | Page background | `#0b1e30` → `--color-base` |
| `#0e0e1c` (dark-50) | Card bg | `#0e253b` → `--color-surface` |
| `#141428` (dark-100) | Elevated surface | `#0f2840` → `--color-panel` |
| `#1a1a34` (dark-200) | Border | `rgba(255,255,255,0.07)` → `--color-line` |
| `#ffffff` / `text-white` | Primary text | `#e8edf5` → `--color-text` |
| `text-zinc-300/400/500` | Secondary text | `--color-text-mid` / `--color-text-faint` |
| `bg-blue-900/20` | Banned glow | Remove entirely |
| `text-blue-400`, `text-emerald-400`, `text-purple-400` | Service icon colors | Remove — use gold only |
| `text-amber-400` | Footer risk warning | `text-gold` |

### Unmapped / design decisions needed
- Service card icon colors (currently blue/emerald/purple) — decision: all icon shapes in `text-gold`, backgrounds `bg-gold-dim`
- Category badge colors (analysis/forecast/education) — decision: all use single `bg-gold-dim text-gold` variant or `StatusBadge`

---

## 10. FEATURE MAP (regression checklist)

### D3 Visual Enhancements (Part 3)
- ✓ HeroWave — animated gold wave behind hero content, fades in on load
- ✓ StatArc — D3 progress ring around each stat counter (sync with CountUp)
- ✓ SectionDivider — draw-on gold path animation between homepage sections
- ✓ useSpotlight — radial gradient spotlight on blog, signal, and course cards
- ✓ TickerPulse — D3 waveform background behind ticker band
- ✓ All D3 components use next/dynamic + ssr:false
- ✓ All D3 colors reference D3_COLORS constants (zero hardcoded hex)
- ✓ All D3 components clean up rAF, ResizeObserver, d3 selections in useEffect return
- ✓ All D3 elements pointer-events: none (no click interception)

### SEO & AI Search (Part 3)
- ✓ robots.ts — AI bots (GPTBot, ClaudeBot, PerplexityBot) allowed on public content
- ✓ sitemap.ts — dynamic sitemap with blog posts and courses, revalidates hourly
- ✓ opengraph-image.tsx — 1200×630 OG image for homepage
- ✓ blog/[slug] OG metadata — cover image, article type, canonical URL, Twitter card
- ✓ next.config.mjs — security headers (X-Frame-Options, CSP, Referrer-Policy), cache headers, trailing slash redirects
- ✓ JSON-LD: Organization + WebSite + FAQ schema on homepage
- ✓ JSON-LD: Article + BreadcrumbList schema on blog posts
- ✓ JSON-LD: Blog schema on /blog listing page
- ✓ JSON-LD: Course schema array on /courses page
- ✓ llms.txt — AI crawler guide at /public/llms.txt
- ✓ Heading hierarchy improved (Services, LatestAnalysis, Blog, Courses headings are keyword-rich)
- ✓ Logo alt text updated to descriptive string in Navbar + Footer
- ✓ Blog post reading time estimate (min read)
- ✓ Blog post summary callout (TL;DR) using excerpt field

### Public Site
- ✓ Homepage loads with all sections (Ticker, Navbar, Hero, Services, Video, LiveMarket, Analysis, Mentor, Footer)
- ✓ Ticker displays animated text from DB
- ✓ Hero shows mentor image or AreaChart placeholder
- ✓ Services links navigate correctly (Courses, Signals, Dashboard, #live-market)
- ✓ Video section shows YouTube embed if configured (TradingFrame)
- ✓ LiveMarket shows TradingView chart + Market Hours widget + Economic Calendar (TradingFrame)
- ✓ Latest Analysis shows 3 latest published posts
- ✓ Mentor section renders bio + credentials
- ✓ Footer renders all 4 columns with correct links
- ✓ Language toggle (EN/UR) switches content and direction
- ✓ Logo renders in navbar and footer

### Blog
- ✓ `/blog` lists all published posts
- ✓ `/blog/[slug]` renders individual post with bilingual support
- ✓ Blog post renders cover image, category badge, title, date, body

### Courses
- ✓ `/courses` lists all published courses
- ✓ Course card shows price, mode badge, title, description
- ✓ "Enroll" opens enrollment modal
- ✓ Enrollment modal shows payment steps and WhatsApp CTA

### Subscribe
- ✓ `/subscribe` shows pricing plan (monthly + yearly)
- ✓ Form fields: name, email, whatsapp, city, plan, message
- ✓ Yearly discount calculated and displayed
- ✓ WhatsApp submit button works
- ✓ Success state shows follow-up CTA

### Auth
- ✓ `/login` allows email + password login
- ✓ Admin redirect → `/admin`
- ✓ Member redirect → `/dashboard`
- ✓ Error states display on failed login
- ✓ Logout works from Navbar and AdminShell

### Member Area
- ✓ `/dashboard` shows user profile + subscription status
- ✓ Subscription expiry date displayed
- ✓ Change password form works
- ✓ `/signals` shows trading signals if subscribed (rebuilt with StatusBadge + SparklineChart)
- ✓ Signals gated with feature flag AND subscription check

### Admin Panel
- ✓ `/admin` dashboard shows 4 stat cards + activity chart
- ✓ `/admin/posts` — DataTable list, slide-in form (create/edit), ConfirmDialog delete, bilingual fields, auto-slugify
- ✓ `/admin/courses` — DataTable list, slide-in form, ConfirmDialog delete, pricing, mode
- ✓ `/admin/signals` — DataTable list, slide-in form, ConfirmDialog delete, direction/status/result, publish toggle
- ✓ `/admin/videos` — DataTable list, slide-in form, ConfirmDialog delete, placement toggle
- ✓ `/admin/users` — DataTable list (initials avatar, role badge), create panel, toggle is_active
- ✓ `/admin/subscriptions` — DataTable list, create panel, revoke/restore
- ✓ `/admin/registrations` — DataTable list, expandable detail row, notes, WhatsApp contact
- ✓ `/admin/settings/flags` — feature flag toggles (square switch, gold=on/navy=off)
- ✓ `/admin/settings/plan` — pricing plan edit with yearly savings calc
- ✓ Admin sidebar — Framer Motion mobile slide-in, section labels, active state gold border
- ✓ `POST /api/admin/users` creates user + profile in Supabase

---

## POST-REFACTOR SUMMARY

| Metric | Value |
|--------|-------|
| Total components refactored | 40+ |
| Files changed | 50+ |
| lucide-react icons replaced | Menu, X, Youtube, Facebook, Instagram, Twitter, Dashboard icons, Edit, Delete, Settings, Users, Plus (12 total) |
| TypeScript `any` instances removed | 3 (localize, TranslationContext, subscriptions page) |
| `window.confirm()` removed | 4 (posts, signals, courses, videos, registrations) |
| Raw `<img>` tags removed | 0 remaining |
| lucide-react imports | 0 remaining |
| Banner design patterns remaining | 0 |
| Build result | ✓ 21 routes, zero errors |
| TypeScript | ✓ zero errors |
| ESLint | ✓ zero errors, 3 acceptable warnings |

---

## 11. PRIORITY ORDER

| Priority | Category | Items |
|----------|----------|-------|
| **P1** | Security/Broken | None found — code is functional |
| **P2** | Missing UX files | Add loading.tsx, error.tsx, not-found.tsx |
| **P3** | TypeScript gaps | Fix `any` cast in page.tsx; add return types |
| **P4** | Design system | globals.css tokens, tailwind config, fonts, animation constants |
| **P5** | UI overhaul (public) | Navbar, Hero, Services, LiveMarket, Footer + all public pages |
| **P6** | UI overhaul (admin) | AdminShell, all admin pages |
| **P7** | Performance | Bundle analysis, lazy loading, metadata |

---

*This document is updated with ✓ checkmarks after each phase completion.*

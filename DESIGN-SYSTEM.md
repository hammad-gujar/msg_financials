# MSG Financials — Design System

> Single source of truth for all visual decisions.
> Every color, font, animation, and component variant is defined here.

---

## Brand Identity

MSG Financials is a trading education and signals platform based in Mandi Bahauddin, Pakistan. The visual language communicates **precision, authority, and trust** — closer to a private trading firm than a startup. The navy + gold palette is sourced directly from the company logo.

---

## Color Palette

### Source Brand Colors
| Token | Hex | Usage |
|-------|-----|-------|
| `--color-navy` | `#102b44` | Logo primary — trust, authority |
| `--color-gold` | `#ba8f34` | Logo accent — value, precision |

### Background Scale (dark → darkest)
| Token | Hex | Tailwind | Usage |
|-------|-----|----------|-------|
| `--color-panel` | `#0f2840` | `bg-panel` | Elevated surfaces, modals |
| `--color-surface` | `#0e253b` | `bg-surface` | Cards, sidebars |
| `--color-base` | `#0b1e30` | `bg-base` | Main page background |
| `--color-void` | `#081725` | `bg-void` | Hero, ticker, darkest sections |

### Accent / Interactive
| Token | Hex | Tailwind | Usage |
|-------|-----|----------|-------|
| `--color-gold` | `#ba8f34` | `bg-gold text-gold border-gold` | All CTAs, active states, data highlights |
| `--color-gold-hi` | `#d4a84a` | `bg-gold-hi` | Gold hover state |
| `--color-gold-dim` | `rgba(186,143,52,0.12)` | `bg-gold-dim` | Active nav backgrounds, feature tints |
| `--color-gold-border` | `rgba(186,143,52,0.25)` | `border-gold-border` | Active/focus borders |
| `--color-navy` | `#102b44` | `bg-navy` | Button flood-fill on hover |

### Text Hierarchy
| Token | Hex | Tailwind | Usage |
|-------|-----|----------|-------|
| `--color-text` | `#e8edf5` | `text-text` | Primary text on dark |
| `--color-text-mid` | `#7a8ba0` | `text-text-mid` | Secondary, muted text |
| `--color-text-faint` | `#3d5166` | `text-text-faint` | Labels, timestamps, tertiary |

### Borders
| Token | Hex | Tailwind | Usage |
|-------|-----|----------|-------|
| `--color-line` | `rgba(255,255,255,0.07)` | `border-line` | Subtle structural lines |
| `--color-line-hi` | `rgba(255,255,255,0.14)` | `border-line-hi` | Stronger dividers |

### Trading Data
| Token | Hex | Tailwind | Usage |
|-------|-----|----------|-------|
| `--color-gain` | `#22c896` | `text-gain` | Positive price movement |
| `--color-loss` | `#e05c5c` | `text-loss` | Negative price movement |
| `--color-neutral` | `#7a8ba0` | `text-neutral` | Unchanged / flat |

### Light Sections (contrast breaks)
| Token | Hex | Tailwind | Usage |
|-------|-----|----------|-------|
| `--color-light-bg` | `#f4f1eb` | `bg-light-bg` | Warm off-white sections |
| `--color-light-text` | `#102b44` | `text-light-text` | Navy text on light |
| `--color-light-mid` | `#4a6278` | `text-light-mid` | Secondary text on light |

### Color Usage Rules
- **Page backgrounds:** `bg-void` (hero) → `bg-base` (main) → `bg-surface` (cards)
- **Text hierarchy:** `text-text` → `text-text-mid` → `text-text-faint`
- **Accent / CTA:** `bg-gold`, `text-gold`, `border-gold-border`
- **Hover on accent:** `bg-gold-hi`
- **Active nav items:** `bg-gold-dim` + `border-l-2 border-gold`
- **Gain values:** always `text-gain`
- **Loss values:** always `text-loss`
- **Section dividers:** `border-line` (subtle) or `border-line-hi` (structural)

---

## Typography

### Font Stack
| Role | Font | Weights | CSS Variable | Tailwind |
|------|------|---------|--------------|---------|
| Display / Headlines | Barlow Condensed | 300,400,500,600,700 | `--font-display` | `font-display` |
| Body / UI | DM Sans | 300,400,500 | `--font-body` | `font-body` |
| Monospace / Data | JetBrains Mono | 400,500,700 | `--font-mono` | `font-mono` |
| Urdu (RTL) | Noto Nastaliq Urdu | 400,600,700 | `--font-urdu` | `font-urdu` |

### Type Scale
| Token | Value | Usage |
|-------|-------|-------|
| `--fs-hero` | `clamp(72px, 11vw, 160px)` | Hero overflow text, dramatic scale |
| `--fs-display` | `clamp(44px, 6vw, 96px)` | Full-width display headings |
| `--fs-h1` | `clamp(32px, 4vw, 60px)` | Page titles, section headings |
| `--fs-h2` | `clamp(22px, 3vw, 40px)` | Sub-section headings |
| `--fs-h3` | `clamp(17px, 2vw, 26px)` | Card titles, list item headings |
| `--fs-label` | `11px` (tracking: 0.14em, uppercase) | All labels, nav links, category tags |
| `--fs-body-lg` | `18px` | Hero subtext, important descriptions |
| `--fs-body` | `15px` | Standard body copy |
| `--fs-body-sm` | `13px` | Secondary descriptions, metadata |
| `--fs-mono` | `14px` | Prices, codes, data values |
| `--fs-mono-sm` | `12px` | Timestamps, small data |
| `--fs-data` | `clamp(28px, 4vw, 56px)` | KPI numbers, stat counters |

### Typography Rules
- All h1–h3: **Barlow Condensed** (font-display)
- All body copy: **DM Sans** (font-body)
- ALL numerical data (prices, percentages, volumes, dates, IDs): **JetBrains Mono** (font-mono)
- Nav links: Barlow Condensed, 12px, 0.12em tracking, uppercase
- Category/status labels: 11px, 0.14em tracking, uppercase (`.label` utility class)

---

## Logo Usage

| Context | File | Width | Notes |
|---------|------|-------|-------|
| Navbar | `/logo.png` | 140px | No text next to it |
| Footer | `/logo.png` | 120px | Top of brand column |
| Login page | `/logo.png` | 180px | Centered above form |
| Admin sidebar | `/logo.png` | 110px | No text next to it |

**Rules:**
- Always `<Image>` — never recreate as styled text or inline SVG
- No CSS filters that alter logo colors
- No animation on the logo itself
- On dark backgrounds: renders naturally (navy + gold + white built in)
- On light sections (`bg-light-bg`): navy in logo reads well — use with care

---

## Spacing

Uses Tailwind default spacing scale (4px base unit). Key landmarks:
- Section padding: `py-24` (96px)
- Content max width: `max-w-7xl` (1280px)
- Section heading margin bottom: `mb-12` (48px)
- Card padding: `p-6` (24px)
- Form field gap: `gap-6` (24px)
- Stat dividers: 1px solid `var(--color-line)`

---

## Animation Constants

All defined in `src/constants/animation.ts`.

### Easing
```ts
EASE_OUT    = [0.0, 0.0, 0.2, 1.0]
EASE_IN_OUT = [0.4, 0.0, 0.2, 1.0]
EASE_SPRING = [0.34, 1.56, 0.64, 1.0]
EASE_REVEAL = [0.77, 0, 0.175, 1]  // word mask reveal
```

### Transitions
```ts
TRANSITION_FAST   = { duration: 0.15, ease: EASE_OUT }
TRANSITION_BASE   = { duration: 0.35, ease: EASE_IN_OUT }
TRANSITION_SLOW   = { duration: 0.6,  ease: EASE_IN_OUT }
TRANSITION_SPRING = { duration: 0.5,  ease: EASE_SPRING }
```

### Variants
| Export | Usage |
|--------|-------|
| `FADE_UP` | Content sections — opacity 0→1, y 24→0 |
| `FADE_IN` | Simple opacity fade |
| `STAGGER_CONTAINER` | Parent wrapper for staggered children |
| `STAGGER_ITEM` | Children of stagger container (0.08s delay each) |
| `PAGE_TRANSITION` | `motion.main` on every page |
| `WORD_REVEAL_CONTAINER` | Hero headline container |
| `WORD_REVEAL_ITEM` | Individual word spans (y: 100%→0, 0.7s) |
| `ACCORDION_CONTENT` | Height 0→auto + opacity |

---

## Button System

All buttons defined as `@layer components` in `globals.css`.

### `.btn-primary`
```
Background: var(--color-gold) | Text: var(--color-void)
Border: 2px solid var(--color-gold) | Font: Barlow Condensed 600, 12px, 0.1em tracking, UPPERCASE
Hover: navy flood-fill via ::before (translateX -101% → 0) | Text becomes: var(--color-gold)
Always wrap text in <span> for z-index: 1 above flood
```

### `.btn-outline`
```
Background: transparent | Text: var(--color-gold)
Border: 2px solid var(--color-gold) | Same font as .btn-primary
Hover: gold flood-fill | Text becomes: var(--color-void)
```

### `.btn-ghost`
```
Background: transparent | No border | Text: var(--color-text-mid)
Font: Barlow Condensed 500, 12px, 0.08em tracking, UPPERCASE
Hover: color → var(--color-gold)
Use with: Icon.tsx arrow at end
```

---

## Component Inventory

### Icon.tsx
Single source of all SVG icons. No icon library. All paths hand-drawn on 24×24 grid.

**Public site icons:**
`trending-up`, `trending-down`, `bar-chart`, `candlestick`, `globe`, `shield-check`, `users`, `briefcase`, `award`, `arrow-right`, `arrow-up-right`, `external-link`, `check`, `x-mark`, `close`, `menu`, `chevron-down`, `chevron-right`, `phone`, `mail`, `map-pin`, `clock`, `calendar`, `document`, `download`, `play`, `pause`, `whatsapp`, `youtube`, `facebook`, `instagram`, `twitter`

**Admin panel icons:**
`dashboard`, `orders`, `positions`, `accounts`, `reports`, `settings`, `logout`, `search`, `filter`, `sort-asc`, `sort-desc`, `edit`, `delete`, `eye`, `eye-off`, `plus`, `minus`, `refresh`, `upload`, `bell`, `lock`, `unlock`, `warning`, `info`, `success`, `error`, `toggle-left`, `toggle-right`, `credit-card`, `video`, `book-open`, `dollar-sign`, `clipboard-list`

**Props:**
```ts
name: string       // icon identifier
size?: number      // default 20
className?: string // Tailwind classes (color/size)
strokeWidth?: number // default 1.5
```

### StatusBadge.tsx
Trading status indicator. No rounded corners.

| Status | Color | Background |
|--------|-------|-----------|
| `active`, `live`, `win`, `published` | `text-gain` | `rgba(34,200,150,0.10)` |
| `pending`, `draft`, `breakeven` | `text-gold` | `var(--color-gold-dim)` |
| `closed`, `settled` | `text-text-faint` | `var(--color-line)` |
| `cancelled`, `loss` | `text-loss` | `rgba(224,92,92,0.10)` |

```ts
status:    StatusVariant | string   // auto-maps to color
label?:    string                   // override display text (default from status map)
className?: string
```

### PriceDisplay.tsx
Formatted monetary value.

```ts
value:     number    // positive=gain, negative=loss, zero=neutral
currency?: string    // default 'USD'
showSign?: boolean   // prefix + or -
size?:     'sm'|'base'|'lg'|'data'
```
Always renders in JetBrains Mono. Color auto-derived from value sign.

### TradingFrame.tsx
Mandatory wrapper for ALL external embeds. No raw `<iframe>` tags anywhere.

```ts
src:          string   // iframe URL
title:        string   // accessibility
aspectRatio?: string   // default '16/9'
minHeight?:   number   // default 400px
lazy?:        boolean  // IntersectionObserver (200px rootMargin)
```

States: `loading` (gold shimmer skeleton) | `loaded` (fade in 0.4s) | `error` (warning icon + retry)
Always has: gold top border (2px), `border-line` other sides, no border-radius.

### StatsCounter.tsx
react-countup stat display. Triggers on `useInView` (once: true, margin: -60px).

```ts
stats: Array<{ value, suffix?, prefix?, label, decimals? }>
```
Numbers in JetBrains Mono at `--fs-data`. Suffix in `--color-gold`. Separated by `--color-line` borders.

### HeroRings.tsx
Decorative SVG concentric rings rendered behind the hero content. Gold at 8% opacity.
Six rings at radii 60–310px drift subtly via RAF loop. `next/dynamic + ssr: false`.

### DataTable.tsx (Admin)
Generic sortable table backed by `@tanstack/react-table`. All admin list pages use this.

```ts
interface DataTableProps<T> {
  data:          T[]
  columns:       ColumnDef<T>[]
  isLoading?:    boolean            // shows 6 shimmer skeleton rows
  onRowClick?:   (row: T) => void
  emptyMessage?: string
  pagination?:   { page, pageSize, total, onPageChange }
}
```

- Loading: 6 shimmer skeleton rows (`bg-panel` + `.shimmer` class)
- Rows: `motion.tr` inside `AnimatePresence` — exit animates `opacity → 0`
- Sortable headers: `<Icon name="sort-asc/desc" size={11} />`, gold when active
- Pagination: "Showing X–Y of Z" / Prev–Page X/Y–Next with `.btn-ghost`

### AdminHeader.tsx
```ts
title:    string
eyebrow?: string   // small LABEL above the title
action?:  React.ReactNode   // right-aligned (create button, count pills, etc.)
```

### AdminFormField.tsx
```ts
label:     string
required?: boolean   // adds gold * after label
hint?:     string    // 12px text-text-faint below input
error?:    string    // 13px text-loss below input
children:  React.ReactNode
```

### ConfirmDialog.tsx
Inline three-state delete confirmation. No modal overlay.
```
idle       → [delete icon button]
confirming → "Delete?" [Yes] [Cancel]  (Framer AnimatePresence swap)
deleting   → [spinning refresh icon] "Deleting…"
```
```ts
onConfirm: () => Promise<void> | void
label?:    string   // aria-label, default "Delete"
```

### AreaChart / CandlestickChart / SparklineChart
All loaded with `next/dynamic + ssr: false`. Based on `BaseChart.tsx` using lightweight-charts v5.

```ts
// AreaChart
data:    LineData[]      // { time: Time, value: number }[]
height?: number          // default 300

// CandlestickChart
data:        OHLCVData[]  // { time, open, high, low, close }[]
volumeData?: LineData[]
height?:     number       // default 400
// Includes [1D/1W/1M/3M/1Y] timeframe buttons above chart

// SparklineChart
data:      LineData[]
height?:   number        // default 60
positive?: boolean       // true=green, false=red, undefined=gold
```

---

## Page Templates

### Public Pages
```
Navbar (sticky, scroll-animated padding + bg)
└── Hero (HeroRings + HeroParticles + word reveal + AreaChart placeholder)
    └── Ticker (marquee, pause-on-hover, fade masks)
        └── [content sections] (FADE_UP + STAGGER scroll reveal)
            └── Footer (4-column, no border-radius)
```

### Admin Pages
```
AdminShell
├── Sidebar (fixed 240px, section labels, active gold border, Framer mobile slide-in)
└── motion.main (key=pathname, FADE_IN transition)
    └── AdminHeader (title + eyebrow + action slot)
        └── DataTable (tanstack/react-table, shimmer, AnimatePresence rows)
            └── Slide-in Panel (AdminFormField fields + .btn-primary footer)
```

---

## What NOT To Do

### BANNED patterns — never appear in any component:
- `rounded-xl`, `rounded-lg`, `rounded-2xl`, `rounded-full` on structural elements (cards, inputs, modals, buttons)
- `shadow-*` for elevation — use background contrast + borders instead
- Gradient text (`bg-clip-text text-transparent`)
- Glassmorphism (`bg-white/10`, `backdrop-blur` on colored surfaces)
- Neon glow effects
- `bg-blue-*`, `bg-purple-*`, `bg-emerald-*` — any Tailwind default color class
- `text-zinc-*`, `text-gray-*`, `text-slate-*` — any Tailwind default gray
- Emoji used as icons (use Icon.tsx only)
- Lucide, Heroicons, FontAwesome, or any icon library
- Raw `<iframe>` tags — use `<TradingFrame>` only
- `style={{ display: flex }}` etc. for layout — use Tailwind utilities
- `style={{}}` except for: `clip-path`, `mix-blend-mode`, CSS custom property values
- Centered hero layout (headline + subtitle + two centered buttons)
- 3-column feature grid (icon + title + 2-line description cards)
- `alert()` or `window.confirm()` for any user interaction
- `any` TypeScript type (document exceptions with `// @ts-expect-error`)
- Stock photography in any UI element

### Color guard:
- `--color-gold` (`#ba8f34`) is the **ONLY** accent color
- `--color-navy` (`#102b44`) is the **ONLY** dark brand color
- No additional brand/accent colors introduced
- No raw hex values in component files — use CSS custom properties only

### Admin-specific bans:
- No `window.confirm()` for delete confirmation — use `ConfirmDialog`
- No `Badge` component from `ui/badge.tsx` — use `StatusBadge` everywhere
- No inline tables — use `DataTable` with `ColumnDef` array
- No `.rounded-md` on admin inputs — use `.admin-input` class
- Chart libraries must never appear in SSR bundle — always `dynamic({ ssr: false })`

---

## D3 Enhancements

D3 is used **exclusively for decorative visual elements**. Not for data analysis or financial charts (LightweightCharts handles those).

### Color constants
All D3 colors live in `src/constants/d3Colors.ts` as `D3_COLORS`. Never write hex values inside D3 components.

### Global rules (must be followed in every D3 component)
1. `'use client'` at top of every D3 file
2. Parent imports with `next/dynamic + ssr: false`
3. `useRef<SVGSVGElement>` / `useRef<HTMLDivElement>` — never `querySelector`
4. `useEffect` return cleans up: `cancelAnimationFrame`, `ResizeObserver.disconnect()`, `d3.select(...).selectAll('*').remove()`
5. `ResizeObserver` handles container size changes
6. All colors from `D3_COLORS` — zero hardcoded hex
7. Maximum opacity for background decorations: 0.20 (never compete with content)
8. `pointer-events: none` on all decorative elements
9. rAF loops pause when `document.visibilityState === 'hidden'`
10. TypeScript: all D3 selections properly typed, no `any`

### HeroWave
**Purpose:** Two animated gold wave paths flowing across the lower third of the hero section. Creates the impression of a live price chart in the background.
**Placement:** First child of hero `<section>`, z-index 0, absolute inset 0.
**Props:** None (auto-sizes via ResizeObserver).
**Performance:** Single rAF loop, pauses on hidden tab. Two paths (phase + Math.PI*0.6 offset) for depth.

### StatArc
**Purpose:** 270° open arc ring decorating each stat counter number. Fills in sync with the CountUp animation.
**Placement:** Behind each stat cell in StatsCounter. The number sits absolutely centred inside the arc.
**Props:** `value, maxValue, size? (default 140), strokeWidth? (5), color?`
**Performance:** D3 transition duration 16ms (one frame) per value update.

### SectionDivider
**Purpose:** A gold SVG path that draws itself left-to-right when scrolled into view, separating major homepage sections.
**Placement:** Between sections in `src/app/page.tsx`. Loading fallback is `<div style={{ height: '40px' }} />` to prevent CLS.
**Props:** `variant?: 'a' | 'b'` — Variant A: slight S-wave; Variant B: rising diagonal arch.
**Performance:** One-shot animation (once: true via useInView), no ongoing rAF.

### useSpotlight
**Purpose:** Radial gradient spotlight that follows the cursor inside public-facing cards (blog, signal, course cards).
**Usage:** `const { ref, onMouseMove, onMouseLeave } = useSpotlight()` — attach to card container div.
**Note:** Touch devices return no-op handlers automatically. Card must have `position: relative; overflow: hidden`.

### TickerPulse
**Purpose:** Two subtle sine waves behind the scrolling ticker band. Makes the ticker feel like a live data feed.
**Placement:** First child of the ticker band div, z-index 0. Ticker text has z-index 1.
**Performance:** Two waves update at different frequencies; wave 2 updates every other frame to reduce CPU.

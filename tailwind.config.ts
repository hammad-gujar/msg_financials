import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        /* ── Brand & backgrounds ──────────────────────── */
        void:          '#081725',
        base:          '#0b1e30',
        surface:       '#0e253b',
        panel:         '#0f2840',
        navy:          '#102b44',

        /* ── Accent (gold from logo) ──────────────────── */
        gold:          '#ba8f34',
        'gold-hi':     '#d4a84a',
        'gold-dim':    'rgba(186,143,52,0.12)',
        'gold-border': 'rgba(186,143,52,0.25)',

        /* ── Text hierarchy ───────────────────────────── */
        text:          '#e8edf5',
        'text-mid':    '#7a8ba0',
        'text-faint':  '#3d5166',

        /* ── Borders ──────────────────────────────────── */
        line:          'rgba(255,255,255,0.07)',
        'line-hi':     'rgba(255,255,255,0.14)',

        /* ── Trading data ─────────────────────────────── */
        gain:          '#22c896',
        loss:          '#e05c5c',
        neutral:       '#7a8ba0',

        /* ── Light sections ───────────────────────────── */
        'light-bg':    '#f4f1eb',
        'light-text':  '#102b44',
        'light-mid':   '#4a6278',
      },
      fontFamily: {
        display: ['var(--font-display)', 'sans-serif'],
        body:    ['var(--font-body)',    'sans-serif'],
        mono:    ['var(--font-mono)',    'monospace'],
        urdu:    ['Noto Nastaliq Urdu', 'serif'],
      },
      fontSize: {
        hero:    'clamp(72px, 11vw, 160px)',
        display: 'clamp(44px, 6vw, 96px)',
        h1:      'clamp(32px, 4vw, 60px)',
        h2:      'clamp(22px, 3vw, 40px)',
        h3:      'clamp(17px, 2vw, 26px)',
        label:   ['11px', { letterSpacing: '0.14em' }],
        'body-lg': '18px',
        'body-sm': '13px',
        'mono-sm': '12px',
        data:    'clamp(28px, 4vw, 56px)',
      },
      animation: {
        ticker: 'ticker 40s linear infinite',
        shimmer: 'shimmer 1.8s infinite',
      },
      keyframes: {
        ticker: {
          '0%':   { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        shimmer: {
          '0%':   { left: '-100%' },
          '100%': { left: '100%' },
        },
      },
      borderWidth: {
        '3': '3px',
      },
    },
  },
  plugins: [],
}

export default config

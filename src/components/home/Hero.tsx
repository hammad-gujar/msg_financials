'use client'

import Link    from 'next/link'
import Image   from 'next/image'
import dynamic from 'next/dynamic'
import { motion } from 'framer-motion'
import { useTranslation } from '@/lib/i18n/TranslationContext'
import { StatsCounter }   from '@/components/StatsCounter'
import { WORD_REVEAL_CONTAINER, WORD_REVEAL_ITEM, FADE_UP } from '@/constants/animation'

const MarketBars = dynamic(
  () => import('@/components/d3/MarketBars').then(m => m.MarketBars),
  { ssr: false, loading: () => null },
)

const HeroRings = dynamic(
  () => import('@/components/HeroRings').then(m => m.HeroRings),
  { ssr: false, loading: () => null },
)

const AreaChart = dynamic(
  () => import('@/components/charts/AreaChart').then(m => m.AreaChart),
  { ssr: false, loading: () => null },
)

interface HeroProps {
  mentorImageUrl?: string | null
}

const HERO_CHART_DATA = [
  { time: '2024-07-01', value: 2315 }, { time: '2024-07-08', value: 2338 },
  { time: '2024-07-15', value: 2295 }, { time: '2024-07-22', value: 2372 },
  { time: '2024-08-01', value: 2410 }, { time: '2024-08-08', value: 2388 },
  { time: '2024-08-15', value: 2445 }, { time: '2024-08-22', value: 2502 },
  { time: '2024-09-01', value: 2478 }, { time: '2024-09-08', value: 2531 },
  { time: '2024-09-15', value: 2561 }, { time: '2024-09-22', value: 2608 },
  { time: '2024-10-01', value: 2575 }, { time: '2024-10-08', value: 2642 },
  { time: '2024-10-15', value: 2718 }, { time: '2024-10-22', value: 2680 },
  { time: '2024-11-01', value: 2731 }, { time: '2024-11-08', value: 2695 },
  { time: '2024-11-15', value: 2762 }, { time: '2024-11-22', value: 2720 },
  { time: '2024-12-01', value: 2648 }, { time: '2024-12-08', value: 2685 },
  { time: '2024-12-15', value: 2622 }, { time: '2024-12-22', value: 2715 },
  { time: '2025-01-01', value: 2780 }, { time: '2025-01-08', value: 2712 },
  { time: '2025-01-15', value: 2654 }, { time: '2025-01-22', value: 2720 },
  { time: '2025-02-01', value: 2855 }, { time: '2025-02-08', value: 2941 },
]

const HERO_STATS = [
  { value: 500,  suffix: '+',  label: 'Students Trained' },
  { value: 5,    suffix: 'yr', label: 'Market Experience' },
  { value: 95,   suffix: '%',  label: 'Signal Accuracy'  },
  { value: 1200, suffix: '+',  label: 'Signals Delivered' },
]

export function Hero({ mentorImageUrl }: HeroProps): React.JSX.Element {
  const { t, isRTL } = useTranslation()

  const words = t('hero.headline').split(' ')

  return (
    <section
      className="relative min-h-screen overflow-hidden"
      style={{ background: 'var(--color-void)' }}
    >
      {/* Streaming market bars — lower 55%, z:0 behind content */}
      <MarketBars />

      {/* SVG concentric rings */}
      <HeroRings />

      {/* Ghost text decoration — hidden on mobile to avoid overflow */}
      <div
        aria-hidden="true"
        className="hidden md:block"
        style={{
          position:      'absolute',
          right:         '-0.05em',
          top:           '50%',
          transform:     'translateY(-50%)',
          fontFamily:    'var(--font-display)',
          fontSize:      'clamp(120px, 20vw, 280px)',
          fontWeight:    700,
          letterSpacing: '-0.04em',
          color:         'var(--color-gold)',
          opacity:       0.04,
          lineHeight:    1,
          pointerEvents: 'none',
          userSelect:    'none',
          whiteSpace:    'nowrap',
        }}
      >
        TRADE
      </div>

      {/* Scroll indicator */}
      <div
        aria-hidden="true"
        style={{
          position:  'absolute',
          bottom:    40,
          left:      '50%',
          transform: 'translateX(-50%)',
          display:   'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap:        8,
        }}
      >
        <span
          className="label"
          style={{ color: 'var(--color-text-faint)', fontSize: '10px' }}
        >
          SCROLL
        </span>
        <div
          style={{
            width:    1,
            height:   48,
            background: 'var(--color-line)',
            position:   'relative',
            overflow:   'hidden',
          }}
        >
          <motion.div
            style={{
              position:   'absolute',
              top:        0,
              left:       0,
              right:      0,
              background: 'var(--color-gold)',
            }}
            animate={{ height: ['0%', '100%', '0%'], top: ['0%', '0%', '100%'] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
          />
        </div>
      </div>

      <div
        className="relative z-10 mx-auto max-w-7xl px-4 md:px-8"
        style={{ paddingTop: 'clamp(88px, 14vh, 160px)', paddingBottom: 'clamp(60px, 10vh, 120px)' }}
      >
        <div
          className={`flex flex-col gap-10 lg:flex-row lg:items-center lg:gap-16 ${isRTL ? 'lg:flex-row-reverse' : ''}`}
        >
          {/* ── Left: Text ──────────────────────────────── */}
          <div className="flex-1 space-y-8">
            {/* Eyebrow label */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x:   0  }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <span className="label" style={{ color: 'var(--color-gold)' }}>
                {isRTL
                  ? 'منڈی بہاؤالدین کا نمبر ۱ ٹریڈنگ پلیٹ فارم'
                  : "Mandi Bahauddin's No. 1 Trading Platform"}
              </span>
            </motion.div>

            {/* Headline — word-mask reveal */}
            <motion.h1
              variants={WORD_REVEAL_CONTAINER}
              initial="hidden"
              animate="visible"
              style={{
                fontSize:      'var(--fs-h1)',
                fontFamily:    'var(--font-display)',
                fontWeight:    700,
                lineHeight:    1.0,
                color:         'var(--color-text)',
                letterSpacing: '-0.01em',
              }}
              className={isRTL ? 'font-urdu text-right' : ''}
            >
              {words.map((word, i) => (
                <span
                  key={i}
                  style={{ display: 'inline-block', overflow: 'hidden', marginRight: '0.25em' }}
                >
                  <motion.span
                    variants={WORD_REVEAL_ITEM}
                    style={{
                      display: 'inline-block',
                      color: word.toLowerCase().includes('trade') || word.toLowerCase().includes('پیڈیا')
                        ? 'var(--color-gold)'
                        : 'var(--color-text)',
                    }}
                  >
                    {word}
                  </motion.span>
                </span>
              ))}
            </motion.h1>

            {/* Subtext */}
            <motion.p
              variants={FADE_UP}
              initial="hidden"
              animate="visible"
              style={{
                fontSize:   'var(--fs-body-lg)',
                color:      'var(--color-text-mid)',
                maxWidth:   '520px',
                lineHeight: 1.7,
              }}
              className={isRTL ? 'font-urdu text-right' : ''}
            >
              {t('hero.subtext')}
            </motion.p>

            {/* CTAs */}
            <motion.div
              variants={FADE_UP}
              initial="hidden"
              animate="visible"
              className={`flex flex-wrap gap-4 ${isRTL ? 'flex-row-reverse' : ''}`}
            >
              <Link href="/courses" className="btn-primary">
                <span>{t('hero.ctaPrimary')}</span>
              </Link>
              <Link href="/blog" className="btn-outline">
                <span>{t('hero.ctaSecondary')}</span>
              </Link>
            </motion.div>
          </div>

          {/* ── Right: Mentor image ──────────────────────── */}
          <motion.div
            className={`flex flex-1 items-end w-full ${isRTL ? 'justify-start' : 'justify-center lg:justify-end'}`}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y:  0  }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <div style={{ position: 'relative' }}>
              {/* Gold top-border accent */}
              <div
                style={{
                  position:    'absolute',
                  top:         0,
                  left:        0,
                  right:       0,
                  height:      2,
                  background:  'var(--color-gold)',
                  zIndex:      10,
                }}
              />
              {mentorImageUrl ? (
                <Image
                  src={mentorImageUrl}
                  alt="Muhammad Saad — Mentor"
                  width={440}
                  height={540}
                  priority
                  style={{
                    display:    'block',
                    maxWidth:   '100%',
                    border:     '1px solid var(--color-line)',
                    objectFit:  'cover',
                  }}
                />
              ) : (
                <div style={{ width: '380px', maxWidth: '100%' }}>
                  {/* Chart header */}
                  <div
                    style={{
                      display:        'flex',
                      alignItems:     'center',
                      justifyContent: 'space-between',
                      padding:        '14px 16px',
                      background:     'var(--color-surface)',
                      border:         '1px solid var(--color-line)',
                      borderBottom:   'none',
                    }}
                  >
                    <div>
                      <p className="label" style={{ color: 'var(--color-text-faint)' }}>XAUUSD</p>
                      <p style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--fs-mono)', fontWeight: 700, color: 'var(--color-gain)' }}>
                        2,941.40
                      </p>
                    </div>
                    <p style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--fs-mono-sm)', color: 'var(--color-gain)' }}>
                      +27.3%
                    </p>
                  </div>
                  <AreaChart data={HERO_CHART_DATA} height={260} />
                  <p className="label" style={{ color: 'var(--color-text-faint)', padding: '10px 16px', background: 'var(--color-surface)', border: '1px solid var(--color-line)', borderTop: 'none' }}>
                    Gold (XAUUSD) — 8 Month Performance
                  </p>
                </div>
              )}
            </div>
          </motion.div>
        </div>

        {/* ── Stat counters ──────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y:  0  }}
          transition={{ duration: 0.6, delay: 0.7 }}
          style={{ marginTop: '64px' }}
        >
          <StatsCounter
            stats={HERO_STATS}
            className={`grid-cols-2 md:grid-cols-4 ${isRTL ? 'text-right' : ''}`}
          />
        </motion.div>
      </div>
    </section>
  )
}

'use client'

import dynamic                from 'next/dynamic'
import { useTranslation }     from '@/lib/i18n/TranslationContext'
import { localize }           from '@/lib/i18n/content'
import { StatusBadge }        from '@/components/StatusBadge'
import { formatDate }         from '@/lib/utils'
import { useSpotlight }       from '@/hooks/useSpotlight'
import type { Signal }        from '@/lib/supabase/types'
import type { LineData }      from '@/components/charts/BaseChart'

const SparklineChart = dynamic(
  () => import('@/components/charts/SparklineChart').then(m => m.SparklineChart),
  { ssr: false, loading: () => null },
)

function mockSparkline(seed: number, direction: 'buy' | 'sell'): LineData[] {
  const points: LineData[] = []
  let v = 2000 + seed * 100
  const now = Date.now()
  for (let i = 29; i >= 0; i--) {
    const drift = direction === 'buy' ? 0.3 : -0.3
    v = v * (1 + drift * 0.01 + (Math.random() - 0.5) * 0.008)
    const date = new Date(now - i * 86400 * 1000)
    points.push({ time: date.toISOString().split('T')[0], value: Math.round(v * 100) / 100 })
  }
  return points
}

interface SignalCardProps {
  signal:   Signal
  idx:      number
  isRTL:    boolean
  t:        (key: string) => string
  locale:   'en' | 'ur'
}

function SignalCard({ signal, idx, isRTL, t, locale }: SignalCardProps) {
  const { ref, onMouseMove, onMouseLeave: spotlightLeave } = useSpotlight()

  const positive = signal.result === 'win'  || (signal.status === 'active' && signal.direction === 'buy')
  const negative = signal.result === 'loss' || (signal.status === 'active' && signal.direction === 'sell')

  function handleLeave(e: React.MouseEvent<HTMLDivElement>) {
    ;(e.currentTarget as HTMLElement).style.background = 'var(--color-surface)'
    spotlightLeave()
  }

  return (
    <div
      ref={ref}
      onMouseMove={onMouseMove}
      onMouseLeave={handleLeave}
      style={{
        background:   'var(--color-surface)',
        borderTop:    idx === 0 ? '2px solid var(--color-gold)' : undefined,
        padding:      '24px',
        transition:   'background 150ms ease',
        position:     'relative',
        overflow:     'hidden',
      }}
      onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = 'var(--color-panel)' }}
    >
      <div className={`flex flex-wrap items-start justify-between gap-4 ${isRTL ? 'flex-row-reverse' : ''}`}>
        <div className={`flex items-center gap-3 ${isRTL ? 'flex-row-reverse' : ''}`}>
          <span style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--fs-h3)', fontWeight: 700, color: 'var(--color-text)', letterSpacing: '-0.01em' }}>
            {signal.asset}
          </span>
          <StatusBadge status={signal.direction === 'buy' ? 'active' : 'loss'} label={signal.direction === 'buy' ? t('signals.buy') : t('signals.sell')} />
          <StatusBadge status={signal.status} />
          {signal.result && <StatusBadge status={signal.result} />}
        </div>
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--fs-mono-sm)', color: 'var(--color-text-faint)' }}>
          {signal.published_at ? formatDate(signal.published_at, locale) : ''}
        </span>
      </div>

      {/* Price levels + sparkline */}
      <div style={{ display: 'flex', gap: '24px', marginTop: '20px', alignItems: 'flex-start', flexWrap: 'wrap' }}>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3" style={{ flex: 1 }}>
          {[
            { label: t('signals.entry'),              value: signal.entry_price },
            { label: t('signals.stopLoss'),           value: signal.stop_loss },
            { label: `${t('signals.takeProfit')} 1`, value: signal.take_profit_1 },
            { label: `${t('signals.takeProfit')} 2`, value: signal.take_profit_2 },
          ].map(({ label, value }) =>
            value != null ? (
              <div key={label} style={{ background: 'var(--color-base)', padding: '10px 14px', border: '1px solid var(--color-line)' }}>
                <p style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--fs-label)', letterSpacing: '0.1em', color: 'var(--color-text-faint)', marginBottom: '4px' }}>
                  {label}
                </p>
                <p style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--fs-mono)', fontWeight: 700, color: 'var(--color-text)' }}>
                  {value.toFixed(2)}
                </p>
              </div>
            ) : null
          )}
        </div>
        <div className="hidden sm:block" style={{ width: '160px', minWidth: '160px' }}>
          <p className="label" style={{ color: 'var(--color-text-faint)', marginBottom: '6px' }}>30D</p>
          <SparklineChart
            data={mockSparkline(idx, signal.direction)}
            height={60}
            positive={positive ? true : negative ? false : undefined}
          />
        </div>
      </div>

      {(signal.notes_en || signal.notes_ur) && (
        <p className={`mt-4 text-sm text-text-mid leading-relaxed ${isRTL ? 'text-right font-urdu' : ''}`}>
          {localize(signal, 'notes', locale)}
        </p>
      )}
    </div>
  )
}

export function SignalsFeed({ signals }: { signals: Signal[]; isAdmin?: boolean }): React.JSX.Element {
  const { t, locale, isRTL } = useTranslation()

  return (
    <div className="mx-auto max-w-4xl px-4 py-16 md:px-8">
      <div className={`mb-10 ${isRTL ? 'text-right' : ''}`}>
        <h1
          style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--fs-h2)', fontWeight: 700, color: 'var(--color-text)', letterSpacing: '-0.01em' }}
        >
          {t('signals.pageTitle')}
        </h1>
        <p style={{ marginTop: '8px', color: 'var(--color-text-mid)', fontFamily: 'var(--font-body)' }}>
          {t('signals.pageSubtext')}
        </p>
        <div style={{ marginTop: '16px', height: '2px', width: '40px', background: 'var(--color-gold)', marginLeft: isRTL ? 'auto' : undefined }} />
      </div>

      {signals.length === 0 ? (
        <p style={{ color: 'var(--color-text-faint)', fontFamily: 'var(--font-body)' }}>{t('signals.noSignals')}</p>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1px', background: 'var(--color-line)' }}>
          {signals.map((signal, idx) => (
            <SignalCard key={signal.id} signal={signal} idx={idx} isRTL={isRTL} t={t} locale={locale} />
          ))}
        </div>
      )}
    </div>
  )
}

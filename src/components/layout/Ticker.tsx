'use client'

import dynamic from 'next/dynamic'

const TickerPulse = dynamic(
  () => import('@/components/d3/TickerPulse').then(m => m.TickerPulse),
  { ssr: false, loading: () => null },
)

interface TickerItem {
  label:     string
  value?:    string
  change?:   string
  direction: 'up' | 'down' | 'flat'
}

interface TickerProps {
  text?: string
}

const DEFAULT_ITEMS: TickerItem[] = [
  { label: 'XAUUSD', value: '2,341.50', change: '+0.84%',  direction: 'up'   },
  { label: 'EURUSD', value: '1.0821',   change: '-0.12%',  direction: 'down' },
  { label: 'GBPUSD', value: '1.2654',   change: '+0.31%',  direction: 'up'   },
  { label: 'USDJPY', value: '149.82',   change: '+0.22%',  direction: 'up'   },
  { label: 'USOIL',  value: '82.14',    change: '-0.56%',  direction: 'down' },
  { label: 'DXY',    value: '104.31',   change: '-0.18%',  direction: 'down' },
  { label: 'GOLD HITS RECORD',          change: undefined,  direction: 'flat' },
  { label: 'FED RATE HOLD',             change: undefined,  direction: 'flat' },
]

function parseTickerItems(text: string): TickerItem[] {
  return text
    .split('·')
    .map(s => s.trim())
    .filter(Boolean)
    .map(label => ({ label, direction: 'flat' as const }))
}

export function Ticker({ text }: TickerProps): React.JSX.Element {
  const items   = text ? parseTickerItems(text) : DEFAULT_ITEMS
  const doubled = [...items, ...items]

  return (
    <div
      style={{
        background:   'var(--color-void)',
        borderTop:    '1px solid var(--color-line)',
        borderBottom: '1px solid var(--color-line)',
        overflow:     'hidden',
        position:     'relative',
        paddingTop:    '8px',
        paddingBottom: '8px',
      }}
    >
      {/* D3 waveform background — z-index 0, behind text */}
      <TickerPulse />

      {/* Left fade mask */}
      <div
        aria-hidden="true"
        style={{
          position:      'absolute',
          top:           0,
          left:          0,
          bottom:        0,
          width:         '80px',
          background:    'linear-gradient(to right, var(--color-void), transparent)',
          zIndex:        2,
          pointerEvents: 'none',
        }}
      />
      {/* Right fade mask */}
      <div
        aria-hidden="true"
        style={{
          position:      'absolute',
          top:           0,
          right:         0,
          bottom:        0,
          width:         '80px',
          background:    'linear-gradient(to left, var(--color-void), transparent)',
          zIndex:        2,
          pointerEvents: 'none',
        }}
      />

      {/* Ticker content — z-index 1 above the pulse */}
      <div className="ticker-track" style={{ position: 'relative', zIndex: 1 }}>
        {doubled.map((item, i) => (
          <span key={i} className="flex items-center whitespace-nowrap">
            <span
              style={{
                fontFamily:    'var(--font-display)',
                fontSize:      'var(--fs-label)',
                fontWeight:    600,
                letterSpacing: '0.1em',
                color:         'var(--color-text-mid)',
                padding:       '0 16px',
              }}
            >
              {item.label}
            </span>

            {item.value && (
              <span
                style={{
                  fontFamily:   'var(--font-mono)',
                  fontSize:     'var(--fs-mono-sm)',
                  color:        'var(--color-text)',
                  paddingRight: '8px',
                }}
              >
                {item.value}
              </span>
            )}

            {item.change && (
              <span
                style={{
                  fontFamily:   'var(--font-mono)',
                  fontSize:     'var(--fs-mono-sm)',
                  paddingRight: '8px',
                  color: item.direction === 'up'
                    ? 'var(--color-gain)'
                    : item.direction === 'down'
                      ? 'var(--color-loss)'
                      : 'var(--color-neutral)',
                }}
              >
                {item.change}
              </span>
            )}

            <span
              aria-hidden="true"
              style={{
                color:       'var(--color-gold-border)',
                paddingLeft: '4px',
                fontSize:    '8px',
              }}
            >
              ◆
            </span>
          </span>
        ))}
      </div>
    </div>
  )
}

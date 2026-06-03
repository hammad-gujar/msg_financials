'use client'

interface TickerProps {
  text?: string
}

const DEFAULT_ITEMS = [
  'GOLD HITS NEW PEAK',
  'MARKET VOLATILITY INCREASES',
  'FOREX RATES UPDATE',
  'FED RATE DECISION AWAITS',
  'OIL UP 2%',
  'DOLLAR INDEX FALLS',
]

export function Ticker({ text }: TickerProps) {
  // Accept a custom string from DB or fall back to defaults
  const items = text
    ? text.split('·').map(s => s.trim()).filter(Boolean)
    : DEFAULT_ITEMS

  // Duplicate for seamless looping
  const doubled = [...items, ...items]

  return (
    <div className="w-full bg-gold overflow-hidden py-1.5">
      <div className="ticker-track">
        {doubled.map((item, i) => (
          <span key={i} className="flex items-center whitespace-nowrap">
            <span className="px-4 text-xs font-bold tracking-widest text-dark uppercase">
              {item}
            </span>
            <span className="text-dark/50 text-xs">◆</span>
          </span>
        ))}
      </div>
    </div>
  )
}

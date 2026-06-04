interface PriceDisplayProps {
  value:      number
  currency?:  string
  showSign?:  boolean
  className?: string
  size?:      'sm' | 'base' | 'lg' | 'data'
}

export function PriceDisplay({
  value,
  currency  = 'USD',
  showSign  = false,
  className = '',
  size      = 'base',
}: PriceDisplayProps): React.JSX.Element {
  const formatted = new Intl.NumberFormat('en-US', {
    style:                 'currency',
    currency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(Math.abs(value))

  const sign    = value > 0 ? '+' : value < 0 ? '-' : ''
  const display = showSign ? `${sign}${formatted}` : value < 0 ? `-${formatted}` : formatted

  const colorVar = value > 0
    ? 'var(--color-gain)'
    : value < 0
      ? 'var(--color-loss)'
      : 'var(--color-neutral)'

  const sizeMap = {
    sm:   'var(--fs-mono-sm)',
    base: 'var(--fs-mono)',
    lg:   '20px',
    data: 'var(--fs-data)',
  }

  return (
    <span
      className={className}
      style={{
        fontFamily: 'var(--font-mono)',
        fontSize:   sizeMap[size],
        fontWeight: size === 'data' ? 700 : 400,
        color:      colorVar,
      }}
    >
      {display}
    </span>
  )
}

interface ChangeDisplayProps {
  value:      number
  suffix?:    string
  className?: string
}

export function ChangeDisplay({
  value,
  suffix    = '%',
  className = '',
}: ChangeDisplayProps): React.JSX.Element {
  const sign   = value > 0 ? '+' : ''
  const color  = value > 0
    ? 'var(--color-gain)'
    : value < 0
      ? 'var(--color-loss)'
      : 'var(--color-neutral)'

  return (
    <span
      className={className}
      style={{
        fontFamily: 'var(--font-mono)',
        fontSize:   'var(--fs-mono-sm)',
        color,
      }}
    >
      {sign}{value.toFixed(2)}{suffix}
    </span>
  )
}

type StatusVariant =
  | 'active'
  | 'live'
  | 'pending'
  | 'closed'
  | 'settled'
  | 'cancelled'
  | 'win'
  | 'loss'
  | 'breakeven'
  | 'published'
  | 'draft'

interface StatusBadgeProps {
  status:     StatusVariant | string
  label?:     string
  className?: string
}

const STATUS_STYLES: Record<string, { color: string; bg: string; label: string }> = {
  active:     { color: 'var(--color-gain)',      bg: 'rgba(34,200,150,0.10)',    label: 'Active'     },
  live:       { color: 'var(--color-gain)',      bg: 'rgba(34,200,150,0.10)',    label: 'Live'       },
  win:        { color: 'var(--color-gain)',      bg: 'rgba(34,200,150,0.10)',    label: 'Win'        },
  published:  { color: 'var(--color-gain)',      bg: 'rgba(34,200,150,0.10)',    label: 'Published'  },
  pending:    { color: 'var(--color-gold)',      bg: 'var(--color-gold-dim)',    label: 'Pending'    },
  breakeven:  { color: 'var(--color-gold)',      bg: 'var(--color-gold-dim)',    label: 'Breakeven'  },
  draft:      { color: 'var(--color-gold)',      bg: 'var(--color-gold-dim)',    label: 'Draft'      },
  closed:     { color: 'var(--color-text-faint)', bg: 'var(--color-line)',       label: 'Closed'     },
  settled:    { color: 'var(--color-text-faint)', bg: 'var(--color-line)',       label: 'Settled'    },
  cancelled:  { color: 'var(--color-loss)',      bg: 'rgba(224,92,92,0.10)',    label: 'Cancelled'  },
  loss:       { color: 'var(--color-loss)',      bg: 'rgba(224,92,92,0.10)',    label: 'Loss'       },
}

export function StatusBadge({ status, label, className = '' }: StatusBadgeProps): React.JSX.Element {
  const key   = status.toLowerCase()
  const style = STATUS_STYLES[key] ?? {
    color: 'var(--color-text-mid)',
    bg:    'var(--color-line)',
    label: status.charAt(0).toUpperCase() + status.slice(1),
  }

  return (
    <span
      className={className}
      style={{
        display:       'inline-block',
        fontFamily:    'var(--font-display)',
        fontSize:      'var(--fs-label)',
        fontWeight:    500,
        letterSpacing: '0.1em',
        textTransform: 'uppercase',
        color:         style.color,
        background:    style.bg,
        padding:       '3px 10px',
        border:        `1px solid ${style.color}40`,
      }}
    >
      {label ?? style.label}
    </span>
  )
}

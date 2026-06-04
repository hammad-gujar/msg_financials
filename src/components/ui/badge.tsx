import { cn } from '@/lib/utils'

interface BadgeProps {
  children:   React.ReactNode
  variant?:   'gold' | 'gain' | 'loss' | 'neutral'
  className?: string
}

export function Badge({ children, variant = 'neutral', className }: BadgeProps) {
  const variants = {
    gold:    'bg-gold-dim text-gold border border-gold-border',
    gain:    'bg-[rgba(34,200,150,0.10)] text-gain border border-[rgba(34,200,150,0.2)]',
    loss:    'bg-[rgba(224,92,92,0.10)] text-loss border border-[rgba(224,92,92,0.2)]',
    neutral: 'bg-surface text-text-mid border border-line',
  }

  return (
    <span
      className={cn(
        'inline-flex items-center px-2.5 py-0.5 text-xs font-medium',
        'font-display tracking-widest uppercase',
        variants[variant],
        className
      )}
    >
      {children}
    </span>
  )
}

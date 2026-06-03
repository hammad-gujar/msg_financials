import { cn } from '@/lib/utils'

interface BadgeProps {
  children: React.ReactNode
  variant?: 'gold' | 'green' | 'red' | 'zinc' | 'blue'
  className?: string
}

export function Badge({ children, variant = 'zinc', className }: BadgeProps) {
  const variants = {
    gold:  'bg-gold/15 text-gold border border-gold/30',
    green: 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30',
    red:   'bg-red-500/15 text-red-400 border border-red-500/30',
    zinc:  'bg-zinc-700/40 text-zinc-300 border border-zinc-600/40',
    blue:  'bg-blue-500/15 text-blue-400 border border-blue-500/30',
  }

  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium',
        variants[variant],
        className
      )}
    >
      {children}
    </span>
  )
}

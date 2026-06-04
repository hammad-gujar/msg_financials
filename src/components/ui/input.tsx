import { cn } from '@/lib/utils'
import { forwardRef } from 'react'

export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {}

const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, type, ...props }, ref) => (
    <input
      type={type}
      ref={ref}
      className={cn(
        'w-full border border-line bg-panel px-4 py-3 text-text',
        'placeholder:text-text-faint',
        'focus:outline-none focus:border-gold-border',
        'disabled:opacity-50 disabled:cursor-not-allowed',
        'transition-colors duration-150',
        className
      )}
      style={{ fontFamily: 'var(--font-body)', fontSize: 'var(--fs-body)' }}
      {...props}
    />
  )
)
Input.displayName = 'Input'

export { Input }

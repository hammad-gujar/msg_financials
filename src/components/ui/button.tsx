import { cn } from '@/lib/utils'
import { cva, type VariantProps } from 'class-variance-authority'
import { forwardRef } from 'react'

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 font-semibold transition-all duration-200 focus:outline-none disabled:opacity-50 disabled:cursor-not-allowed',
  {
    variants: {
      variant: {
        primary:
          'bg-gold text-void border-2 border-gold hover:bg-gold-hi',
        outline:
          'border-2 border-gold text-gold hover:bg-gold-dim',
        ghost:
          'text-text-mid hover:text-gold',
        danger:
          'bg-loss text-void hover:opacity-90',
        'danger-outline':
          'border border-loss text-loss hover:bg-loss/10',
      },
      size: {
        sm:   'px-3 py-1.5 text-sm',
        md:   'px-5 py-2.5 text-sm',
        lg:   'px-7 py-3 text-base',
        icon: 'p-2',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size:    'md',
    },
  }
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => (
    <button
      ref={ref}
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  )
)
Button.displayName = 'Button'

export { Button, buttonVariants }

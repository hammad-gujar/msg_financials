import { cn } from '@/lib/utils'
import { cva, type VariantProps } from 'class-variance-authority'
import { forwardRef } from 'react'
import { Slot } from '@radix-ui/react-slot'

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-gold/50 disabled:opacity-50 disabled:cursor-not-allowed',
  {
    variants: {
      variant: {
        primary:
          'bg-gold text-dark hover:bg-gold-600 active:scale-95',
        outline:
          'border border-gold text-gold hover:bg-gold/10 active:scale-95',
        ghost:
          'text-zinc-300 hover:text-white hover:bg-white/5 active:scale-95',
        danger:
          'bg-red-600 text-white hover:bg-red-700 active:scale-95',
        'danger-outline':
          'border border-red-500 text-red-400 hover:bg-red-500/10 active:scale-95',
      },
      size: {
        sm:  'px-3 py-1.5 text-sm',
        md:  'px-5 py-2.5 text-sm',
        lg:  'px-7 py-3 text-base',
        icon:'p-2',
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
    VariantProps<typeof buttonVariants> {
  asChild?: boolean
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : 'button'
    return (
      <Comp
        ref={ref}
        className={cn(buttonVariants({ variant, size }), className)}
        {...props}
      />
    )
  }
)
Button.displayName = 'Button'

export { Button, buttonVariants }

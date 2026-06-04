import { cn } from '@/lib/utils'

interface AdminFormFieldProps {
  label:     string
  error?:    string
  required?: boolean
  hint?:     string
  children:  React.ReactNode
  className?: string
}

export function AdminFormField({
  label,
  error,
  required,
  hint,
  children,
  className,
}: AdminFormFieldProps): React.JSX.Element {
  return (
    <div className={cn('flex flex-col', className)}>
      <p
        className="label"
        style={{
          color:        'var(--color-text-faint)',
          marginBottom: '8px',
          display:      'flex',
          gap:          '4px',
          alignItems:   'center',
        }}
      >
        {label}
        {required && (
          <span style={{ color: 'var(--color-gold)' }}>*</span>
        )}
      </p>

      {children}

      {hint && !error && (
        <p
          style={{
            fontFamily: 'var(--font-body)',
            fontSize:   '12px',
            color:      'var(--color-text-faint)',
            marginTop:  '4px',
          }}
        >
          {hint}
        </p>
      )}
      {error && (
        <p
          style={{
            fontFamily: 'var(--font-body)',
            fontSize:   '13px',
            color:      'var(--color-loss)',
            marginTop:  '4px',
          }}
        >
          {error}
        </p>
      )}
    </div>
  )
}

interface AdminHeaderProps {
  title:    string
  eyebrow?: string
  action?:  React.ReactNode
}

export function AdminHeader({ title, eyebrow, action }: AdminHeaderProps): React.JSX.Element {
  return (
    <div
      style={{
        display:        'flex',
        alignItems:     'flex-start',
        justifyContent: 'space-between',
        marginBottom:   '32px',
        gap:            '16px',
      }}
    >
      <div>
        {eyebrow && (
          <p
            className="label"
            style={{ color: 'var(--color-text-faint)', marginBottom: '4px' }}
          >
            {eyebrow}
          </p>
        )}
        <h1
          style={{
            fontFamily:    'var(--font-display)',
            fontSize:      'var(--fs-h2)',
            fontWeight:    700,
            color:         'var(--color-text)',
            letterSpacing: '-0.01em',
            lineHeight:    1.1,
            margin:        0,
          }}
        >
          {title}
        </h1>
      </div>
      {action && <div style={{ flexShrink: 0 }}>{action}</div>}
    </div>
  )
}

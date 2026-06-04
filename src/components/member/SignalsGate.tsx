'use client'

import Link from 'next/link'
import { useTranslation } from '@/lib/i18n/TranslationContext'
import { Icon }           from '@/components/Icon'

interface SignalsGateProps {
  reason: 'disabled' | 'not_subscribed'
}

export function SignalsGate({ reason }: SignalsGateProps): React.JSX.Element {
  const { t, isRTL } = useTranslation()

  const iconName = reason === 'disabled' ? 'settings' : 'lock'
  const message  = reason === 'disabled'
    ? t('signals.disabled')
    : t('signals.gated')

  return (
    <div
      style={{
        display:        'flex',
        flexDirection:  'column',
        alignItems:     'center',
        justifyContent: 'center',
        minHeight:      '60vh',
        padding:        '24px',
        textAlign:      'center',
      }}
    >
      <div
        style={{
          maxWidth:       '420px',
          width:          '100%',
          background:     'var(--color-surface)',
          border:         '1px solid var(--color-line)',
          borderTop:      '2px solid var(--color-gold)',
          padding:        '48px 40px',
          display:        'flex',
          flexDirection:  'column',
          alignItems:     'center',
          gap:            '20px',
        }}
      >
        <div
          style={{
            width:          '56px',
            height:         '56px',
            border:         '1px solid var(--color-gold-border)',
            background:     'var(--color-gold-dim)',
            display:        'flex',
            alignItems:     'center',
            justifyContent: 'center',
          }}
        >
          <Icon name={iconName} size={24} className="text-gold" />
        </div>

        <h2
          style={{
            fontFamily:    'var(--font-display)',
            fontSize:      'var(--fs-h3)',
            fontWeight:    600,
            color:         'var(--color-text)',
            letterSpacing: '-0.01em',
          }}
          className={isRTL ? 'font-urdu' : ''}
        >
          {t('signals.pageTitle')}
        </h2>

        <p
          style={{
            fontSize:   'var(--fs-body-sm)',
            color:      'var(--color-text-mid)',
            lineHeight: 1.7,
          }}
          className={isRTL ? 'font-urdu' : ''}
        >
          {message}
        </p>

        {reason === 'not_subscribed' && (
          <Link href="/subscribe" className="btn-primary">
            <span>{t('dashboard.subscribePrompt')}</span>
          </Link>
        )}
      </div>
    </div>
  )
}

'use client'

import Link  from 'next/link'
import Image from 'next/image'
import { useTranslation } from '@/lib/i18n/TranslationContext'
import { Icon }           from '@/components/Icon'

const SOCIAL_LINKS = [
  { name: 'youtube',   icon: 'youtube',   href: '#' },
  { name: 'facebook',  icon: 'facebook',  href: '#' },
  { name: 'instagram', icon: 'instagram', href: '#' },
  { name: 'twitter',   icon: 'twitter',   href: '#' },
]

export function Footer(): React.JSX.Element {
  const { t } = useTranslation()

  return (
    <footer
      style={{
        background:  'var(--color-void)',
        borderTop:   '1px solid var(--color-line-hi)',
      }}
    >
      <div className="mx-auto max-w-7xl px-4 py-16 md:px-8">
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-4">

          {/* Brand column */}
          <div className="space-y-4">
            <Link href="/" aria-label="MSG Financials">
              <Image
                src="/logo.png"
                alt="MSG Financials — Trading Signals &amp; Financial Education"
                width={120}
                height={32}
                style={{ height: 'auto' }}
              />
            </Link>
            <p
              style={{
                fontSize:   'var(--fs-body-sm)',
                color:      'var(--color-text-faint)',
                lineHeight: 1.7,
                maxWidth:   '220px',
              }}
            >
              {t('footer.tagline')}
            </p>

            {/* Social — typeset initials in bordered squares */}
            <div style={{ display: 'flex', gap: '8px', paddingTop: '8px' }}>
              {SOCIAL_LINKS.map(s => (
                <a
                  key={s.name}
                  href={s.href}
                  aria-label={s.name}
                  style={{
                    width:          '36px',
                    height:         '36px',
                    display:        'flex',
                    alignItems:     'center',
                    justifyContent: 'center',
                    border:         '1px solid var(--color-line-hi)',
                    color:          'var(--color-text-faint)',
                    transition:     'color 200ms ease, border-color 200ms ease',
                  }}
                  onMouseEnter={e => {
                    const el = e.currentTarget as HTMLElement
                    el.style.color = 'var(--color-gold)'
                    el.style.borderColor = 'var(--color-gold-border)'
                  }}
                  onMouseLeave={e => {
                    const el = e.currentTarget as HTMLElement
                    el.style.color = 'var(--color-text-faint)'
                    el.style.borderColor = 'var(--color-line-hi)'
                  }}
                >
                  <Icon name={s.icon} size={16} hoverable />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <p
              className="label"
              style={{ color: 'var(--color-text-mid)', marginBottom: '16px' }}
            >
              {t('footer.quickLinks')}
            </p>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {[
                [t('nav.home'),      '/'],
                [t('nav.blog'),      '/blog'],
                [t('nav.courses'),   '/courses'],
                [t('nav.signals'),   '/signals'],
                [t('nav.subscribe'), '/subscribe'],
              ].map(([label, href]) => (
                <li key={href}>
                  <Link
                    href={href}
                    style={{
                      fontSize:   'var(--fs-body-sm)',
                      color:      'var(--color-text-faint)',
                      transition: 'color 150ms ease',
                    }}
                    onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = 'var(--color-gold)' }}
                    onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = 'var(--color-text-faint)' }}
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p
              className="label"
              style={{ color: 'var(--color-text-mid)', marginBottom: '16px' }}
            >
              {t('footer.contactInfo')}
            </p>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {[
                { icon: 'phone',   text: '+92-XXX-XXXXXXX' },
                { icon: 'mail',    text: 'info@msgfinancials.com' },
                { icon: 'map-pin', text: t('footer.address') },
              ].map(item => (
                <li
                  key={item.icon}
                  style={{
                    display:    'flex',
                    alignItems: 'flex-start',
                    gap:        '10px',
                    color:      'var(--color-text-faint)',
                    fontSize:   'var(--fs-body-sm)',
                  }}
                >
                  <Icon name={item.icon} size={14} className="" />
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--fs-mono-sm)' }}>
                    {item.text}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Risk Warning */}
          <div>
            <p
              className="label"
              style={{ color: 'var(--color-gold)', marginBottom: '16px' }}
            >
              {t('footer.riskWarning')}
            </p>
            <p
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize:   'var(--fs-mono-sm)',
                color:      'var(--color-text-faint)',
                lineHeight: 1.8,
              }}
            >
              {t('footer.riskText')}
            </p>
          </div>

        </div>

        {/* Bottom bar */}
        <div
          style={{
            marginTop:      '48px',
            paddingTop:     '24px',
            borderTop:      '1px solid var(--color-line)',
            display:        'flex',
            alignItems:     'center',
            justifyContent: 'center',
          }}
        >
          <p
            className="label"
            style={{ color: 'var(--color-text-faint)' }}
          >
            {t('footer.copyright')}
          </p>
        </div>
      </div>
    </footer>
  )
}

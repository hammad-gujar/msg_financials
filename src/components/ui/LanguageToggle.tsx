'use client'

import { useTranslation } from '@/lib/i18n/TranslationContext'
import { cn } from '@/lib/utils'

export function LanguageToggle({ className }: { className?: string }) {
  const { locale, setLocale } = useTranslation()

  return (
    <button
      onClick={() => setLocale(locale === 'en' ? 'ur' : 'en')}
      className={cn(
        'flex items-center gap-1 border border-line px-3 py-1',
        'transition-all duration-150',
        className
      )}
      style={{
        fontFamily:    'var(--font-display)',
        fontSize:      '11px',
        fontWeight:    600,
        letterSpacing: '0.06em',
        color:         'var(--color-text-mid)',
        cursor:        'pointer',
        background:    'transparent',
      }}
      onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = 'var(--color-gold-border)' }}
      onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = 'var(--color-line)' }}
      aria-label="Toggle language"
    >
      <span style={{ color: locale === 'en' ? 'var(--color-gold)' : 'var(--color-text-faint)' }}>EN</span>
      <span style={{ color: 'var(--color-line-hi)' }}>/</span>
      <span style={{ color: locale === 'ur' ? 'var(--color-gold)' : 'var(--color-text-faint)' }}>اردو</span>
    </button>
  )
}

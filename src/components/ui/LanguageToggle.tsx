'use client'

import { useTranslation } from '@/lib/i18n/TranslationContext'
import { cn } from '@/lib/utils'

export function LanguageToggle({ className }: { className?: string }) {
  const { locale, setLocale } = useTranslation()

  return (
    <button
      onClick={() => setLocale(locale === 'en' ? 'ur' : 'en')}
      className={cn(
        'flex items-center gap-1 rounded-full border border-dark-200 px-3 py-1',
        'text-xs font-semibold text-zinc-300 hover:text-white hover:border-gold/50',
        'transition-all duration-150',
        className
      )}
      aria-label="Toggle language"
    >
      <span className={locale === 'en' ? 'text-gold' : 'text-zinc-500'}>EN</span>
      <span className="text-zinc-600">/</span>
      <span className={locale === 'ur' ? 'text-gold' : 'text-zinc-500'}>اردو</span>
    </button>
  )
}

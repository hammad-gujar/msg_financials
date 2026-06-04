'use client'

import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  type ReactNode,
} from 'react'
import translations from '@/locales/translations.json'

export type Locale = 'en' | 'ur'

interface TranslationContextType {
  locale: Locale
  setLocale: (locale: Locale) => void
  t: (key: string) => string
  isRTL: boolean
}

const TranslationContext = createContext<TranslationContextType | null>(null)

export function TranslationProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>('en')

  useEffect(() => {
    const saved = localStorage.getItem('locale') as Locale
    if (saved === 'en' || saved === 'ur') {
      setLocaleState(saved)
    }
  }, [])

  useEffect(() => {
    document.documentElement.dir  = locale === 'ur' ? 'rtl' : 'ltr'
    document.documentElement.lang = locale
    if (locale === 'ur') {
      document.body.classList.add('font-urdu')
      document.body.classList.remove('font-sans')
    } else {
      document.body.classList.add('font-sans')
      document.body.classList.remove('font-urdu')
    }
  }, [locale])

  function setLocale(newLocale: Locale) {
    setLocaleState(newLocale)
    localStorage.setItem('locale', newLocale)
  }

  // Resolves dot-notation keys like "nav.home" or "services.courses.title"
  const t = useCallback(
    (key: string): string => {
      const parts = key.split('.')
      let node: Record<string, unknown> = translations as Record<string, unknown>
      for (const part of parts) {
        const next = node?.[part]
        if (next === undefined) return key
        node = next as Record<string, unknown>
      }
      if (typeof node === 'object' && node !== null) {
        return (node as Record<string, string>)[locale] ?? (node as Record<string, string>)['en'] ?? key
      }
      return typeof node === 'string' ? node : key
    },
    [locale]
  )

  return (
    <TranslationContext.Provider
      value={{ locale, setLocale, t, isRTL: locale === 'ur' }}
    >
      {children}
    </TranslationContext.Provider>
  )
}

export function useTranslation() {
  const ctx = useContext(TranslationContext)
  if (!ctx) throw new Error('useTranslation must be inside <TranslationProvider>')
  return ctx
}

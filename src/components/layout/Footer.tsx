'use client'

import Link from 'next/link'
import Image from 'next/image'
import { Youtube, Facebook, Instagram, Twitter } from 'lucide-react'
import { useTranslation } from '@/lib/i18n/TranslationContext'

export function Footer() {
  const { t } = useTranslation()

  return (
    <footer className="border-t border-dark-200 bg-dark-50">
      <div className="mx-auto max-w-7xl px-4 py-12 md:px-8">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">

          {/* Brand */}
          <div className="space-y-3">
            <Link href="/" className="flex items-center gap-2">
              <Image src="/logo.svg" alt="MSG Financials" width={36} height={36} />
              <span className="font-bold text-white text-sm">MSG Financials</span>
            </Link>
            <p className="text-xs text-zinc-400">{t('footer.tagline')}</p>
            <div className="flex items-center gap-3 pt-1">
              <a href="#" aria-label="YouTube"   className="text-zinc-400 hover:text-gold transition-colors"><Youtube size={18} /></a>
              <a href="#" aria-label="Facebook"  className="text-zinc-400 hover:text-gold transition-colors"><Facebook size={18} /></a>
              <a href="#" aria-label="Instagram" className="text-zinc-400 hover:text-gold transition-colors"><Instagram size={18} /></a>
              <a href="#" aria-label="Twitter"   className="text-zinc-400 hover:text-gold transition-colors"><Twitter size={18} /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-4 text-sm font-semibold text-white">{t('footer.quickLinks')}</h3>
            <ul className="space-y-2 text-sm text-zinc-400">
              {[
                [t('nav.home'),    '/'],
                [t('nav.blog'),    '/blog'],
                [t('nav.courses'), '/courses'],
                [t('nav.signals'), '/signals'],
                [t('nav.login'),   '/login'],
              ].map(([label, href]) => (
                <li key={href}>
                  <Link href={href} className="hover:text-gold transition-colors">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-4 text-sm font-semibold text-white">{t('footer.contactInfo')}</h3>
            <ul className="space-y-2 text-sm text-zinc-400">
              <li>📞 +92-XXX-XXXXXXX</li>
              <li>✉️ info@msgfinancials.com</li>
              <li>📍 {t('footer.address')}</li>
            </ul>
          </div>

          {/* Risk Warning */}
          <div>
            <h3 className="mb-4 text-sm font-semibold text-amber-400">{t('footer.riskWarning')}</h3>
            <p className="text-xs leading-relaxed text-zinc-500">
              {t('footer.riskText')}
            </p>
          </div>
        </div>

        <div className="mt-10 border-t border-dark-200 pt-6 text-center text-xs text-zinc-600">
          {t('footer.copyright')}
        </div>
      </div>
    </footer>
  )
}

'use client'

import Link from 'next/link'
import { BookOpen, TrendingUp, Copy, BarChart2 } from 'lucide-react'
import { useTranslation } from '@/lib/i18n/TranslationContext'
import { Button } from '@/components/ui/button'

const SERVICES = [
  {
    icon:       BookOpen,
    titleKey:   'services.courses.title',
    descKey:    'services.courses.desc',
    ctaKey:     'services.courses.cta',
    href:       '/courses',
    iconColor:  'text-blue-400',
    iconBg:     'bg-blue-400/10',
  },
  {
    icon:       TrendingUp,
    titleKey:   'services.signals.title',
    descKey:    'services.signals.desc',
    ctaKey:     'services.signals.cta',
    href:       '/signals',
    iconColor:  'text-gold',
    iconBg:     'bg-gold/10',
  },
  {
    icon:       Copy,
    titleKey:   'services.copyTrading.title',
    descKey:    'services.copyTrading.desc',
    ctaKey:     'services.copyTrading.cta',
    href:       '/dashboard',
    iconColor:  'text-emerald-400',
    iconBg:     'bg-emerald-400/10',
  },
  {
    icon:       BarChart2,
    titleKey:   'services.liveTools.title',
    descKey:    'services.liveTools.desc',
    ctaKey:     'services.liveTools.cta',
    href:       '/#live-market',
    iconColor:  'text-purple-400',
    iconBg:     'bg-purple-400/10',
  },
]

export function Services() {
  const { t, isRTL } = useTranslation()

  return (
    <section className="bg-dark-50 py-20">
      <div className="mx-auto max-w-7xl px-4 md:px-8">

        {/* Section header */}
        <div className={`mb-12 ${isRTL ? 'text-right' : 'text-center'}`}>
          <h2 className="text-3xl font-extrabold text-white md:text-4xl">
            {t('services.sectionTitle')}
          </h2>
          <div className={`mt-3 h-1 w-16 rounded-full bg-gold ${isRTL ? 'mr-0' : 'mx-auto'}`} />
        </div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map(svc => {
            const Icon = svc.icon
            return (
              <div
                key={svc.titleKey}
                className="card group flex flex-col gap-4 p-6 hover:border-gold/30 transition-colors duration-200"
              >
                <div className={`inline-flex h-12 w-12 items-center justify-center rounded-xl ${svc.iconBg}`}>
                  <Icon className={`h-6 w-6 ${svc.iconColor}`} />
                </div>

                <div className={`flex-1 ${isRTL ? 'text-right' : ''}`}>
                  <h3 className="font-bold text-white">{t(svc.titleKey)}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-zinc-400">
                    {t(svc.descKey)}
                  </p>
                </div>

                <Button
                  variant="outline"
                  size="sm"
                  asChild
                  className="mt-auto self-start group-hover:bg-gold/10"
                >
                  <Link href={svc.href}>{t(svc.ctaKey)}</Link>
                </Button>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

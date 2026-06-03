'use client'

import Link from 'next/link'
import Image from 'next/image'
import { useTranslation } from '@/lib/i18n/TranslationContext'
import { Button } from '@/components/ui/button'

interface HeroProps {
  mentorImageUrl?: string | null
}

export function Hero({ mentorImageUrl }: HeroProps) {
  const { t, isRTL } = useTranslation()

  return (
    <section className="relative min-h-[85vh] overflow-hidden bg-dark flex items-center">
      {/* Background grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            'linear-gradient(#ffffff 1px,transparent 1px),linear-gradient(90deg,#ffffff 1px,transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />

      {/* Radial glow — gold, bottom left */}
      <div className="pointer-events-none absolute -bottom-40 -left-40 h-[600px] w-[600px] rounded-full bg-gold/10 blur-[120px]" />
      {/* Radial glow — subtle blue, top right */}
      <div className="pointer-events-none absolute -right-40 -top-40 h-[500px] w-[500px] rounded-full bg-blue-900/20 blur-[120px]" />

      <div className="relative mx-auto w-full max-w-7xl px-4 py-20 md:px-8">
        <div className={`flex flex-col gap-12 lg:flex-row lg:items-center ${isRTL ? 'lg:flex-row-reverse' : ''}`}>

          {/* Text block */}
          <div className="flex-1 space-y-6">
            {/* Label pill */}
            <span className="inline-flex items-center gap-2 rounded-full border border-gold/30 bg-gold/10 px-4 py-1.5 text-xs font-semibold text-gold">
              🏆 {isRTL ? 'منڈی بہاؤالدین کا نمبر ۱ ٹریڈنگ پلیٹ فارم' : "Mandi Bahauddin's #1 Trading Platform"}
            </span>

            {/* Headline */}
            <h1
              className={`text-4xl font-extrabold leading-tight text-white md:text-5xl lg:text-6xl ${isRTL ? 'font-urdu text-right' : ''}`}
            >
              {t('hero.headline').split(' ').map((word, i) =>
                word.toLowerCase().includes('trade') || word.toLowerCase().includes('پیڈیا') ? (
                  <span key={i} className="text-gold">
                    {word}{' '}
                  </span>
                ) : (
                  <span key={i}>{word} </span>
                )
              )}
            </h1>

            {/* Subtext */}
            <p
              className={`max-w-lg text-base leading-relaxed text-zinc-400 md:text-lg ${isRTL ? 'font-urdu text-right' : ''}`}
            >
              {t('hero.subtext')}
            </p>

            {/* CTAs */}
            <div className={`flex flex-wrap gap-4 ${isRTL ? 'flex-row-reverse' : ''}`}>
              <Button size="lg" asChild>
                <Link href="/courses">{t('hero.ctaPrimary')}</Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="/blog">{t('hero.ctaSecondary')}</Link>
              </Button>
            </div>

            {/* Quick stats */}
            <div className={`flex gap-8 pt-4 ${isRTL ? 'flex-row-reverse' : ''}`}>
              {[
                { value: '500+', label: isRTL ? 'طلباء' : 'Students' },
                { value: '5yrs', label: isRTL ? 'تجربہ' : 'Experience' },
                { value: '95%', label: isRTL ? 'کامیابی' : 'Accuracy' },
              ].map(stat => (
                <div key={stat.label} className={isRTL ? 'text-right' : ''}>
                  <div className="text-2xl font-extrabold text-gold">{stat.value}</div>
                  <div className="text-xs text-zinc-500">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Mentor / hero image */}
          <div className="flex flex-1 items-end justify-center lg:justify-end">
            <div className="relative">
              {/* Gold ring */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-gold/30 to-transparent blur-2xl" />
              {mentorImageUrl ? (
                <Image
                  src={mentorImageUrl}
                  alt="Muhammad Saad — Mentor"
                  width={420}
                  height={520}
                  className="relative z-10 rounded-2xl object-cover shadow-2xl"
                  priority
                />
              ) : (
                /* Placeholder card when no mentor image is set */
                <div className="relative z-10 flex h-80 w-64 flex-col items-center justify-center rounded-2xl border border-dark-200 bg-dark-50 shadow-2xl md:h-96 md:w-80">
                  <div className="mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-gold/20">
                    <span className="text-4xl">👤</span>
                  </div>
                  <p className="text-sm font-semibold text-white">{t('mentor.name')}</p>
                  <p className="mt-1 text-xs text-zinc-400">Head Trader & Mentor</p>
                  {/* Chart decoration */}
                  <div className="mt-6 flex w-full items-end justify-center gap-1 px-8 opacity-30">
                    {[40, 65, 45, 80, 55, 90, 70, 85, 60, 95].map((h, i) => (
                      <div
                        key={i}
                        className="w-3 rounded-t bg-gold"
                        style={{ height: `${h * 0.6}px` }}
                      />
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

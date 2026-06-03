'use client'

import Image from 'next/image'
import { useTranslation } from '@/lib/i18n/TranslationContext'

interface MentorSectionProps {
  imageUrl?: string | null
}

export function MentorSection({ imageUrl }: MentorSectionProps) {
  const { t, isRTL } = useTranslation()

  return (
    <section className="bg-dark py-20">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <div className={`flex flex-col items-center gap-10 lg:flex-row ${isRTL ? 'lg:flex-row-reverse' : ''}`}>

          {/* Photo */}
          <div className="relative flex-shrink-0">
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-gold/20 to-transparent blur-2xl" />
            {imageUrl ? (
              <Image
                src={imageUrl}
                alt={t('mentor.name')}
                width={320}
                height={380}
                className="relative z-10 rounded-2xl object-cover shadow-2xl"
              />
            ) : (
              <div className="relative z-10 flex h-64 w-52 items-center justify-center rounded-2xl border border-dark-200 bg-dark-50 shadow-2xl md:h-80 md:w-64">
                <span className="text-8xl opacity-20">👤</span>
              </div>
            )}
          </div>

          {/* Text */}
          <div className={`flex-1 space-y-4 ${isRTL ? 'text-right' : ''}`}>
            <p className="text-sm font-semibold uppercase tracking-widest text-gold">
              {t('mentor.sectionTitle')}
            </p>
            <h2 className="text-4xl font-extrabold text-white">
              {t('mentor.name')}
            </h2>
            <div className="h-1 w-16 rounded-full bg-gold" />
            <p
              className={`max-w-xl text-base leading-loose text-zinc-400 ${
                isRTL ? 'font-urdu' : ''
              }`}
            >
              {t('mentor.bio')}
            </p>

            {/* Credentials */}
            <div className={`flex flex-wrap gap-4 pt-2 ${isRTL ? 'flex-row-reverse' : ''}`}>
              {[
                { icon: '📈', label: isRTL ? '۵ سال ٹریڈنگ' : '5 Years Trading' },
                { icon: '🎓', label: isRTL ? 'مصدقہ تجزیہ کار' : 'Certified Analyst' },
                { icon: '🏆', label: isRTL ? 'گولڈ اسپیشلسٹ' : 'Gold Specialist' },
              ].map(cred => (
                <div
                  key={cred.label}
                  className="flex items-center gap-2 rounded-full border border-dark-200 bg-dark-50 px-4 py-2 text-sm text-zinc-300"
                >
                  <span>{cred.icon}</span>
                  <span>{cred.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

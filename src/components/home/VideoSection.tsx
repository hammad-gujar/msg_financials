'use client'

import { useTranslation } from '@/lib/i18n/TranslationContext'

interface VideoSectionProps {
  youtubeId?: string | null
}

export function VideoSection({ youtubeId }: VideoSectionProps) {
  const { t, isRTL } = useTranslation()

  // Don't render section if no video is configured
  if (!youtubeId) return null

  return (
    <section className="bg-dark py-16">
      <div className="mx-auto max-w-3xl px-4 md:px-8">
        <div className={`mb-6 ${isRTL ? 'text-right' : 'text-center'}`}>
          <h2 className="text-2xl font-extrabold text-white">{t('video.sectionTitle')}</h2>
          <div className={`mt-3 h-1 w-16 rounded-full bg-gold ${isRTL ? 'mr-0' : 'mx-auto'}`} />
        </div>

        <div className="overflow-hidden rounded-2xl border border-dark-200 shadow-2xl">
          <div className="relative w-full" style={{ paddingBottom: '56.25%' }}>
            <iframe
              src={`https://www.youtube.com/embed/${youtubeId}?rel=0&modestbranding=1`}
              title={t('video.sectionTitle')}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="absolute inset-0 h-full w-full border-0"
            />
          </div>
        </div>
      </div>
    </section>
  )
}

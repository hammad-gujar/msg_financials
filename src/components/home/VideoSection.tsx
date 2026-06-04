'use client'

import { motion, useInView } from 'framer-motion'
import { useRef }            from 'react'
import { useTranslation }    from '@/lib/i18n/TranslationContext'
import { TradingFrame }      from '@/components/TradingFrame'
import { FADE_UP }           from '@/constants/animation'

interface VideoSectionProps {
  youtubeId?: string | null
}

export function VideoSection({ youtubeId }: VideoSectionProps): React.JSX.Element | null {
  const { t, isRTL } = useTranslation()
  const ref           = useRef<HTMLDivElement>(null)
  const inView        = useInView(ref, { once: true, margin: '-80px' })

  if (!youtubeId) return null

  return (
    <section
      style={{ background: 'var(--color-surface)', paddingTop: 'clamp(48px, 8vh, 96px)', paddingBottom: 'clamp(48px, 8vh, 96px)' }}
    >
      <div className="mx-auto max-w-4xl px-4 md:px-8">
        <motion.div
          ref={ref}
          variants={FADE_UP}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          style={{ marginBottom: '32px' }}
          className={isRTL ? 'text-right' : ''}
        >
          <span className="label" style={{ color: 'var(--color-gold)' }}>
            Watch & Learn
          </span>
          <h2
            style={{
              fontFamily:    'var(--font-display)',
              fontSize:      'var(--fs-h2)',
              fontWeight:    600,
              color:         'var(--color-text)',
              marginTop:     '12px',
              letterSpacing: '-0.01em',
            }}
          >
            {t('video.sectionTitle')}
          </h2>
        </motion.div>

        {/* YouTube iframe — via TradingFrame (replaces raw <iframe>) */}
        <motion.div
          variants={FADE_UP}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
        >
          <TradingFrame
            src={`https://www.youtube.com/embed/${youtubeId}?rel=0&modestbranding=1`}
            title={t('video.sectionTitle')}
            aspectRatio="16/9"
            minHeight={360}
            lazy
          />
        </motion.div>
      </div>
    </section>
  )
}

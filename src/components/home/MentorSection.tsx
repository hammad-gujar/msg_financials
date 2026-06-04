'use client'

import Image from 'next/image'
import { useRef }     from 'react'
import { motion, useInView } from 'framer-motion'
import { useTranslation }    from '@/lib/i18n/TranslationContext'
import { Icon }              from '@/components/Icon'
import { FADE_UP }           from '@/constants/animation'

interface MentorSectionProps {
  imageUrl?: string | null
}

const CREDENTIALS = [
  { icon: 'trending-up', labelEn: '5 Years Trading',   labelUr: '۵ سال ٹریڈنگ'     },
  { icon: 'award',       labelEn: 'Certified Analyst',  labelUr: 'مصدقہ تجزیہ کار'   },
  { icon: 'candlestick', labelEn: 'Gold Specialist',    labelUr: 'گولڈ اسپیشلسٹ'     },
]

export function MentorSection({ imageUrl }: MentorSectionProps): React.JSX.Element {
  const { t, isRTL } = useTranslation()
  const ref   = useRef<HTMLElement>(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section
      ref={ref}
      style={{ background: 'var(--color-surface)', paddingTop: 'clamp(48px, 8vh, 96px)', paddingBottom: 'clamp(48px, 8vh, 96px)' }}
    >
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <div
          className={`flex flex-col items-start gap-12 lg:flex-row ${isRTL ? 'lg:flex-row-reverse' : ''}`}
        >

          {/* Photo */}
          <motion.div
            variants={FADE_UP}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
            style={{ flexShrink: 0 }}
          >
            {imageUrl ? (
              <div style={{ position: 'relative' }}>
                {/* Gold top accent */}
                <div
                  style={{
                    position:   'absolute',
                    top:        0,
                    left:       0,
                    right:      0,
                    height:     2,
                    background: 'var(--color-gold)',
                    zIndex:     1,
                  }}
                />
                <Image
                  src={imageUrl}
                  alt={t('mentor.name')}
                  width={320}
                  height={400}
                  style={{
                    display:   'block',
                    objectFit: 'cover',
                    border:    '1px solid var(--color-line)',
                    maxWidth:  '100%',
                  }}
                />
              </div>
            ) : (
              <div
                style={{
                  position:  'relative',
                  width:     '280px',
                  height:    '360px',
                  border:    '1px solid var(--color-line)',
                  borderTop: '2px solid var(--color-gold)',
                  overflow:  'hidden',
                }}
              >
                <Image
                  src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=560&q=75&auto=format&fit=crop"
                  alt="Professional trading workspace"
                  fill
                  sizes="280px"
                  style={{ objectFit: 'cover', opacity: 0.35 }}
                />
                {/* Dark overlay gradient */}
                <div
                  style={{
                    position:   'absolute',
                    inset:      0,
                    background: 'linear-gradient(to top, var(--color-void) 20%, transparent 80%)',
                  }}
                />
                {/* Centred name badge */}
                <div
                  style={{
                    position:       'absolute',
                    inset:          0,
                    display:        'flex',
                    flexDirection:  'column',
                    alignItems:     'center',
                    justifyContent: 'center',
                    gap:            '12px',
                  }}
                >
                  <div
                    style={{
                      width:           68,
                      height:          68,
                      border:          '2px solid var(--color-gold-border)',
                      background:      'var(--color-gold-dim)',
                      display:         'flex',
                      alignItems:      'center',
                      justifyContent:  'center',
                    }}
                  >
                    <Icon name="users" size={28} className="" />
                  </div>
                  <p
                    style={{
                      fontFamily:    'var(--font-display)',
                      fontSize:      '18px',
                      fontWeight:    600,
                      color:         'var(--color-text)',
                      letterSpacing: '0.04em',
                    }}
                  >
                    {t('mentor.name')}
                  </p>
                </div>
              </div>
            )}
          </motion.div>

          {/* Text */}
          <motion.div
            variants={FADE_UP}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
            style={{ flex: 1 }}
            className={`space-y-6 ${isRTL ? 'text-right' : ''}`}
          >
            <span className="label" style={{ color: 'var(--color-gold)' }}>
              {t('mentor.sectionTitle')}
            </span>
            <h2
              style={{
                fontFamily:    'var(--font-display)',
                fontSize:      'var(--fs-h1)',
                fontWeight:    700,
                color:         'var(--color-text)',
                marginTop:     '12px',
                letterSpacing: '-0.01em',
              }}
            >
              {t('mentor.name')}
            </h2>

            <div style={{ height: '1px', width: '64px', background: 'var(--color-gold)' }} />

            <p
              style={{
                fontSize:   'var(--fs-body-lg)',
                color:      'var(--color-text-mid)',
                lineHeight: 1.75,
                maxWidth:   '560px',
              }}
              className={isRTL ? 'font-urdu' : ''}
            >
              {t('mentor.bio')}
            </p>

            {/* Credential tags */}
            <div className={`flex flex-wrap gap-3 pt-2 ${isRTL ? 'flex-row-reverse' : ''}`}>
              {CREDENTIALS.map(cred => (
                <div
                  key={cred.labelEn}
                  style={{
                    display:    'flex',
                    alignItems: 'center',
                    gap:        '8px',
                    border:     '1px solid var(--color-gold-border)',
                    padding:    '8px 16px',
                    background: 'var(--color-gold-dim)',
                  }}
                >
                  <Icon
                    name={cred.icon}
                    size={14}
                    className=""
                  />
                  <span
                    className="label"
                    style={{ color: 'var(--color-text-mid)', letterSpacing: '0.08em' }}
                  >
                    {isRTL ? cred.labelUr : cred.labelEn}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  )
}

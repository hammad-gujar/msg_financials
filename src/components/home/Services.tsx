'use client'

import Link          from 'next/link'
import Image         from 'next/image'
import { motion, useInView } from 'framer-motion'
import { useRef }    from 'react'
import { useTranslation }    from '@/lib/i18n/TranslationContext'
import { Icon }              from '@/components/Icon'
import { STAGGER_CONTAINER, STAGGER_ITEM } from '@/constants/animation'

interface Service {
  num:      string
  icon:     string
  titleKey: string
  descKey:  string
  ctaKey:   string
  href:     string
  image:    string   // Unsplash photo URL
  imageAlt: string
}

const SERVICES: Service[] = [
  {
    num:      '01',
    icon:     'book-open',
    titleKey: 'services.courses.title',
    descKey:  'services.courses.desc',
    ctaKey:   'services.courses.cta',
    href:     '/courses',
    image:    'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=400&q=75&auto=format&fit=crop',
    imageAlt: 'Trading education — charts and analysis on screen',
  },
  {
    num:      '02',
    icon:     'trending-up',
    titleKey: 'services.signals.title',
    descKey:  'services.signals.desc',
    ctaKey:   'services.signals.cta',
    href:     '/signals',
    image:    'https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?w=400&q=75&auto=format&fit=crop',
    imageAlt: 'Daily trading signals — gold and forex price chart',
  },
  {
    num:      '03',
    icon:     'bar-chart',
    titleKey: 'services.copyTrading.title',
    descKey:  'services.copyTrading.desc',
    ctaKey:   'services.copyTrading.cta',
    href:     '/dashboard',
    image:    'https://images.unsplash.com/photo-1559526324-4b87b5e36e44?w=400&q=75&auto=format&fit=crop',
    imageAlt: 'Copy trading — automated trading terminal',
  },
  {
    num:      '04',
    icon:     'candlestick',
    titleKey: 'services.liveTools.title',
    descKey:  'services.liveTools.desc',
    ctaKey:   'services.liveTools.cta',
    href:     '/#live-market',
    image:    'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&q=75&auto=format&fit=crop',
    imageAlt: 'Live market tools — real-time financial data',
  },
]

export function Services(): React.JSX.Element {
  const { t, isRTL } = useTranslation()
  const ref           = useRef<HTMLDivElement>(null)
  const inView        = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section
      style={{ background: 'var(--color-base)', paddingTop: 'clamp(48px, 8vh, 96px)', paddingBottom: 'clamp(48px, 8vh, 96px)' }}
    >
      <div className="mx-auto max-w-7xl px-4 md:px-8">

        {/* Section header */}
        <div
          ref={ref}
          style={{ marginBottom: '64px' }}
          className={isRTL ? 'text-right' : ''}
        >
          <span className="label" style={{ color: 'var(--color-gold)' }}>
            What We Offer
          </span>
          <h2
            style={{
              fontSize:      'var(--fs-h1)',
              fontFamily:    'var(--font-display)',
              fontWeight:    700,
              color:         'var(--color-text)',
              marginTop:     '12px',
              letterSpacing: '-0.01em',
            }}
          >
            {t('services.sectionTitle')}
          </h2>
          <div style={{ marginTop: '20px', height: '1px', width: '64px', background: 'var(--color-gold)' }} />
        </div>

        {/* Services — large numbered list */}
        <motion.div
          variants={STAGGER_CONTAINER}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          style={{ borderTop: '1px solid var(--color-line)' }}
        >
          {SERVICES.map((svc) => (
            <motion.div
              key={svc.num}
              variants={STAGGER_ITEM}
              style={{
                borderBottom: '1px solid var(--color-line)',
                padding:      '32px 0',
                display:      'grid',
                gridTemplateColumns: '80px 1fr 120px auto',
                alignItems:   'center',
                gap:          '32px',
              }}
              className="services-row"
              whileHover={{ backgroundColor: 'rgba(186,143,52,0.03)' }}
              transition={{ duration: 0.2 }}
            >
              {/* Number + icon */}
              <div style={{ position: 'relative' }}>
                <span
                  aria-hidden="true"
                  style={{
                    fontFamily:    'var(--font-display)',
                    fontSize:      '80px',
                    fontWeight:    700,
                    lineHeight:    1,
                    color:         'var(--color-gold)',
                    opacity:       0.08,
                    position:      'absolute',
                    top:           '-16px',
                    left:          0,
                    letterSpacing: '-0.04em',
                  }}
                >
                  {svc.num}
                </span>
                <div style={{ paddingTop: '4px' }}>
                  <Icon name={svc.icon} size={22} className="" strokeWidth={1.5} hoverable />
                </div>
              </div>

              {/* Content */}
              <div className={isRTL ? 'text-right' : ''}>
                <h3
                  style={{
                    fontFamily:    'var(--font-display)',
                    fontSize:      'var(--fs-h3)',
                    fontWeight:    600,
                    color:         'var(--color-text)',
                    marginBottom:  '10px',
                    letterSpacing: '-0.01em',
                  }}
                >
                  {t(svc.titleKey)}
                </h3>
                <p
                  style={{
                    fontSize:   'var(--fs-body)',
                    color:      'var(--color-text-mid)',
                    maxWidth:   '540px',
                    lineHeight: 1.7,
                  }}
                >
                  {t(svc.descKey)}
                </p>
              </div>

              {/* Contextual image */}
              <div
                style={{
                  position:   'relative',   /* contain the absolute gold overlay */
                  width:      '120px',
                  overflow:   'hidden',
                  border:     '1px solid var(--color-line)',
                  flexShrink:  0,
                  alignSelf:  'center',
                  lineHeight:  0,
                }}
                className="service-img"
              >
                <Image
                  src={svc.image}
                  alt={svc.imageAlt}
                  width={120}
                  height={80}
                  style={{
                    objectFit:  'cover',
                    opacity:     0.55,
                    display:    'block',
                    width:      '100%',
                    height:     '80px',
                    transition: 'opacity 300ms ease',
                  }}
                  className="service-img-inner"
                />
                {/* Gold overlay on hover is handled via parent class */}
                <div
                  style={{
                    position:   'absolute',
                    inset:      0,
                    background: 'linear-gradient(135deg, rgba(186,143,52,0.15), transparent)',
                    pointerEvents: 'none',
                  }}
                />
              </div>

              {/* CTA */}
              <Link
                href={svc.href}
                className="btn-ghost service-cta"
                style={{ alignSelf: 'center', whiteSpace: 'nowrap' }}
              >
                {t(svc.ctaKey)}
                <Icon name="arrow-right" size={16} />
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>

    </section>
  )
}

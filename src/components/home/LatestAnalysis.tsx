'use client'

import Link           from 'next/link'
import Image          from 'next/image'
import { useRef }     from 'react'
import { motion, useInView } from 'framer-motion'
import { useTranslation }    from '@/lib/i18n/TranslationContext'
import { localize }          from '@/lib/i18n/content'
import { formatDate }        from '@/lib/utils'
import { StatusBadge }       from '@/components/StatusBadge'
import { Icon }              from '@/components/Icon'
import { STAGGER_CONTAINER, STAGGER_ITEM } from '@/constants/animation'
import type { Post }         from '@/lib/supabase/types'

interface LatestAnalysisProps {
  posts: Post[]
}

export function LatestAnalysis({ posts }: LatestAnalysisProps): React.JSX.Element | null {
  const { t, locale, isRTL } = useTranslation()
  const ref   = useRef<HTMLElement>(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  if (!posts.length) return null

  return (
    <section
      ref={ref}
      style={{ background: 'var(--color-base)', paddingTop: 'clamp(48px, 8vh, 96px)', paddingBottom: 'clamp(48px, 8vh, 96px)' }}
    >
      <div className="mx-auto max-w-7xl px-4 md:px-8">

        {/* Section header */}
        <div
          className={`flex items-end justify-between ${isRTL ? 'flex-row-reverse' : ''}`}
          style={{ marginBottom: '48px' }}
        >
          <div className={isRTL ? 'text-right' : ''}>
            <span className="label" style={{ color: 'var(--color-gold)' }}>
              Research & Analysis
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
              {t('latestAnalysis.sectionTitle')}
            </h2>
            <div style={{ marginTop: '16px', height: '1px', width: '64px', background: 'var(--color-gold)' }} />
          </div>

          <Link href="/blog" className="btn-ghost">
            {t('latestAnalysis.viewAll')}
            <Icon name="arrow-right" size={16} />
          </Link>
        </div>

        {/* Post cards */}
        <motion.div
          variants={STAGGER_CONTAINER}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >
          {posts.map(post => (
            <motion.div key={post.id} variants={STAGGER_ITEM}>
              <Link
                href={`/blog/${post.slug}`}
                style={{
                  display:        'flex',
                  flexDirection:  'column',
                  overflow:       'hidden',
                  background:     'var(--color-surface)',
                  border:         '1px solid var(--color-line)',
                  borderTop:      '2px solid var(--color-gold)',
                  textDecoration: 'none',
                  transition:     'border-color 200ms ease',
                }}
              >
                {/* Cover image */}
                <div style={{ position: 'relative', height: '200px', overflow: 'hidden' }}>
                  {post.cover_image ? (
                    <Image
                      src={post.cover_image}
                      alt={localize(post, 'title', locale)}
                      fill
                      style={{ objectFit: 'cover' }}
                    />
                  ) : (
                    <div style={{ position: 'relative', width: '100%', height: '100%' }}>
                      <Image
                        src="https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?w=600&q=70&auto=format&fit=crop"
                        alt="Trading chart analysis"
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        style={{ objectFit: 'cover', opacity: 0.35 }}
                      />
                      <div
                        style={{
                          position:       'absolute',
                          inset:          0,
                          background:     'var(--color-panel)',
                          opacity:        0.5,
                        }}
                      />
                      <div
                        style={{
                          position:       'absolute',
                          inset:          0,
                          display:        'flex',
                          alignItems:     'center',
                          justifyContent: 'center',
                        }}
                      >
                        <Icon name="bar-chart" size={36} className="opacity-40" />
                      </div>
                    </div>
                  )}
                  {post.category && (
                    <div style={{ position: 'absolute', top: '12px', left: '12px' }}>
                      <StatusBadge status={post.category} />
                    </div>
                  )}
                </div>

                {/* Content */}
                <div
                  style={{ flex: 1, padding: '20px', display: 'flex', flexDirection: 'column', gap: '10px' }}
                  className={isRTL ? 'text-right' : ''}
                >
                  <h3
                    style={{
                      fontFamily:    'var(--font-display)',
                      fontSize:      'var(--fs-h3)',
                      fontWeight:    600,
                      color:         'var(--color-text)',
                      lineHeight:    1.2,
                      display:       '-webkit-box',
                      WebkitLineClamp: 2,
                      WebkitBoxOrient: 'vertical',
                      overflow:      'hidden',
                    }}
                  >
                    {localize(post, 'title', locale)}
                  </h3>
                  <p
                    style={{
                      fontSize:      'var(--fs-body-sm)',
                      color:         'var(--color-text-mid)',
                      flex:          1,
                      display:       '-webkit-box',
                      WebkitLineClamp: 2,
                      WebkitBoxOrient: 'vertical',
                      overflow:      'hidden',
                    }}
                  >
                    {localize(post, 'excerpt', locale)}
                  </p>
                  <div
                    style={{
                      display:        'flex',
                      alignItems:     'center',
                      justifyContent: 'space-between',
                      paddingTop:     '12px',
                      borderTop:      '1px solid var(--color-line)',
                    }}
                    className={isRTL ? 'flex-row-reverse' : ''}
                  >
                    <span
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize:   'var(--fs-mono-sm)',
                        color:      'var(--color-text-faint)',
                      }}
                    >
                      {post.published_at ? formatDate(post.published_at, locale) : ''}
                    </span>
                    <span
                      style={{
                        fontFamily:    'var(--font-display)',
                        fontSize:      'var(--fs-label)',
                        color:         'var(--color-gold)',
                        letterSpacing: '0.08em',
                        display:       'flex',
                        alignItems:    'center',
                        gap:           '4px',
                      }}
                    >
                      {t('common.readMore')}
                      <Icon name="arrow-right" size={12} />
                    </span>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

'use client'

import Link  from 'next/link'
import Image from 'next/image'
import { motion }         from 'framer-motion'
import { useTranslation } from '@/lib/i18n/TranslationContext'
import { localize }       from '@/lib/i18n/content'
import { formatDate }     from '@/lib/utils'
import { StatusBadge }    from '@/components/StatusBadge'
import { Icon }           from '@/components/Icon'
import { useSpotlight }   from '@/hooks/useSpotlight'
import { STAGGER_CONTAINER, STAGGER_ITEM } from '@/constants/animation'
import type { Post }      from '@/lib/supabase/types'

interface BlogListProps {
  posts: Post[]
}

interface BlogCardProps {
  post:   Post
  locale: 'en' | 'ur'
  isRTL:  boolean
  readMoreLabel: string
}

function BlogCard({ post, locale, isRTL, readMoreLabel }: BlogCardProps) {
  const { ref, onMouseMove, onMouseLeave } = useSpotlight()

  return (
    <motion.div
      variants={STAGGER_ITEM}
      whileHover={{ y: -3 }}
      transition={{ duration: 0.2 }}
    >
      <div
        ref={ref}
        onMouseMove={onMouseMove}
        onMouseLeave={onMouseLeave}
        style={{
          position:  'relative',
          overflow:  'hidden',
          height:    '100%',
        }}
      >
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
            height:         '100%',
            transition:     'border-color 200ms ease, background 200ms ease',
          }}
          onMouseEnter={e => {
            ;(e.currentTarget as HTMLElement).style.borderColor = 'var(--color-gold-border)'
            ;(e.currentTarget as HTMLElement).style.background  = 'var(--color-panel)'
          }}
          onMouseLeave={e => {
            ;(e.currentTarget as HTMLElement).style.borderColor = 'var(--color-line)'
            ;(e.currentTarget as HTMLElement).style.background  = 'var(--color-surface)'
          }}
        >
          {/* Cover image */}
          <div style={{ position: 'relative', height: '220px', overflow: 'hidden' }}>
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
                  src="https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=600&q=70&auto=format&fit=crop"
                  alt="Financial market analysis"
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  style={{ objectFit: 'cover', opacity: 0.40 }}
                />
                <div
                  style={{
                    position:       'absolute',
                    inset:          0,
                    background:     'linear-gradient(to bottom, var(--color-void) 0%, transparent 50%)',
                    display:        'flex',
                    alignItems:     'center',
                    justifyContent: 'center',
                  }}
                >
                  <Icon name="bar-chart" size={32} className="opacity-50" />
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
            style={{ flex: 1, padding: '24px', display: 'flex', flexDirection: 'column', gap: '10px' }}
            className={isRTL ? 'text-right' : ''}
          >
            <h2
              style={{
                fontFamily:      'var(--font-display)',
                fontSize:        'var(--fs-h3)',
                fontWeight:      600,
                color:           'var(--color-text)',
                lineHeight:      1.2,
                display:         '-webkit-box',
                WebkitLineClamp: 2,
                WebkitBoxOrient: 'vertical',
                overflow:        'hidden',
              }}
            >
              {localize(post, 'title', locale)}
            </h2>
            <p
              style={{
                fontSize:        'var(--fs-body-sm)',
                color:           'var(--color-text-mid)',
                flex:            1,
                lineHeight:      1.7,
                display:         '-webkit-box',
                WebkitLineClamp: 3,
                WebkitBoxOrient: 'vertical',
                overflow:        'hidden',
              }}
            >
              {localize(post, 'excerpt', locale)}
            </p>
            <div
              style={{
                display:        'flex',
                alignItems:     'center',
                justifyContent: 'space-between',
                paddingTop:     '16px',
                borderTop:      '1px solid var(--color-line)',
                marginTop:      'auto',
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
                  fontFamily: 'var(--font-display)',
                  fontSize:   'var(--fs-label)',
                  color:      'var(--color-gold)',
                  display:    'flex',
                  alignItems: 'center',
                  gap:        '4px',
                }}
              >
                {readMoreLabel}
                <Icon name="arrow-right" size={12} />
              </span>
            </div>
          </div>
        </Link>
      </div>
    </motion.div>
  )
}

export function BlogList({ posts }: BlogListProps): React.JSX.Element {
  const { t, locale, isRTL } = useTranslation()

  return (
    <div
      style={{ background: 'var(--color-base)', minHeight: '100vh' }}
      className="mx-auto max-w-7xl px-4 py-16 md:px-8"
    >
      {/* Header */}
      <div
        style={{ marginBottom: '56px', borderBottom: '1px solid var(--color-line)', paddingBottom: '32px' }}
        className={isRTL ? 'text-right' : ''}
      >
        <span className="label" style={{ color: 'var(--color-gold)' }}>
          Research & Analysis
        </span>
        <h1
          style={{
            fontFamily:    'var(--font-display)',
            fontSize:      'var(--fs-h1)',
            fontWeight:    700,
            color:         'var(--color-text)',
            marginTop:     '12px',
            letterSpacing: '-0.01em',
          }}
        >
          {t('blog.pageTitle')}
        </h1>
        <p
          style={{
            fontSize:  'var(--fs-body-lg)',
            color:     'var(--color-text-mid)',
            marginTop: '12px',
            maxWidth:  '480px',
          }}
        >
          {t('blog.pageSubtext')}
        </p>
      </div>

      {posts.length === 0 ? (
        <p style={{ color: 'var(--color-text-faint)', fontSize: 'var(--fs-body)' }}>
          {t('blog.noPostsFound')}
        </p>
      ) : (
        <motion.div
          variants={STAGGER_CONTAINER}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >
          {posts.map(post => (
            <BlogCard
              key={post.id}
              post={post}
              locale={locale}
              isRTL={isRTL}
              readMoreLabel={t('common.readMore')}
            />
          ))}
        </motion.div>
      )}
    </div>
  )
}

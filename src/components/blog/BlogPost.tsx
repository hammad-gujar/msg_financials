'use client'

import Image from 'next/image'
import Link  from 'next/link'
import { useTranslation } from '@/lib/i18n/TranslationContext'
import { localize }       from '@/lib/i18n/content'
import { formatDate }     from '@/lib/utils'
import { StatusBadge }    from '@/components/StatusBadge'
import { Icon }           from '@/components/Icon'
import type { Post }      from '@/lib/supabase/types'

interface BlogPostProps {
  post: Post
}

export function BlogPost({ post }: BlogPostProps): React.JSX.Element {
  const { t, locale, isRTL } = useTranslation()

  const title      = localize(post, 'title',   locale)
  const body       = localize(post, 'body',    locale)
  const excerpt    = localize(post, 'excerpt', locale)
  const wordCount  = body ? body.split(/\s+/).filter(Boolean).length : 0
  const readingMin = Math.max(1, Math.ceil(wordCount / 200))

  return (
    <article
      style={{ background: 'var(--color-base)', minHeight: '100vh' }}
    >
      <div className="mx-auto max-w-3xl px-4 py-16 md:px-8">
        {/* Back link */}
        <Link
          href="/blog"
          className={`btn-ghost ${isRTL ? 'flex-row-reverse' : ''}`}
          style={{ marginBottom: '32px', display: 'inline-flex' }}
        >
          <span style={{ display: 'inline-block', transform: 'rotate(180deg)' }}>
            <Icon name="arrow-right" size={14} />
          </span>
          {t('common.back')}
        </Link>

        {/* Category */}
        {post.category && (
          <div style={{ marginBottom: '20px' }}>
            <StatusBadge status={post.category} />
          </div>
        )}

        {/* Title */}
        <h1
          style={{
            fontFamily:    'var(--font-display)',
            fontSize:      'var(--fs-h1)',
            fontWeight:    700,
            color:         'var(--color-text)',
            lineHeight:    1.05,
            letterSpacing: '-0.02em',
          }}
          className={isRTL ? 'text-right font-urdu' : ''}
        >
          {title}
        </h1>

        {/* Date + Reading time */}
        <div
          style={{
            display:     'flex',
            alignItems:  'center',
            gap:         '16px',
            marginTop:   '16px',
            fontFamily:  'var(--font-mono)',
            fontSize:    'var(--fs-mono-sm)',
            color:       'var(--color-text-faint)',
          }}
          className={isRTL ? 'text-right flex-row-reverse' : ''}
        >
          <span>{post.published_at ? formatDate(post.published_at, locale) : ''}</span>
          {wordCount > 0 && (
            <>
              <span aria-hidden="true" style={{ opacity: 0.4 }}>·</span>
              <span>{readingMin} min read</span>
            </>
          )}
        </div>

        {/* Divider */}
        <div style={{ height: '1px', background: 'var(--color-line)', margin: '24px 0' }} />

        {/* Cover image */}
        {post.cover_image && (
          <div
            style={{
              position:     'relative',
              height:       '360px',
              overflow:     'hidden',
              marginBottom: '40px',
              border:       '1px solid var(--color-line)',
              borderTop:    '2px solid var(--color-gold)',
            }}
          >
            <Image
              src={post.cover_image}
              alt={title}
              fill
              style={{ objectFit: 'cover' }}
              priority
            />
          </div>
        )}

        {/* Article summary callout — TL;DR for AI crawlers and readers */}
        {excerpt && (
          <div
            style={{
              borderLeft:   '2px solid var(--color-gold)',
              background:   'var(--color-gold-dim)',
              padding:      '20px 24px',
              marginBottom: '40px',
            }}
            className={isRTL ? 'text-right' : ''}
          >
            <p
              className="label"
              style={{ color: 'var(--color-gold)', marginBottom: '8px' }}
            >
              SUMMARY
            </p>
            <p
              style={{
                fontSize:   'var(--fs-body)',
                color:      'var(--color-text-mid)',
                lineHeight: 1.7,
                fontStyle:  'italic',
              }}
              className={isRTL ? 'font-urdu' : ''}
            >
              {excerpt}
            </p>
          </div>
        )}

        {/* Body */}
        <div
          style={{
            display:    'flex',
            flexDirection: 'column',
            gap:        '20px',
          }}
          className={isRTL ? 'text-right font-urdu' : ''}
        >
          {body?.split('\n\n').map((para, i) => (
            <p
              key={i}
              style={{
                fontSize:   'var(--fs-body)',
                color:      'var(--color-text-mid)',
                lineHeight: 1.8,
              }}
            >
              {para}
            </p>
          ))}
        </div>
      </div>
    </article>
  )
}

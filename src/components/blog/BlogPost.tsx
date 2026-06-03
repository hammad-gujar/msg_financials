'use client'

import Image from 'next/image'
import Link  from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { useTranslation } from '@/lib/i18n/TranslationContext'
import { localize }       from '@/lib/i18n/content'
import { formatDate }     from '@/lib/utils'
import { Badge }          from '@/components/ui/badge'
import type { Post }      from '@/lib/supabase/types'

export function BlogPost({ post }: { post: Post }) {
  const { t, locale, isRTL } = useTranslation()

  const title   = localize(post, 'title',   locale)
  const body    = localize(post, 'body',    locale)
  const excerpt = localize(post, 'excerpt', locale)

  return (
    <article className="mx-auto max-w-3xl px-4 py-16 md:px-8">
      {/* Back link */}
      <Link
        href="/blog"
        className={`mb-8 inline-flex items-center gap-2 text-sm text-zinc-400 hover:text-gold transition-colors ${isRTL ? 'flex-row-reverse' : ''}`}
      >
        <ArrowLeft size={16} className={isRTL ? 'rotate-180' : ''} />
        {t('common.back')}
      </Link>

      {/* Category */}
      {post.category && (
        <div className="mb-4">
          <Badge variant="gold">{t(`blog.category.${post.category}`)}</Badge>
        </div>
      )}

      {/* Title */}
      <h1 className={`text-4xl font-extrabold leading-tight text-white ${isRTL ? 'text-right font-urdu' : ''}`}>
        {title}
      </h1>

      {/* Meta */}
      <p className={`mt-3 text-sm text-zinc-500 ${isRTL ? 'text-right' : ''}`}>
        {post.published_at ? formatDate(post.published_at, locale) : ''}
      </p>

      {/* Cover image */}
      {post.cover_image && (
        <div className="relative mt-8 h-72 w-full overflow-hidden rounded-2xl md:h-96">
          <Image
            src={post.cover_image}
            alt={title}
            fill
            className="object-cover"
            priority
          />
        </div>
      )}

      {/* Excerpt */}
      {excerpt && (
        <p className={`mt-8 text-lg font-medium leading-relaxed text-zinc-300 ${isRTL ? 'text-right font-urdu' : ''}`}>
          {excerpt}
        </p>
      )}

      {/* Body — rendered as simple paragraphs; upgrade to MDX/Tiptap later */}
      <div
        className={`mt-6 space-y-4 text-zinc-400 leading-relaxed ${isRTL ? 'text-right font-urdu' : ''}`}
      >
        {body?.split('\n\n').map((para, i) => (
          <p key={i}>{para}</p>
        ))}
      </div>
    </article>
  )
}

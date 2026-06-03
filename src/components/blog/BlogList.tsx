'use client'

import Link from 'next/link'
import Image from 'next/image'
import { useTranslation } from '@/lib/i18n/TranslationContext'
import { localize } from '@/lib/i18n/content'
import { formatDate } from '@/lib/utils'
import { Badge } from '@/components/ui/badge'
import type { Post } from '@/lib/supabase/types'

export function BlogList({ posts }: { posts: Post[] }) {
  const { t, locale, isRTL } = useTranslation()

  return (
    <div className="mx-auto max-w-7xl px-4 py-16 md:px-8">
      {/* Header */}
      <div className={`mb-12 ${isRTL ? 'text-right' : ''}`}>
        <h1 className="text-4xl font-extrabold text-white">{t('blog.pageTitle')}</h1>
        <p className="mt-2 text-zinc-400">{t('blog.pageSubtext')}</p>
        <div className={`mt-4 h-1 w-16 rounded-full bg-gold ${isRTL ? 'ml-auto' : ''}`} />
      </div>

      {posts.length === 0 ? (
        <p className="text-zinc-500">{t('blog.noPostsFound')}</p>
      ) : (
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map(post => (
            <Link
              key={post.id}
              href={`/blog/${post.slug}`}
              className="card group flex flex-col overflow-hidden hover:border-gold/30 transition-colors duration-200"
            >
              <div className="relative h-52 w-full overflow-hidden bg-dark-100">
                {post.cover_image ? (
                  <Image
                    src={post.cover_image}
                    alt={localize(post, 'title', locale)}
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-dark-200">
                    <span className="text-5xl opacity-20">📊</span>
                  </div>
                )}
                {post.category && (
                  <div className="absolute top-3 left-3">
                    <Badge variant="gold">{t(`blog.category.${post.category}`)}</Badge>
                  </div>
                )}
              </div>

              <div className={`flex flex-1 flex-col gap-2 p-6 ${isRTL ? 'text-right' : ''}`}>
                <h2 className="font-bold text-white line-clamp-2 group-hover:text-gold transition-colors">
                  {localize(post, 'title', locale)}
                </h2>
                <p className="flex-1 text-sm text-zinc-400 line-clamp-3">
                  {localize(post, 'excerpt', locale)}
                </p>
                <div className={`flex items-center justify-between pt-2 ${isRTL ? 'flex-row-reverse' : ''}`}>
                  <span className="text-xs text-zinc-500">
                    {post.published_at ? formatDate(post.published_at, locale) : ''}
                  </span>
                  <span className="text-xs font-semibold text-gold group-hover:underline">
                    {t('common.readMore')} →
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}

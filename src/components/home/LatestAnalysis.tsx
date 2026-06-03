'use client'

import Link from 'next/link'
import Image from 'next/image'
import { useTranslation } from '@/lib/i18n/TranslationContext'
import { localize } from '@/lib/i18n/content'
import { formatDate } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import type { Post } from '@/lib/supabase/types'

interface LatestAnalysisProps {
  posts: Post[]
}

export function LatestAnalysis({ posts }: LatestAnalysisProps) {
  const { t, locale, isRTL } = useTranslation()

  if (!posts.length) return null

  return (
    <section className="bg-dark-50 py-20">
      <div className="mx-auto max-w-7xl px-4 md:px-8">

        {/* Section header */}
        <div className={`mb-10 flex items-center justify-between ${isRTL ? 'flex-row-reverse' : ''}`}>
          <div className={isRTL ? 'text-right' : ''}>
            <h2 className="text-3xl font-extrabold text-white md:text-4xl">
              {t('latestAnalysis.sectionTitle')}
            </h2>
            <div className={`mt-3 h-1 w-16 rounded-full bg-gold ${isRTL ? 'ml-auto' : ''}`} />
          </div>
          <Button variant="ghost" size="sm" asChild>
            <Link href="/blog">{t('latestAnalysis.viewAll')}</Link>
          </Button>
        </div>

        {/* Post cards */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map(post => (
            <Link
              key={post.id}
              href={`/blog/${post.slug}`}
              className="card group flex flex-col overflow-hidden hover:border-gold/30 transition-colors duration-200"
            >
              {/* Cover image */}
              <div className="relative h-48 w-full overflow-hidden bg-dark-100">
                {post.cover_image ? (
                  <Image
                    src={post.cover_image}
                    alt={localize(post, 'title', locale)}
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-dark-200">
                    <span className="text-4xl opacity-30">📊</span>
                  </div>
                )}
                {post.category && (
                  <div className="absolute top-3 left-3">
                    <Badge variant="gold">{t(`blog.category.${post.category}`)}</Badge>
                  </div>
                )}
              </div>

              {/* Content */}
              <div className={`flex flex-1 flex-col gap-2 p-5 ${isRTL ? 'text-right' : ''}`}>
                <h3 className="font-bold text-white line-clamp-2 group-hover:text-gold transition-colors">
                  {localize(post, 'title', locale)}
                </h3>
                <p className="text-sm text-zinc-400 line-clamp-2 flex-1">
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
      </div>
    </section>
  )
}

import type { MetadataRoute } from 'next'
import { createClient }        from '@/lib/supabase/server'

export const revalidate = 3600

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl  = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://msgfinancials.com'
  const supabase = createClient()

  const [postsResult, coursesResult] = await Promise.allSettled([
    supabase
      .from('posts')
      .select('slug, published_at, created_at')
      .eq('status', 'published')
      .order('published_at', { ascending: false }),
    supabase
      .from('courses')
      .select('slug, created_at')
      .eq('status', 'published'),
  ])

  const posts   = postsResult.status   === 'fulfilled' ? (postsResult.value.data   ?? []) : []
  const courses = coursesResult.status === 'fulfilled' ? (coursesResult.value.data ?? []) : []

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url:             baseUrl,
      lastModified:    new Date(),
      changeFrequency: 'daily',
      priority:        1.0,
    },
    {
      url:             `${baseUrl}/blog`,
      lastModified:    new Date(),
      changeFrequency: 'daily',
      priority:        0.9,
    },
    {
      url:             `${baseUrl}/courses`,
      lastModified:    new Date(),
      changeFrequency: 'weekly',
      priority:        0.8,
    },
  ]

  const blogRoutes: MetadataRoute.Sitemap = posts.map(post => ({
    url:             `${baseUrl}/blog/${post.slug}`,
    lastModified:    new Date(post.published_at ?? post.created_at),
    changeFrequency: 'monthly' as const,
    priority:        0.7,
  }))

  const courseRoutes: MetadataRoute.Sitemap = courses.map(c => ({
    url:             `${baseUrl}/courses/${c.slug}`,
    lastModified:    new Date(c.created_at),
    changeFrequency: 'monthly' as const,
    priority:        0.75,
  }))

  return [...staticRoutes, ...blogRoutes, ...courseRoutes]
}

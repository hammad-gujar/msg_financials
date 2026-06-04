import type { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://msgfinancials.com'

  return {
    rules: [
      {
        userAgent: '*',
        allow:    '/',
        disallow: ['/admin/', '/admin/*', '/api/'],
      },
      {
        userAgent: 'GPTBot',
        allow:    '/',
        disallow: ['/admin/', '/member/', '/dashboard/'],
      },
      {
        userAgent: 'ClaudeBot',
        allow:    '/',
        disallow: ['/admin/', '/member/', '/dashboard/'],
      },
      {
        userAgent: 'PerplexityBot',
        allow:    '/',
        disallow: ['/admin/', '/member/', '/dashboard/'],
      },
    ],
    sitemap: `${siteUrl}/sitemap.xml`,
  }
}

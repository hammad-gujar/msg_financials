import type { Metadata } from 'next'
import { createClient } from '@/lib/supabase/server'
import { Navbar }        from '@/components/layout/Navbar'
import { Footer }        from '@/components/layout/Footer'
import { BlogList }      from '@/components/blog/BlogList'
import JsonLd            from '@/components/seo/JsonLd'
import type { Post }     from '@/lib/supabase/types'

export const metadata: Metadata = {
  title:      'Market Analysis Blog | Trading Insights | MSG Financials',
  description: 'Market analysis, trading guides, and financial education articles from MSG Financials. Expert insights on gold, forex, and commodities.',
  alternates: { canonical: `${process.env.NEXT_PUBLIC_SITE_URL ?? 'https://msgfinancials.com'}/blog` },
}

export const revalidate = 3600

export default async function BlogPage() {
  const supabase = createClient()
  const baseUrl  = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://msgfinancials.com'

  const [
    { data: posts },
    { data: profile },
  ] = await Promise.all([
    supabase
      .from('posts')
      .select('*')
      .eq('status', 'published')
      .order('published_at', { ascending: false }),
    supabase.from('profiles').select('role').maybeSingle(),
  ])

  const typedPosts = (posts ?? []) as Post[]

  const blogSchema = {
    '@context': 'https://schema.org',
    '@type':    'Blog',
    name:       'MSG Financials Blog',
    description: 'Market analysis, trading guides, and financial education.',
    url:        `${baseUrl}/blog`,
    publisher: {
      '@type': 'Organization',
      name:    'MSG Financials',
      logo: {
        '@type': 'ImageObject',
        url:     `${baseUrl}/logo.png`,
      },
    },
    blogPost: typedPosts.slice(0, 10).map(post => ({
      '@type':        'BlogPosting',
      headline:       post.title_en ?? '',
      url:            `${baseUrl}/blog/${post.slug}`,
      datePublished:  post.published_at ?? post.created_at,
      image:          post.cover_image ?? undefined,
    })),
  }

  return (
    <>
      <JsonLd data={blogSchema} />
      <Navbar userRole={profile?.role as 'admin' | 'member' | null} />
      <main className="min-h-screen bg-dark">
        <BlogList posts={typedPosts} />
      </main>
      <Footer />
    </>
  )
}

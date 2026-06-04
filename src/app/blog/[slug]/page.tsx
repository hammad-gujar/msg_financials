import { createClient } from '@/lib/supabase/server'
import { notFound }     from 'next/navigation'
import { Navbar }       from '@/components/layout/Navbar'
import { Footer }       from '@/components/layout/Footer'
import { BlogPost }     from '@/components/blog/BlogPost'
import JsonLd           from '@/components/seo/JsonLd'
import type { Post }    from '@/lib/supabase/types'

interface Props {
  params: { slug: string }
}

export async function generateMetadata({ params }: Props) {
  const supabase = createClient()
  const baseUrl  = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://msgfinancials.com'
  const { data: post } = await supabase
    .from('posts')
    .select('title_en, excerpt_en, cover_image, published_at, category')
    .eq('slug', params.slug)
    .single()

  const title       = post?.title_en ?? 'Article'
  const description = post?.excerpt_en ?? 'Read this trading analysis and market insight on MSG Financials.'
  const canonical   = `${baseUrl}/blog/${params.slug}`
  const image       = post?.cover_image ?? `${baseUrl}/opengraph-image`

  return {
    title,
    description,
    alternates: {
      canonical,
    },
    openGraph: {
      title,
      description,
      url:       canonical,
      type:      'article',
      siteName:  'MSG Financials',
      locale:    'en_GB',
      publishedTime: post?.published_at ?? undefined,
      images: [
        {
          url:    image,
          width:  1200,
          height: 630,
          alt:    title,
        },
      ],
    },
    twitter: {
      card:        'summary_large_image',
      title,
      description,
      images:      [image],
    },
  }
}

export default async function BlogPostPage({ params }: Props) {
  const supabase = createClient()

  const [
    { data: post },
    { data: profile },
  ] = await Promise.all([
    supabase
      .from('posts')
      .select('*')
      .eq('slug', params.slug)
      .eq('status', 'published')
      .single(),
    supabase.from('profiles').select('role').maybeSingle(),
  ])

  if (!post) notFound()

  const baseUrl    = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://msgfinancials.com'
  const postUrl    = `${baseUrl}/blog/${post.slug}`
  const coverImage = post.cover_image ?? `${baseUrl}/opengraph-image`

  const articleSchema = {
    '@context':        'https://schema.org',
    '@type':           'Article',
    headline:          post.title_en ?? '',
    description:       post.excerpt_en ?? '',
    image:             coverImage,
    datePublished:     post.published_at ?? post.created_at,
    dateModified:      post.published_at ?? post.created_at,
    author: {
      '@type': 'Organization',
      name:    'MSG Financials',
      url:     baseUrl,
    },
    publisher: {
      '@type': 'Organization',
      name:    'MSG Financials',
      logo: {
        '@type': 'ImageObject',
        url:     `${baseUrl}/logo.png`,
      },
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id':   postUrl,
    },
    articleSection: post.category ?? undefined,
    inLanguage:     'en-GB',
  }

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type':    'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: baseUrl },
      { '@type': 'ListItem', position: 2, name: 'Blog', item: `${baseUrl}/blog` },
      { '@type': 'ListItem', position: 3, name: post.title_en ?? 'Post', item: postUrl },
    ],
  }

  return (
    <>
      <JsonLd data={[articleSchema, breadcrumbSchema]} />
      <Navbar userRole={profile?.role as 'admin' | 'member' | null} />
      <main className="min-h-screen bg-dark">
        <BlogPost post={post as Post} />
      </main>
      <Footer />
    </>
  )
}

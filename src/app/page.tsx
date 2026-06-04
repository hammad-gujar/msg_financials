import type { Metadata }  from 'next'
import dynamic            from 'next/dynamic'
import { createClient }   from '@/lib/supabase/server'
import { Navbar }         from '@/components/layout/Navbar'
import { Footer }         from '@/components/layout/Footer'
import { Ticker }         from '@/components/layout/Ticker'
import { Hero }           from '@/components/home/Hero'
import { Services }       from '@/components/home/Services'
import { VideoSection }   from '@/components/home/VideoSection'
import { LiveMarket }     from '@/components/home/LiveMarket'
import { LatestAnalysis } from '@/components/home/LatestAnalysis'
import { MentorSection }  from '@/components/home/MentorSection'
import JsonLd             from '@/components/seo/JsonLd'
import type { Post }      from '@/lib/supabase/types'

const SectionDivider = dynamic(
  () => import('@/components/d3/SectionDivider').then(m => m.SectionDivider),
  { ssr: false, loading: () => <div style={{ height: '40px' }} /> },
)

// In dev, always fetch fresh. In prod, revalidate every hour.
export const revalidate = process.env.NODE_ENV === 'development' ? 0 : 3600

export const metadata: Metadata = {
  title:       'Trading Signals & Financial Education | MSG Financials',
  description: 'Professional trading signals, market analysis, and financial education from Mandi Bahauddin. Join traders getting daily gold and forex insights.',
  alternates:  { canonical: process.env.NEXT_PUBLIC_SITE_URL ?? 'https://msgfinancials.com' },
  openGraph: {
    title:       'Trading Signals & Financial Education | MSG Financials',
    description: 'Professional trading signals and financial education. Gold, Forex, and more.',
    type:        'website',
    siteName:    'MSG Financials',
    locale:      'en_GB',
  },
}

async function getData() {
  const supabase = createClient()

  // Auth — single call, used for navbar role display only
  const { data: { user } } = await supabase.auth.getUser()

  // All content queries — each is wrapped so one failing table
  // (e.g. schema not yet run) doesn't crash the whole page
  const [posts, heroVideo, mentorSetting, tickerSetting, profile] =
    await Promise.allSettled([
      supabase
        .from('posts')
        .select('id,slug,title_en,title_ur,excerpt_en,excerpt_ur,cover_image,category,published_at')
        .eq('status', 'published')
        .order('published_at', { ascending: false })
        .limit(3),
      supabase
        .from('videos')
        .select('youtube_id')
        .eq('placement', 'hero')
        .eq('is_active', true)
        .order('sort_order')
        .limit(1)
        .maybeSingle(),
      supabase
        .from('site_settings')
        .select('value')
        .eq('key', 'mentor_image_url')
        .maybeSingle(),
      supabase
        .from('site_settings')
        .select('value')
        .eq('key', 'ticker_text')
        .maybeSingle(),
      user
        ? supabase.from('profiles').select('role').eq('id', user.id).maybeSingle()
        : Promise.resolve({ data: null }),
    ])

  return {
    posts:          posts.status          === 'fulfilled' ? ((posts.value.data   ?? []) as Post[]) : [],
    heroYoutubeId:  heroVideo.status      === 'fulfilled' ? (heroVideo.value.data?.youtube_id ?? null) : null,
    mentorImageUrl: mentorSetting.status  === 'fulfilled' ? (mentorSetting.value.data?.value   ?? null) : null,
    tickerText:     tickerSetting.status  === 'fulfilled' ? (tickerSetting.value.data?.value   ?? null) : null,
    userRole:       profile.status        === 'fulfilled' ? ((profile.value as any).data?.role ?? null) : null,
  }
}

export default async function LandingPage() {
  const { posts, heroYoutubeId, mentorImageUrl, tickerText, userRole } = await getData()
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://msgfinancials.com'

  const organizationSchema = {
    '@context': 'https://schema.org',
    '@type':    'Organization',
    name:       'MSG Financials',
    url:        baseUrl,
    logo:       `${baseUrl}/logo.png`,
    description: 'Financial education platform providing trading signals, market analysis, and investment education.',
    address: {
      '@type':         'PostalAddress',
      addressLocality: 'Mandi Bahauddin',
      addressCountry:  'PK',
    },
  }

  const websiteSchema = {
    '@context': 'https://schema.org',
    '@type':    'WebSite',
    name:       'MSG Financials',
    url:        baseUrl,
    potentialAction: {
      '@type':  'SearchAction',
      target: {
        '@type':       'EntryPoint',
        urlTemplate:   `${baseUrl}/blog?q={search_term_string}`,
      },
      'query-input': 'required name=search_term_string',
    },
  }

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type':    'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name:    'What are trading signals?',
        acceptedAnswer: {
          '@type': 'Answer',
          text:    'Trading signals are expert recommendations indicating when to buy or sell a financial asset such as gold or forex pairs. MSG Financials provides daily signals based on technical and fundamental analysis.',
        },
      },
      {
        '@type': 'Question',
        name:    'How does MSG Financials work?',
        acceptedAnswer: {
          '@type': 'Answer',
          text:    'Members subscribe to receive live trading signals, access market analysis, and join educational courses. Signals are delivered via our members platform covering gold, forex, and commodities.',
        },
      },
      {
        '@type': 'Question',
        name:    'Is MSG Financials suitable for beginners?',
        acceptedAnswer: {
          '@type': 'Answer',
          text:    'Yes. MSG Financials offers beginner-friendly courses covering the fundamentals of trading, alongside more advanced market analysis for experienced traders.',
        },
      },
      {
        '@type': 'Question',
        name:    'What markets does MSG Financials cover?',
        acceptedAnswer: {
          '@type': 'Answer',
          text:    'We provide analysis and signals for Gold (XAUUSD), major Forex pairs (EUR/USD, GBP/USD, USD/JPY), and Commodities including Oil.',
        },
      },
    ],
  }

  return (
    <>
      <JsonLd data={[organizationSchema, websiteSchema, faqSchema]} />
      <Ticker text={tickerText ?? undefined} />
      <Navbar userRole={userRole as 'admin' | 'member' | null} />

      <main>
        <Hero mentorImageUrl={mentorImageUrl} />
        <SectionDivider variant="a" />
        <Services />
        <SectionDivider variant="b" />
        <VideoSection youtubeId={heroYoutubeId} />
        <LiveMarket />
        <SectionDivider variant="a" />
        <LatestAnalysis posts={posts} />
        <SectionDivider variant="b" />
        <MentorSection imageUrl={mentorImageUrl} />
      </main>

      <Footer />
    </>
  )
}

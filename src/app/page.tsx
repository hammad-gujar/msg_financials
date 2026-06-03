import { createClient } from '@/lib/supabase/server'
import { Navbar }         from '@/components/layout/Navbar'
import { Footer }         from '@/components/layout/Footer'
import { Ticker }         from '@/components/layout/Ticker'
import { Hero }           from '@/components/home/Hero'
import { Services }       from '@/components/home/Services'
import { VideoSection }   from '@/components/home/VideoSection'
import { LiveMarket }     from '@/components/home/LiveMarket'
import { LatestAnalysis } from '@/components/home/LatestAnalysis'
import { MentorSection }  from '@/components/home/MentorSection'
import type { Post }      from '@/lib/supabase/types'

// In dev, always fetch fresh. In prod, revalidate every hour.
export const revalidate = process.env.NODE_ENV === 'development' ? 0 : 3600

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

  return (
    <>
      <Ticker text={tickerText ?? undefined} />
      <Navbar userRole={userRole as 'admin' | 'member' | null} />

      <main>
        <Hero mentorImageUrl={mentorImageUrl} />
        <Services />
        <VideoSection youtubeId={heroYoutubeId} />
        <LiveMarket />
        <LatestAnalysis posts={posts} />
        <MentorSection imageUrl={mentorImageUrl} />
      </main>

      <Footer />
    </>
  )
}

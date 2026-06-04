import type { Metadata } from 'next'
import { createClient }   from '@/lib/supabase/server'
import { redirect }       from 'next/navigation'
import { Navbar }         from '@/components/layout/Navbar'
import { Footer }         from '@/components/layout/Footer'
import { SignalsFeed }    from '@/components/member/SignalsFeed'

export const metadata: Metadata = {
  robots: { index: false, follow: false },
}
import { SignalsGate }    from '@/components/member/SignalsGate'
import type { Signal }    from '@/lib/supabase/types'

export const revalidate = 60

export default async function SignalsPage() {
  const supabase = createClient()

  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/login?redirectTo=/signals')

  const [
    { data: profile },
    { data: flagRow },
    { data: subscription },
    { data: signals },
  ] = await Promise.all([
    supabase.from('profiles').select('*').eq('id', user.id).maybeSingle(),
    supabase.from('feature_flags').select('value').eq('key', 'signals_enabled').maybeSingle(),
    supabase
      .from('subscriptions')
      .select('id')
      .eq('user_id', user.id)
      .eq('is_active', true)
      .gte('expires_at', new Date().toISOString())
      .limit(1)
      .maybeSingle(),
    supabase
      .from('signals')
      .select('*')
      .order('created_at', { ascending: false }),
  ])

  const isAdmin        = profile?.role === 'admin'
  const signalsEnabled = flagRow?.value ?? false
  const isSubscribed   = !!subscription

  // Admins see everything — bypass all gates
  const canView = isAdmin || (signalsEnabled && isSubscribed)

  // Admins see all signals; members only see published ones
  const visibleSignals = isAdmin
    ? (signals ?? []) as Signal[]
    : (signals ?? []).filter(s => s.is_published) as Signal[]

  return (
    <>
      <Navbar userRole={profile?.role as 'admin' | 'member' | null} />
      <main className="min-h-screen bg-dark">
        {canView ? (
          <SignalsFeed signals={visibleSignals} isAdmin={isAdmin} />
        ) : !signalsEnabled ? (
          <SignalsGate reason="disabled" />
        ) : (
          <SignalsGate reason="not_subscribed" />
        )}
      </main>
      <Footer />
    </>
  )
}

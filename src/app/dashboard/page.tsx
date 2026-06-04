import type { Metadata } from 'next'
import { createClient }  from '@/lib/supabase/server'
import { redirect }      from 'next/navigation'
import { Navbar }        from '@/components/layout/Navbar'
import { Footer }        from '@/components/layout/Footer'
import { MemberDashboard } from '@/components/member/MemberDashboard'

export const metadata: Metadata = {
  robots: { index: false, follow: false },
}
import type { Profile, Subscription } from '@/lib/supabase/types'

export default async function DashboardPage() {
  const supabase = createClient()

  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/login?redirectTo=/dashboard')

  const [
    { data: profile },
    { data: subscription },
  ] = await Promise.all([
    supabase
      .from('profiles')
      .select('*')
      .eq('id', user.id)
      .maybeSingle(),
    supabase
      .from('subscriptions')
      .select('*, plan:subscription_plans(*)')
      .eq('user_id', user.id)
      .eq('is_active', true)
      .gte('expires_at', new Date().toISOString())
      .order('expires_at', { ascending: false })
      .limit(1)
      .maybeSingle(),
  ])

  return (
    <>
      <Navbar userRole={profile?.role as 'admin' | 'member' | null} />
      <main className="min-h-screen bg-dark">
        <MemberDashboard
          profile={profile as Profile}
          subscription={subscription as Subscription | null}
          email={user.email ?? ''}
        />
      </main>
      <Footer />
    </>
  )
}

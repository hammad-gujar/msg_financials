import { createClient }       from '@/lib/supabase/server'
import { Navbar }              from '@/components/layout/Navbar'
import { Footer }              from '@/components/layout/Footer'
import { SubscribeForm }       from '@/components/subscribe/SubscribeForm'
import type { SubscriptionPlan } from '@/lib/supabase/types'

export default async function SubscribePage() {
  const supabase = createClient()

  const [
    { data: plan },
    { data: { user } },
  ] = await Promise.all([
    supabase
      .from('subscription_plans')
      .select('*')
      .eq('is_active', true)
      .maybeSingle(),
    supabase.auth.getUser(),
  ])

  const profile = user
    ? await supabase.from('profiles').select('role').eq('id', user.id).maybeSingle()
    : { data: null }

  return (
    <>
      <Navbar userRole={(profile.data as { role?: 'admin' | 'member' } | null)?.role ?? null} />
      <main className="min-h-screen" style={{ background: 'var(--color-base)' }}>
        <SubscribeForm plan={plan as SubscriptionPlan | null} />
      </main>
      <Footer />
    </>
  )
}

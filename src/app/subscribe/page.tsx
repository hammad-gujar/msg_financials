import { createClient }    from '@/lib/supabase/server'
import { SubscribeForm }   from '@/components/subscribe/SubscribeForm'
import type { SubscriptionPlan } from '@/lib/supabase/types'

export default async function SubscribePage() {
  const supabase = createClient()

  const { data: plan } = await supabase
    .from('subscription_plans')
    .select('*')
    .eq('is_active', true)
    .maybeSingle()

  return <SubscribeForm plan={plan as SubscriptionPlan | null} />
}

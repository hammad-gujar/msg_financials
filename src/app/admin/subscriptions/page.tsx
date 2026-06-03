'use client'

import { useState, useEffect, useCallback } from 'react'
import { createClient }    from '@/lib/supabase/client'
import { Button }          from '@/components/ui/button'
import { Input }           from '@/components/ui/input'
import { Badge }           from '@/components/ui/badge'
import type { Subscription, Profile, SubscriptionPlan } from '@/lib/supabase/types'

export default function AdminSubscriptionsPage() {
  const supabase = createClient()
  const [subs,   setSubs]   = useState<(Subscription & { profile: Profile; plan: SubscriptionPlan })[]>([])
  const [users,  setUsers]  = useState<Profile[]>([])
  const [plans,  setPlans]  = useState<SubscriptionPlan[]>([])
  const [panel,  setPanel]  = useState(false)
  const [saving, setSaving] = useState(false)
  const [form,   setForm]   = useState({
    user_id: '', plan_id: '', billing_cycle: 'monthly',
    starts_at: new Date().toISOString().split('T')[0],
    expires_at: '', notes: '',
  })

  const load = useCallback(async () => {
    const [{ data: subsData }, { data: usersData }, { data: plansData }] = await Promise.all([
      supabase
        .from('subscriptions')
        .select('*, profile:profiles(*), plan:subscription_plans(*)')
        .order('created_at', { ascending: false }),
      supabase.from('profiles').select('*').eq('role', 'member').eq('is_active', true),
      supabase.from('subscription_plans').select('*').eq('is_active', true),
    ])
    setSubs((subsData ?? []) as any)
    setUsers((usersData ?? []) as Profile[])
    setPlans((plansData ?? []) as SubscriptionPlan[])
  }, [supabase])

  useEffect(() => { load() }, [load])

  async function handleCreate(e: React.FormEvent) {
    e.preventDefault()
    setSaving(true)
    await supabase.from('subscriptions').insert({
      ...form,
      is_active: true,
    })
    setSaving(false)
    setPanel(false)
    load()
  }

  async function toggleSub(sub: Subscription) {
    await supabase
      .from('subscriptions')
      .update({ is_active: !sub.is_active })
      .eq('id', sub.id)
    load()
  }

  function isExpired(sub: Subscription) {
    return new Date(sub.expires_at) < new Date()
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-extrabold text-white">Subscriptions</h1>
        <Button size="sm" onClick={() => setPanel(true)}>+ New Subscription</Button>
      </div>

      <div className="card overflow-x-auto">
        <table className="w-full text-sm min-w-[700px]">
          <thead className="border-b border-dark-200 bg-dark-100">
            <tr>
              {['Member', 'Plan', 'Cycle', 'Expires', 'Status', 'Actions'].map(h => (
                <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-zinc-400">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-dark-200">
            {subs.map(sub => (
              <tr key={sub.id} className="hover:bg-dark-100">
                <td className="px-4 py-3 font-medium text-white">
                  {(sub as any).profile?.full_name ?? 'Unknown'}
                </td>
                <td className="px-4 py-3 text-zinc-400">
                  {(sub as any).plan?.name_en ?? '—'}
                </td>
                <td className="px-4 py-3">
                  <Badge variant="zinc">{sub.billing_cycle}</Badge>
                </td>
                <td className="px-4 py-3 text-zinc-400 text-xs whitespace-nowrap">
                  {new Date(sub.expires_at).toLocaleDateString()}
                </td>
                <td className="px-4 py-3">
                  {isExpired(sub) ? (
                    <Badge variant="red">Expired</Badge>
                  ) : sub.is_active ? (
                    <Badge variant="green">Active</Badge>
                  ) : (
                    <Badge variant="zinc">Revoked</Badge>
                  )}
                </td>
                <td className="px-4 py-3">
                  <Button
                    variant={sub.is_active ? 'danger-outline' : 'outline'}
                    size="sm"
                    onClick={() => toggleSub(sub)}
                    disabled={isExpired(sub)}
                  >
                    {sub.is_active ? 'Revoke' : 'Restore'}
                  </Button>
                </td>
              </tr>
            ))}
            {subs.length === 0 && (
              <tr>
                <td colSpan={6} className="py-8 text-center text-zinc-500">No subscriptions yet.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {panel && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/60">
          <div className="flex h-full w-full max-w-md flex-col bg-dark-50 border-l border-dark-200">
            <div className="flex items-center justify-between border-b border-dark-200 px-6 py-4">
              <h2 className="font-bold text-white">New Subscription</h2>
              <Button variant="ghost" size="icon" onClick={() => setPanel(false)}>✕</Button>
            </div>

            <form onSubmit={handleCreate} className="flex-1 space-y-5 px-6 py-6">
              <div>
                <label className="block mb-1.5 text-xs text-zinc-400">Member</label>
                <select
                  value={form.user_id}
                  onChange={e => setForm(f => ({ ...f, user_id: e.target.value }))}
                  required
                  className="w-full rounded-lg border border-dark-200 bg-dark-50 px-3 py-2.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-gold/50"
                >
                  <option value="">— select member —</option>
                  {users.map(u => (
                    <option key={u.id} value={u.id}>{u.full_name ?? u.id.slice(0, 8)}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block mb-1.5 text-xs text-zinc-400">Plan</label>
                <select
                  value={form.plan_id}
                  onChange={e => setForm(f => ({ ...f, plan_id: e.target.value }))}
                  required
                  className="w-full rounded-lg border border-dark-200 bg-dark-50 px-3 py-2.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-gold/50"
                >
                  <option value="">— select plan —</option>
                  {plans.map(p => (
                    <option key={p.id} value={p.id}>{p.name_en}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block mb-1.5 text-xs text-zinc-400">Billing Cycle</label>
                <select
                  value={form.billing_cycle}
                  onChange={e => setForm(f => ({ ...f, billing_cycle: e.target.value }))}
                  className="w-full rounded-lg border border-dark-200 bg-dark-50 px-3 py-2.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-gold/50"
                >
                  <option value="monthly">Monthly</option>
                  <option value="yearly">Yearly</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block mb-1.5 text-xs text-zinc-400">Start Date</label>
                  <Input
                    type="date"
                    value={form.starts_at}
                    onChange={e => setForm(f => ({ ...f, starts_at: e.target.value }))}
                    required
                  />
                </div>
                <div>
                  <label className="block mb-1.5 text-xs text-zinc-400">Expiry Date</label>
                  <Input
                    type="date"
                    value={form.expires_at}
                    onChange={e => setForm(f => ({ ...f, expires_at: e.target.value }))}
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block mb-1.5 text-xs text-zinc-400">Admin Notes (payment info, etc.)</label>
                <textarea
                  value={form.notes}
                  onChange={e => setForm(f => ({ ...f, notes: e.target.value }))}
                  rows={3}
                  placeholder="e.g. Payment received via Easypaisa on 15 Jan 2025"
                  className="w-full rounded-lg border border-dark-200 bg-dark-50 px-3 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:ring-2 focus:ring-gold/50 resize-none"
                />
              </div>

              <div className="flex gap-3 pt-2">
                <Button type="submit" disabled={saving}>
                  {saving ? 'Saving…' : 'Create'}
                </Button>
                <Button type="button" variant="ghost" onClick={() => setPanel(false)}>Cancel</Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}

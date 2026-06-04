'use client'

import { useState, useEffect, useCallback } from 'react'
import { type ColumnDef }                   from '@tanstack/react-table'
import { createClient }                     from '@/lib/supabase/client'
import { AdminHeader }                      from '@/components/admin/AdminHeader'
import { AdminFormField }                   from '@/components/admin/AdminFormField'
import { DataTable }                        from '@/components/admin/DataTable'
import { StatusBadge }                      from '@/components/StatusBadge'
import { Icon }                             from '@/components/Icon'
import { Input }                            from '@/components/ui/input'
import type { Subscription, Profile, SubscriptionPlan } from '@/lib/supabase/types'

type SubRow = Subscription & { profile: Profile; plan: SubscriptionPlan }

function isExpired(sub: Subscription): boolean {
  return new Date(sub.expires_at) < new Date()
}

function subStatus(sub: Subscription): string {
  if (isExpired(sub)) return 'cancelled'
  if (sub.is_active) return 'active'
  return 'closed'
}

function subLabel(sub: Subscription): string {
  if (isExpired(sub)) return 'Expired'
  if (sub.is_active) return 'Active'
  return 'Revoked'
}

export default function AdminSubscriptionsPage(): React.JSX.Element {
  const supabase = createClient()
  const [subs,   setSubs]   = useState<SubRow[]>([])
  const [users,  setUsers]  = useState<Profile[]>([])
  const [plans,  setPlans]  = useState<SubscriptionPlan[]>([])
  const [panel,  setPanel]  = useState(false)
  const [saving, setSaving] = useState(false)
  const [loading, setLoading] = useState(true)
  const [form,   setForm]   = useState({
    user_id: '', plan_id: '', billing_cycle: 'monthly',
    starts_at: new Date().toISOString().split('T')[0],
    expires_at: '', notes: '',
  })

  const load = useCallback(async () => {
    setLoading(true)
    const [{ data: subsData }, { data: usersData }, { data: plansData }] = await Promise.all([
      supabase.from('subscriptions').select('*, profile:profiles(*), plan:subscription_plans(*)').order('created_at', { ascending: false }),
      supabase.from('profiles').select('*').eq('role', 'member').eq('is_active', true),
      supabase.from('subscription_plans').select('*').eq('is_active', true),
    ])
    setSubs((subsData ?? []) as SubRow[])
    setUsers((usersData ?? []) as Profile[])
    setPlans((plansData ?? []) as SubscriptionPlan[])
    setLoading(false)
  }, [supabase])

  useEffect(() => { load() }, [load])

  async function handleCreate(e: React.FormEvent) {
    e.preventDefault(); setSaving(true)
    await supabase.from('subscriptions').insert({ ...form, is_active: true })
    setSaving(false); setPanel(false); load()
  }

  async function toggleSub(sub: Subscription) {
    await supabase.from('subscriptions').update({ is_active: !sub.is_active }).eq('id', sub.id); load()
  }

  const columns: ColumnDef<SubRow>[] = [
    {
      accessorKey: 'profile', header: 'Member',
      cell: ({ row }) => (
        <span style={{ color: 'var(--color-text)', fontWeight: 500 }}>
          {(row.original as SubRow).profile?.full_name ?? 'Unknown'}
        </span>
      ),
    },
    {
      accessorKey: 'plan', header: 'Plan',
      cell: ({ row }) => (
        <span style={{ color: 'var(--color-text-mid)' }}>
          {(row.original as SubRow).plan?.name_en ?? '—'}
        </span>
      ),
    },
    {
      accessorKey: 'billing_cycle', header: 'Cycle',
      cell: ({ row }) => <span className="label" style={{ color: 'var(--color-text-mid)' }}>{row.original.billing_cycle}</span>,
    },
    {
      accessorKey: 'expires_at', header: 'Expires',
      cell: ({ row }) => (
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--fs-mono-sm)', color: isExpired(row.original) ? 'var(--color-loss)' : 'var(--color-text-faint)' }}>
          {new Date(row.original.expires_at).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })}
        </span>
      ),
    },
    {
      id: 'status', header: 'Status',
      cell: ({ row }) => <StatusBadge status={subStatus(row.original)} label={subLabel(row.original)} />,
    },
    {
      id: 'actions', header: '',
      cell: ({ row }) => (
        <button
          onClick={() => toggleSub(row.original)}
          disabled={isExpired(row.original)}
          style={{
            fontFamily: 'var(--font-display)', fontSize: 'var(--fs-label)', letterSpacing: '0.08em', textTransform: 'uppercase',
            background: 'none', border: '1px solid var(--color-line)', cursor: 'pointer', padding: '4px 10px',
            color: row.original.is_active ? 'var(--color-loss)' : 'var(--color-gain)',
            opacity: isExpired(row.original) ? 0.4 : 1,
            transition: 'border-color 150ms ease',
          }}
        >
          {row.original.is_active ? 'Revoke' : 'Restore'}
        </button>
      ),
    },
  ]

  return (
    <div>
      <AdminHeader title="Subscriptions" eyebrow="Members" action={
        <button onClick={() => setPanel(true)} className="btn-primary" style={{ padding: '10px 24px' }}>
          <span>+ New Subscription</span>
        </button>
      } />
      <DataTable data={subs} columns={columns} isLoading={loading} emptyMessage="No subscriptions yet." />

      {panel && (
        <div style={{ position: 'fixed', inset: 0, zIndex: 50, display: 'flex', justifyContent: 'flex-end', background: 'rgba(8,23,37,0.75)' }}
          onClick={e => { if (e.target === e.currentTarget) setPanel(false) }}>
          <div style={{ display: 'flex', height: '100%', width: '100%', maxWidth: '480px', flexDirection: 'column', background: 'var(--color-surface)', borderLeft: '1px solid var(--color-line)' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid var(--color-line)', padding: '20px 24px', flexShrink: 0 }}>
              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--fs-h3)', fontWeight: 700, color: 'var(--color-text)', margin: 0 }}>New Subscription</h2>
              <button onClick={() => setPanel(false)} aria-label="Close" style={{ display: 'flex', background: 'none', border: 'none', cursor: 'pointer', color: 'var(--color-text-faint)', padding: '4px' }}>
                <Icon name="x-mark" size={20} />
              </button>
            </div>
            <form onSubmit={handleCreate} style={{ flex: 1, padding: '24px', display: 'flex', flexDirection: 'column', gap: '20px', overflowY: 'auto' }}>
              <AdminFormField label="Member" required>
                <select value={form.user_id} onChange={e => setForm(f => ({ ...f, user_id: e.target.value }))} required className="admin-select">
                  <option value="">— select member —</option>
                  {users.map(u => <option key={u.id} value={u.id}>{u.full_name ?? u.id.slice(0, 8)}</option>)}
                </select>
              </AdminFormField>
              <AdminFormField label="Plan" required>
                <select value={form.plan_id} onChange={e => setForm(f => ({ ...f, plan_id: e.target.value }))} required className="admin-select">
                  <option value="">— select plan —</option>
                  {plans.map(p => <option key={p.id} value={p.id}>{p.name_en}</option>)}
                </select>
              </AdminFormField>
              <AdminFormField label="Billing Cycle">
                <select value={form.billing_cycle} onChange={e => setForm(f => ({ ...f, billing_cycle: e.target.value }))} className="admin-select">
                  <option value="monthly">Monthly</option>
                  <option value="yearly">Yearly</option>
                </select>
              </AdminFormField>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                <AdminFormField label="Start Date" required>
                  <Input type="date" value={form.starts_at} onChange={e => setForm(f => ({ ...f, starts_at: e.target.value }))} required />
                </AdminFormField>
                <AdminFormField label="Expiry Date" required>
                  <Input type="date" value={form.expires_at} onChange={e => setForm(f => ({ ...f, expires_at: e.target.value }))} required />
                </AdminFormField>
              </div>
              <AdminFormField label="Admin Notes" hint="Payment info, reference numbers, etc.">
                <textarea value={form.notes} onChange={e => setForm(f => ({ ...f, notes: e.target.value }))} rows={3} placeholder="e.g. Payment received via Easypaisa on 15 Jan 2025" className="admin-textarea" />
              </AdminFormField>
              <div style={{ display: 'flex', gap: '12px', marginTop: 'auto' }}>
                <button type="submit" disabled={saving} className="btn-primary" style={{ padding: '10px 28px', opacity: saving ? 0.7 : 1 }}>
                  <span>{saving ? 'Creating…' : 'Create'}</span>
                </button>
                <button type="button" onClick={() => setPanel(false)} className="btn-ghost">Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}

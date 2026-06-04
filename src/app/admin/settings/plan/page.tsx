'use client'

import { useState, useEffect, useCallback } from 'react'
import { createClient }                     from '@/lib/supabase/client'
import { AdminHeader }                      from '@/components/admin/AdminHeader'
import { AdminFormField }                   from '@/components/admin/AdminFormField'
import { Input }                            from '@/components/ui/input'
import type { SubscriptionPlan }            from '@/lib/supabase/types'

export default function AdminPlanPage(): React.JSX.Element {
  const supabase = createClient()
  const [plan,    setPlan]    = useState<SubscriptionPlan | null>(null)
  const [form,    setForm]    = useState({ name_en: '', name_ur: '', monthly_price: '', yearly_price: '' })
  const [saving,  setSaving]  = useState(false)
  const [saved,   setSaved]   = useState(false)

  const load = useCallback(async () => {
    const { data } = await supabase.from('subscription_plans').select('*').eq('is_active', true).limit(1).maybeSingle()
    if (data) {
      setPlan(data as SubscriptionPlan)
      setForm({ name_en: data.name_en ?? '', name_ur: data.name_ur ?? '', monthly_price: String(data.monthly_price ?? ''), yearly_price: String(data.yearly_price ?? '') })
    }
  }, [supabase])

  useEffect(() => { load() }, [load])

  async function handleSave(e: React.FormEvent) {
    e.preventDefault(); setSaving(true)
    const payload = {
      name_en: form.name_en, name_ur: form.name_ur,
      monthly_price: parseFloat(form.monthly_price) || 0,
      yearly_price:  parseFloat(form.yearly_price)  || 0,
      updated_at: new Date().toISOString(),
    }
    if (plan) {
      await supabase.from('subscription_plans').update(payload).eq('id', plan.id)
    } else {
      await supabase.from('subscription_plans').insert({ ...payload, currency: 'PKR', is_active: true })
    }
    setSaving(false); setSaved(true); setTimeout(() => setSaved(false), 3000); load()
  }

  const monthly = parseFloat(form.monthly_price) || 0
  const yearly  = parseFloat(form.yearly_price)  || 0
  const savings = monthly * 12 - yearly
  const pct     = monthly > 0 ? Math.round((1 - yearly / (monthly * 12)) * 100) : 0

  return (
    <div style={{ maxWidth: '560px' }}>
      <AdminHeader title="Pricing Plan" eyebrow="Settings" />
      <p style={{ fontFamily: 'var(--font-body)', fontSize: 'var(--fs-body-sm)', color: 'var(--color-text-mid)', marginTop: '-16px', marginBottom: '32px' }}>
        Prices are in PKR. Changes apply immediately to new subscriptions.
      </p>

      <form onSubmit={handleSave} style={{ background: 'var(--color-surface)', border: '1px solid var(--color-line)', borderTop: '2px solid var(--color-gold)', padding: '32px', display: 'flex', flexDirection: 'column', gap: '24px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
          <AdminFormField label="Plan Name (English)" required>
            <Input value={form.name_en} onChange={e => setForm(f => ({ ...f, name_en: e.target.value }))} placeholder="Standard Plan" required />
          </AdminFormField>
          <AdminFormField label="Plan Name (Urdu)">
            <Input value={form.name_ur} onChange={e => setForm(f => ({ ...f, name_ur: e.target.value }))} placeholder="سٹینڈرڈ پلان" dir="rtl" className="font-urdu" />
          </AdminFormField>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
          <AdminFormField label="Monthly Price (PKR)" required>
            <Input type="number" min="0" step="1" value={form.monthly_price} onChange={e => setForm(f => ({ ...f, monthly_price: e.target.value }))} placeholder="2500" required />
          </AdminFormField>
          <AdminFormField label="Yearly Price (PKR)" required>
            <Input type="number" min="0" step="1" value={form.yearly_price} onChange={e => setForm(f => ({ ...f, yearly_price: e.target.value }))} placeholder="25000" required />
          </AdminFormField>
        </div>

        {monthly > 0 && yearly > 0 && (
          <div style={{ background: 'var(--color-base)', border: '1px solid var(--color-line)', padding: '16px 20px' }}>
            <p className="label" style={{ color: 'var(--color-text-faint)', marginBottom: '6px' }}>Yearly Savings</p>
            <p style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--fs-mono)', fontWeight: 700, color: 'var(--color-gain)' }}>
              PKR {savings.toLocaleString()} — {pct}% off
            </p>
          </div>
        )}

        <div style={{ display: 'flex', alignItems: 'center', gap: '16px', paddingTop: '8px', borderTop: '1px solid var(--color-line)' }}>
          <button type="submit" disabled={saving} className="btn-primary" style={{ padding: '12px 32px', opacity: saving ? 0.7 : 1 }}>
            <span>{saving ? 'Saving…' : 'Save Plan'}</span>
          </button>
          {saved && (
            <span style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--fs-label)', letterSpacing: '0.1em', color: 'var(--color-gain)' }}>
              ✓ SAVED
            </span>
          )}
        </div>
      </form>

      <div style={{ marginTop: '24px', background: 'var(--color-surface)', border: '1px solid var(--color-line)', padding: '20px 24px' }}>
        <p style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--fs-label)', letterSpacing: '0.1em', color: 'var(--color-text-mid)', marginBottom: '12px' }}>
          HOW SUBSCRIPTIONS WORK
        </p>
        <ul style={{ fontFamily: 'var(--font-body)', fontSize: '12px', color: 'var(--color-text-faint)', lineHeight: 2, paddingLeft: '16px' }}>
          <li>Payments are collected manually (cash, bank transfer, Easypaisa, etc.)</li>
          <li>After payment, go to Subscriptions → New Subscription and set the expiry date</li>
          <li>The system automatically marks subscriptions as expired when the date passes</li>
          <li>You can revoke access early from the Subscriptions page</li>
        </ul>
      </div>
    </div>
  )
}

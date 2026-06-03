'use client'

import { useState, useEffect, useCallback } from 'react'
import { createClient }       from '@/lib/supabase/client'
import { Button }             from '@/components/ui/button'
import { Input }              from '@/components/ui/input'
import type { SubscriptionPlan } from '@/lib/supabase/types'

export default function AdminPlanPage() {
  const supabase = createClient()
  const [plan,    setPlan]    = useState<SubscriptionPlan | null>(null)
  const [form,    setForm]    = useState({ name_en: '', name_ur: '', monthly_price: '', yearly_price: '' })
  const [saving,  setSaving]  = useState(false)
  const [saved,   setSaved]   = useState(false)

  const load = useCallback(async () => {
    const { data } = await supabase
      .from('subscription_plans')
      .select('*')
      .eq('is_active', true)
      .limit(1)
      .maybeSingle()
    if (data) {
      setPlan(data as SubscriptionPlan)
      setForm({
        name_en:       data.name_en ?? '',
        name_ur:       data.name_ur ?? '',
        monthly_price: String(data.monthly_price ?? ''),
        yearly_price:  String(data.yearly_price ?? ''),
      })
    }
  }, [supabase])

  useEffect(() => { load() }, [load])

  async function handleSave(e: React.FormEvent) {
    e.preventDefault()
    setSaving(true)
    const payload = {
      name_en:       form.name_en,
      name_ur:       form.name_ur,
      monthly_price: parseFloat(form.monthly_price) || 0,
      yearly_price:  parseFloat(form.yearly_price)  || 0,
      updated_at:    new Date().toISOString(),
    }

    if (plan) {
      await supabase.from('subscription_plans').update(payload).eq('id', plan.id)
    } else {
      await supabase.from('subscription_plans').insert({ ...payload, currency: 'PKR', is_active: true })
    }

    setSaving(false)
    setSaved(true)
    setTimeout(() => setSaved(false), 3000)
    load()
  }

  return (
    <div className="max-w-xl space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-white">Pricing Plan</h1>
        <p className="mt-1 text-sm text-zinc-400">
          Configure the subscription plan. Prices are in PKR. Changes apply immediately to new subscriptions.
        </p>
      </div>

      <form onSubmit={handleSave} className="card space-y-6 p-6">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block mb-1.5 text-xs text-zinc-400">Plan Name (English)</label>
            <Input
              value={form.name_en}
              onChange={e => setForm(f => ({ ...f, name_en: e.target.value }))}
              placeholder="Standard Plan"
              required
            />
          </div>
          <div>
            <label className="block mb-1.5 text-xs text-zinc-400">Plan Name (Urdu)</label>
            <Input
              value={form.name_ur}
              onChange={e => setForm(f => ({ ...f, name_ur: e.target.value }))}
              placeholder="سٹینڈرڈ پلان"
              dir="rtl"
              className="font-urdu"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block mb-1.5 text-xs text-zinc-400">Monthly Price (PKR)</label>
            <Input
              type="number"
              min="0"
              step="1"
              value={form.monthly_price}
              onChange={e => setForm(f => ({ ...f, monthly_price: e.target.value }))}
              placeholder="2500"
              required
            />
          </div>
          <div>
            <label className="block mb-1.5 text-xs text-zinc-400">Yearly Price (PKR)</label>
            <Input
              type="number"
              min="0"
              step="1"
              value={form.yearly_price}
              onChange={e => setForm(f => ({ ...f, yearly_price: e.target.value }))}
              placeholder="25000"
              required
            />
          </div>
        </div>

        {form.monthly_price && form.yearly_price && (
          <div className="rounded-lg bg-dark p-4">
            <p className="text-xs text-zinc-500 mb-1">Yearly savings</p>
            <p className="text-sm font-semibold text-emerald-400">
              PKR {(parseFloat(form.monthly_price) * 12 - parseFloat(form.yearly_price)).toLocaleString()} saved
              ({Math.round((1 - parseFloat(form.yearly_price) / (parseFloat(form.monthly_price) * 12)) * 100)}% off)
            </p>
          </div>
        )}

        <div className="flex items-center gap-4">
          <Button type="submit" disabled={saving}>
            {saving ? 'Saving…' : 'Save Plan'}
          </Button>
          {saved && <span className="text-sm text-emerald-400">✓ Saved successfully</span>}
        </div>
      </form>

      <div className="card p-5">
        <h3 className="text-sm font-semibold text-white mb-2">💡 How subscriptions work</h3>
        <ul className="text-xs text-zinc-500 space-y-1.5">
          <li>• Payments are collected manually (cash, bank transfer, Easypaisa, etc.)</li>
          <li>• After payment, go to Subscriptions → New Subscription and set the expiry date</li>
          <li>• The system automatically marks subscriptions as expired when the date passes</li>
          <li>• You can revoke access early from the Subscriptions page</li>
        </ul>
      </div>
    </div>
  )
}

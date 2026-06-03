'use client'

import { useState, useEffect, useCallback } from 'react'
import { createClient } from '@/lib/supabase/client'
import { Button }       from '@/components/ui/button'
import { Input }        from '@/components/ui/input'
import { Badge }        from '@/components/ui/badge'
import type { Signal }  from '@/lib/supabase/types'

const EMPTY: Partial<Signal> = {
  asset: 'XAUUSD', direction: 'buy', status: 'active',
  is_published: false, notes_en: '', notes_ur: '',
}

export default function AdminSignalsPage() {
  const supabase = createClient()
  const [signals,  setSignals]  = useState<Signal[]>([])
  const [form,     setForm]     = useState<Partial<Signal>>(EMPTY)
  const [editing,  setEditing]  = useState<string | null>(null)
  const [panel,    setPanel]    = useState(false)
  const [saving,   setSaving]   = useState(false)

  const load = useCallback(async () => {
    const { data } = await supabase
      .from('signals')
      .select('*')
      .order('created_at', { ascending: false })
    setSignals((data ?? []) as Signal[])
  }, [supabase])

  useEffect(() => { load() }, [load])

  function openNew()         { setForm(EMPTY); setEditing(null); setPanel(true) }
  function openEdit(s: Signal) { setForm(s);  setEditing(s.id); setPanel(true) }

  async function handleSave() {
    setSaving(true)
    const payload = {
      ...form,
      published_at: form.is_published && !form.published_at
        ? new Date().toISOString()
        : form.published_at,
    }
    if (editing) {
      await supabase.from('signals').update(payload).eq('id', editing)
    } else {
      await supabase.from('signals').insert(payload)
    }
    setSaving(false)
    setPanel(false)
    load()
  }

  async function handleDelete(id: string) {
    if (!confirm('Delete this signal?')) return
    await supabase.from('signals').delete().eq('id', id)
    load()
  }

  async function togglePublish(signal: Signal) {
    await supabase
      .from('signals')
      .update({
        is_published: !signal.is_published,
        published_at: !signal.is_published ? new Date().toISOString() : null,
      })
      .eq('id', signal.id)
    load()
  }

  const field = (key: keyof Signal) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => setForm(f => ({ ...f, [key]: e.target.value }))

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-extrabold text-white">Trading Signals</h1>
        <Button size="sm" onClick={openNew}>+ New Signal</Button>
      </div>

      <div className="card overflow-x-auto">
        <table className="w-full text-sm min-w-[640px]">
          <thead className="border-b border-dark-200 bg-dark-100">
            <tr>
              {['Asset', 'Direction', 'Entry', 'SL', 'TP1', 'Status', 'Published', 'Actions'].map(h => (
                <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-zinc-400">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-dark-200">
            {signals.map(sig => (
              <tr key={sig.id} className="hover:bg-dark-100 transition-colors">
                <td className="px-4 py-3 font-bold text-white">{sig.asset}</td>
                <td className="px-4 py-3">
                  <Badge variant={sig.direction === 'buy' ? 'green' : 'red'}>
                    {sig.direction.toUpperCase()}
                  </Badge>
                </td>
                <td className="px-4 py-3 text-zinc-300">{sig.entry_price ?? '—'}</td>
                <td className="px-4 py-3 text-red-400">{sig.stop_loss ?? '—'}</td>
                <td className="px-4 py-3 text-emerald-400">{sig.take_profit_1 ?? '—'}</td>
                <td className="px-4 py-3">
                  <Badge variant={sig.status === 'active' ? 'blue' : sig.status === 'closed' ? 'zinc' : 'red'}>
                    {sig.status}
                  </Badge>
                </td>
                <td className="px-4 py-3">
                  <button
                    onClick={() => togglePublish(sig)}
                    className={`text-xs font-semibold ${sig.is_published ? 'text-emerald-400' : 'text-zinc-500'}`}
                  >
                    {sig.is_published ? '● Live' : '○ Draft'}
                  </button>
                </td>
                <td className="px-4 py-3">
                  <div className="flex gap-2">
                    <Button variant="ghost" size="sm" onClick={() => openEdit(sig)}>Edit</Button>
                    <Button variant="danger-outline" size="sm" onClick={() => handleDelete(sig.id)}>Del</Button>
                  </div>
                </td>
              </tr>
            ))}
            {signals.length === 0 && (
              <tr>
                <td colSpan={8} className="py-8 text-center text-zinc-500">No signals yet.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Panel */}
      {panel && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/60">
          <div className="flex h-full w-full max-w-lg flex-col bg-dark-50 border-l border-dark-200 overflow-y-auto">
            <div className="flex items-center justify-between border-b border-dark-200 px-6 py-4">
              <h2 className="font-bold text-white">{editing ? 'Edit Signal' : 'New Signal'}</h2>
              <Button variant="ghost" size="icon" onClick={() => setPanel(false)}>✕</Button>
            </div>

            <div className="flex-1 space-y-4 px-6 py-6">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block mb-1.5 text-xs text-zinc-400">Asset</label>
                  <Input value={form.asset ?? ''} onChange={field('asset')} placeholder="XAUUSD" />
                </div>
                <div>
                  <label className="block mb-1.5 text-xs text-zinc-400">Direction</label>
                  <select
                    value={form.direction ?? 'buy'}
                    onChange={field('direction')}
                    className="w-full rounded-lg border border-dark-200 bg-dark-50 px-3 py-2.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-gold/50"
                  >
                    <option value="buy">BUY</option>
                    <option value="sell">SELL</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block mb-1.5 text-xs text-zinc-400">Entry Price</label>
                  <Input type="number" step="0.00001" value={form.entry_price ?? ''} onChange={field('entry_price')} />
                </div>
                <div>
                  <label className="block mb-1.5 text-xs text-zinc-400">Stop Loss</label>
                  <Input type="number" step="0.00001" value={form.stop_loss ?? ''} onChange={field('stop_loss')} />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4">
                {(['take_profit_1', 'take_profit_2', 'take_profit_3'] as const).map((key, i) => (
                  <div key={key}>
                    <label className="block mb-1.5 text-xs text-zinc-400">TP{i + 1}</label>
                    <Input type="number" step="0.00001" value={form[key] ?? ''} onChange={field(key)} />
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block mb-1.5 text-xs text-zinc-400">Status</label>
                  <select
                    value={form.status ?? 'active'}
                    onChange={field('status')}
                    className="w-full rounded-lg border border-dark-200 bg-dark-50 px-3 py-2.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-gold/50"
                  >
                    <option value="active">Active</option>
                    <option value="closed">Closed</option>
                    <option value="cancelled">Cancelled</option>
                  </select>
                </div>
                <div>
                  <label className="block mb-1.5 text-xs text-zinc-400">Result</label>
                  <select
                    value={form.result ?? ''}
                    onChange={field('result')}
                    className="w-full rounded-lg border border-dark-200 bg-dark-50 px-3 py-2.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-gold/50"
                  >
                    <option value="">— none —</option>
                    <option value="win">Win</option>
                    <option value="loss">Loss</option>
                    <option value="breakeven">Breakeven</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block mb-1.5 text-xs text-zinc-400">Notes (English)</label>
                <textarea
                  value={form.notes_en ?? ''}
                  onChange={field('notes_en')}
                  rows={3}
                  className="w-full rounded-lg border border-dark-200 bg-dark-50 px-3 py-2.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-gold/50 resize-none"
                />
              </div>

              <div>
                <label className="block mb-1.5 text-xs text-zinc-400">Notes (Urdu)</label>
                <textarea
                  value={form.notes_ur ?? ''}
                  onChange={field('notes_ur')}
                  rows={3}
                  dir="rtl"
                  className="w-full rounded-lg border border-dark-200 bg-dark-50 px-3 py-2.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-gold/50 resize-none font-urdu"
                />
              </div>

              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={form.is_published ?? false}
                  onChange={e => setForm(f => ({ ...f, is_published: e.target.checked }))}
                  className="h-4 w-4 rounded accent-gold"
                />
                <span className="text-sm text-zinc-300">Publish immediately (visible to subscribers)</span>
              </label>
            </div>

            <div className="flex gap-3 border-t border-dark-200 px-6 py-4">
              <Button onClick={handleSave} disabled={saving}>
                {saving ? 'Saving…' : 'Save Signal'}
              </Button>
              <Button variant="ghost" onClick={() => setPanel(false)}>Cancel</Button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

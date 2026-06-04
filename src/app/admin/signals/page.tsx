'use client'

import { useState, useEffect, useCallback } from 'react'
import { type ColumnDef }                   from '@tanstack/react-table'
import { createClient }                     from '@/lib/supabase/client'
import { AdminHeader }                      from '@/components/admin/AdminHeader'
import { AdminFormField }                   from '@/components/admin/AdminFormField'
import { ConfirmDialog }                    from '@/components/admin/ConfirmDialog'
import { DataTable }                        from '@/components/admin/DataTable'
import { StatusBadge }                      from '@/components/StatusBadge'
import { Icon }                             from '@/components/Icon'
import { Input }                            from '@/components/ui/input'
import type { Signal }                      from '@/lib/supabase/types'

const EMPTY: Partial<Signal> = {
  asset: 'XAUUSD', direction: 'buy', status: 'active',
  is_published: false, notes_en: '', notes_ur: '',
}

function MonoVal({ v }: { v: number | null | undefined }): React.JSX.Element {
  if (v == null) return <span style={{ color: 'var(--color-text-faint)' }}>—</span>
  return <span style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--fs-mono-sm)' }}>{v}</span>
}

export default function AdminSignalsPage(): React.JSX.Element {
  const supabase = createClient()
  const [signals,  setSignals]  = useState<Signal[]>([])
  const [form,     setForm]     = useState<Partial<Signal>>(EMPTY)
  const [editing,  setEditing]  = useState<string | null>(null)
  const [panel,    setPanel]    = useState(false)
  const [saving,   setSaving]   = useState(false)
  const [loading,  setLoading]  = useState(true)

  const load = useCallback(async () => {
    setLoading(true)
    const { data } = await supabase.from('signals').select('*').order('created_at', { ascending: false })
    setSignals((data ?? []) as Signal[])
    setLoading(false)
  }, [supabase])

  useEffect(() => { load() }, [load])

  function openNew()            { setForm(EMPTY); setEditing(null); setPanel(true) }
  function openEdit(s: Signal)  { setForm(s); setEditing(s.id); setPanel(true) }

  async function handleSave() {
    setSaving(true)
    const payload = {
      ...form,
      published_at: form.is_published && !form.published_at ? new Date().toISOString() : form.published_at,
    }
    if (editing) {
      await supabase.from('signals').update(payload).eq('id', editing)
    } else {
      await supabase.from('signals').insert(payload)
    }
    setSaving(false); setPanel(false); load()
  }

  async function handleDelete(id: string) {
    await supabase.from('signals').delete().eq('id', id); load()
  }

  async function togglePublish(signal: Signal) {
    await supabase.from('signals').update({
      is_published: !signal.is_published,
      published_at: !signal.is_published ? new Date().toISOString() : null,
    }).eq('id', signal.id)
    load()
  }

  const field = (key: keyof Signal) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
      setForm(f => ({ ...f, [key]: e.target.value }))

  const columns: ColumnDef<Signal>[] = [
    {
      accessorKey: 'asset', header: 'Asset',
      cell: ({ row }) => (
        <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, color: 'var(--color-text)' }}>
          {row.original.asset}
        </span>
      ),
    },
    {
      accessorKey: 'direction', header: 'Dir',
      cell: ({ row }) => (
        <StatusBadge status={row.original.direction === 'buy' ? 'active' : 'loss'} label={row.original.direction.toUpperCase()} />
      ),
    },
    { accessorKey: 'entry_price', header: 'Entry', cell: ({ row }) => <MonoVal v={row.original.entry_price} /> },
    { accessorKey: 'stop_loss',   header: 'SL',    cell: ({ row }) => <MonoVal v={row.original.stop_loss} /> },
    { accessorKey: 'take_profit_1', header: 'TP1', cell: ({ row }) => <MonoVal v={row.original.take_profit_1} /> },
    {
      accessorKey: 'status', header: 'Status',
      cell: ({ row }) => <StatusBadge status={row.original.status ?? 'pending'} />,
    },
    {
      accessorKey: 'is_published', header: 'Live',
      cell: ({ row }) => (
        <button
          onClick={() => togglePublish(row.original)}
          style={{
            fontFamily: 'var(--font-display)', fontSize: 'var(--fs-label)', letterSpacing: '0.1em',
            textTransform: 'uppercase', background: 'none', border: 'none', cursor: 'pointer',
            color: row.original.is_published ? 'var(--color-gain)' : 'var(--color-text-faint)',
          }}
        >
          {row.original.is_published ? '● Live' : '○ Draft'}
        </button>
      ),
    },
    {
      id: 'actions', header: '',
      cell: ({ row }) => (
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <button onClick={() => openEdit(row.original)} aria-label="Edit signal"
            style={{ display: 'flex', background: 'none', border: 'none', cursor: 'pointer', color: 'var(--color-text-faint)', padding: '4px', transition: 'color 150ms ease' }}
            onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = 'var(--color-gold)' }}
            onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = 'var(--color-text-faint)' }}>
            <Icon name="edit" size={14} />
          </button>
          <ConfirmDialog onConfirm={() => handleDelete(row.original.id)} />
        </div>
      ),
    },
  ]

  return (
    <div>
      <AdminHeader title="Trading Signals" eyebrow="Trading" action={
        <button onClick={openNew} className="btn-primary" style={{ padding: '10px 24px' }}>
          <span>+ New Signal</span>
        </button>
      } />
      <DataTable data={signals} columns={columns} isLoading={loading} emptyMessage="No signals yet." />

      {panel && (
        <div style={{ position: 'fixed', inset: 0, zIndex: 50, display: 'flex', justifyContent: 'flex-end', background: 'rgba(8,23,37,0.75)' }}
          onClick={e => { if (e.target === e.currentTarget) setPanel(false) }}>
          <div style={{ display: 'flex', height: '100%', width: '100%', maxWidth: '560px', flexDirection: 'column', background: 'var(--color-surface)', borderLeft: '1px solid var(--color-line)', overflowY: 'auto' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid var(--color-line)', padding: '20px 24px', flexShrink: 0 }}>
              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--fs-h3)', fontWeight: 700, color: 'var(--color-text)', margin: 0 }}>
                {editing ? 'Edit Signal' : 'New Signal'}
              </h2>
              <button onClick={() => setPanel(false)} aria-label="Close" style={{ display: 'flex', background: 'none', border: 'none', cursor: 'pointer', color: 'var(--color-text-faint)', padding: '4px' }}>
                <Icon name="x-mark" size={20} />
              </button>
            </div>
            <div style={{ flex: 1, padding: '24px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                <AdminFormField label="Asset" required>
                  <Input value={form.asset ?? ''} onChange={field('asset')} placeholder="XAUUSD" />
                </AdminFormField>
                <AdminFormField label="Direction">
                  <select value={form.direction ?? 'buy'} onChange={field('direction')} className="admin-select">
                    <option value="buy">BUY</option>
                    <option value="sell">SELL</option>
                  </select>
                </AdminFormField>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                <AdminFormField label="Entry Price">
                  <Input type="number" step="0.00001" value={form.entry_price ?? ''} onChange={field('entry_price')} />
                </AdminFormField>
                <AdminFormField label="Stop Loss">
                  <Input type="number" step="0.00001" value={form.stop_loss ?? ''} onChange={field('stop_loss')} />
                </AdminFormField>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '16px' }}>
                {(['take_profit_1', 'take_profit_2', 'take_profit_3'] as const).map((key, i) => (
                  <AdminFormField key={key} label={`TP${i + 1}`}>
                    <Input type="number" step="0.00001" value={form[key] ?? ''} onChange={field(key)} />
                  </AdminFormField>
                ))}
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                <AdminFormField label="Status">
                  <select value={form.status ?? 'active'} onChange={field('status')} className="admin-select">
                    <option value="active">Active</option>
                    <option value="closed">Closed</option>
                    <option value="cancelled">Cancelled</option>
                  </select>
                </AdminFormField>
                <AdminFormField label="Result">
                  <select value={form.result ?? ''} onChange={field('result')} className="admin-select">
                    <option value="">— none —</option>
                    <option value="win">Win</option>
                    <option value="loss">Loss</option>
                    <option value="breakeven">Breakeven</option>
                  </select>
                </AdminFormField>
              </div>
              <AdminFormField label="Notes (English)">
                <textarea value={form.notes_en ?? ''} onChange={field('notes_en')} rows={3} className="admin-textarea" />
              </AdminFormField>
              <AdminFormField label="Notes (Urdu)">
                <textarea value={form.notes_ur ?? ''} onChange={field('notes_ur')} rows={3} dir="rtl" className="admin-textarea font-urdu" />
              </AdminFormField>
              <label style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer' }}>
                <input type="checkbox" checked={form.is_published ?? false}
                  onChange={e => setForm(f => ({ ...f, is_published: e.target.checked }))}
                  style={{ width: '16px', height: '16px', accentColor: 'var(--color-gold)' }} />
                <span style={{ fontFamily: 'var(--font-body)', fontSize: 'var(--fs-body-sm)', color: 'var(--color-text-mid)' }}>
                  Publish immediately (visible to subscribers)
                </span>
              </label>
            </div>
            <div style={{ display: 'flex', gap: '12px', borderTop: '1px solid var(--color-line)', padding: '20px 24px', flexShrink: 0 }}>
              <button onClick={handleSave} disabled={saving} className="btn-primary" style={{ padding: '10px 28px', opacity: saving ? 0.7 : 1 }}>
                <span>{saving ? 'Saving…' : 'Save Signal'}</span>
              </button>
              <button onClick={() => setPanel(false)} className="btn-ghost">Cancel</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

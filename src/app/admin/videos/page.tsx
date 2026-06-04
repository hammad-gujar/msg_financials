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
import type { Video }                       from '@/lib/supabase/types'

const PLACEMENTS = ['hero', 'forecast', 'courses']

const EMPTY: Partial<Video> = {
  title_en: '', title_ur: '', youtube_id: '',
  placement: 'hero', is_active: true, sort_order: 0,
}

export default function AdminVideosPage(): React.JSX.Element {
  const supabase = createClient()
  const [videos,  setVideos]  = useState<Video[]>([])
  const [form,    setForm]    = useState<Partial<Video>>(EMPTY)
  const [editing, setEditing] = useState<string | null>(null)
  const [panel,   setPanel]   = useState(false)
  const [saving,  setSaving]  = useState(false)
  const [loading, setLoading] = useState(true)

  const load = useCallback(async () => {
    setLoading(true)
    const { data } = await supabase.from('videos').select('*').order('sort_order')
    setVideos((data ?? []) as Video[])
    setLoading(false)
  }, [supabase])

  useEffect(() => { load() }, [load])

  async function handleSave() {
    setSaving(true)
    if (editing) {
      await supabase.from('videos').update(form).eq('id', editing)
    } else {
      await supabase.from('videos').insert(form)
    }
    setSaving(false); setPanel(false); load()
  }

  async function handleDelete(id: string) {
    await supabase.from('videos').delete().eq('id', id); load()
  }

  const columns: ColumnDef<Video>[] = [
    {
      accessorKey: 'title_en', header: 'Title',
      cell: ({ row }) => (
        <span style={{ fontWeight: 500, color: 'var(--color-text)', display: 'block', maxWidth: '240px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
          {row.original.title_en ?? '—'}
        </span>
      ),
    },
    {
      accessorKey: 'youtube_id', header: 'YouTube ID',
      cell: ({ row }) => (
        <a href={`https://youtube.com/watch?v=${row.original.youtube_id}`} target="_blank" rel="noopener noreferrer"
          style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--fs-mono-sm)', color: 'var(--color-gold)', textDecoration: 'none' }}
          onMouseEnter={e => { (e.currentTarget as HTMLElement).style.textDecoration = 'underline' }}
          onMouseLeave={e => { (e.currentTarget as HTMLElement).style.textDecoration = 'none' }}>
          {row.original.youtube_id}
        </a>
      ),
    },
    {
      accessorKey: 'placement', header: 'Placement',
      cell: ({ row }) => <span className="label" style={{ color: 'var(--color-text-mid)' }}>{row.original.placement ?? '—'}</span>,
    },
    {
      accessorKey: 'is_active', header: 'Status',
      cell: ({ row }) => <StatusBadge status={row.original.is_active ? 'active' : 'closed'} label={row.original.is_active ? 'Active' : 'Hidden'} />,
    },
    {
      id: 'actions', header: '',
      cell: ({ row }) => (
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <button onClick={() => { setForm(row.original); setEditing(row.original.id); setPanel(true) }} aria-label="Edit video"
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
      <AdminHeader title="YouTube Videos" eyebrow="Content" action={
        <button onClick={() => { setForm(EMPTY); setEditing(null); setPanel(true) }} className="btn-primary" style={{ padding: '10px 24px' }}>
          <span>+ New Video</span>
        </button>
      } />
      <DataTable data={videos} columns={columns} isLoading={loading} emptyMessage="No videos configured yet." />

      {panel && (
        <div style={{ position: 'fixed', inset: 0, zIndex: 50, display: 'flex', justifyContent: 'flex-end', background: 'rgba(8,23,37,0.75)' }}
          onClick={e => { if (e.target === e.currentTarget) setPanel(false) }}>
          <div style={{ display: 'flex', height: '100%', width: '100%', maxWidth: '480px', flexDirection: 'column', background: 'var(--color-surface)', borderLeft: '1px solid var(--color-line)' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid var(--color-line)', padding: '20px 24px', flexShrink: 0 }}>
              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--fs-h3)', fontWeight: 700, color: 'var(--color-text)', margin: 0 }}>
                {editing ? 'Edit Video' : 'New Video'}
              </h2>
              <button onClick={() => setPanel(false)} aria-label="Close" style={{ display: 'flex', background: 'none', border: 'none', cursor: 'pointer', color: 'var(--color-text-faint)', padding: '4px' }}>
                <Icon name="x-mark" size={20} />
              </button>
            </div>
            <div style={{ flex: 1, padding: '24px', display: 'flex', flexDirection: 'column', gap: '20px', overflowY: 'auto' }}>
              <AdminFormField label="Title (English)">
                <Input value={form.title_en ?? ''} onChange={e => setForm(f => ({ ...f, title_en: e.target.value }))} placeholder="Today's Gold Forecast" />
              </AdminFormField>
              <AdminFormField label="Title (Urdu)">
                <Input value={form.title_ur ?? ''} onChange={e => setForm(f => ({ ...f, title_ur: e.target.value }))} dir="rtl" className="font-urdu" />
              </AdminFormField>
              <AdminFormField label="YouTube Video ID" hint="e.g. dQw4w9WgXcQ from youtube.com/watch?v=dQw4w9WgXcQ">
                <Input value={form.youtube_id ?? ''} onChange={e => setForm(f => ({ ...f, youtube_id: e.target.value }))} placeholder="dQw4w9WgXcQ" dir="ltr" />
              </AdminFormField>
              <AdminFormField label="Placement">
                <select value={form.placement ?? 'hero'} onChange={e => setForm(f => ({ ...f, placement: e.target.value }))} className="admin-select">
                  {PLACEMENTS.map(p => <option key={p} value={p}>{p}</option>)}
                </select>
              </AdminFormField>
              <AdminFormField label="Sort Order">
                <Input type="number" value={form.sort_order ?? 0} onChange={e => setForm(f => ({ ...f, sort_order: parseInt(e.target.value) }))} />
              </AdminFormField>
              <label style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer' }}>
                <input type="checkbox" checked={form.is_active ?? true} onChange={e => setForm(f => ({ ...f, is_active: e.target.checked }))}
                  style={{ width: '16px', height: '16px', accentColor: 'var(--color-gold)' }} />
                <span style={{ fontFamily: 'var(--font-body)', fontSize: 'var(--fs-body-sm)', color: 'var(--color-text-mid)' }}>
                  Active (visible on site)
                </span>
              </label>
            </div>
            <div style={{ display: 'flex', gap: '12px', borderTop: '1px solid var(--color-line)', padding: '20px 24px', flexShrink: 0 }}>
              <button onClick={handleSave} disabled={saving} className="btn-primary" style={{ padding: '10px 28px', opacity: saving ? 0.7 : 1 }}>
                <span>{saving ? 'Saving…' : 'Save Video'}</span>
              </button>
              <button onClick={() => setPanel(false)} className="btn-ghost">Cancel</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

'use client'

import { useState, useEffect, useCallback } from 'react'
import { type ColumnDef }                   from '@tanstack/react-table'
import { createClient }                     from '@/lib/supabase/client'
import { slugify }                          from '@/lib/utils'
import { AdminHeader }                      from '@/components/admin/AdminHeader'
import { AdminFormField }                   from '@/components/admin/AdminFormField'
import { ConfirmDialog }                    from '@/components/admin/ConfirmDialog'
import { DataTable }                        from '@/components/admin/DataTable'
import { StatusBadge }                      from '@/components/StatusBadge'
import { Icon }                             from '@/components/Icon'
import { Input }                            from '@/components/ui/input'
import type { Post }                        from '@/lib/supabase/types'

const EMPTY_FORM: Partial<Post> = {
  slug: '', title_en: '', title_ur: '',
  body_en: '', body_ur: '', excerpt_en: '', excerpt_ur: '',
  category: null, status: 'draft',
}

function MonoDate({ iso }: { iso: string | null }): React.JSX.Element {
  if (!iso) return <span style={{ color: 'var(--color-text-faint)' }}>—</span>
  return (
    <span style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--fs-mono-sm)', color: 'var(--color-text-faint)' }}>
      {new Date(iso).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })}
    </span>
  )
}

function SlidePanel({
  open, title, onClose, children,
}: { open: boolean; title: string; onClose: () => void; children: React.ReactNode }): React.JSX.Element | null {
  if (!open) return null
  return (
    <div
      style={{ position: 'fixed', inset: 0, zIndex: 50, display: 'flex', justifyContent: 'flex-end', background: 'rgba(8,23,37,0.75)' }}
      onClick={e => { if (e.target === e.currentTarget) onClose() }}
    >
      <div style={{ display: 'flex', height: '100%', width: '100%', maxWidth: '720px', flexDirection: 'column', background: 'var(--color-surface)', borderLeft: '1px solid var(--color-line)', overflowY: 'auto' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid var(--color-line)', padding: '20px 24px', flexShrink: 0 }}>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--fs-h3)', fontWeight: 700, color: 'var(--color-text)', margin: 0 }}>{title}</h2>
          <button onClick={onClose} aria-label="Close" style={{ display: 'flex', background: 'none', border: 'none', cursor: 'pointer', color: 'var(--color-text-faint)', padding: '4px' }}>
            <Icon name="x-mark" size={20} />
          </button>
        </div>
        {children}
      </div>
    </div>
  )
}

export default function AdminPostsPage(): React.JSX.Element {
  const supabase = createClient()
  const [posts,   setPosts]   = useState<Post[]>([])
  const [form,    setForm]    = useState<Partial<Post>>(EMPTY_FORM)
  const [editing, setEditing] = useState<string | null>(null)
  const [panel,   setPanel]   = useState(false)
  const [saving,  setSaving]  = useState(false)
  const [loading, setLoading] = useState(true)

  const load = useCallback(async () => {
    setLoading(true)
    const { data } = await supabase.from('posts').select('*').order('created_at', { ascending: false })
    setPosts((data ?? []) as Post[])
    setLoading(false)
  }, [supabase])

  useEffect(() => { load() }, [load])

  function openNew() { setForm(EMPTY_FORM); setEditing(null); setPanel(true) }
  function openEdit(post: Post) { setForm(post); setEditing(post.id); setPanel(true) }

  async function handleSave() {
    setSaving(true)
    const payload = {
      ...form,
      slug: form.slug || slugify(form.title_en ?? ''),
      published_at: form.status === 'published' ? (form.published_at ?? new Date().toISOString()) : null,
    }
    if (editing) {
      await supabase.from('posts').update(payload).eq('id', editing)
    } else {
      await supabase.from('posts').insert(payload)
    }
    setSaving(false); setPanel(false); load()
  }

  async function handleDelete(id: string) {
    await supabase.from('posts').delete().eq('id', id); load()
  }

  const columns: ColumnDef<Post>[] = [
    {
      accessorKey: 'title_en', header: 'Title',
      cell: ({ row }) => (
        <span style={{ fontWeight: 500, color: 'var(--color-text)', display: 'block', maxWidth: '280px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
          {row.original.title_en ?? '(no title)'}
        </span>
      ),
    },
    {
      accessorKey: 'category', header: 'Category',
      cell: ({ row }) => row.original.category
        ? <StatusBadge status={row.original.category} />
        : <span style={{ color: 'var(--color-text-faint)' }}>—</span>,
    },
    {
      accessorKey: 'status', header: 'Status',
      cell: ({ row }) => <StatusBadge status={row.original.status ?? 'draft'} />,
    },
    {
      accessorKey: 'published_at', header: 'Published',
      cell: ({ row }) => <MonoDate iso={row.original.published_at ?? null} />,
    },
    {
      id: 'actions', header: '',
      cell: ({ row }) => (
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <button onClick={() => openEdit(row.original)} aria-label="Edit post"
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
      <AdminHeader title="Blog Posts" eyebrow="Content" action={
        <button onClick={openNew} className="btn-primary" style={{ padding: '10px 24px' }}>
          <span>+ New Post</span>
        </button>
      } />
      <DataTable data={posts} columns={columns} isLoading={loading} emptyMessage="No posts yet." />

      <SlidePanel open={panel} title={editing ? 'Edit Post' : 'New Post'} onClose={() => setPanel(false)}>
        <div style={{ flex: 1, padding: '24px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
            <AdminFormField label="Title (English)" required>
              <Input value={form.title_en ?? ''} onChange={e => setForm(f => ({ ...f, title_en: e.target.value }))} placeholder="Gold Price Action" />
            </AdminFormField>
            <AdminFormField label="Title (Urdu)">
              <Input value={form.title_ur ?? ''} onChange={e => setForm(f => ({ ...f, title_ur: e.target.value }))} placeholder="گولڈ پرائس ایکشن" dir="rtl" className="font-urdu" />
            </AdminFormField>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
            <AdminFormField label="Slug (URL)">
              <Input value={form.slug ?? ''} onChange={e => setForm(f => ({ ...f, slug: e.target.value }))} placeholder="gold-price-action" />
            </AdminFormField>
            <AdminFormField label="Category">
              <select value={form.category ?? ''} onChange={e => setForm(f => ({ ...f, category: e.target.value as Post['category'] }))} className="admin-select">
                <option value="">— select —</option>
                <option value="analysis">Analysis</option>
                <option value="forecast">Forecast</option>
                <option value="education">Education</option>
              </select>
            </AdminFormField>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
            <AdminFormField label="Excerpt (English)">
              <textarea value={form.excerpt_en ?? ''} onChange={e => setForm(f => ({ ...f, excerpt_en: e.target.value }))} rows={3} className="admin-textarea" style={{ minHeight: '80px' }} />
            </AdminFormField>
            <AdminFormField label="Excerpt (Urdu)">
              <textarea value={form.excerpt_ur ?? ''} onChange={e => setForm(f => ({ ...f, excerpt_ur: e.target.value }))} rows={3} dir="rtl" className="admin-textarea font-urdu" style={{ minHeight: '80px' }} />
            </AdminFormField>
          </div>
          <AdminFormField label="Body (English)">
            <textarea value={form.body_en ?? ''} onChange={e => setForm(f => ({ ...f, body_en: e.target.value }))} rows={10} placeholder="Write your post in English…" className="admin-textarea" />
          </AdminFormField>
          <AdminFormField label="Body (Urdu)">
            <textarea value={form.body_ur ?? ''} onChange={e => setForm(f => ({ ...f, body_ur: e.target.value }))} rows={10} dir="rtl" placeholder="اردو میں اپنی پوسٹ لکھیں…" className="admin-textarea font-urdu" />
          </AdminFormField>
          <AdminFormField label="Cover Image URL">
            <Input value={form.cover_image ?? ''} onChange={e => setForm(f => ({ ...f, cover_image: e.target.value }))} placeholder="https://…" />
          </AdminFormField>
          <AdminFormField label="Status">
            <div style={{ display: 'flex', gap: '20px', padding: '8px 0' }}>
              {(['draft', 'published'] as const).map(s => (
                <label key={s} style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
                  <input type="radio" value={s} checked={form.status === s} onChange={() => setForm(f => ({ ...f, status: s }))} style={{ accentColor: 'var(--color-gold)' }} />
                  <span style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--fs-label)', letterSpacing: '0.1em', textTransform: 'uppercase', color: form.status === s ? 'var(--color-gold)' : 'var(--color-text-mid)' }}>{s}</span>
                </label>
              ))}
            </div>
          </AdminFormField>
        </div>
        <div style={{ display: 'flex', gap: '12px', borderTop: '1px solid var(--color-line)', padding: '20px 24px', flexShrink: 0 }}>
          <button onClick={handleSave} disabled={saving} className="btn-primary" style={{ padding: '10px 28px', opacity: saving ? 0.7 : 1 }}>
            <span>{saving ? 'Saving…' : editing ? 'Save Changes' : 'Create Post'}</span>
          </button>
          <button onClick={() => setPanel(false)} className="btn-ghost">Cancel</button>
        </div>
      </SlidePanel>
    </div>
  )
}

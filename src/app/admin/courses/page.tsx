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
import type { Course }                      from '@/lib/supabase/types'

const EMPTY: Partial<Course> = {
  slug: '', title_en: '', title_ur: '',
  description_en: '', description_ur: '',
  price: 0, currency: 'PKR',
  mode: 'both', status: 'draft', sort_order: 0,
}

export default function AdminCoursesPage(): React.JSX.Element {
  const supabase = createClient()
  const [courses,  setCourses]  = useState<Course[]>([])
  const [form,     setForm]     = useState<Partial<Course>>(EMPTY)
  const [editing,  setEditing]  = useState<string | null>(null)
  const [panel,    setPanel]    = useState(false)
  const [saving,   setSaving]   = useState(false)
  const [loading,  setLoading]  = useState(true)

  const load = useCallback(async () => {
    setLoading(true)
    const { data } = await supabase.from('courses').select('*').order('sort_order', { ascending: true })
    setCourses((data ?? []) as Course[])
    setLoading(false)
  }, [supabase])

  useEffect(() => { load() }, [load])

  function openNew()            { setForm(EMPTY); setEditing(null); setPanel(true) }
  function openEdit(c: Course)  { setForm(c); setEditing(c.id); setPanel(true) }

  async function handleSave() {
    setSaving(true)
    const payload = { ...form, slug: form.slug || slugify(form.title_en ?? '') }
    if (editing) {
      await supabase.from('courses').update(payload).eq('id', editing)
    } else {
      await supabase.from('courses').insert(payload)
    }
    setSaving(false); setPanel(false); load()
  }

  async function handleDelete(id: string) {
    await supabase.from('courses').delete().eq('id', id); load()
  }

  async function toggleStatus(course: Course) {
    await supabase.from('courses').update({ status: course.status === 'published' ? 'draft' : 'published' }).eq('id', course.id)
    load()
  }

  const columns: ColumnDef<Course>[] = [
    {
      accessorKey: 'title_en', header: 'Title',
      cell: ({ row }) => (
        <span style={{ fontWeight: 500, color: 'var(--color-text)', display: 'block', maxWidth: '260px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
          {row.original.title_en ?? '(no title)'}
        </span>
      ),
    },
    {
      accessorKey: 'mode', header: 'Mode',
      cell: ({ row }) => (
        <span className="label" style={{ color: 'var(--color-text-mid)' }}>{row.original.mode}</span>
      ),
    },
    {
      accessorKey: 'price', header: 'Price',
      cell: ({ row }) => row.original.price === 0
        ? <span style={{ color: 'var(--color-gain)', fontFamily: 'var(--font-mono)', fontSize: 'var(--fs-mono-sm)' }}>Free</span>
        : <span style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--fs-mono-sm)', color: 'var(--color-text)' }}>PKR {Number(row.original.price).toLocaleString()}</span>,
    },
    {
      accessorKey: 'status', header: 'Status',
      cell: ({ row }) => (
        <button onClick={() => toggleStatus(row.original)} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}>
          <StatusBadge status={row.original.status ?? 'draft'} />
        </button>
      ),
    },
    {
      accessorKey: 'sort_order', header: '#',
      cell: ({ row }) => <span style={{ color: 'var(--color-text-faint)', fontFamily: 'var(--font-mono)', fontSize: 'var(--fs-mono-sm)' }}>{row.original.sort_order}</span>,
    },
    {
      id: 'actions', header: '',
      cell: ({ row }) => (
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <button onClick={() => openEdit(row.original)} aria-label="Edit course"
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
      <AdminHeader title="Courses" eyebrow="Content" action={
        <button onClick={openNew} className="btn-primary" style={{ padding: '10px 24px' }}>
          <span>+ New Course</span>
        </button>
      } />
      <DataTable data={courses} columns={columns} isLoading={loading} emptyMessage="No courses yet." />

      {panel && (
        <div style={{ position: 'fixed', inset: 0, zIndex: 50, display: 'flex', justifyContent: 'flex-end', background: 'rgba(8,23,37,0.75)' }}
          onClick={e => { if (e.target === e.currentTarget) setPanel(false) }}>
          <div style={{ display: 'flex', height: '100%', width: '100%', maxWidth: '720px', flexDirection: 'column', background: 'var(--color-surface)', borderLeft: '1px solid var(--color-line)', overflowY: 'auto' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid var(--color-line)', padding: '20px 24px', flexShrink: 0 }}>
              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--fs-h3)', fontWeight: 700, color: 'var(--color-text)', margin: 0 }}>
                {editing ? 'Edit Course' : 'New Course'}
              </h2>
              <button onClick={() => setPanel(false)} aria-label="Close" style={{ display: 'flex', background: 'none', border: 'none', cursor: 'pointer', color: 'var(--color-text-faint)', padding: '4px' }}>
                <Icon name="x-mark" size={20} />
              </button>
            </div>
            <div style={{ flex: 1, padding: '24px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                <AdminFormField label="Title (English)" required>
                  <Input value={form.title_en ?? ''} onChange={e => setForm(f => ({ ...f, title_en: e.target.value }))} placeholder="Forex Trading Basics" />
                </AdminFormField>
                <AdminFormField label="Title (Urdu)">
                  <Input value={form.title_ur ?? ''} onChange={e => setForm(f => ({ ...f, title_ur: e.target.value }))} placeholder="فاریکس ٹریڈنگ" dir="rtl" className="font-urdu" />
                </AdminFormField>
              </div>
              <AdminFormField label="Slug (URL)">
                <Input value={form.slug ?? ''} onChange={e => setForm(f => ({ ...f, slug: e.target.value }))} placeholder="forex-trading-basics" />
              </AdminFormField>
              <AdminFormField label="Description (English)">
                <textarea value={form.description_en ?? ''} onChange={e => setForm(f => ({ ...f, description_en: e.target.value }))} rows={4} placeholder="Course description…" className="admin-textarea" />
              </AdminFormField>
              <AdminFormField label="Description (Urdu)">
                <textarea value={form.description_ur ?? ''} onChange={e => setForm(f => ({ ...f, description_ur: e.target.value }))} rows={4} dir="rtl" placeholder="کورس کی تفصیل…" className="admin-textarea font-urdu" />
              </AdminFormField>
              <AdminFormField label="Cover Image URL">
                <Input value={form.cover_image ?? ''} onChange={e => setForm(f => ({ ...f, cover_image: e.target.value }))} placeholder="https://…" />
              </AdminFormField>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '16px' }}>
                <AdminFormField label="Price (PKR)">
                  <Input type="number" min="0" value={form.price ?? 0} onChange={e => setForm(f => ({ ...f, price: parseFloat(e.target.value) || 0 }))} placeholder="0 = Free" />
                </AdminFormField>
                <AdminFormField label="Mode">
                  <select value={form.mode ?? 'both'} onChange={e => setForm(f => ({ ...f, mode: e.target.value as Course['mode'] }))} className="admin-select">
                    <option value="online">Online</option>
                    <option value="physical">Physical</option>
                    <option value="both">Both</option>
                  </select>
                </AdminFormField>
                <AdminFormField label="Sort Order">
                  <Input type="number" value={form.sort_order ?? 0} onChange={e => setForm(f => ({ ...f, sort_order: parseInt(e.target.value) || 0 }))} />
                </AdminFormField>
              </div>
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
                <span>{saving ? 'Saving…' : 'Save Course'}</span>
              </button>
              <button onClick={() => setPanel(false)} className="btn-ghost">Cancel</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

'use client'

import { useState, useEffect, useCallback } from 'react'
import { createClient } from '@/lib/supabase/client'
import { slugify }      from '@/lib/utils'
import { Button }       from '@/components/ui/button'
import { Input }        from '@/components/ui/input'
import { Badge }        from '@/components/ui/badge'
import type { Course }  from '@/lib/supabase/types'

const EMPTY: Partial<Course> = {
  slug: '', title_en: '', title_ur: '',
  description_en: '', description_ur: '',
  price: 0, currency: 'PKR',
  mode: 'both', status: 'draft', sort_order: 0,
}

export default function AdminCoursesPage() {
  const supabase = createClient()
  const [courses,  setCourses]  = useState<Course[]>([])
  const [form,     setForm]     = useState<Partial<Course>>(EMPTY)
  const [editing,  setEditing]  = useState<string | null>(null)
  const [panel,    setPanel]    = useState(false)
  const [saving,   setSaving]   = useState(false)

  const load = useCallback(async () => {
    const { data } = await supabase
      .from('courses')
      .select('*')
      .order('sort_order', { ascending: true })
    setCourses((data ?? []) as Course[])
  }, [supabase])

  useEffect(() => { load() }, [load])

  function openNew()            { setForm(EMPTY); setEditing(null); setPanel(true) }
  function openEdit(c: Course)  { setForm(c);     setEditing(c.id); setPanel(true) }

  async function handleSave() {
    setSaving(true)
    const payload = {
      ...form,
      slug: form.slug || slugify(form.title_en ?? ''),
    }
    if (editing) {
      await supabase.from('courses').update(payload).eq('id', editing)
    } else {
      await supabase.from('courses').insert(payload)
    }
    setSaving(false)
    setPanel(false)
    load()
  }

  async function handleDelete(id: string) {
    if (!confirm('Delete this course?')) return
    await supabase.from('courses').delete().eq('id', id)
    load()
  }

  async function toggleStatus(course: Course) {
    await supabase
      .from('courses')
      .update({ status: course.status === 'published' ? 'draft' : 'published' })
      .eq('id', course.id)
    load()
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-extrabold text-white">Courses</h1>
        <Button size="sm" onClick={openNew}>+ New Course</Button>
      </div>

      <div className="card overflow-x-auto">
        <table className="w-full text-sm min-w-[640px]">
          <thead className="border-b border-dark-200 bg-dark-100">
            <tr>
              {['Title (EN)', 'Mode', 'Price', 'Status', 'Order', 'Actions'].map(h => (
                <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-zinc-400">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-dark-200">
            {courses.map(course => (
              <tr key={course.id} className="hover:bg-dark-100">
                <td className="px-4 py-3 font-medium text-white max-w-xs truncate">
                  {course.title_en ?? '(no title)'}
                </td>
                <td className="px-4 py-3">
                  <Badge variant="zinc">{course.mode}</Badge>
                </td>
                <td className="px-4 py-3 text-zinc-300">
                  {course.price === 0 ? (
                    <span className="text-emerald-400">Free</span>
                  ) : (
                    `PKR ${Number(course.price).toLocaleString()}`
                  )}
                </td>
                <td className="px-4 py-3">
                  <button onClick={() => toggleStatus(course)}>
                    <Badge variant={course.status === 'published' ? 'green' : 'zinc'}>
                      {course.status}
                    </Badge>
                  </button>
                </td>
                <td className="px-4 py-3 text-zinc-500">{course.sort_order}</td>
                <td className="px-4 py-3">
                  <div className="flex gap-2">
                    <Button variant="ghost" size="sm" onClick={() => openEdit(course)}>Edit</Button>
                    <Button variant="danger-outline" size="sm" onClick={() => handleDelete(course.id)}>Delete</Button>
                  </div>
                </td>
              </tr>
            ))}
            {courses.length === 0 && (
              <tr>
                <td colSpan={6} className="py-8 text-center text-zinc-500">No courses yet.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Slide-in form panel */}
      {panel && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/60">
          <div className="flex h-full w-full max-w-2xl flex-col bg-dark-50 border-l border-dark-200 overflow-y-auto">
            <div className="flex items-center justify-between border-b border-dark-200 px-6 py-4">
              <h2 className="font-bold text-white">{editing ? 'Edit Course' : 'New Course'}</h2>
              <Button variant="ghost" size="icon" onClick={() => setPanel(false)}>✕</Button>
            </div>

            <div className="flex-1 space-y-5 px-6 py-6">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block mb-1.5 text-xs text-zinc-400">Title (English)</label>
                  <Input
                    value={form.title_en ?? ''}
                    onChange={e => setForm(f => ({ ...f, title_en: e.target.value }))}
                    placeholder="Forex Trading Basics"
                  />
                </div>
                <div>
                  <label className="block mb-1.5 text-xs text-zinc-400">Title (Urdu)</label>
                  <Input
                    value={form.title_ur ?? ''}
                    onChange={e => setForm(f => ({ ...f, title_ur: e.target.value }))}
                    placeholder="فاریکس ٹریڈنگ کی بنیادیں"
                    dir="rtl"
                    className="font-urdu"
                  />
                </div>
              </div>

              <div>
                <label className="block mb-1.5 text-xs text-zinc-400">Slug (URL)</label>
                <Input
                  value={form.slug ?? ''}
                  onChange={e => setForm(f => ({ ...f, slug: e.target.value }))}
                  placeholder="forex-trading-basics"
                />
              </div>

              <div>
                <label className="block mb-1.5 text-xs text-zinc-400">Description (English)</label>
                <textarea
                  value={form.description_en ?? ''}
                  onChange={e => setForm(f => ({ ...f, description_en: e.target.value }))}
                  rows={4}
                  placeholder="Course description in English…"
                  className="w-full rounded-lg border border-dark-200 bg-dark-50 px-3 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:ring-2 focus:ring-gold/50 resize-none"
                />
              </div>

              <div>
                <label className="block mb-1.5 text-xs text-zinc-400">Description (Urdu)</label>
                <textarea
                  value={form.description_ur ?? ''}
                  onChange={e => setForm(f => ({ ...f, description_ur: e.target.value }))}
                  rows={4}
                  dir="rtl"
                  placeholder="کورس کی تفصیل اردو میں…"
                  className="w-full rounded-lg border border-dark-200 bg-dark-50 px-3 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:ring-2 focus:ring-gold/50 resize-none font-urdu"
                />
              </div>

              <div>
                <label className="block mb-1.5 text-xs text-zinc-400">Cover Image URL</label>
                <Input
                  value={form.cover_image ?? ''}
                  onChange={e => setForm(f => ({ ...f, cover_image: e.target.value }))}
                  placeholder="https://…"
                />
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className="block mb-1.5 text-xs text-zinc-400">Price (PKR)</label>
                  <Input
                    type="number"
                    min="0"
                    value={form.price ?? 0}
                    onChange={e => setForm(f => ({ ...f, price: parseFloat(e.target.value) || 0 }))}
                    placeholder="0 = Free"
                  />
                </div>
                <div>
                  <label className="block mb-1.5 text-xs text-zinc-400">Mode</label>
                  <select
                    value={form.mode ?? 'both'}
                    onChange={e => setForm(f => ({ ...f, mode: e.target.value as Course['mode'] }))}
                    className="w-full rounded-lg border border-dark-200 bg-dark-50 px-3 py-2.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-gold/50"
                  >
                    <option value="online">Online</option>
                    <option value="physical">Physical</option>
                    <option value="both">Both</option>
                  </select>
                </div>
                <div>
                  <label className="block mb-1.5 text-xs text-zinc-400">Sort Order</label>
                  <Input
                    type="number"
                    value={form.sort_order ?? 0}
                    onChange={e => setForm(f => ({ ...f, sort_order: parseInt(e.target.value) || 0 }))}
                  />
                </div>
              </div>

              <div className="flex items-center gap-4">
                <label className="text-sm text-zinc-300">Status:</label>
                {(['draft', 'published'] as const).map(s => (
                  <label key={s} className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      value={s}
                      checked={form.status === s}
                      onChange={() => setForm(f => ({ ...f, status: s }))}
                      className="accent-gold"
                    />
                    <span className="text-sm text-zinc-300 capitalize">{s}</span>
                  </label>
                ))}
              </div>
            </div>

            <div className="flex gap-3 border-t border-dark-200 px-6 py-4">
              <Button onClick={handleSave} disabled={saving}>
                {saving ? 'Saving…' : 'Save Course'}
              </Button>
              <Button variant="ghost" onClick={() => setPanel(false)}>Cancel</Button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

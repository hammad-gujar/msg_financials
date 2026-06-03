'use client'

import { useState, useEffect, useCallback } from 'react'
import { createClient } from '@/lib/supabase/client'
import { Button }       from '@/components/ui/button'
import { Input }        from '@/components/ui/input'
import { Badge }        from '@/components/ui/badge'
import type { Video }   from '@/lib/supabase/types'

const PLACEMENTS = ['hero', 'forecast', 'courses']

const EMPTY: Partial<Video> = {
  title_en: '', title_ur: '', youtube_id: '',
  placement: 'hero', is_active: true, sort_order: 0,
}

export default function AdminVideosPage() {
  const supabase = createClient()
  const [videos,  setVideos]  = useState<Video[]>([])
  const [form,    setForm]    = useState<Partial<Video>>(EMPTY)
  const [editing, setEditing] = useState<string | null>(null)
  const [panel,   setPanel]   = useState(false)
  const [saving,  setSaving]  = useState(false)

  const load = useCallback(async () => {
    const { data } = await supabase
      .from('videos')
      .select('*')
      .order('sort_order')
    setVideos((data ?? []) as Video[])
  }, [supabase])

  useEffect(() => { load() }, [load])

  async function handleSave() {
    setSaving(true)
    if (editing) {
      await supabase.from('videos').update(form).eq('id', editing)
    } else {
      await supabase.from('videos').insert(form)
    }
    setSaving(false)
    setPanel(false)
    load()
  }

  async function handleDelete(id: string) {
    if (!confirm('Delete this video?')) return
    await supabase.from('videos').delete().eq('id', id)
    load()
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-extrabold text-white">YouTube Videos</h1>
        <Button size="sm" onClick={() => { setForm(EMPTY); setEditing(null); setPanel(true) }}>
          + New Video
        </Button>
      </div>

      <div className="card overflow-hidden">
        <table className="w-full text-sm">
          <thead className="border-b border-dark-200 bg-dark-100">
            <tr>
              {['Title (EN)', 'YouTube ID', 'Placement', 'Active', 'Actions'].map(h => (
                <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-zinc-400">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-dark-200">
            {videos.map(v => (
              <tr key={v.id} className="hover:bg-dark-100">
                <td className="px-4 py-3 text-white">{v.title_en ?? '—'}</td>
                <td className="px-4 py-3">
                  <a
                    href={`https://youtube.com/watch?v=${v.youtube_id}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono text-xs text-gold hover:underline"
                  >
                    {v.youtube_id}
                  </a>
                </td>
                <td className="px-4 py-3">
                  <Badge variant="zinc">{v.placement ?? '—'}</Badge>
                </td>
                <td className="px-4 py-3">
                  <Badge variant={v.is_active ? 'green' : 'zinc'}>
                    {v.is_active ? 'Active' : 'Hidden'}
                  </Badge>
                </td>
                <td className="px-4 py-3">
                  <div className="flex gap-2">
                    <Button variant="ghost" size="sm" onClick={() => { setForm(v); setEditing(v.id); setPanel(true) }}>Edit</Button>
                    <Button variant="danger-outline" size="sm" onClick={() => handleDelete(v.id)}>Del</Button>
                  </div>
                </td>
              </tr>
            ))}
            {videos.length === 0 && (
              <tr>
                <td colSpan={5} className="py-8 text-center text-zinc-500">No videos configured yet.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {panel && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/60">
          <div className="flex h-full w-full max-w-md flex-col bg-dark-50 border-l border-dark-200">
            <div className="flex items-center justify-between border-b border-dark-200 px-6 py-4">
              <h2 className="font-bold text-white">{editing ? 'Edit Video' : 'New Video'}</h2>
              <Button variant="ghost" size="icon" onClick={() => setPanel(false)}>✕</Button>
            </div>

            <div className="flex-1 space-y-5 px-6 py-6">
              <div>
                <label className="block mb-1.5 text-xs text-zinc-400">Title (English)</label>
                <Input
                  value={form.title_en ?? ''}
                  onChange={e => setForm(f => ({ ...f, title_en: e.target.value }))}
                  placeholder="Today's Gold Forecast"
                />
              </div>
              <div>
                <label className="block mb-1.5 text-xs text-zinc-400">Title (Urdu)</label>
                <Input
                  value={form.title_ur ?? ''}
                  onChange={e => setForm(f => ({ ...f, title_ur: e.target.value }))}
                  dir="rtl"
                  className="font-urdu"
                />
              </div>
              <div>
                <label className="block mb-1.5 text-xs text-zinc-400">
                  YouTube Video ID
                  <span className="ml-1 text-zinc-600">(e.g. dQw4w9WgXcQ from youtube.com/watch?v=dQw4w9WgXcQ)</span>
                </label>
                <Input
                  value={form.youtube_id ?? ''}
                  onChange={e => setForm(f => ({ ...f, youtube_id: e.target.value }))}
                  placeholder="dQw4w9WgXcQ"
                  dir="ltr"
                />
              </div>
              <div>
                <label className="block mb-1.5 text-xs text-zinc-400">Placement</label>
                <select
                  value={form.placement ?? 'hero'}
                  onChange={e => setForm(f => ({ ...f, placement: e.target.value }))}
                  className="w-full rounded-lg border border-dark-200 bg-dark-50 px-3 py-2.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-gold/50"
                >
                  {PLACEMENTS.map(p => (
                    <option key={p} value={p}>{p}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block mb-1.5 text-xs text-zinc-400">Sort Order</label>
                <Input
                  type="number"
                  value={form.sort_order ?? 0}
                  onChange={e => setForm(f => ({ ...f, sort_order: parseInt(e.target.value) }))}
                />
              </div>
              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={form.is_active ?? true}
                  onChange={e => setForm(f => ({ ...f, is_active: e.target.checked }))}
                  className="h-4 w-4 rounded accent-gold"
                />
                <span className="text-sm text-zinc-300">Active (visible on site)</span>
              </label>
            </div>

            <div className="flex gap-3 border-t border-dark-200 px-6 py-4">
              <Button onClick={handleSave} disabled={saving}>
                {saving ? 'Saving…' : 'Save'}
              </Button>
              <Button variant="ghost" onClick={() => setPanel(false)}>Cancel</Button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

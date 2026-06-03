'use client'

import { useState, useEffect, useCallback } from 'react'
import { createClient } from '@/lib/supabase/client'
import { slugify }      from '@/lib/utils'
import { Button }       from '@/components/ui/button'
import { Input }        from '@/components/ui/input'
import { Badge }        from '@/components/ui/badge'
import type { Post }    from '@/lib/supabase/types'

const EMPTY_FORM: Partial<Post> = {
  slug: '', title_en: '', title_ur: '',
  body_en: '', body_ur: '', excerpt_en: '', excerpt_ur: '',
  category: null, status: 'draft',
}

export default function AdminPostsPage() {
  const supabase = createClient()
  const [posts,   setPosts]   = useState<Post[]>([])
  const [form,    setForm]    = useState<Partial<Post>>(EMPTY_FORM)
  const [editing, setEditing] = useState<string | null>(null)
  const [panel,   setPanel]   = useState(false)
  const [saving,  setSaving]  = useState(false)

  const load = useCallback(async () => {
    const { data } = await supabase
      .from('posts')
      .select('*')
      .order('created_at', { ascending: false })
    setPosts((data ?? []) as Post[])
  }, [supabase])

  useEffect(() => { load() }, [load])

  function openNew() {
    setForm(EMPTY_FORM)
    setEditing(null)
    setPanel(true)
  }

  function openEdit(post: Post) {
    setForm(post)
    setEditing(post.id)
    setPanel(true)
  }

  async function handleSave() {
    setSaving(true)
    const payload = {
      ...form,
      slug: form.slug || slugify(form.title_en ?? ''),
      published_at: form.status === 'published'
        ? (form.published_at ?? new Date().toISOString())
        : null,
    }

    if (editing) {
      await supabase.from('posts').update(payload).eq('id', editing)
    } else {
      await supabase.from('posts').insert(payload)
    }
    setSaving(false)
    setPanel(false)
    load()
  }

  async function handleDelete(id: string) {
    if (!confirm('Delete this post?')) return
    await supabase.from('posts').delete().eq('id', id)
    load()
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-extrabold text-white">Blog Posts</h1>
        <Button size="sm" onClick={openNew}>+ New Post</Button>
      </div>

      {/* Table */}
      <div className="card overflow-hidden">
        <table className="w-full text-sm">
          <thead className="border-b border-dark-200 bg-dark-100">
            <tr>
              {['Title (EN)', 'Category', 'Status', 'Date', 'Actions'].map(h => (
                <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-zinc-400">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-dark-200">
            {posts.map(post => (
              <tr key={post.id} className="hover:bg-dark-100 transition-colors">
                <td className="px-4 py-3 text-white font-medium max-w-xs truncate">
                  {post.title_en ?? '(no title)'}
                </td>
                <td className="px-4 py-3">
                  {post.category && <Badge variant="zinc">{post.category}</Badge>}
                </td>
                <td className="px-4 py-3">
                  <Badge variant={post.status === 'published' ? 'green' : 'zinc'}>
                    {post.status}
                  </Badge>
                </td>
                <td className="px-4 py-3 text-zinc-400 whitespace-nowrap">
                  {post.published_at
                    ? new Date(post.published_at).toLocaleDateString()
                    : '—'}
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2">
                    <Button variant="ghost" size="sm" onClick={() => openEdit(post)}>Edit</Button>
                    <Button variant="danger-outline" size="sm" onClick={() => handleDelete(post.id)}>Delete</Button>
                  </div>
                </td>
              </tr>
            ))}
            {posts.length === 0 && (
              <tr>
                <td colSpan={5} className="px-4 py-8 text-center text-zinc-500">
                  No posts yet. Create one!
                </td>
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
              <h2 className="font-bold text-white">{editing ? 'Edit Post' : 'New Post'}</h2>
              <Button variant="ghost" size="icon" onClick={() => setPanel(false)}>✕</Button>
            </div>

            <div className="flex-1 space-y-5 px-6 py-6">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block mb-1.5 text-xs text-zinc-400">Title (English)</label>
                  <Input
                    value={form.title_en ?? ''}
                    onChange={e => setForm(f => ({ ...f, title_en: e.target.value }))}
                    placeholder="Gold Price Action"
                  />
                </div>
                <div>
                  <label className="block mb-1.5 text-xs text-zinc-400">Title (Urdu)</label>
                  <Input
                    value={form.title_ur ?? ''}
                    onChange={e => setForm(f => ({ ...f, title_ur: e.target.value }))}
                    placeholder="گولڈ پرائس ایکشن"
                    dir="rtl"
                    className="font-urdu"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block mb-1.5 text-xs text-zinc-400">Slug (URL)</label>
                  <Input
                    value={form.slug ?? ''}
                    onChange={e => setForm(f => ({ ...f, slug: e.target.value }))}
                    placeholder="gold-price-action"
                  />
                </div>
                <div>
                  <label className="block mb-1.5 text-xs text-zinc-400">Category</label>
                  <select
                    value={form.category ?? ''}
                    onChange={e => setForm(f => ({ ...f, category: e.target.value as Post['category'] }))}
                    className="w-full rounded-lg border border-dark-200 bg-dark-50 px-3 py-2.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-gold/50"
                  >
                    <option value="">— select —</option>
                    <option value="analysis">Analysis</option>
                    <option value="forecast">Forecast</option>
                    <option value="education">Education</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block mb-1.5 text-xs text-zinc-400">Excerpt (English)</label>
                  <textarea
                    value={form.excerpt_en ?? ''}
                    onChange={e => setForm(f => ({ ...f, excerpt_en: e.target.value }))}
                    rows={3}
                    className="w-full rounded-lg border border-dark-200 bg-dark-50 px-3 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:ring-2 focus:ring-gold/50 resize-none"
                  />
                </div>
                <div>
                  <label className="block mb-1.5 text-xs text-zinc-400">Excerpt (Urdu)</label>
                  <textarea
                    value={form.excerpt_ur ?? ''}
                    onChange={e => setForm(f => ({ ...f, excerpt_ur: e.target.value }))}
                    rows={3}
                    dir="rtl"
                    className="w-full rounded-lg border border-dark-200 bg-dark-50 px-3 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:ring-2 focus:ring-gold/50 resize-none font-urdu"
                  />
                </div>
              </div>

              <div>
                <label className="block mb-1.5 text-xs text-zinc-400">Body (English)</label>
                <textarea
                  value={form.body_en ?? ''}
                  onChange={e => setForm(f => ({ ...f, body_en: e.target.value }))}
                  rows={10}
                  placeholder="Write your post in English…"
                  className="w-full rounded-lg border border-dark-200 bg-dark-50 px-3 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:ring-2 focus:ring-gold/50 resize-y"
                />
              </div>

              <div>
                <label className="block mb-1.5 text-xs text-zinc-400">Body (Urdu)</label>
                <textarea
                  value={form.body_ur ?? ''}
                  onChange={e => setForm(f => ({ ...f, body_ur: e.target.value }))}
                  rows={10}
                  dir="rtl"
                  placeholder="اردو میں اپنی پوسٹ لکھیں…"
                  className="w-full rounded-lg border border-dark-200 bg-dark-50 px-3 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:ring-2 focus:ring-gold/50 resize-y font-urdu"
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

              <div className="flex items-center gap-4">
                <label className="text-sm text-zinc-300">Status:</label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    value="draft"
                    checked={form.status === 'draft'}
                    onChange={() => setForm(f => ({ ...f, status: 'draft' }))}
                    className="accent-gold"
                  />
                  <span className="text-sm text-zinc-300">Draft</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    value="published"
                    checked={form.status === 'published'}
                    onChange={() => setForm(f => ({ ...f, status: 'published' }))}
                    className="accent-gold"
                  />
                  <span className="text-sm text-zinc-300">Published</span>
                </label>
              </div>
            </div>

            <div className="flex gap-3 border-t border-dark-200 px-6 py-4">
              <Button onClick={handleSave} disabled={saving}>
                {saving ? 'Saving…' : 'Save Post'}
              </Button>
              <Button variant="ghost" onClick={() => setPanel(false)}>Cancel</Button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

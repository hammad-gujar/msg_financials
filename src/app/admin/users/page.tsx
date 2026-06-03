'use client'

import { useState, useEffect, useCallback } from 'react'
import { createClient }  from '@/lib/supabase/client'
import { Button }        from '@/components/ui/button'
import { Input }         from '@/components/ui/input'
import { Badge }         from '@/components/ui/badge'
import type { Profile }  from '@/lib/supabase/types'

export default function AdminUsersPage() {
  const supabase = createClient()
  const [users,   setUsers]   = useState<Profile[]>([])
  const [panel,   setPanel]   = useState(false)
  const [saving,  setSaving]  = useState(false)
  const [form,    setForm]    = useState({ full_name: '', email: '', password: '' })
  const [error,   setError]   = useState('')

  const load = useCallback(async () => {
    const { data } = await supabase
      .from('profiles')
      .select('*')
      .order('created_at', { ascending: false })
    setUsers((data ?? []) as Profile[])
  }, [supabase])

  useEffect(() => { load() }, [load])

  async function handleCreate(e: React.FormEvent) {
    e.preventDefault()
    setSaving(true)
    setError('')
    const res = await fetch('/api/admin/users', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form),
    })
    const json = await res.json()
    if (json.error) {
      setError(json.error.message ?? 'Error creating user')
    } else {
      setPanel(false)
      setForm({ full_name: '', email: '', password: '' })
      load()
    }
    setSaving(false)
  }

  async function toggleActive(user: Profile) {
    await supabase
      .from('profiles')
      .update({ is_active: !user.is_active })
      .eq('id', user.id)
    load()
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-extrabold text-white">Users</h1>
        <Button size="sm" onClick={() => setPanel(true)}>+ New User</Button>
      </div>

      <div className="card overflow-x-auto">
        <table className="w-full text-sm min-w-[580px]">
          <thead className="border-b border-dark-200 bg-dark-100">
            <tr>
              {['Name', 'Email', 'Role', 'Status', 'Joined', 'Actions'].map(h => (
                <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-zinc-400">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-dark-200">
            {users.map(user => (
              <tr key={user.id} className="hover:bg-dark-100">
                <td className="px-4 py-3 font-medium text-white">{user.full_name ?? '—'}</td>
                <td className="px-4 py-3 text-zinc-400 text-xs">{user.id.slice(0, 8)}…</td>
                <td className="px-4 py-3">
                  <Badge variant={user.role === 'admin' ? 'gold' : 'zinc'}>{user.role}</Badge>
                </td>
                <td className="px-4 py-3">
                  <Badge variant={user.is_active ? 'green' : 'red'}>
                    {user.is_active ? 'Active' : 'Revoked'}
                  </Badge>
                </td>
                <td className="px-4 py-3 text-zinc-500 text-xs">
                  {new Date(user.created_at).toLocaleDateString()}
                </td>
                <td className="px-4 py-3">
                  <Button
                    variant={user.is_active ? 'danger-outline' : 'outline'}
                    size="sm"
                    onClick={() => toggleActive(user)}
                  >
                    {user.is_active ? 'Revoke' : 'Restore'}
                  </Button>
                </td>
              </tr>
            ))}
            {users.length === 0 && (
              <tr>
                <td colSpan={6} className="py-8 text-center text-zinc-500">No users yet.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* New user panel */}
      {panel && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/60">
          <div className="flex h-full w-full max-w-md flex-col bg-dark-50 border-l border-dark-200">
            <div className="flex items-center justify-between border-b border-dark-200 px-6 py-4">
              <h2 className="font-bold text-white">Create User</h2>
              <Button variant="ghost" size="icon" onClick={() => setPanel(false)}>✕</Button>
            </div>

            <form onSubmit={handleCreate} className="flex-1 space-y-5 px-6 py-6">
              <div>
                <label className="block mb-1.5 text-xs text-zinc-400">Full Name</label>
                <Input
                  value={form.full_name}
                  onChange={e => setForm(f => ({ ...f, full_name: e.target.value }))}
                  required
                  placeholder="Muhammad Ali"
                />
              </div>
              <div>
                <label className="block mb-1.5 text-xs text-zinc-400">Email</label>
                <Input
                  type="email"
                  value={form.email}
                  onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                  required
                  placeholder="user@example.com"
                  dir="ltr"
                />
              </div>
              <div>
                <label className="block mb-1.5 text-xs text-zinc-400">Password</label>
                <Input
                  type="password"
                  value={form.password}
                  onChange={e => setForm(f => ({ ...f, password: e.target.value }))}
                  required
                  minLength={8}
                  placeholder="Min. 8 characters"
                  dir="ltr"
                />
              </div>

              {error && (
                <p className="rounded-lg bg-red-500/10 border border-red-500/30 px-3 py-2 text-sm text-red-400">
                  {error}
                </p>
              )}

              <p className="text-xs text-zinc-500">
                The user will be able to log in immediately and change their own password.
              </p>

              <div className="flex gap-3 pt-2">
                <Button type="submit" disabled={saving}>
                  {saving ? 'Creating…' : 'Create User'}
                </Button>
                <Button type="button" variant="ghost" onClick={() => setPanel(false)}>
                  Cancel
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}

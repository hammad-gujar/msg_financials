'use client'

import { useState, useEffect, useCallback } from 'react'
import { type ColumnDef }                   from '@tanstack/react-table'
import { createClient }                     from '@/lib/supabase/client'
import { AdminHeader }                      from '@/components/admin/AdminHeader'
import { AdminFormField }                   from '@/components/admin/AdminFormField'
import { DataTable }                        from '@/components/admin/DataTable'
import { StatusBadge }                      from '@/components/StatusBadge'
import { Icon }                             from '@/components/Icon'
import { Input }                            from '@/components/ui/input'
import type { Profile }                     from '@/lib/supabase/types'

function RoleBadge({ role }: { role: string }): React.JSX.Element {
  const styles: Record<string, React.CSSProperties> = {
    admin:       { background: 'var(--color-navy)', color: 'var(--color-text)', border: '1px solid var(--color-line-hi)' },
    super_admin: { background: 'var(--color-gold)', color: 'var(--color-void)', border: '1px solid var(--color-gold)' },
    member:      { background: 'var(--color-gold-dim)', color: 'var(--color-gold)', border: '1px solid var(--color-gold-border)' },
  }
  return (
    <span style={{
      display: 'inline-block', padding: '2px 8px',
      fontFamily: 'var(--font-display)', fontSize: 'var(--fs-label)', letterSpacing: '0.1em', textTransform: 'uppercase',
      ...(styles[role] ?? styles.member),
    }}>
      {role.replace('_', ' ')}
    </span>
  )
}

function Initials({ name }: { name: string }): React.JSX.Element {
  const initials = name.split(' ').slice(0, 2).map(n => n[0]?.toUpperCase() ?? '').join('')
  return (
    <div style={{ width: '28px', height: '28px', background: 'var(--color-navy)', border: '1px solid var(--color-gold-border)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
      <span style={{ fontFamily: 'var(--font-display)', fontSize: '10px', fontWeight: 600, color: 'var(--color-gold)', letterSpacing: '0.04em' }}>{initials}</span>
    </div>
  )
}

export default function AdminUsersPage(): React.JSX.Element {
  const supabase = createClient()
  const [users,   setUsers]   = useState<Profile[]>([])
  const [panel,   setPanel]   = useState(false)
  const [saving,  setSaving]  = useState(false)
  const [loading, setLoading] = useState(true)
  const [form,    setForm]    = useState({ full_name: '', email: '', password: '' })
  const [error,   setError]   = useState('')

  const load = useCallback(async () => {
    setLoading(true)
    const { data } = await supabase.from('profiles').select('*').order('created_at', { ascending: false })
    setUsers((data ?? []) as Profile[])
    setLoading(false)
  }, [supabase])

  useEffect(() => { load() }, [load])

  async function handleCreate(e: React.FormEvent) {
    e.preventDefault()
    setSaving(true); setError('')
    const res = await fetch('/api/admin/users', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form),
    })
    const json = await res.json()
    if (json.error) {
      setError(json.error.message ?? 'Error creating user')
    } else {
      setPanel(false); setForm({ full_name: '', email: '', password: '' }); load()
    }
    setSaving(false)
  }

  async function toggleActive(user: Profile) {
    await supabase.from('profiles').update({ is_active: !user.is_active }).eq('id', user.id); load()
  }

  const columns: ColumnDef<Profile>[] = [
    {
      accessorKey: 'full_name', header: 'Name',
      cell: ({ row }) => (
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <Initials name={row.original.full_name ?? '?'} />
          <span style={{ fontWeight: 500, color: 'var(--color-text)' }}>{row.original.full_name ?? '—'}</span>
        </div>
      ),
    },
    {
      accessorKey: 'id', header: 'User ID',
      cell: ({ row }) => (
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--fs-mono-sm)', color: 'var(--color-text-faint)' }}>
          {row.original.id.slice(0, 8)}…
        </span>
      ),
    },
    {
      accessorKey: 'role', header: 'Role',
      cell: ({ row }) => <RoleBadge role={row.original.role ?? 'member'} />,
    },
    {
      accessorKey: 'is_active', header: 'Status',
      cell: ({ row }) => <StatusBadge status={row.original.is_active ? 'active' : 'cancelled'} label={row.original.is_active ? 'Active' : 'Revoked'} />,
    },
    {
      accessorKey: 'created_at', header: 'Joined',
      cell: ({ row }) => (
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--fs-mono-sm)', color: 'var(--color-text-faint)' }}>
          {new Date(row.original.created_at).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })}
        </span>
      ),
    },
    {
      id: 'actions', header: '',
      cell: ({ row }) => (
        <button
          onClick={() => toggleActive(row.original)}
          style={{
            fontFamily: 'var(--font-display)', fontSize: 'var(--fs-label)', letterSpacing: '0.08em', textTransform: 'uppercase',
            background: 'none', border: '1px solid var(--color-line)', cursor: 'pointer', padding: '4px 10px',
            color: row.original.is_active ? 'var(--color-loss)' : 'var(--color-gain)',
            transition: 'border-color 150ms ease, color 150ms ease',
          }}
        >
          {row.original.is_active ? 'Revoke' : 'Restore'}
        </button>
      ),
    },
  ]

  return (
    <div>
      <AdminHeader title="Users" eyebrow="Members" action={
        <button onClick={() => setPanel(true)} className="btn-primary" style={{ padding: '10px 24px' }}>
          <span>+ New User</span>
        </button>
      } />
      <DataTable data={users} columns={columns} isLoading={loading} emptyMessage="No users yet." />

      {panel && (
        <div style={{ position: 'fixed', inset: 0, zIndex: 50, display: 'flex', justifyContent: 'flex-end', background: 'rgba(8,23,37,0.75)' }}
          onClick={e => { if (e.target === e.currentTarget) setPanel(false) }}>
          <div style={{ display: 'flex', height: '100%', width: '100%', maxWidth: '440px', flexDirection: 'column', background: 'var(--color-surface)', borderLeft: '1px solid var(--color-line)' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid var(--color-line)', padding: '20px 24px', flexShrink: 0 }}>
              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--fs-h3)', fontWeight: 700, color: 'var(--color-text)', margin: 0 }}>Create User</h2>
              <button onClick={() => setPanel(false)} aria-label="Close" style={{ display: 'flex', background: 'none', border: 'none', cursor: 'pointer', color: 'var(--color-text-faint)', padding: '4px' }}>
                <Icon name="x-mark" size={20} />
              </button>
            </div>
            <form onSubmit={handleCreate} style={{ flex: 1, padding: '24px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <AdminFormField label="Full Name" required>
                <Input value={form.full_name} onChange={e => setForm(f => ({ ...f, full_name: e.target.value }))} required placeholder="Muhammad Ali" />
              </AdminFormField>
              <AdminFormField label="Email" required>
                <Input type="email" value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} required placeholder="user@example.com" dir="ltr" />
              </AdminFormField>
              <AdminFormField label="Password" required>
                <Input type="password" value={form.password} onChange={e => setForm(f => ({ ...f, password: e.target.value }))} required minLength={8} placeholder="Min. 8 characters" dir="ltr" />
              </AdminFormField>
              {error && (
                <p style={{ fontFamily: 'var(--font-body)', fontSize: 'var(--fs-body-sm)', color: 'var(--color-loss)', background: 'rgba(224,92,92,0.08)', border: '1px solid rgba(224,92,92,0.2)', padding: '10px 14px' }}>
                  {error}
                </p>
              )}
              <p style={{ fontFamily: 'var(--font-body)', fontSize: '12px', color: 'var(--color-text-faint)' }}>
                The user will be able to log in immediately and change their own password.
              </p>
              <div style={{ display: 'flex', gap: '12px', marginTop: 'auto' }}>
                <button type="submit" disabled={saving} className="btn-primary" style={{ padding: '10px 28px', opacity: saving ? 0.7 : 1 }}>
                  <span>{saving ? 'Creating…' : 'Create User'}</span>
                </button>
                <button type="button" onClick={() => setPanel(false)} className="btn-ghost">Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}

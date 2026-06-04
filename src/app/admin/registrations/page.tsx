'use client'

import { useState, useEffect, useCallback } from 'react'
import { type ColumnDef }                   from '@tanstack/react-table'
import { createClient }                     from '@/lib/supabase/client'
import { formatDate }                       from '@/lib/utils'
import { AdminHeader }                      from '@/components/admin/AdminHeader'
import { ConfirmDialog }                    from '@/components/admin/ConfirmDialog'
import { DataTable }                        from '@/components/admin/DataTable'
import { StatusBadge }                      from '@/components/StatusBadge'
import { Icon }                             from '@/components/Icon'
import type { RegistrationRequest }         from '@/lib/supabase/types'

const STATUSES: RegistrationRequest['status'][] = ['pending', 'contacted', 'completed', 'rejected']

const STATUS_MAP: Record<RegistrationRequest['status'], string> = {
  pending:   'pending',
  contacted: 'closed',
  completed: 'active',
  rejected:  'cancelled',
}

export default function AdminRegistrationsPage(): React.JSX.Element {
  const supabase = createClient()
  const [requests, setRequests] = useState<RegistrationRequest[]>([])
  const [expanded, setExpanded] = useState<string | null>(null)
  const [notes, setNotes]       = useState<Record<string, string>>({})
  const [loading, setLoading]   = useState(true)

  const load = useCallback(async () => {
    setLoading(true)
    const { data } = await supabase.from('registration_requests').select('*').order('created_at', { ascending: false })
    setRequests((data ?? []) as RegistrationRequest[])
    setLoading(false)
  }, [supabase])

  useEffect(() => { load() }, [load])

  async function updateStatus(id: string, status: RegistrationRequest['status']) {
    await supabase.from('registration_requests').update({ status }).eq('id', id); load()
  }

  async function saveNotes(id: string) {
    await supabase.from('registration_requests').update({ admin_notes: notes[id] ?? '' }).eq('id', id); load()
  }

  async function handleDelete(id: string) {
    await supabase.from('registration_requests').delete().eq('id', id); load()
  }

  const counts = STATUSES.reduce((acc, s) => { acc[s] = requests.filter(r => r.status === s).length; return acc }, {} as Record<string, number>)

  const columns: ColumnDef<RegistrationRequest>[] = [
    {
      accessorKey: 'full_name', header: 'Name',
      cell: ({ row }) => <span style={{ fontWeight: 500, color: 'var(--color-text)' }}>{row.original.full_name}</span>,
    },
    {
      accessorKey: 'email', header: 'Email',
      cell: ({ row }) => <span style={{ fontFamily: 'var(--font-body)', fontSize: 'var(--fs-body-sm)', color: 'var(--color-text-mid)' }}>{row.original.email}</span>,
    },
    {
      accessorKey: 'whatsapp', header: 'WhatsApp',
      cell: ({ row }) => <span style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--fs-mono-sm)', color: 'var(--color-text-mid)' }}>{row.original.whatsapp}</span>,
    },
    {
      accessorKey: 'plan', header: 'Plan',
      cell: ({ row }) => <StatusBadge status="pending" label={row.original.plan} />,
    },
    {
      accessorKey: 'status', header: 'Status',
      cell: ({ row }) => (
        <select
          value={row.original.status}
          onChange={e => updateStatus(row.original.id, e.target.value as RegistrationRequest['status'])}
          style={{ background: 'var(--color-panel)', border: '1px solid var(--color-line)', padding: '4px 8px', fontFamily: 'var(--font-display)', fontSize: 'var(--fs-label)', letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--color-text)', outline: 'none', cursor: 'pointer' }}
        >
          {STATUSES.map(s => <option key={s} value={s} style={{ textTransform: 'capitalize' }}>{s}</option>)}
        </select>
      ),
    },
    {
      accessorKey: 'created_at', header: 'Date',
      cell: ({ row }) => (
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--fs-mono-sm)', color: 'var(--color-text-faint)' }}>
          {formatDate(row.original.created_at, 'en')}
        </span>
      ),
    },
    {
      id: 'actions', header: '',
      cell: ({ row }) => (
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <button
            onClick={() => setExpanded(expanded === row.original.id ? null : row.original.id)}
            aria-label="Toggle details"
            style={{ display: 'flex', alignItems: 'center', gap: '4px', background: 'none', border: '1px solid var(--color-line)', cursor: 'pointer', color: 'var(--color-text-mid)', padding: '4px 8px', fontFamily: 'var(--font-display)', fontSize: 'var(--fs-label)', letterSpacing: '0.08em', textTransform: 'uppercase', transition: 'border-color 150ms ease, color 150ms ease' }}
            onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = 'var(--color-gold)'; (e.currentTarget as HTMLElement).style.borderColor = 'var(--color-gold-border)' }}
            onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = 'var(--color-text-mid)'; (e.currentTarget as HTMLElement).style.borderColor = 'var(--color-line)' }}
          >
            <Icon name={expanded === row.original.id ? 'chevron-down' : 'chevron-right'} size={12} />
            Details
          </button>
          <button
            onClick={() => window.open(`https://wa.me/92${row.original.whatsapp.replace(/^0/, '').replace(/[-\s]/g, '')}`, '_blank')}
            aria-label="Open WhatsApp"
            style={{ display: 'flex', background: 'none', border: '1px solid var(--color-line)', cursor: 'pointer', color: 'var(--color-gain)', padding: '4px 8px', transition: 'border-color 150ms ease' }}
            onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = 'var(--color-gain)' }}
            onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = 'var(--color-line)' }}
          >
            <Icon name="whatsapp" size={14} />
          </button>
          <ConfirmDialog onConfirm={() => handleDelete(row.original.id)} />
        </div>
      ),
    },
  ]

  return (
    <div>
      <AdminHeader
        title="Registrations"
        eyebrow="Members"
        action={
          <div style={{ display: 'flex', gap: '8px' }}>
            {STATUSES.map(s => (
              <span key={s} style={{ background: 'var(--color-panel)', border: '1px solid var(--color-line)', padding: '4px 12px', fontFamily: 'var(--font-display)', fontSize: 'var(--fs-label)', letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--color-text-mid)' }}>
                {s}: <span style={{ color: 'var(--color-text)', fontWeight: 600 }}>{counts[s] ?? 0}</span>
              </span>
            ))}
          </div>
        }
      />

      <DataTable data={requests} columns={columns} isLoading={loading} emptyMessage="No registrations yet." />

      {/* Expanded detail rows */}
      {requests.filter(r => r.id === expanded).map(req => (
        <div key={`${req.id}-detail`} style={{ background: 'var(--color-panel)', border: '1px solid var(--color-line)', borderTop: 'none', padding: '20px 24px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {req.message && (
            <div>
              <p className="label" style={{ color: 'var(--color-text-faint)', marginBottom: '6px' }}>Message from applicant</p>
              <p style={{ fontFamily: 'var(--font-body)', fontSize: 'var(--fs-body-sm)', color: 'var(--color-text-mid)' }}>{req.message}</p>
            </div>
          )}
          <div>
            <p className="label" style={{ color: 'var(--color-text-faint)', marginBottom: '6px' }}>Admin Notes</p>
            <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
              <textarea
                rows={2}
                value={notes[req.id] ?? req.admin_notes ?? ''}
                onChange={e => setNotes(n => ({ ...n, [req.id]: e.target.value }))}
                className="admin-textarea"
                style={{ flex: 1, minHeight: '60px' }}
                placeholder="Add notes…"
              />
              <button onClick={() => saveNotes(req.id)} className="btn-primary" style={{ padding: '10px 16px', flexShrink: 0 }}>
                <span>Save</span>
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}

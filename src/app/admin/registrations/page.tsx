'use client'

import { useState, useEffect, useCallback } from 'react'
import { createClient }  from '@/lib/supabase/client'
import { Badge }         from '@/components/ui/badge'
import { Button }        from '@/components/ui/button'
import { formatDate }    from '@/lib/utils'
import type { RegistrationRequest } from '@/lib/supabase/types'

const STATUS_VARIANTS: Record<RegistrationRequest['status'], 'zinc' | 'blue' | 'green' | 'red'> = {
  pending:   'blue',
  contacted: 'zinc',
  completed: 'green',
  rejected:  'red',
}

const STATUSES: RegistrationRequest['status'][] = ['pending', 'contacted', 'completed', 'rejected']

export default function AdminRegistrationsPage() {
  const supabase = createClient()
  const [requests, setRequests] = useState<RegistrationRequest[]>([])
  const [expanded, setExpanded] = useState<string | null>(null)
  const [notes, setNotes]       = useState<Record<string, string>>({})

  const load = useCallback(async () => {
    const { data } = await supabase
      .from('registration_requests')
      .select('*')
      .order('created_at', { ascending: false })
    setRequests((data ?? []) as RegistrationRequest[])
  }, [supabase])

  useEffect(() => { load() }, [load])

  async function updateStatus(id: string, status: RegistrationRequest['status']) {
    await supabase.from('registration_requests').update({ status }).eq('id', id)
    load()
  }

  async function saveNotes(id: string) {
    await supabase.from('registration_requests').update({ admin_notes: notes[id] ?? '' }).eq('id', id)
    load()
  }

  async function handleDelete(id: string) {
    if (!confirm('Delete this registration request?')) return
    await supabase.from('registration_requests').delete().eq('id', id)
    load()
  }

  const counts = STATUSES.reduce((acc, s) => {
    acc[s] = requests.filter(r => r.status === s).length
    return acc
  }, {} as Record<string, number>)

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-extrabold text-white">Subscription Registrations</h1>
        <div className="flex gap-2 text-xs">
          {STATUSES.map(s => (
            <span key={s} className="rounded-full bg-dark-100 px-3 py-1 text-zinc-400 capitalize">
              {s}: <span className="text-white font-semibold">{counts[s] ?? 0}</span>
            </span>
          ))}
        </div>
      </div>

      <div className="card overflow-x-auto">
        <table className="w-full text-sm min-w-[700px]">
          <thead className="border-b border-dark-200 bg-dark-100">
            <tr>
              {['Name', 'Email', 'WhatsApp', 'City', 'Plan', 'Status', 'Date', 'Actions'].map(h => (
                <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-zinc-400">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-dark-200">
            {requests.map(req => (
              <>
                <tr key={req.id} className="hover:bg-dark-100">
                  <td className="px-4 py-3 font-medium text-white">{req.full_name}</td>
                  <td className="px-4 py-3 text-zinc-300">{req.email}</td>
                  <td className="px-4 py-3 font-mono text-zinc-300">{req.whatsapp}</td>
                  <td className="px-4 py-3 text-zinc-400">{req.city ?? '—'}</td>
                  <td className="px-4 py-3">
                    <Badge variant="gold" className="capitalize">{req.plan}</Badge>
                  </td>
                  <td className="px-4 py-3">
                    <select
                      value={req.status}
                      onChange={e => updateStatus(req.id, e.target.value as RegistrationRequest['status'])}
                      className="rounded-md border border-dark-200 bg-dark-50 px-2 py-1 text-xs text-white focus:outline-none focus:ring-1 focus:ring-gold/50 capitalize"
                    >
                      {STATUSES.map(s => (
                        <option key={s} value={s} className="capitalize">{s}</option>
                      ))}
                    </select>
                  </td>
                  <td className="px-4 py-3 text-zinc-500 text-xs">
                    {formatDate(req.created_at, 'en')}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex gap-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setExpanded(expanded === req.id ? null : req.id)}
                      >
                        {expanded === req.id ? 'Hide' : 'Details'}
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() =>
                          window.open(
                            `https://wa.me/92${req.whatsapp.replace(/^0/, '').replace(/[-\s]/g, '')}`,
                            '_blank'
                          )
                        }
                      >
                        WA
                      </Button>
                      <Button
                        variant="danger-outline"
                        size="sm"
                        onClick={() => handleDelete(req.id)}
                      >
                        Delete
                      </Button>
                    </div>
                  </td>
                </tr>

                {expanded === req.id && (
                  <tr key={`${req.id}-detail`} className="bg-dark-100">
                    <td colSpan={8} className="px-6 py-4 space-y-3">
                      {req.message && (
                        <div>
                          <p className="text-xs text-zinc-500 mb-1">Message from applicant</p>
                          <p className="text-sm text-zinc-300">{req.message}</p>
                        </div>
                      )}
                      <div>
                        <p className="text-xs text-zinc-500 mb-1">Admin Notes</p>
                        <div className="flex gap-2">
                          <textarea
                            rows={2}
                            value={notes[req.id] ?? req.admin_notes ?? ''}
                            onChange={e => setNotes(n => ({ ...n, [req.id]: e.target.value }))}
                            className="flex-1 rounded-lg border border-dark-200 bg-dark-50 px-3 py-2 text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:ring-2 focus:ring-gold/50 resize-none"
                            placeholder="Add notes…"
                          />
                          <Button size="sm" onClick={() => saveNotes(req.id)}>Save</Button>
                        </div>
                      </div>
                    </td>
                  </tr>
                )}
              </>
            ))}
            {requests.length === 0 && (
              <tr>
                <td colSpan={8} className="py-8 text-center text-zinc-500">No registrations yet.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}

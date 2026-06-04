'use client'

import { useState, useEffect, useCallback } from 'react'
import { createClient }                     from '@/lib/supabase/client'
import { AdminHeader }                      from '@/components/admin/AdminHeader'
import type { FeatureFlag }                  from '@/lib/supabase/types'

export default function AdminFeatureFlagsPage(): React.JSX.Element {
  const supabase = createClient()
  const [flags,  setFlags]  = useState<FeatureFlag[]>([])
  const [saving, setSaving] = useState<string | null>(null)
  const [saved,  setSaved]  = useState<string | null>(null)

  const load = useCallback(async () => {
    const { data } = await supabase.from('feature_flags').select('*')
    setFlags((data ?? []) as FeatureFlag[])
  }, [supabase])

  useEffect(() => { load() }, [load])

  async function handleToggle(flag: FeatureFlag) {
    setSaving(flag.key)
    await supabase.from('feature_flags').update({ value: !flag.value, updated_at: new Date().toISOString() }).eq('key', flag.key)
    setSaving(null)
    setSaved(flag.key)
    setTimeout(() => setSaved(null), 2000)
    load()
  }

  return (
    <div style={{ maxWidth: '640px' }}>
      <AdminHeader title="Feature Flags" eyebrow="Settings" />
      <p style={{ fontFamily: 'var(--font-body)', fontSize: 'var(--fs-body-sm)', color: 'var(--color-text-mid)', marginTop: '-16px', marginBottom: '32px' }}>
        Toggle features on or off instantly — no code changes needed.
      </p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1px', border: '1px solid var(--color-line)' }}>
        {flags.map((flag, i) => (
          <div
            key={flag.key}
            style={{
              display:        'flex',
              alignItems:     'flex-start',
              justifyContent: 'space-between',
              gap:            '24px',
              padding:        '24px',
              background:     'var(--color-surface)',
              borderTop:      i === 0 ? '2px solid var(--color-gold)' : '1px solid var(--color-line)',
            }}
          >
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '6px' }}>
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--fs-h3)', fontWeight: 600, color: 'var(--color-text)', margin: 0 }}>
                  {flag.label_en}
                </h3>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--fs-mono-sm)', color: 'var(--color-text-faint)' }}>
                  {flag.key}
                </span>
              </div>
              {flag.label_ur && (
                <p style={{ fontFamily: 'var(--font-urdu)', fontSize: '14px', color: 'var(--color-text-faint)', lineHeight: 2, marginBottom: '6px' }} dir="rtl">
                  {flag.label_ur}
                </p>
              )}
              <p style={{ fontFamily: 'var(--font-body)', fontSize: '12px', color: 'var(--color-text-faint)', maxWidth: '420px', lineHeight: 1.6 }}>
                {flag.key === 'signals_enabled'
                  ? 'When ON — subscribed members can view signals. When OFF — all members see a coming soon message.'
                  : ''}
              </p>
              <p style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--fs-mono-sm)', color: 'var(--color-text-faint)', marginTop: '8px' }}>
                Updated: {new Date(flag.updated_at).toLocaleString('en-GB')}
              </p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '8px', flexShrink: 0 }}>
              {/* Square toggle track */}
              <button
                onClick={() => handleToggle(flag)}
                disabled={saving === flag.key}
                role="switch"
                aria-checked={flag.value}
                aria-label={`Toggle ${flag.label_en}`}
                style={{
                  position:   'relative',
                  width:      '52px',
                  height:     '28px',
                  background: flag.value ? 'var(--color-gold)' : 'var(--color-navy)',
                  border:     '1px solid var(--color-line-hi)',
                  cursor:     saving === flag.key ? 'not-allowed' : 'pointer',
                  opacity:    saving === flag.key ? 0.5 : 1,
                  transition: 'background 200ms ease',
                  flexShrink: 0,
                }}
              >
                <span style={{
                  position:   'absolute',
                  top:        '3px',
                  left:       flag.value ? '26px' : '3px',
                  width:      '20px',
                  height:     '20px',
                  background: 'var(--color-text)',
                  transition: 'left 200ms ease',
                }} />
              </button>
              <span style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--fs-label)', fontWeight: 600, letterSpacing: '0.1em', color: flag.value ? 'var(--color-gain)' : 'var(--color-text-faint)' }}>
                {flag.value ? 'ON' : 'OFF'}
              </span>
              {saved === flag.key && (
                <span style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--fs-label)', color: 'var(--color-gain)', letterSpacing: '0.08em' }}>
                  ✓ Saved
                </span>
              )}
            </div>
          </div>
        ))}

        {flags.length === 0 && (
          <div style={{ padding: '64px 24px', textAlign: 'center', background: 'var(--color-surface)', fontFamily: 'var(--font-body)', fontSize: 'var(--fs-body-sm)', color: 'var(--color-text-faint)' }}>
            No feature flags found. Run the database schema to seed them.
          </div>
        )}
      </div>
    </div>
  )
}

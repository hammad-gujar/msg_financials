'use client'

import { useState, useEffect, useCallback } from 'react'
import { createClient }    from '@/lib/supabase/client'
import { Button }          from '@/components/ui/button'
import type { FeatureFlag } from '@/lib/supabase/types'

export default function AdminFeatureFlagsPage() {
  const supabase = createClient()
  const [flags,   setFlags]   = useState<FeatureFlag[]>([])
  const [saving,  setSaving]  = useState<string | null>(null)
  const [saved,   setSaved]   = useState<string | null>(null)

  const load = useCallback(async () => {
    const { data } = await supabase.from('feature_flags').select('*')
    setFlags((data ?? []) as FeatureFlag[])
  }, [supabase])

  useEffect(() => { load() }, [load])

  async function handleToggle(flag: FeatureFlag) {
    setSaving(flag.key)
    await supabase
      .from('feature_flags')
      .update({ value: !flag.value, updated_at: new Date().toISOString() })
      .eq('key', flag.key)
    setSaving(null)
    setSaved(flag.key)
    setTimeout(() => setSaved(null), 2000)
    load()
  }

  return (
    <div className="space-y-6 max-w-2xl">
      <div>
        <h1 className="text-2xl font-extrabold text-white">Feature Flags</h1>
        <p className="mt-1 text-sm text-zinc-400">
          Toggle features on or off for all users instantly — no code changes needed.
        </p>
      </div>

      <div className="space-y-4">
        {flags.map(flag => (
          <div key={flag.key} className="card p-6">
            <div className="flex items-start justify-between gap-6">
              {/* Info */}
              <div className="space-y-1">
                <div className="flex items-center gap-3">
                  <h3 className="font-bold text-white">{flag.label_en}</h3>
                  <span className="text-xs text-zinc-600 font-mono">{flag.key}</span>
                </div>
                {flag.label_ur && (
                  <p className="text-sm text-zinc-500 font-urdu" dir="rtl">{flag.label_ur}</p>
                )}
                <p className="text-xs text-zinc-500 max-w-md">
                  {flag.key === 'signals_enabled'
                    ? 'When ON — subscribed members can view signals. When OFF — all members see a "coming soon" message instead.'
                    : ''}
                </p>
                <p className="text-xs text-zinc-600">
                  Last updated: {new Date(flag.updated_at).toLocaleString()}
                </p>
              </div>

              {/* Toggle */}
              <div className="flex flex-col items-end gap-2 flex-shrink-0">
                <button
                  onClick={() => handleToggle(flag)}
                  disabled={saving === flag.key}
                  className={`relative inline-flex h-7 w-14 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-gold/50 ${
                    flag.value ? 'bg-gold' : 'bg-dark-300'
                  } ${saving === flag.key ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
                  role="switch"
                  aria-checked={flag.value}
                >
                  <span
                    className={`inline-block h-5 w-5 transform rounded-full bg-white shadow-md transition-transform ${
                      flag.value ? 'translate-x-8' : 'translate-x-1'
                    }`}
                  />
                </button>
                <span className={`text-xs font-bold ${flag.value ? 'text-emerald-400' : 'text-zinc-500'}`}>
                  {flag.value ? 'ON' : 'OFF'}
                </span>
                {saved === flag.key && (
                  <span className="text-xs text-emerald-400">✓ Saved</span>
                )}
              </div>
            </div>
          </div>
        ))}

        {flags.length === 0 && (
          <div className="card p-8 text-center text-zinc-500">
            No feature flags found. Run the database schema to seed them.
          </div>
        )}
      </div>
    </div>
  )
}

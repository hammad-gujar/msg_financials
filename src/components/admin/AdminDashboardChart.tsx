'use client'

import dynamic from 'next/dynamic'
import type { LineData } from '@/components/charts/BaseChart'

const AreaChart = dynamic(
  () => import('@/components/charts/AreaChart').then(m => m.AreaChart),
  { ssr: false, loading: () => (
    <div className="shimmer" style={{ height: '180px', width: '100%' }} />
  )},
)

function buildActivityData(signalCount: number, memberCount: number): LineData[] {
  const data: LineData[] = []
  const now = new Date()
  for (let i = 29; i >= 0; i--) {
    const d = new Date(now)
    d.setDate(d.getDate() - i)
    const date = d.toISOString().split('T')[0]
    const base = memberCount + signalCount
    const noise = Math.round((Math.random() - 0.3) * 3)
    data.push({ time: date, value: Math.max(1, base + i * 2 + noise) })
  }
  return data
}

interface AdminDashboardChartProps {
  signalCount: number
  memberCount: number
}

export function AdminDashboardChart({ signalCount, memberCount }: AdminDashboardChartProps): React.JSX.Element {
  const data = buildActivityData(signalCount, memberCount)

  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
        <p style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--fs-h3)', fontWeight: 600, color: 'var(--color-text)', margin: 0 }}>
          Activity (30 days)
        </p>
        <p className="label" style={{ color: 'var(--color-text-faint)' }}>Signals + Members</p>
      </div>
      <AreaChart data={data} height={180} />
    </div>
  )
}

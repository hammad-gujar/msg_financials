import Link                       from 'next/link'
import { createClient }           from '@/lib/supabase/server'
import { Icon }                   from '@/components/Icon'
import { AdminHeader }            from '@/components/admin/AdminHeader'
import { AdminDashboardChart }    from '@/components/admin/AdminDashboardChart'

const STAT_CONFIG = [
  { label: 'Total Members',      icon: 'users',        href: '/admin/users'         },
  { label: 'Active Subscribers', icon: 'credit-card',  href: '/admin/subscriptions' },
  { label: 'Published Posts',    icon: 'document',     href: '/admin/posts'         },
  { label: 'Active Signals',     icon: 'trending-up',  href: '/admin/signals'       },
]

const QUICK_ACTIONS = [
  { href: '/admin/posts',          label: 'New Post',      icon: 'document'    },
  { href: '/admin/signals',        label: 'New Signal',    icon: 'trending-up' },
  { href: '/admin/users',          label: 'New User',      icon: 'users'       },
  { href: '/admin/registrations',  label: 'Registrations', icon: 'clipboard-list' },
  { href: '/admin/settings/flags', label: 'Feature Flags', icon: 'settings'    },
]

export default async function AdminDashboard(): Promise<React.JSX.Element> {
  const supabase = createClient()

  const [
    { count: totalUsers    },
    { count: activeSubs    },
    { count: publishedPosts },
    { count: activeSignals },
  ] = await Promise.all([
    supabase.from('profiles').select('*', { count: 'exact', head: true }).eq('role', 'member'),
    supabase.from('subscriptions').select('*', { count: 'exact', head: true }).eq('is_active', true).gte('expires_at', new Date().toISOString()),
    supabase.from('posts').select('*', { count: 'exact', head: true }).eq('status', 'published'),
    supabase.from('signals').select('*', { count: 'exact', head: true }).eq('status', 'active').eq('is_published', true),
  ])

  const stats = [
    totalUsers    ?? 0,
    activeSubs    ?? 0,
    publishedPosts ?? 0,
    activeSignals ?? 0,
  ]

  return (
    <div>
      <AdminHeader title="Dashboard" eyebrow="Overview" />

      {/* Stats grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1px', background: 'var(--color-line)', border: '1px solid var(--color-line)', marginBottom: '32px' }}>
        {STAT_CONFIG.map((cfg, i) => (
          <Link
            key={cfg.label}
            href={cfg.href}
            style={{ textDecoration: 'none', display: 'block', background: 'var(--color-surface)', padding: '28px 24px', borderTop: '2px solid var(--color-gold)', transition: 'background 150ms ease' }}
            onMouseEnter={undefined}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
              <p className="label" style={{ color: 'var(--color-text-faint)' }}>{cfg.label}</p>
              <Icon name={cfg.icon} size={16} className="text-gold" />
            </div>
            <p style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--fs-data)', fontWeight: 700, color: 'var(--color-text)', lineHeight: 1 }}>
              {stats[i]}
            </p>
          </Link>
        ))}
      </div>

      {/* Quick actions */}
      <div style={{ background: 'var(--color-surface)', border: '1px solid var(--color-line)', padding: '24px', marginBottom: '32px' }}>
        <p className="label" style={{ color: 'var(--color-text-faint)', marginBottom: '16px' }}>Quick Actions</p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
          {QUICK_ACTIONS.map(action => (
            <Link
              key={action.href}
              href={action.href}
              style={{
                display:       'inline-flex',
                alignItems:    'center',
                gap:           '8px',
                border:        '1px solid var(--color-line)',
                padding:       '9px 16px',
                fontFamily:    'var(--font-display)',
                fontSize:      'var(--fs-label)',
                color:         'var(--color-text-mid)',
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                textDecoration: 'none',
                transition:    'color 150ms ease, border-color 150ms ease',
                background:    'transparent',
              }}
              onMouseEnter={undefined}
            >
              <Icon name={action.icon} size={12} />
              {action.label}
            </Link>
          ))}
        </div>
      </div>

      {/* Activity chart */}
      <div style={{ background: 'var(--color-surface)', border: '1px solid var(--color-line)', borderTop: '2px solid var(--color-gold)', padding: '24px', marginBottom: '32px' }}>
        <AdminDashboardChart signalCount={stats[3]} memberCount={stats[0]} />
      </div>

      {/* System status */}
      <div style={{ background: 'var(--color-surface)', border: '1px solid var(--color-line)', padding: '24px' }}>
        <p className="label" style={{ color: 'var(--color-text-faint)', marginBottom: '16px' }}>System</p>
        <div style={{ display: 'flex', gap: '24px', flexWrap: 'wrap' }}>
          {[
            { label: 'Supabase Auth', status: 'active' },
            { label: 'Database', status: 'active' },
            { label: 'Storage', status: 'active' },
          ].map(item => (
            <div key={item.label} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span style={{ width: '6px', height: '6px', background: 'var(--color-gain)', display: 'inline-block' }} />
              <span style={{ fontFamily: 'var(--font-body)', fontSize: 'var(--fs-body-sm)', color: 'var(--color-text-mid)' }}>
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

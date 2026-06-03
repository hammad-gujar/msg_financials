import { createClient } from '@/lib/supabase/server'

export default async function AdminDashboard() {
  const supabase = createClient()

  const [
    { count: totalUsers },
    { count: activeSubs },
    { count: publishedPosts },
    { count: activeSignals },
  ] = await Promise.all([
    supabase.from('profiles').select('*', { count: 'exact', head: true }).eq('role', 'member'),
    supabase
      .from('subscriptions')
      .select('*', { count: 'exact', head: true })
      .eq('is_active', true)
      .gte('expires_at', new Date().toISOString()),
    supabase.from('posts').select('*', { count: 'exact', head: true }).eq('status', 'published'),
    supabase
      .from('signals')
      .select('*', { count: 'exact', head: true })
      .eq('status', 'active')
      .eq('is_published', true),
  ])

  const stats = [
    { label: 'Total Members',      value: totalUsers     ?? 0, icon: '👥', color: 'text-blue-400' },
    { label: 'Active Subscribers', value: activeSubs     ?? 0, icon: '💎', color: 'text-gold' },
    { label: 'Published Posts',    value: publishedPosts ?? 0, icon: '📝', color: 'text-emerald-400' },
    { label: 'Active Signals',     value: activeSignals  ?? 0, icon: '📈', color: 'text-purple-400' },
  ]

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-extrabold text-white">Dashboard</h1>
        <p className="text-sm text-zinc-400 mt-1">Platform overview</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map(stat => (
          <div key={stat.label} className="card p-6">
            <div className="flex items-center justify-between">
              <p className="text-sm text-zinc-400">{stat.label}</p>
              <span className="text-2xl">{stat.icon}</span>
            </div>
            <p className={`mt-3 text-4xl font-extrabold ${stat.color}`}>
              {stat.value}
            </p>
          </div>
        ))}
      </div>

      {/* Quick links */}
      <div className="card p-6">
        <h2 className="mb-4 font-bold text-white">Quick Actions</h2>
        <div className="flex flex-wrap gap-3">
          {[
            { href: '/admin/posts/new',         label: '+ New Post' },
            { href: '/admin/signals/new',        label: '+ New Signal' },
            { href: '/admin/users/new',          label: '+ New User' },
            { href: '/admin/settings/flags',     label: '⚙ Feature Flags' },
          ].map(action => (
            <a
              key={action.href}
              href={action.href}
              className="rounded-lg border border-dark-200 px-4 py-2 text-sm text-zinc-300 hover:border-gold/50 hover:text-gold transition-colors"
            >
              {action.label}
            </a>
          ))}
        </div>
      </div>
    </div>
  )
}

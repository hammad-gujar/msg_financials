import { createClient }      from '@/lib/supabase/server'
import { redirect }          from 'next/navigation'
import { AdminShell }        from '@/components/admin/AdminShell'
import type { Metadata }     from 'next'

export const metadata: Metadata = {
  robots: { index: false, follow: false },
}

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const supabase = createClient()

  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/login?redirectTo=/admin')

  const { data: profile } = await supabase
    .from('profiles')
    .select('role, full_name')
    .eq('id', user.id)
    .single()

  if (profile?.role !== 'admin') redirect('/dashboard')

  return (
    <AdminShell adminName={profile.full_name ?? user.email ?? 'Admin'}>
      {children}
    </AdminShell>
  )
}

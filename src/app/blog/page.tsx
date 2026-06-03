import { createClient } from '@/lib/supabase/server'
import { Navbar }   from '@/components/layout/Navbar'
import { Footer }   from '@/components/layout/Footer'
import { BlogList } from '@/components/blog/BlogList'
import type { Post } from '@/lib/supabase/types'

export const revalidate = 3600

export default async function BlogPage() {
  const supabase = createClient()

  const [
    { data: { user } },
    { data: posts },
    { data: profile },
  ] = await Promise.all([
    supabase.auth.getUser(),
    supabase
      .from('posts')
      .select('*')
      .eq('status', 'published')
      .order('published_at', { ascending: false }),
    supabase.from('profiles').select('role').maybeSingle(),
  ])

  return (
    <>
      <Navbar userRole={profile?.role as 'admin' | 'member' | null} />
      <main className="min-h-screen bg-dark">
        <BlogList posts={(posts ?? []) as Post[]} />
      </main>
      <Footer />
    </>
  )
}

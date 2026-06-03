import { createClient }  from '@/lib/supabase/server'
import { Navbar }        from '@/components/layout/Navbar'
import { Footer }        from '@/components/layout/Footer'
import { CourseList }    from '@/components/courses/CourseList'
import type { Course }   from '@/lib/supabase/types'

export const revalidate = 3600

export default async function CoursesPage() {
  const supabase = createClient()

  const [
    { data: courses },
    { data: profile },
  ] = await Promise.all([
    supabase
      .from('courses')
      .select('*')
      .eq('status', 'published')
      .order('sort_order', { ascending: true }),
    supabase.from('profiles').select('role').maybeSingle(),
  ])

  return (
    <>
      <Navbar userRole={profile?.role as 'admin' | 'member' | null} />
      <main className="min-h-screen bg-dark">
        <CourseList courses={(courses ?? []) as Course[]} />
      </main>
      <Footer />
    </>
  )
}

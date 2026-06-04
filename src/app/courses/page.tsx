import type { Metadata } from 'next'
import { createClient }  from '@/lib/supabase/server'
import { Navbar }        from '@/components/layout/Navbar'
import { Footer }        from '@/components/layout/Footer'
import { CourseList }    from '@/components/courses/CourseList'
import JsonLd            from '@/components/seo/JsonLd'
import type { Course }   from '@/lib/supabase/types'

export const metadata: Metadata = {
  title:      'Trading Courses & Financial Education | MSG Financials',
  description: 'Structured trading courses and live coaching from MSG Financials. Learn to trade gold, forex, and commodities with expert guidance.',
  alternates: { canonical: `${process.env.NEXT_PUBLIC_SITE_URL ?? 'https://msgfinancials.com'}/courses` },
}

export const revalidate = 3600

export default async function CoursesPage() {
  const supabase = createClient()
  const baseUrl  = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://msgfinancials.com'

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

  const typedCourses = (courses ?? []) as Course[]

  const courseSchemas = typedCourses.map(course => ({
    '@context': 'https://schema.org',
    '@type':    'Course',
    name:       course.title_en ?? '',
    description: course.description_en ?? '',
    url:        `${baseUrl}/courses`,
    provider: {
      '@type':  'Organization',
      name:     'MSG Financials',
      sameAs:   baseUrl,
    },
    inLanguage:       'en-GB',
    educationalLevel: 'Beginner',
    ...(course.price > 0 ? {
      offers: {
        '@type':        'Offer',
        price:          course.price,
        priceCurrency:  course.currency || 'PKR',
        availability:   'https://schema.org/InStock',
      },
    } : {}),
  }))

  return (
    <>
      {courseSchemas.length > 0 && <JsonLd data={courseSchemas} />}
      <Navbar userRole={profile?.role as 'admin' | 'member' | null} />
      <main className="min-h-screen bg-dark">
        <CourseList courses={typedCourses} />
      </main>
      <Footer />
    </>
  )
}

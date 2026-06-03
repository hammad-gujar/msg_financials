import { createClient } from '@/lib/supabase/server'
import { notFound }     from 'next/navigation'
import { Navbar }       from '@/components/layout/Navbar'
import { Footer }       from '@/components/layout/Footer'
import { BlogPost }     from '@/components/blog/BlogPost'
import type { Post }    from '@/lib/supabase/types'

interface Props {
  params: { slug: string }
}

export async function generateMetadata({ params }: Props) {
  const supabase = createClient()
  const { data: post } = await supabase
    .from('posts')
    .select('title_en, excerpt_en')
    .eq('slug', params.slug)
    .single()

  return {
    title:       post?.title_en ?? 'Post',
    description: post?.excerpt_en ?? '',
  }
}

export default async function BlogPostPage({ params }: Props) {
  const supabase = createClient()

  const [
    { data: post },
    { data: profile },
  ] = await Promise.all([
    supabase
      .from('posts')
      .select('*')
      .eq('slug', params.slug)
      .eq('status', 'published')
      .single(),
    supabase.from('profiles').select('role').maybeSingle(),
  ])

  if (!post) notFound()

  return (
    <>
      <Navbar userRole={profile?.role as 'admin' | 'member' | null} />
      <main className="min-h-screen bg-dark">
        <BlogPost post={post as Post} />
      </main>
      <Footer />
    </>
  )
}

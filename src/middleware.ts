import { createServerClient } from '@supabase/ssr'
import { NextResponse, type NextRequest } from 'next/server'

export async function middleware(request: NextRequest) {
  let supabaseResponse = NextResponse.next({ request })

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll()
        },
        setAll(cookiesToSet: { name: string; value: string; options?: object }[]) {
          cookiesToSet.forEach(({ name, value }) =>
            request.cookies.set(name, value)
          )
          supabaseResponse = NextResponse.next({ request })
          cookiesToSet.forEach(({ name, value, options }) =>
            supabaseResponse.cookies.set(name, value, options as Parameters<typeof supabaseResponse.cookies.set>[2])
          )
        },
      },
    }
  )

  // Refresh session token — required to keep auth in sync
  const { data: { user } } = await supabase.auth.getUser()

  const { pathname } = request.nextUrl

  const memberRoutes = ['/dashboard', '/signals']
  const adminRoutes  = ['/admin']

  const isMemberRoute = memberRoutes.some(r => pathname.startsWith(r))
  const isAdminRoute  = adminRoutes.some(r => pathname.startsWith(r))

  if ((isMemberRoute || isAdminRoute) && !user) {
    const loginUrl = new URL('/login', request.url)
    loginUrl.searchParams.set('redirectTo', pathname)
    return NextResponse.redirect(loginUrl)
  }

  return supabaseResponse
}

export const config = {
  // Only run on app routes — skip static files entirely
  matcher: [
    '/dashboard/:path*',
    '/signals/:path*',
    '/admin/:path*',
    '/login',
    '/',
    '/blog/:path*',
    '/courses/:path*',
  ],
}

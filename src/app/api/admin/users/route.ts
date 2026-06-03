import { NextResponse }    from 'next/server'
import { createClient, createAdminClient } from '@/lib/supabase/server'

export async function POST(request: Request) {
  // Verify the calling user is an admin
  const supabase = createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    return NextResponse.json({ error: { message: 'Unauthorized' } }, { status: 401 })
  }

  const { data: profile } = await supabase
    .from('profiles')
    .select('role')
    .eq('id', user.id)
    .single()

  if (profile?.role !== 'admin') {
    return NextResponse.json({ error: { message: 'Forbidden' } }, { status: 403 })
  }

  // Use admin client (service role) to create the new user
  const { full_name, email, password } = await request.json()

  if (!email || !password || !full_name) {
    return NextResponse.json(
      { error: { message: 'full_name, email, and password are required.' } },
      { status: 400 }
    )
  }

  const adminSupabase = createAdminClient()

  const { data, error } = await adminSupabase.auth.admin.createUser({
    email,
    password,
    email_confirm: true, // skip email confirmation
  })

  if (error) {
    return NextResponse.json({ error }, { status: 400 })
  }

  // Create profile row
  if (data.user) {
    await adminSupabase.from('profiles').insert({
      id:        data.user.id,
      full_name,
      role:      'member',
      is_active: true,
    })
  }

  return NextResponse.json({ data })
}

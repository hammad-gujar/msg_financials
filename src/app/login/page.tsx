'use client'

import { Suspense, useState } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import Image  from 'next/image'
import Link   from 'next/link'
import { createClient }      from '@/lib/supabase/client'
import { useTranslation }    from '@/lib/i18n/TranslationContext'
import { LanguageToggle }    from '@/components/ui/LanguageToggle'
import { Button }            from '@/components/ui/button'
import { Input }             from '@/components/ui/input'

function LoginForm() {
  const { t, isRTL } = useTranslation()
  const router       = useRouter()
  const searchParams = useSearchParams()
  const redirectTo   = searchParams.get('redirectTo') ?? '/dashboard'

  const [email,    setEmail]    = useState('')
  const [password, setPassword] = useState('')
  const [loading,  setLoading]  = useState(false)
  const [error,    setError]    = useState('')

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setError('')

    const supabase = createClient()
    const { data, error: authError } = await supabase.auth.signInWithPassword({
      email,
      password,
    })

    if (authError) {
      setError(t('auth.invalidCreds'))
      setLoading(false)
      return
    }

    if (data.user) {
      const { data: profile } = await supabase
        .from('profiles')
        .select('role')
        .eq('id', data.user.id)
        .maybeSingle()

      if (profile?.role === 'admin') {
        router.push('/admin')
      } else {
        router.push(redirectTo === '/login' ? '/dashboard' : redirectTo)
      }
    }

    router.refresh()
  }

  return (
    <form
      onSubmit={handleLogin}
      className={`card space-y-5 p-8 ${isRTL ? 'text-right' : ''}`}
    >
      <div className="space-y-1.5">
        <label className="block text-sm font-medium text-zinc-300">
          {t('auth.email')}
        </label>
        <Input
          type="email"
          required
          autoComplete="email"
          value={email}
          onChange={e => setEmail(e.target.value)}
          placeholder="you@example.com"
          dir="ltr"
        />
      </div>

      <div className="space-y-1.5">
        <label className="block text-sm font-medium text-zinc-300">
          {t('auth.password')}
        </label>
        <Input
          type="password"
          required
          autoComplete="current-password"
          value={password}
          onChange={e => setPassword(e.target.value)}
          placeholder="••••••••"
          dir="ltr"
        />
      </div>

      {error && (
        <p className="rounded-lg bg-red-500/10 border border-red-500/30 px-3 py-2 text-sm text-red-400">
          {error}
        </p>
      )}

      <Button type="submit" className="w-full" disabled={loading}>
        {loading ? t('auth.loggingIn') : t('auth.loginBtn')}
      </Button>
    </form>
  )
}

export default function LoginPage() {
  const { t } = useTranslation()

  return (
    <div className="flex min-h-screen items-center justify-center bg-dark px-4">
      <div className="fixed right-4 top-4">
        <LanguageToggle />
      </div>

      <div className="w-full max-w-sm">
        <div className="mb-8 flex flex-col items-center gap-3">
          <Link href="/">
            <Image src="/logo.svg" alt="MSG Financials" width={52} height={52} />
          </Link>
          <h1 className="text-2xl font-extrabold text-white">{t('auth.loginTitle')}</h1>
          <p className="text-sm text-zinc-400">{t('auth.loginSubtext')}</p>
        </div>

        <Suspense fallback={<div className="card p-8 text-zinc-500 text-sm text-center">Loading…</div>}>
          <LoginForm />
        </Suspense>

        <p className="mt-6 text-center text-xs text-zinc-600">
          <Link href="/" className="text-gold hover:underline">
            ← {t('nav.home')}
          </Link>
        </p>
      </div>
    </div>
  )
}

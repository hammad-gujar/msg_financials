'use client'

import { Suspense, useState } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import Image  from 'next/image'
import Link   from 'next/link'
import { motion } from 'framer-motion'
import { createClient }   from '@/lib/supabase/client'
import { useTranslation } from '@/lib/i18n/TranslationContext'
import { LanguageToggle } from '@/components/ui/LanguageToggle'
import { Icon }           from '@/components/Icon'
import { FADE_UP }        from '@/constants/animation'

function LoginForm(): React.JSX.Element {
  const { t, isRTL } = useTranslation()
  const router        = useRouter()
  const searchParams  = useSearchParams()
  const redirectTo    = searchParams.get('redirectTo') ?? '/dashboard'

  const [email,    setEmail]    = useState('')
  const [password, setPassword] = useState('')
  const [loading,  setLoading]  = useState(false)
  const [error,    setError]    = useState('')
  const [showPass, setShowPass] = useState(false)

  async function handleLogin(e: React.FormEvent<HTMLFormElement>): Promise<void> {
    e.preventDefault()
    setLoading(true)
    setError('')

    const supabase = createClient()
    const { data, error: authError } = await supabase.auth.signInWithPassword({ email, password })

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

      router.push(profile?.role === 'admin' ? '/admin' : (redirectTo === '/login' ? '/dashboard' : redirectTo))
    }

    router.refresh()
  }

  return (
    <form
      onSubmit={handleLogin}
      noValidate
      className={isRTL ? 'text-right' : ''}
      style={{
        border:     '1px solid var(--color-line)',
        borderTop:  '2px solid var(--color-gold)',
        background: 'var(--color-surface)',
        padding:    '40px',
        display:    'flex',
        flexDirection: 'column',
        gap:        '24px',
      }}
    >
      {/* Email */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
        <label
          className="label"
          style={{ color: 'var(--color-text-mid)' }}
        >
          {t('auth.email')}
        </label>
        <input
          type="email"
          required
          autoComplete="email"
          value={email}
          onChange={e => setEmail(e.target.value)}
          placeholder="you@example.com"
          dir="ltr"
          style={{
            width:      '100%',
            background: 'var(--color-panel)',
            border:     '1px solid var(--color-line)',
            color:      'var(--color-text)',
            fontFamily: 'var(--font-body)',
            fontSize:   'var(--fs-body)',
            padding:    '12px 16px',
            outline:    'none',
            transition: 'border-color 150ms ease',
          }}
          onFocus={e => { e.currentTarget.style.borderColor = 'var(--color-gold-border)' }}
          onBlur={e =>  { e.currentTarget.style.borderColor = 'var(--color-line)' }}
        />
      </div>

      {/* Password */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
        <label
          className="label"
          style={{ color: 'var(--color-text-mid)' }}
        >
          {t('auth.password')}
        </label>
        <div style={{ position: 'relative' }}>
          <input
            type={showPass ? 'text' : 'password'}
            required
            autoComplete="current-password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            placeholder="••••••••"
            dir="ltr"
            style={{
              width:      '100%',
              background: 'var(--color-panel)',
              border:     '1px solid var(--color-line)',
              color:      'var(--color-text)',
              fontFamily: 'var(--font-mono)',
              fontSize:   'var(--fs-body)',
              padding:    '12px 48px 12px 16px',
              outline:    'none',
              transition: 'border-color 150ms ease',
            }}
            onFocus={e => { e.currentTarget.style.borderColor = 'var(--color-gold-border)' }}
            onBlur={e =>  { e.currentTarget.style.borderColor = 'var(--color-line)' }}
          />
          <button
            type="button"
            onClick={() => setShowPass(p => !p)}
            style={{
              position:  'absolute',
              right:     '12px',
              top:       '50%',
              transform: 'translateY(-50%)',
              background: 'none',
              border:    'none',
              color:     'var(--color-text-faint)',
              cursor:    'pointer',
              padding:   0,
            }}
            aria-label={showPass ? 'Hide password' : 'Show password'}
          >
            <Icon name={showPass ? 'eye-off' : 'eye'} size={16} />
          </button>
        </div>
      </div>

      {/* Error */}
      {error && (
        <div
          style={{
            border:     '1px solid rgba(224,92,92,0.3)',
            background: 'rgba(224,92,92,0.08)',
            padding:    '12px 16px',
            display:    'flex',
            alignItems: 'center',
            gap:        '8px',
            color:      'var(--color-loss)',
            fontSize:   'var(--fs-body-sm)',
          }}
        >
          <Icon name="error" size={14} />
          {error}
        </div>
      )}

      {/* Submit */}
      <button
        type="submit"
        disabled={loading}
        className="btn-primary"
        style={{ width: '100%', opacity: loading ? 0.7 : 1 }}
      >
        <span>{loading ? t('auth.loggingIn') : t('auth.loginBtn')}</span>
      </button>
    </form>
  )
}

export default function LoginPage(): React.JSX.Element {
  const { t } = useTranslation()

  return (
    <div
      style={{
        minHeight:      '100vh',
        display:        'flex',
        alignItems:     'center',
        justifyContent: 'center',
        background:     'var(--color-void)',
        padding:        '24px',
        position:       'relative',
      }}
    >
      {/* Language toggle — top right */}
      <div style={{ position: 'fixed', right: '16px', top: '16px', zIndex: 10 }}>
        <LanguageToggle />
      </div>

      {/* Ghost text */}
      <div
        aria-hidden="true"
        style={{
          position:      'absolute',
          bottom:        '-0.1em',
          right:         '-0.05em',
          fontFamily:    'var(--font-display)',
          fontSize:      'clamp(80px, 15vw, 200px)',
          fontWeight:    700,
          color:         'var(--color-gold)',
          opacity:       0.03,
          pointerEvents: 'none',
          userSelect:    'none',
          lineHeight:    1,
        }}
      >
        SECURE
      </div>

      <motion.div
        variants={FADE_UP}
        initial="hidden"
        animate="visible"
        style={{ width: '100%', maxWidth: '400px' }}
      >
        {/* Logo */}
        <div style={{ textAlign: 'center', marginBottom: '40px' }}>
          <Link href="/" aria-label="Back to home">
            <Image
              src="/logo.png"
              alt="MSG Financials"
              width={200}
              height={56}
              priority
              style={{ width: 'auto', height: '44px', objectFit: 'contain', margin: '0 auto', display: 'block' }}
            />
          </Link>
          <h1
            style={{
              fontFamily:    'var(--font-display)',
              fontSize:      'var(--fs-h2)',
              fontWeight:    600,
              color:         'var(--color-text)',
              marginTop:     '24px',
              letterSpacing: '-0.01em',
            }}
          >
            {t('auth.loginTitle')}
          </h1>
          <p
            style={{
              fontSize: 'var(--fs-body-sm)',
              color:    'var(--color-text-faint)',
              marginTop: '8px',
            }}
          >
            {t('auth.loginSubtext')}
          </p>
        </div>

        <Suspense
          fallback={
            <div
              className="shimmer"
              style={{ height: '240px', border: '1px solid var(--color-line)' }}
            />
          }
        >
          <LoginForm />
        </Suspense>

        <p style={{ textAlign: 'center', marginTop: '24px' }}>
          <Link
            href="/"
            style={{
              fontFamily:    'var(--font-display)',
              fontSize:      'var(--fs-label)',
              color:         'var(--color-text-faint)',
              letterSpacing: '0.08em',
              transition:    'color 150ms ease',
            }}
            onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = 'var(--color-gold)' }}
            onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = 'var(--color-text-faint)' }}
          >
            ← {t('nav.home')}
          </Link>
        </p>
      </motion.div>
    </div>
  )
}

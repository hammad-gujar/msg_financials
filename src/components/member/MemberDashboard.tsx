'use client'

import Link from 'next/link'
import { useState } from 'react'
import { useTranslation } from '@/lib/i18n/TranslationContext'
import { formatDate }     from '@/lib/utils'
import { StatusBadge }    from '@/components/StatusBadge'
import { Button }         from '@/components/ui/button'
import { Input }          from '@/components/ui/input'
import { createClient }   from '@/lib/supabase/client'
import type { Profile, Subscription } from '@/lib/supabase/types'

interface Props {
  profile:      Profile | null
  subscription: Subscription | null
  email:        string
}

export function MemberDashboard({ profile, subscription, email }: Props) {
  const { t, locale, isRTL } = useTranslation()
  const [newPassword, setNewPassword]  = useState('')
  const [confirmPw,   setConfirmPw]    = useState('')
  const [pwMsg,       setPwMsg]        = useState('')
  const [pwLoading,   setPwLoading]    = useState(false)
  const supabase = createClient()

  async function handlePasswordChange(e: React.FormEvent) {
    e.preventDefault()
    if (newPassword !== confirmPw) {
      setPwMsg(t('auth.passwordMismatch'))
      return
    }
    setPwLoading(true)
    const { error } = await supabase.auth.updateUser({ password: newPassword })
    setPwLoading(false)
    setPwMsg(error ? t('common.error') : t('auth.passwordUpdated'))
    if (!error) { setNewPassword(''); setConfirmPw('') }
  }

  const isSubscribed = !!subscription
  const expiresAt    = subscription?.expires_at
  const cycle        = subscription?.billing_cycle

  return (
    <div className="mx-auto max-w-3xl px-4 py-16 md:px-8">
      {/* Greeting */}
      <div className={`mb-10 ${isRTL ? 'text-right' : ''}`}>
        <h1 className="text-3xl font-extrabold text-text">
          {t('dashboard.hello')},{' '}
          <span className="text-gold">{profile?.full_name ?? email}</span>
        </h1>
        <p className="mt-1 text-sm text-text-mid">{email}</p>
      </div>

      <div className="space-y-6">
        {/* Subscription card */}
        <div className="card p-6">
          <h2 className={`mb-4 font-bold text-text ${isRTL ? 'text-right' : ''}`}>
            {t('dashboard.membership')}
          </h2>
          <div className={`flex items-center gap-3 ${isRTL ? 'flex-row-reverse' : ''}`}>
            <StatusBadge
              status={isSubscribed ? 'active' : 'closed'}
              label={isSubscribed ? t('dashboard.subscribed') : t('dashboard.notSubscribed')}
            />
            {isSubscribed && cycle && (
              <StatusBadge status="pending" label={t(`dashboard.${cycle}`)} />
            )}
          </div>

          {isSubscribed && expiresAt && (
            <p className={`mt-3 text-sm text-text-mid ${isRTL ? 'text-right' : ''}`}>
              {t('dashboard.expiresOn')}:{' '}
              <span className="text-text font-medium">
                {formatDate(expiresAt, locale)}
              </span>
            </p>
          )}

          {!isSubscribed && (
            <p className={`mt-3 text-sm text-text-mid ${isRTL ? 'text-right' : ''}`}>
              {t('dashboard.subscribePrompt')}
            </p>
          )}

          {isSubscribed && (
            <div className="mt-4">
              <Link href="/signals" className="btn-primary" style={{ display: 'inline-block' }}>
                <span>{t('dashboard.accessSignals')}</span>
              </Link>
            </div>
          )}
        </div>

        {/* Change password */}
        <div className="card p-6">
          <h2 className={`mb-4 font-bold text-text ${isRTL ? 'text-right' : ''}`}>
            {t('auth.changePassword')}
          </h2>
          <form onSubmit={handlePasswordChange} className="space-y-4">
            <div className={`space-y-1.5 ${isRTL ? 'text-right' : ''}`}>
              <label className="block text-sm text-text-mid">{t('auth.newPassword')}</label>
              <Input
                type="password"
                value={newPassword}
                onChange={e => setNewPassword(e.target.value)}
                required
                minLength={8}
                dir="ltr"
              />
            </div>
            <div className={`space-y-1.5 ${isRTL ? 'text-right' : ''}`}>
              <label className="block text-sm text-text-mid">{t('auth.confirmPassword')}</label>
              <Input
                type="password"
                value={confirmPw}
                onChange={e => setConfirmPw(e.target.value)}
                required
                dir="ltr"
              />
            </div>
            {pwMsg && (
              <p className={`text-sm ${pwMsg.includes('successfully') || pwMsg.includes('کامیابی') ? 'text-gain' : 'text-loss'}`}>
                {pwMsg}
              </p>
            )}
            <Button type="submit" size="sm" disabled={pwLoading}>
              {pwLoading ? t('common.loading') : t('auth.changePassword')}
            </Button>
          </form>
        </div>
      </div>
    </div>
  )
}

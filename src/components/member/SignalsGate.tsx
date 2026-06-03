'use client'

import Link from 'next/link'
import { useTranslation } from '@/lib/i18n/TranslationContext'
import { Button }         from '@/components/ui/button'

interface Props {
  reason: 'disabled' | 'not_subscribed'
}

export function SignalsGate({ reason }: Props) {
  const { t, isRTL } = useTranslation()

  const icon    = reason === 'disabled' ? '🔧' : '🔒'
  const message = reason === 'disabled'
    ? t('signals.disabled')
    : t('signals.gated')

  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center px-4 text-center">
      <div className="card max-w-md p-10 space-y-5">
        <div className="text-5xl">{icon}</div>
        <h2 className={`text-xl font-bold text-white ${isRTL ? 'font-urdu' : ''}`}>
          {t('signals.pageTitle')}
        </h2>
        <p className={`text-sm text-zinc-400 leading-relaxed ${isRTL ? 'font-urdu' : ''}`}>
          {message}
        </p>
        {reason === 'not_subscribed' && (
          <Button asChild>
            <Link href="/dashboard">{t('dashboard.subscribePrompt')}</Link>
          </Button>
        )}
      </div>
    </div>
  )
}

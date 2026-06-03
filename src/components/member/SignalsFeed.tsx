'use client'

import { useTranslation } from '@/lib/i18n/TranslationContext'
import { localize }       from '@/lib/i18n/content'
import { Badge }          from '@/components/ui/badge'
import { formatDate }     from '@/lib/utils'
import type { Signal }    from '@/lib/supabase/types'

export function SignalsFeed({ signals, isAdmin = false }: { signals: Signal[]; isAdmin?: boolean }) {
  const { t, locale, isRTL } = useTranslation()

  return (
    <div className="mx-auto max-w-4xl px-4 py-16 md:px-8">
      {/* Header */}
      <div className={`mb-10 ${isRTL ? 'text-right' : ''}`}>
        <h1 className="text-4xl font-extrabold text-white">{t('signals.pageTitle')}</h1>
        <p className="mt-2 text-zinc-400">{t('signals.pageSubtext')}</p>
        <div className={`mt-4 h-1 w-16 rounded-full bg-gold ${isRTL ? 'ml-auto' : ''}`} />
      </div>

      {signals.length === 0 ? (
        <p className="text-zinc-500">{t('signals.noSignals')}</p>
      ) : (
        <div className="space-y-4">
          {signals.map(signal => (
            <div key={signal.id} className="card p-6">
              <div className={`flex flex-wrap items-start justify-between gap-4 ${isRTL ? 'flex-row-reverse' : ''}`}>

                {/* Asset + direction */}
                <div className={`flex items-center gap-3 ${isRTL ? 'flex-row-reverse' : ''}`}>
                  <span className="text-xl font-extrabold text-white">{signal.asset}</span>
                  <Badge variant={signal.direction === 'buy' ? 'green' : 'red'}>
                    {signal.direction === 'buy' ? t('signals.buy') : t('signals.sell')}
                  </Badge>
                  <Badge variant={
                    signal.status === 'active'    ? 'blue' :
                    signal.status === 'closed'    ? 'zinc' : 'red'
                  }>
                    {t(`signals.status.${signal.status}`)}
                  </Badge>
                  {signal.result && (
                    <Badge variant={
                      signal.result === 'win'   ? 'green' :
                      signal.result === 'loss'  ? 'red'   : 'zinc'
                    }>
                      {t(`signals.result.${signal.result}`)}
                    </Badge>
                  )}
                </div>

                {/* Date */}
                <span className="text-xs text-zinc-500">
                  {signal.published_at ? formatDate(signal.published_at, locale) : ''}
                </span>
              </div>

              {/* Price levels */}
              <div className={`mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4 ${isRTL ? 'text-right' : ''}`}>
                {[
                  { label: t('signals.entry'),     value: signal.entry_price },
                  { label: t('signals.stopLoss'),   value: signal.stop_loss },
                  { label: `${t('signals.takeProfit')} 1`, value: signal.take_profit_1 },
                  { label: `${t('signals.takeProfit')} 2`, value: signal.take_profit_2 },
                ].map(({ label, value }) => (
                  value != null && (
                    <div key={label} className="rounded-lg bg-dark p-3">
                      <p className="text-xs text-zinc-500 mb-1">{label}</p>
                      <p className="font-bold text-white">{value.toFixed(2)}</p>
                    </div>
                  )
                ))}
              </div>

              {/* Notes */}
              {(signal.notes_en || signal.notes_ur) && (
                <p className={`mt-4 text-sm text-zinc-400 leading-relaxed ${isRTL ? 'text-right font-urdu' : ''}`}>
                  {localize(signal, 'notes', locale)}
                </p>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

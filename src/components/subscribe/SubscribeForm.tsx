'use client'

import { useState }         from 'react'
import { Icon }            from '@/components/Icon'
import { useTranslation }   from '@/lib/i18n/TranslationContext'
import { Button }           from '@/components/ui/button'
import { Input }            from '@/components/ui/input'
import { createClient }     from '@/lib/supabase/client'
import type { SubscriptionPlan } from '@/lib/supabase/types'

const PAYMENT = {
  bank:      'Meezan Bank',
  account:   '0123-4567890-1',
  name:      'Muhammad Saad',
  easypaisa: '0312-XXXXXXX',
  jazzcash:  '0312-XXXXXXX',
  whatsapp:  '0312-XXXXXXX',
}

const STEPS = [
  { icon: '📋', titleKey: 'subscribe.step1.title', descKey: 'subscribe.step1.desc' },
  { icon: '💳', titleKey: 'subscribe.step2.title', descKey: 'subscribe.step2.desc' },
  { icon: '🔑', titleKey: 'subscribe.step3.title', descKey: 'subscribe.step3.desc' },
]

interface Props {
  plan: SubscriptionPlan | null
}

export function SubscribeForm({ plan }: Props) {
  const { t, isRTL } = useTranslation()
  const supabase = createClient()

  const [form, setForm] = useState({
    full_name: '',
    email:     '',
    whatsapp:  '',
    city:      '',
    plan:      'monthly' as 'monthly' | 'yearly',
    message:   '',
  })
  const [submitting, setSubmitting] = useState(false)
  const [submitted,  setSubmitted]  = useState(false)
  const [error,      setError]      = useState('')

  const monthlyPrice = plan?.monthly_price ?? 0
  const yearlyPrice  = plan?.yearly_price  ?? 0
  const selectedPrice = form.plan === 'monthly' ? monthlyPrice : yearlyPrice

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError('')

    if (!form.full_name.trim() || !form.email.trim() || !form.whatsapp.trim()) {
      setError(t('subscribe.errorRequired'))
      return
    }

    setSubmitting(true)
    const { error: dbErr } = await supabase
      .from('registration_requests')
      .insert(form)

    setSubmitting(false)
    if (dbErr) {
      setError(t('common.error'))
      return
    }
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div className="mx-auto max-w-xl px-4 py-24 text-center">
        <div className="mb-6 text-6xl">✅</div>
        <h2 className="text-2xl font-extrabold text-text mb-3">{t('subscribe.successTitle')}</h2>
        <p className="text-text-mid mb-8">{t('subscribe.successDesc')}</p>
        <Button
          size="lg"
          className="gap-2"
          onClick={() =>
            window.open(
              `https://wa.me/92${PAYMENT.whatsapp.replace(/^0/, '').replace(/-/g, '')}?text=${encodeURIComponent(t('subscribe.whatsappMessage'))}`,
              '_blank'
            )
          }
        >
          <Icon name="whatsapp" size={18} />
          {t('subscribe.whatsappCta')}
        </Button>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-16 md:px-8">
      {/* Header */}
      <div className={`mb-12 ${isRTL ? 'text-right' : ''}`}>
        <h1 className="text-4xl font-extrabold text-text">{t('subscribe.pageTitle')}</h1>
        <p className="mt-2 text-text-mid">{t('subscribe.pageSubtext')}</p>
        <div className={`mt-4 h-1 w-16 rounded-full bg-gold ${isRTL ? 'ml-auto' : ''}`} />
      </div>

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">

        {/* LEFT — How it works + payment details */}
        <div className="space-y-8">

          {/* Steps */}
          <div>
            <h2 className="mb-5 font-bold text-text text-lg">{t('subscribe.howItWorks')}</h2>
            <div className="space-y-5">
              {STEPS.map((step, i) => (
                <div key={i} className={`flex items-start gap-3 ${isRTL ? 'flex-row-reverse' : ''}`}>
                  <div className="flex flex-col items-center gap-1">
                    <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-gold/15 text-lg">
                      {step.icon}
                    </span>
                    {i < STEPS.length - 1 && <div className="h-5 w-px bg-base-300" />}
                  </div>
                  <div className={`pb-2 pt-1 ${isRTL ? 'text-right' : ''}`}>
                    <p className={`text-sm font-semibold text-text ${isRTL ? 'font-urdu' : ''}`}>
                      {t(step.titleKey)}
                    </p>
                    <p className={`mt-0.5 text-sm text-text-mid leading-relaxed ${isRTL ? 'font-urdu' : ''}`}>
                      {t(step.descKey)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Payment details */}
          <div className=" border border-gold/20 bg-gold/5 p-5 space-y-3">
            <p className="text-xs font-bold uppercase tracking-widest text-gold">
              {t('subscribe.paymentDetails')}
            </p>
            <div className={`grid grid-cols-2 gap-x-4 gap-y-2 text-xs ${isRTL ? 'text-right' : ''}`}>
              <span className="text-text-faint">Bank</span>
              <span className="text-text">{PAYMENT.bank}</span>
              <span className="text-text-faint">Account #</span>
              <span className="font-mono text-text">{PAYMENT.account}</span>
              <span className="text-text-faint">Account Name</span>
              <span className="text-text">{PAYMENT.name}</span>
              <span className="text-text-faint">Easypaisa</span>
              <span className="font-mono text-text">{PAYMENT.easypaisa}</span>
              <span className="text-text-faint">JazzCash</span>
              <span className="font-mono text-text">{PAYMENT.jazzcash}</span>
            </div>
          </div>

          {/* Pricing */}
          {plan && (
            <div className=" border border-line bg-surface p-5 space-y-3">
              <p className="text-xs font-bold uppercase tracking-widest text-text-mid">
                {t('subscribe.pricing')}
              </p>
              <div className="flex gap-4">
                <div className="flex-1  bg-panel p-4 text-center">
                  <p className="text-xs text-text-faint mb-1">{t('subscribe.monthly')}</p>
                  <p className="text-xl font-extrabold text-text">PKR {monthlyPrice.toLocaleString()}</p>
                  <p className="text-xs text-text-faint mt-1">{t('subscribe.perMonth')}</p>
                </div>
                <div className="flex-1  border border-gold/30 bg-gold/5 p-4 text-center">
                  <p className="text-xs text-gold mb-1">{t('subscribe.yearly')}</p>
                  <p className="text-xl font-extrabold text-text">PKR {yearlyPrice.toLocaleString()}</p>
                  <p className="text-xs text-text-faint mt-1">{t('subscribe.perYear')}</p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* RIGHT — Registration form */}
        <div>
          <div className="card p-6">
            <h2 className="mb-6 font-bold text-text text-lg">{t('subscribe.formTitle')}</h2>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block mb-1.5 text-xs text-text-mid">{t('subscribe.fullName')} *</label>
                <Input
                  value={form.full_name}
                  onChange={e => setForm(f => ({ ...f, full_name: e.target.value }))}
                  placeholder={t('subscribe.fullNamePlaceholder')}
                  dir={isRTL ? 'rtl' : 'ltr'}
                />
              </div>

              <div>
                <label className="block mb-1.5 text-xs text-text-mid">{t('subscribe.email')} *</label>
                <Input
                  type="email"
                  value={form.email}
                  onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                  placeholder="you@example.com"
                />
              </div>

              <div>
                <label className="block mb-1.5 text-xs text-text-mid">{t('subscribe.whatsapp')} *</label>
                <Input
                  value={form.whatsapp}
                  onChange={e => setForm(f => ({ ...f, whatsapp: e.target.value }))}
                  placeholder="0312-XXXXXXX"
                />
              </div>

              <div>
                <label className="block mb-1.5 text-xs text-text-mid">{t('subscribe.city')}</label>
                <Input
                  value={form.city}
                  onChange={e => setForm(f => ({ ...f, city: e.target.value }))}
                  placeholder={t('subscribe.cityPlaceholder')}
                  dir={isRTL ? 'rtl' : 'ltr'}
                />
              </div>

              {/* Plan selector */}
              <div>
                <label className="block mb-2 text-xs text-text-mid">{t('subscribe.selectPlan')}</label>
                <div className="grid grid-cols-2 gap-3">
                  {(['monthly', 'yearly'] as const).map(p => (
                    <button
                      key={p}
                      type="button"
                      onClick={() => setForm(f => ({ ...f, plan: p }))}
                      className={` border p-3 text-left transition-colors ${
                        form.plan === p
                          ? 'border-gold bg-gold/10 text-gold'
                          : 'border-line bg-panel text-text-mid hover:border-line'
                      }`}
                    >
                      <p className="text-xs font-semibold capitalize">{t(`subscribe.${p}`)}</p>
                      {plan && (
                        <p className="text-sm font-bold mt-0.5 text-text">
                          PKR {(p === 'monthly' ? monthlyPrice : yearlyPrice).toLocaleString()}
                        </p>
                      )}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block mb-1.5 text-xs text-text-mid">{t('subscribe.message')}</label>
                <textarea
                  value={form.message}
                  onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
                  rows={3}
                  placeholder={t('subscribe.messagePlaceholder')}
                  dir={isRTL ? 'rtl' : 'ltr'}
                  className="w-full  border border-line bg-surface px-3 py-2.5 text-sm text-text placeholder:text-text-faint focus:outline-none focus:ring-2 focus:ring-gold/50 resize-none"
                />
              </div>

              {error && <p className="text-sm text-loss">{error}</p>}

              {selectedPrice > 0 && (
                <div className=" bg-gold/5 border border-gold/20 px-4 py-3 text-sm text-text-mid">
                  {t('subscribe.totalDue')}:{' '}
                  <span className="font-bold text-gold">PKR {selectedPrice.toLocaleString()}</span>
                </div>
              )}

              <Button type="submit" size="lg" className="w-full gap-2" disabled={submitting}>
                <Icon name="whatsapp" size={18} />
                {submitting ? t('subscribe.submitting') : t('subscribe.submitBtn')}
              </Button>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}

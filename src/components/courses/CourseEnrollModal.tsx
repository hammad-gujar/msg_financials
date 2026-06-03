'use client'

import Image                  from 'next/image'
import { X, MessageCircle }   from 'lucide-react'
import { useTranslation }     from '@/lib/i18n/TranslationContext'
import { localize }           from '@/lib/i18n/content'
import { Badge }              from '@/components/ui/badge'
import { Button }             from '@/components/ui/button'
import type { Course }        from '@/lib/supabase/types'

interface Props {
  course:   Course
  onClose:  () => void
}

const STEPS_PAID = [
  { key: 'courses.modal.step1', icon: '📱' },
  { key: 'courses.modal.step2', icon: '💳' },
  { key: 'courses.modal.step3', icon: '🔑' },
]

// Payment info — update these with real account details
const PAYMENT = {
  bank:       'Meezan Bank',
  account:    '0123-4567890-1',
  name:       'Muhammad Saad',
  easypaisa:  '0312-XXXXXXX',
  jazzcash:   '0312-XXXXXXX',
  whatsapp:   '0312-XXXXXXX',
}

export function CourseEnrollModal({ course, onClose }: Props) {
  const { t, locale, isRTL } = useTranslation()
  const isFree = Number(course.price) === 0

  const title       = localize(course, 'title',       locale)
  const description = localize(course, 'description', locale)

  function handleBackdropClick(e: React.MouseEvent<HTMLDivElement>) {
    if (e.target === e.currentTarget) onClose()
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 px-4 py-8 backdrop-blur-sm"
      onClick={handleBackdropClick}
    >
      <div
        className={`relative flex w-full max-w-2xl flex-col overflow-y-auto rounded-2xl border border-dark-200 bg-dark-50 shadow-2xl max-h-[90vh] ${isRTL ? 'text-right' : ''}`}
        onClick={e => e.stopPropagation()}
      >
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute right-4 top-4 z-10 rounded-full bg-dark-100 p-1.5 text-zinc-400 hover:text-white transition-colors"
        >
          <X size={18} />
        </button>

        {/* Cover image */}
        <div className="relative h-48 w-full flex-shrink-0 overflow-hidden bg-dark-100">
          {course.cover_image ? (
            <Image src={course.cover_image} alt={title} fill className="object-cover" />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-dark-200 to-dark-100">
              <span className="text-7xl opacity-20">📚</span>
            </div>
          )}
          {/* Gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-dark-50 to-transparent" />
        </div>

        <div className="flex flex-col gap-6 p-6">
          {/* Course header */}
          <div className="space-y-2">
            <div className={`flex flex-wrap items-center gap-2 ${isRTL ? 'flex-row-reverse' : ''}`}>
              <Badge variant="zinc">{t(`courses.mode.${course.mode}`)}</Badge>
              <Badge variant={isFree ? 'green' : 'gold'}>
                {isFree ? t('courses.free') : `PKR ${Number(course.price).toLocaleString()}`}
              </Badge>
            </div>
            <h2 className={`text-2xl font-extrabold text-white ${isRTL ? 'font-urdu' : ''}`}>
              {title}
            </h2>
            <p className={`text-sm leading-relaxed text-zinc-400 ${isRTL ? 'font-urdu' : ''}`}>
              {description}
            </p>
          </div>

          <div className="h-px bg-dark-200" />

          {/* Enrollment steps */}
          <div>
            <h3 className="mb-4 font-bold text-white">{t('courses.modal.howToEnroll')}</h3>


            {isFree ? (
              /* Free course steps */
              <div className="space-y-3">
                {[
                  { icon: '🎓', text: t('courses.modal.freeStep1') },
                  { icon: '📱', text: t('courses.modal.freeStep2') },
                ].map((step, i) => (
                  <div key={i} className={`flex items-start gap-3 ${isRTL ? 'flex-row-reverse' : ''}`}>
                    <span className="mt-0.5 flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-gold/15 text-base">
                      {step.icon}
                    </span>
                    <p className={`text-sm text-zinc-300 leading-relaxed pt-1 ${isRTL ? 'font-urdu' : ''}`}>
                      {step.text}
                    </p>
                  </div>
                ))}
              </div>
            ) : (
              /* Paid course steps */
              <div className="space-y-4">
                {STEPS_PAID.map((step, i) => (
                  <div key={i} className={`flex items-start gap-3 ${isRTL ? 'flex-row-reverse' : ''}`}>
                    <div className="flex flex-col items-center gap-1">
                      <span className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-gold/15 text-base">
                        {step.icon}
                      </span>
                      {i < STEPS_PAID.length - 1 && (
                        <div className="h-4 w-px bg-dark-300" />
                      )}
                    </div>
                    <div className={`pb-2 ${isRTL ? 'text-right' : ''}`}>
                      <p className={`text-sm font-semibold text-white ${isRTL ? 'font-urdu' : ''}`}>
                        {t(`${step.key}.title`)}
                      </p>
                      <p className={`mt-0.5 text-sm text-zinc-400 leading-relaxed ${isRTL ? 'font-urdu' : ''}`}>
                        {t(`${step.key}.desc`)}
                      </p>
                    </div>
                  </div>
                ))}

                {/* Payment details box */}
                <div className="rounded-xl border border-gold/20 bg-gold/5 p-4 space-y-2">
                  <p className="text-xs font-bold uppercase tracking-widest text-gold">
                    {t('courses.modal.paymentDetails')}
                  </p>
                  <div className={`grid grid-cols-2 gap-x-4 gap-y-1.5 text-xs ${isRTL ? 'text-right' : ''}`}>
                    <span className="text-zinc-500">Bank</span>
                    <span className="text-zinc-200">{PAYMENT.bank}</span>
                    <span className="text-zinc-500">Account #</span>
                    <span className="font-mono text-zinc-200">{PAYMENT.account}</span>
                    <span className="text-zinc-500">Account Name</span>
                    <span className="text-zinc-200">{PAYMENT.name}</span>
                    <span className="text-zinc-500">Easypaisa</span>
                    <span className="font-mono text-zinc-200">{PAYMENT.easypaisa}</span>
                    <span className="text-zinc-500">JazzCash</span>
                    <span className="font-mono text-zinc-200">{PAYMENT.jazzcash}</span>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* CTA */}
          <div className={`flex items-center gap-3 pt-2 ${isRTL ? 'flex-row-reverse' : ''}`}>
            <Button
              size="lg"
              className="flex-1 gap-2"
              onClick={() =>
                window.open(`https://wa.me/92${PAYMENT.whatsapp.replace(/^0/, '').replace(/-/g, '')}?text=${encodeURIComponent(`Hi, I want to enroll in: ${title}`)}`, '_blank')
              }
            >
              <MessageCircle size={18} />
              {t('courses.modal.whatsapp')}
            </Button>
            <Button variant="ghost" size="lg" onClick={onClose}>
              {t('common.cancel')}
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}

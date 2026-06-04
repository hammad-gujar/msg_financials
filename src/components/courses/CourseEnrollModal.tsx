'use client'

import Image from 'next/image'
import { useTranslation } from '@/lib/i18n/TranslationContext'
import { localize }       from '@/lib/i18n/content'
import { Icon }           from '@/components/Icon'
import { StatusBadge }    from '@/components/StatusBadge'
import type { Course }    from '@/lib/supabase/types'

interface CourseEnrollModalProps {
  course:  Course
  onClose: () => void
}

const STEPS_PAID = [
  { key: 'courses.modal.step1' },
  { key: 'courses.modal.step2' },
  { key: 'courses.modal.step3' },
]

const PAYMENT = {
  bank:      'Meezan Bank',
  account:   '0123-4567890-1',
  name:      'Muhammad Saad',
  easypaisa: '0312-XXXXXXX',
  jazzcash:  '0312-XXXXXXX',
  whatsapp:  '0312-XXXXXXX',
}

export function CourseEnrollModal({ course, onClose }: CourseEnrollModalProps): React.JSX.Element {
  const { t, locale, isRTL } = useTranslation()
  const isFree = Number(course.price) === 0

  const title       = localize(course, 'title',       locale)
  const description = localize(course, 'description', locale)

  function handleBackdropClick(e: React.MouseEvent<HTMLDivElement>): void {
    if (e.target === e.currentTarget) onClose()
  }

  return (
    <div
      onClick={handleBackdropClick}
      style={{
        position:       'fixed',
        inset:          0,
        zIndex:         50,
        display:        'flex',
        alignItems:     'center',
        justifyContent: 'center',
        background:     'rgba(8,23,37,0.85)',
        padding:        '24px 16px',
      }}
    >
      <div
        onClick={e => e.stopPropagation()}
        style={{
          position:   'relative',
          width:      '100%',
          maxWidth:   '640px',
          maxHeight:  '90vh',
          overflowY:  'auto',
          background: 'var(--color-surface)',
          border:     '1px solid var(--color-line)',
          borderTop:  '2px solid var(--color-gold)',
          display:    'flex',
          flexDirection: 'column',
        }}
        className={isRTL ? 'text-right' : ''}
      >
        {/* Close button */}
        <button
          onClick={onClose}
          aria-label="Close"
          style={{
            position:       'absolute',
            right:          '16px',
            top:            '16px',
            zIndex:         10,
            background:     'var(--color-panel)',
            border:         '1px solid var(--color-line)',
            color:          'var(--color-text-mid)',
            padding:        '6px',
            cursor:         'pointer',
            display:        'flex',
            alignItems:     'center',
            justifyContent: 'center',
          }}
        >
          <Icon name="close" size={16} />
        </button>

        {/* Cover image */}
        <div
          style={{
            position:    'relative',
            height:      '200px',
            overflow:    'hidden',
            flexShrink:  0,
            background:  'var(--color-panel)',
          }}
        >
          {course.cover_image ? (
            <Image src={course.cover_image} alt={title} fill style={{ objectFit: 'cover' }} />
          ) : (
            <div
              style={{
                display:        'flex',
                height:         '100%',
                alignItems:     'center',
                justifyContent: 'center',
              }}
            >
              <Icon name="book-open" size={64} className="" />
            </div>
          )}
        </div>

        <div style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '24px' }}>
          {/* Course header */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              <StatusBadge status={course.mode} />
              <StatusBadge status={isFree ? 'active' : 'pending'} />
              {!isFree && (
                <span
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize:   'var(--fs-mono-sm)',
                    color:      'var(--color-gold)',
                    padding:    '3px 10px',
                    border:     '1px solid var(--color-gold-border)',
                    background: 'var(--color-gold-dim)',
                  }}
                >
                  PKR {Number(course.price).toLocaleString()}
                </span>
              )}
            </div>
            <h2
              style={{
                fontFamily:    'var(--font-display)',
                fontSize:      'var(--fs-h2)',
                fontWeight:    600,
                color:         'var(--color-text)',
                letterSpacing: '-0.01em',
              }}
              className={isRTL ? 'font-urdu' : ''}
            >
              {title}
            </h2>
            <p
              style={{
                fontSize:   'var(--fs-body-sm)',
                color:      'var(--color-text-mid)',
                lineHeight: 1.7,
              }}
              className={isRTL ? 'font-urdu' : ''}
            >
              {description}
            </p>
          </div>

          <div style={{ height: '1px', background: 'var(--color-line)' }} />

          {/* Enrollment steps */}
          <div>
            <h3
              style={{
                fontFamily:    'var(--font-display)',
                fontSize:      'var(--fs-h3)',
                fontWeight:    600,
                color:         'var(--color-text)',
                marginBottom:  '20px',
              }}
            >
              {t('courses.modal.howToEnroll')}
            </h3>

            {isFree ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {[
                  t('courses.modal.freeStep1'),
                  t('courses.modal.freeStep2'),
                ].map((step, i) => (
                  <div
                    key={i}
                    style={{
                      display:    'flex',
                      alignItems: 'flex-start',
                      gap:        '12px',
                    }}
                    className={isRTL ? 'flex-row-reverse' : ''}
                  >
                    <span
                      style={{
                        fontFamily:    'var(--font-mono)',
                        fontSize:      '10px',
                        fontWeight:    700,
                        color:         'var(--color-gold)',
                        background:    'var(--color-gold-dim)',
                        border:        '1px solid var(--color-gold-border)',
                        width:         '24px',
                        height:        '24px',
                        display:       'flex',
                        alignItems:    'center',
                        justifyContent: 'center',
                        flexShrink:    0,
                        marginTop:     '2px',
                      }}
                    >
                      {i + 1}
                    </span>
                    <p
                      style={{
                        fontSize:   'var(--fs-body-sm)',
                        color:      'var(--color-text-mid)',
                        lineHeight: 1.7,
                      }}
                      className={isRTL ? 'font-urdu' : ''}
                    >
                      {step}
                    </p>
                  </div>
                ))}
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                {STEPS_PAID.map((step, i) => (
                  <div
                    key={i}
                    style={{
                      display:    'flex',
                      alignItems: 'flex-start',
                      gap:        '12px',
                    }}
                    className={isRTL ? 'flex-row-reverse' : ''}
                  >
                    <span
                      style={{
                        fontFamily:    'var(--font-mono)',
                        fontSize:      '10px',
                        fontWeight:    700,
                        color:         'var(--color-gold)',
                        background:    'var(--color-gold-dim)',
                        border:        '1px solid var(--color-gold-border)',
                        width:         '24px',
                        height:        '24px',
                        display:       'flex',
                        alignItems:    'center',
                        justifyContent: 'center',
                        flexShrink:    0,
                        marginTop:     '2px',
                      }}
                    >
                      {i + 1}
                    </span>
                    <div className={isRTL ? 'text-right' : ''}>
                      <p
                        style={{
                          fontFamily: 'var(--font-display)',
                          fontSize:   '14px',
                          fontWeight: 600,
                          color:      'var(--color-text)',
                        }}
                        className={isRTL ? 'font-urdu' : ''}
                      >
                        {t(`${step.key}.title`)}
                      </p>
                      <p
                        style={{
                          fontSize:   'var(--fs-body-sm)',
                          color:      'var(--color-text-mid)',
                          lineHeight: 1.7,
                          marginTop:  '4px',
                        }}
                        className={isRTL ? 'font-urdu' : ''}
                      >
                        {t(`${step.key}.desc`)}
                      </p>
                    </div>
                  </div>
                ))}

                {/* Payment details */}
                <div
                  style={{
                    border:     '1px solid var(--color-gold-border)',
                    background: 'var(--color-gold-dim)',
                    padding:    '16px',
                    marginTop:  '8px',
                  }}
                >
                  <p
                    className="label"
                    style={{ color: 'var(--color-gold)', marginBottom: '12px' }}
                  >
                    {t('courses.modal.paymentDetails')}
                  </p>
                  <div
                    style={{
                      display:             'grid',
                      gridTemplateColumns: '1fr 1fr',
                      gap:                 '6px 16px',
                    }}
                    className={isRTL ? 'text-right' : ''}
                  >
                    {[
                      ['Bank',         PAYMENT.bank],
                      ['Account #',    PAYMENT.account],
                      ['Name',         PAYMENT.name],
                      ['Easypaisa',    PAYMENT.easypaisa],
                      ['JazzCash',     PAYMENT.jazzcash],
                    ].map(([label, val]) => (
                      <>
                        <span
                          key={`${label}-l`}
                          style={{ fontSize: 'var(--fs-body-sm)', color: 'var(--color-text-faint)' }}
                        >
                          {label}
                        </span>
                        <span
                          key={`${label}-v`}
                          style={{
                            fontFamily: 'var(--font-mono)',
                            fontSize:   'var(--fs-mono-sm)',
                            color:      'var(--color-text)',
                          }}
                        >
                          {val}
                        </span>
                      </>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* CTAs */}
          <div
            style={{ display: 'flex', gap: '12px', paddingTop: '8px' }}
            className={isRTL ? 'flex-row-reverse' : ''}
          >
            <button
              className="btn-primary"
              style={{ flex: 1 }}
              onClick={() =>
                window.open(
                  `https://wa.me/92${PAYMENT.whatsapp.replace(/^0/, '').replace(/-/g, '')}?text=${encodeURIComponent(`Hi, I want to enroll in: ${title}`)}`,
                  '_blank',
                )
              }
            >
              <span>{t('courses.modal.whatsapp')}</span>
            </button>
            <button className="btn-ghost" onClick={onClose}>
              {t('common.cancel')}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

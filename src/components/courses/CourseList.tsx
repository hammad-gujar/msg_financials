'use client'

import { useState }          from 'react'
import Image                 from 'next/image'
import { useTranslation }    from '@/lib/i18n/TranslationContext'
import { localize }          from '@/lib/i18n/content'
import { StatusBadge }       from '@/components/StatusBadge'
import { Button }            from '@/components/ui/button'
import { CourseEnrollModal } from '@/components/courses/CourseEnrollModal'
import { useSpotlight }      from '@/hooks/useSpotlight'
import type { Course }       from '@/lib/supabase/types'

interface CourseCardProps {
  course:          Course
  locale:          'en' | 'ur'
  isRTL:           boolean
  freeLabel:       string
  enrollLabel:     string
  onlineLabel:     string
  physicalLabel:   string
  bothLabel:       string
  onEnroll:        (course: Course) => void
}

function CourseCard({
  course,
  locale,
  isRTL,
  freeLabel,
  enrollLabel,
  onlineLabel,
  physicalLabel,
  bothLabel,
  onEnroll,
}: CourseCardProps) {
  const { ref, onMouseMove, onMouseLeave } = useSpotlight()

  const modeLabel =
    course.mode === 'online'   ? onlineLabel   :
    course.mode === 'physical' ? physicalLabel : bothLabel

  return (
    <div
      ref={ref}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      className="card group flex flex-col overflow-hidden hover:border-gold/30 transition-colors duration-200"
      style={{ position: 'relative' }}
    >
      {/* Cover image */}
      <div className="relative h-48 w-full overflow-hidden bg-panel">
        {course.cover_image ? (
          <Image
            src={course.cover_image}
            alt={localize(course, 'title', locale)}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-panel">
            <span className="text-5xl opacity-20">📚</span>
          </div>
        )}
        <div className="absolute top-3 right-3">
          <StatusBadge
            status={course.price === 0 ? 'active' : 'pending'}
            label={course.price === 0 ? freeLabel : `PKR ${course.price.toLocaleString()}`}
          />
        </div>
      </div>

      {/* Content */}
      <div className={`flex flex-1 flex-col gap-3 p-6 ${isRTL ? 'text-right' : ''}`}>
        <div className={`flex items-center gap-2 ${isRTL ? 'flex-row-reverse' : ''}`}>
          <StatusBadge status="closed" label={modeLabel} />
        </div>
        <h2 className="font-bold text-text text-lg group-hover:text-gold transition-colors">
          {localize(course, 'title', locale)}
        </h2>
        <p className="flex-1 text-sm text-text-mid line-clamp-3">
          {localize(course, 'description', locale)}
        </p>
        <Button
          variant="outline"
          size="sm"
          className="mt-auto"
          onClick={() => onEnroll(course)}
        >
          {enrollLabel}
        </Button>
      </div>
    </div>
  )
}

export function CourseList({ courses }: { courses: Course[] }) {
  const { t, locale, isRTL } = useTranslation()
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null)

  return (
    <div className="mx-auto max-w-7xl px-4 py-16 md:px-8">
      {/* Header */}
      <div className={`mb-12 ${isRTL ? 'text-right' : ''}`}>
        <h1 className="text-4xl font-extrabold text-text">{t('courses.pageTitle')}</h1>
        <p className="mt-2 text-text-mid">{t('courses.pageSubtext')}</p>
        <div className={`mt-4 h-1 w-16 rounded-full bg-gold ${isRTL ? 'ml-auto' : ''}`} />
      </div>

      {courses.length === 0 ? (
        <p className="text-text-faint">{t('courses.noCoursesFound')}</p>
      ) : (
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {courses.map(course => (
            <CourseCard
              key={course.id}
              course={course}
              locale={locale}
              isRTL={isRTL}
              freeLabel={t('courses.free')}
              enrollLabel={t('courses.enroll')}
              onlineLabel={t('courses.mode.online')}
              physicalLabel={t('courses.mode.physical')}
              bothLabel={t('courses.mode.both')}
              onEnroll={setSelectedCourse}
            />
          ))}
        </div>
      )}

      {selectedCourse && (
        <CourseEnrollModal
          course={selectedCourse}
          onClose={() => setSelectedCourse(null)}
        />
      )}
    </div>
  )
}

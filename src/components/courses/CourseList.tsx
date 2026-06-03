'use client'

import { useState }          from 'react'
import Image                 from 'next/image'
import { useTranslation }    from '@/lib/i18n/TranslationContext'
import { localize }          from '@/lib/i18n/content'
import { Badge }             from '@/components/ui/badge'
import { Button }            from '@/components/ui/button'
import { CourseEnrollModal } from '@/components/courses/CourseEnrollModal'
import type { Course }       from '@/lib/supabase/types'

export function CourseList({ courses }: { courses: Course[] }) {
  const { t, locale, isRTL } = useTranslation()
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null)

  return (
    <div className="mx-auto max-w-7xl px-4 py-16 md:px-8">
      {/* Header */}
      <div className={`mb-12 ${isRTL ? 'text-right' : ''}`}>
        <h1 className="text-4xl font-extrabold text-white">{t('courses.pageTitle')}</h1>
        <p className="mt-2 text-zinc-400">{t('courses.pageSubtext')}</p>
        <div className={`mt-4 h-1 w-16 rounded-full bg-gold ${isRTL ? 'ml-auto' : ''}`} />
      </div>

      {courses.length === 0 ? (
        <p className="text-zinc-500">{t('courses.noCoursesFound')}</p>
      ) : (
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {courses.map(course => (
            <div
              key={course.id}
              className="card group flex flex-col overflow-hidden hover:border-gold/30 transition-colors duration-200"
            >
              {/* Cover image */}
              <div className="relative h-48 w-full overflow-hidden bg-dark-100">
                {course.cover_image ? (
                  <Image
                    src={course.cover_image}
                    alt={localize(course, 'title', locale)}
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-dark-200">
                    <span className="text-5xl opacity-20">📚</span>
                  </div>
                )}
                <div className="absolute top-3 right-3">
                  <Badge variant={course.price === 0 ? 'green' : 'gold'}>
                    {course.price === 0
                      ? t('courses.free')
                      : `PKR ${course.price.toLocaleString()}`}
                  </Badge>
                </div>
              </div>

              {/* Content */}
              <div className={`flex flex-1 flex-col gap-3 p-6 ${isRTL ? 'text-right' : ''}`}>
                <div className={`flex items-center gap-2 ${isRTL ? 'flex-row-reverse' : ''}`}>
                  <Badge variant="zinc">
                    {t(`courses.mode.${course.mode}`)}
                  </Badge>
                </div>
                <h2 className="font-bold text-white text-lg group-hover:text-gold transition-colors">
                  {localize(course, 'title', locale)}
                </h2>
                <p className="flex-1 text-sm text-zinc-400 line-clamp-3">
                  {localize(course, 'description', locale)}
                </p>
                <Button
                  variant="outline"
                  size="sm"
                  className="mt-auto"
                  onClick={() => setSelectedCourse(course)}
                >
                  {t('courses.enroll')}
                </Button>
              </div>
            </div>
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

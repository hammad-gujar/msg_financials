import type { Locale } from './TranslationContext'

/**
 * Pick the correct locale field from a DB record.
 * Falls back to English if the Urdu field is empty.
 *
 * Usage:
 *   localize(post, 'title', locale)  →  post.title_ur || post.title_en
 */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function localize(
  obj: any,
  field: string,
  locale: Locale
): string {
  const localeValue = obj?.[`${field}_${locale}`]
  const fallback    = obj?.[`${field}_en`]
  return (localeValue as string) || (fallback as string) || ''
}

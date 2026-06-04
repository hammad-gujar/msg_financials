import type { Locale } from './TranslationContext'

/**
 * Pick the correct locale field from a DB record.
 * Falls back to English if the Urdu field is empty.
 *
 * Usage:
 *   localize(post, 'title', locale)  →  post.title_ur || post.title_en
 */
export function localize<T extends object>(
  obj: T,
  field: string,
  locale: Locale
): string {
  const rec = obj as Record<string, unknown>
  const localeValue = rec?.[`${field}_${locale}`]
  const fallback    = rec?.[`${field}_en`]
  return (localeValue as string) || (fallback as string) || ''
}

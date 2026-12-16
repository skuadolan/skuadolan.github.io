/**
 * Aturan pemilihan bahasa situs (CONTEXT.md §7B).
 * Prioritas: `?lang` di URL → cookie → bahasa browser → default `id`.
 */
export const LOCALES = ['id', 'en'] as const
export type Locale = (typeof LOCALES)[number]
export const DEFAULT_LOCALE: Locale = 'id'
export const LOCALE_COOKIE = 'lang'
export const LOCALE_QUERY = 'lang'

export function isLocale(value: unknown): value is Locale {
  return typeof value === 'string' && (LOCALES as readonly string[]).includes(value)
}

/** Ambil kode bahasa dasar dari tag BCP 47, mis. `en-US` → `en`. */
function baseLanguage(tag: string): string {
  return tag.toLowerCase().split('-')[0] ?? ''
}

export function resolveLocale(
  queryLang: unknown,
  cookieLang: unknown,
  browserLanguages: readonly string[]
): Locale {
  if (isLocale(queryLang)) return queryLang
  if (isLocale(cookieLang)) return cookieLang
  for (const tag of browserLanguages) {
    const base = baseLanguage(tag)
    if (isLocale(base)) return base
  }
  return DEFAULT_LOCALE
}

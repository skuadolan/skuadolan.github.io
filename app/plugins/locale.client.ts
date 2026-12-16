import { LOCALE_COOKIE, LOCALE_QUERY, isLocale, resolveLocale } from '~/utils/locale'

/**
 * HTML hasil generate selalu `id`; bahasa ditentukan setelah hidrasi agar tidak terjadi
 * hydration mismatch (trade-off diterima di CONTEXT.md §7B).
 */
export default defineNuxtPlugin((nuxtApp) => {
  const route = useRoute()
  const { locale } = useSiteLocale()

  nuxtApp.hook('app:mounted', () => {
    const cookie = useCookie<string | null>(LOCALE_COOKIE)
    locale.value = resolveLocale(route.query[LOCALE_QUERY], cookie.value, navigator.languages ?? [navigator.language])
  })

  // Tautan dengan `?lang=` yang dibuka saat situs sudah berjalan.
  watch(() => route.query[LOCALE_QUERY], (lang) => {
    if (isLocale(lang)) locale.value = lang
  })
})

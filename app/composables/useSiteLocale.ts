import { MESSAGES } from '~/i18n/messages'
import { DEFAULT_LOCALE, LOCALE_COOKIE, LOCALE_QUERY, type Locale } from '~/utils/locale'

const ONE_YEAR_SECONDS = 60 * 60 * 24 * 365

/** Bahasa aktif situs utama + teksnya. Diisi plugin `locale.client.ts` setelah hidrasi. */
export function useSiteLocale() {
  const locale = useState<Locale>('site-locale', () => DEFAULT_LOCALE)
  const cookie = useCookie<string | null>(LOCALE_COOKIE, { maxAge: ONE_YEAR_SECONDS, sameSite: 'lax', path: '/' })
  const route = useRoute()
  const router = useRouter()

  const t = computed(() => MESSAGES[locale.value])

  /** Dipanggil dari tombol ID/EN: simpan pilihan dan tulis `?lang` agar tautan bisa dibagikan. */
  async function setLocale(next: Locale) {
    locale.value = next
    cookie.value = next
    await router.replace({ query: { ...route.query, [LOCALE_QUERY]: next } })
  }

  return { locale, t, setLocale }
}

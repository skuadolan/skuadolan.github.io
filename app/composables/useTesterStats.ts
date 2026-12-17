import { parseTesterStats, type TesterStats } from '~/utils/testerStats'

const REQUEST_TIMEOUT_MS = 5000

/**
 * Statistik penguji live dari Supabase TargetIn (RPC `tester_stats`, hanya angka).
 * Dipanggil di klien setelah mount; tanpa env atau saat gagal tetap `null` (pakai nilai statis).
 */
export function useTesterStats() {
  const config = useRuntimeConfig()
  const stats = ref<TesterStats | null>(null)

  onMounted(async () => {
    const url = config.public.targetinSupabaseUrl
    const key = config.public.targetinSupabasePublishableKey
    if (!url || !key) return
    try {
      const response = await $fetch<unknown>(`${url}/rest/v1/rpc/tester_stats`, {
        method: 'POST',
        // Sama dengan app (FeedbackRepositoryImpl): publishable key hanya di header apikey, bukan Bearer JWT
        headers: { apikey: key },
        body: {},
        timeout: REQUEST_TIMEOUT_MS
      })
      stats.value = parseTesterStats(response)
    } catch {
      // Supabase mati/ter-pause/offline: diam, halaman tetap memakai TESTER_PROGRAM
      stats.value = null
    }
  })

  return { stats }
}

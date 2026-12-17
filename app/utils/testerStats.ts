import { z } from 'zod'

/** Respons `tester_stats()` (TargetIn Supabase, migration 20261222000000_public_stats). */
const TesterStatsSchema = z.object({
  testers: z.number().int().nonnegative(),
  source: z.enum(['manual', 'auto']),
  confirmed_accounts: z.number().int().nonnegative(),
  active_24h: z.number().int().nonnegative(),
  testing_start: z.string().nullable()
})

export type TesterStats = z.infer<typeof TesterStatsSchema>

/** Validasi data dari luar; bentuk salah = `null` agar halaman memakai nilai statis. */
export function parseTesterStats(value: unknown): TesterStats | null {
  const parsed = TesterStatsSchema.safeParse(value)
  return parsed.success ? parsed.data : null
}

/** ISO yang valid saja; teks asal dari Table Editor diabaikan. */
export function toValidIso(value: string | null | undefined): string | null {
  return value && !Number.isNaN(Date.parse(value)) ? value : null
}

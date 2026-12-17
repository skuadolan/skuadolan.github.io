/** Hitungan waktu untuk halaman penguji. Pure function agar mudah diuji. */
const SECOND = 1000
const MINUTE = 60 * SECOND
const HOUR = 60 * MINUTE
export const DAY = 24 * HOUR

export interface DurationParts {
  days: number
  hours: number
  minutes: number
  seconds: number
}

/** Pecah selisih milidetik menjadi hari/jam/menit/detik; nilai negatif dianggap 0. */
export function splitDuration(ms: number): DurationParts {
  const safe = Math.max(0, Math.floor(ms))
  return {
    days: Math.floor(safe / DAY),
    hours: Math.floor((safe % DAY) / HOUR),
    minutes: Math.floor((safe % HOUR) / MINUTE),
    seconds: Math.floor((safe % MINUTE) / SECOND)
  }
}

/** Tanggal selesai closed testing: mulai + `days` hari. */
export function addDays(isoStart: string, days: number): number {
  return new Date(isoStart).getTime() + days * DAY
}

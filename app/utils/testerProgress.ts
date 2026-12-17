/** Status kuota penguji: syarat minimum Google (`required`) dan target kursi (`max`). Lewat `max` tetap boleh bergabung. */
export type TesterPhase = 'needMore' | 'openSeats' | 'full'

export interface TesterProgress {
  phase: TesterPhase
  count: number
  left: number
  percent: number
  requiredPercent: number
}

export function getTesterProgress(optedIn: number, required: number, max: number): TesterProgress {
  const count = Math.max(0, Math.floor(optedIn))
  const phase: TesterPhase = count < required ? 'needMore' : count < max ? 'openSeats' : 'full'
  return {
    phase,
    count,
    left: phase === 'needMore' ? required - count : Math.max(0, max - count),
    percent: Math.min(100, Math.round((count / max) * 100)),
    requiredPercent: Math.round((required / max) * 100)
  }
}

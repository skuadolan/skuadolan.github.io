import { describe, expect, it } from 'vitest'
import { getTesterProgress } from '~/utils/testerProgress'

describe('getTesterProgress (syarat 12, maks 21)', () => {
  it('di bawah 12: hitung kekurangan menuju syarat Google', () => {
    expect(getTesterProgress(5, 12, 21)).toMatchObject({ phase: 'needMore', left: 7 })
  })
  it('12–20: hitung sisa kursi menuju 21', () => {
    expect(getTesterProgress(12, 12, 21)).toMatchObject({ phase: 'openSeats', left: 9 })
  })
  it('21 atau lebih: penuh, angka asli tetap tampil dan bar maksimal 100%', () => {
    expect(getTesterProgress(21, 12, 21)).toMatchObject({ phase: 'full', count: 21, left: 0, percent: 100 })
    expect(getTesterProgress(25, 12, 21)).toMatchObject({ phase: 'full', count: 25, left: 0, percent: 100 })
  })
  it('nilai negatif dianggap 0 (reset)', () => {
    expect(getTesterProgress(-1, 12, 21)).toMatchObject({ phase: 'needMore', count: 0, left: 12, percent: 0 })
  })
})

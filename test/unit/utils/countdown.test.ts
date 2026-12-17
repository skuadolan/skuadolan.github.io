import { describe, expect, it } from 'vitest'
import { DAY, addDays, splitDuration } from '~/utils/countdown'

describe('splitDuration', () => {
  it('memecah milidetik ke hari/jam/menit/detik', () => {
    expect(splitDuration(2 * DAY + 3 * 3_600_000 + 4 * 60_000 + 5_000 + 999))
      .toEqual({ days: 2, hours: 3, minutes: 4, seconds: 5 })
  })
  it('selisih negatif (target sudah lewat) menjadi 0', () => {
    expect(splitDuration(-5_000)).toEqual({ days: 0, hours: 0, minutes: 0, seconds: 0 })
  })
})

describe('addDays', () => {
  it('menambah 14 hari dari tanggal mulai', () => {
    expect(addDays('2026-12-20T00:00:00+07:00', 14)).toBe(new Date('2027-01-03T00:00:00+07:00').getTime())
  })
})

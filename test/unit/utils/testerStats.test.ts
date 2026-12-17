import { describe, expect, it } from 'vitest'
import { parseTesterStats, toValidIso } from '~/utils/testerStats'

const valid = { testers: 14, source: 'manual', confirmed_accounts: 9, active_24h: 4, testing_start: null }

describe('parseTesterStats', () => {
  it('menerima respons tester_stats() yang valid', () => {
    expect(parseTesterStats(valid)).toEqual(valid)
  })
  it('menolak bentuk salah agar halaman memakai nilai statis', () => {
    expect(parseTesterStats(null)).toBeNull()
    expect(parseTesterStats({ ...valid, testers: -1 })).toBeNull()
    expect(parseTesterStats({ ...valid, source: 'play' })).toBeNull()
    expect(parseTesterStats({ ...valid, testers: '14' })).toBeNull()
  })
})

describe('toValidIso', () => {
  it('hanya meloloskan tanggal yang bisa dibaca', () => {
    expect(toValidIso('2026-12-20T00:00:00+07:00')).toBe('2026-12-20T00:00:00+07:00')
    expect(toValidIso('bukan tanggal')).toBeNull()
    expect(toValidIso(null)).toBeNull()
  })
})

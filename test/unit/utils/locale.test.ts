import { describe, expect, it } from 'vitest'
import { MESSAGES } from '~/i18n/messages'
import { DELETE_ACCOUNT, PRIVACY } from '~/content/targetin'
import { isLocale, resolveLocale } from '~/utils/locale'

describe('resolveLocale (CONTEXT.md §7B)', () => {
  it('memprioritaskan ?lang di atas cookie dan browser', () => {
    expect(resolveLocale('en', 'id', ['id-ID'])).toBe('en')
  })
  it('memakai cookie bila ?lang kosong atau tidak valid', () => {
    expect(resolveLocale(undefined, 'en', ['id-ID'])).toBe('en')
    expect(resolveLocale('fr', 'en', ['id-ID'])).toBe('en')
  })
  it('memakai bahasa browser pertama yang didukung', () => {
    expect(resolveLocale(undefined, null, ['fr-FR', 'en-US'])).toBe('en')
  })
  it('jatuh ke id bila tidak ada yang cocok', () => {
    expect(resolveLocale(['en'], 'xx', ['fr-FR'])).toBe('id')
    expect(resolveLocale(undefined, undefined, [])).toBe('id')
  })
  it('isLocale menolak nilai bukan string', () => {
    expect(isLocale(['id'])).toBe(false)
    expect(isLocale('ID')).toBe(false)
  })
})

describe('Teks dua bahasa', () => {
  const shape = (value: unknown): unknown =>
    Array.isArray(value)
      ? value.map(shape)
      : value && typeof value === 'object'
        ? Object.fromEntries(Object.entries(value).map(([k, v]) => [k, shape(v)]))
        : typeof value
  it('legal id & en punya jumlah bagian dan poin yang sama', () => {
    expect(shape(PRIVACY.en)).toEqual(shape(PRIVACY.id))
    expect(shape(DELETE_ACCOUNT.en)).toEqual(shape(DELETE_ACCOUNT.id))
  })
  it('teks UI en lengkap dan tidak kosong', () => {
    expect(shape(MESSAGES.en)).toEqual(shape(MESSAGES.id))
    const empty = JSON.stringify(MESSAGES.en).includes('""')
    expect(empty).toBe(false)
  })
})

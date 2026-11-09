import { describe, expect, it } from 'vitest'
import { z } from 'zod'

describe('useApi & URL Isolation Logic', () => {
  it('harus membedakan antara internal URL dan external URL secara akurat', () => {
    const apiBase = 'https://api.example.com'

    const checkIsExternal = (targetUrl: string) => {
      return /^https?:\/\//i.test(targetUrl) && !targetUrl.startsWith(apiBase)
    }

    expect(checkIsExternal('/todos/1')).toBe(false)
    expect(checkIsExternal('https://api.example.com/todos/1')).toBe(false)
    expect(checkIsExternal('https://third-party.com/leak')).toBe(true)
    expect(checkIsExternal('http://malicious.org')).toBe(true)
  })

  it('harus memvalidasi response data dengan schema Zod', () => {
    const todoSchema = z.object({
      id: z.number(),
      title: z.string(),
      completed: z.boolean()
    })

    const rawValid = { id: 1, title: 'Beli susu', completed: false }
    const parsed = todoSchema.parse(rawValid)
    expect(parsed.title).toBe('Beli susu')

    const rawInvalid = { id: 'invalid-id', title: 123 }
    expect(() => todoSchema.parse(rawInvalid)).toThrow()
  })
})

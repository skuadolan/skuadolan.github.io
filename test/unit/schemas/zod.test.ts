import { describe, expect, it } from 'vitest'
import { z } from 'zod'

const zodFormSchema = z.object({
  fullName: z.string().min(3, 'Nama minimal 3 karakter'),
  email: z.string().email('Format email tidak valid'),
  age: z.coerce.number().min(18, 'Usia minimal 18 tahun').max(100, 'Usia maksimal 100 tahun')
})

describe('Zod Form Validation Schema', () => {
  it('harus menerima data formulir yang valid', () => {
    const validData = {
      fullName: 'Budi Santoso',
      email: 'budi@example.com',
      age: 25
    }
    const result = zodFormSchema.safeParse(validData)
    expect(result.success).toBe(true)
    if (result.success) {
      expect(result.data.fullName).toBe('Budi Santoso')
      expect(result.data.email).toBe('budi@example.com')
      expect(result.data.age).toBe(25)
    }
  })

  it('harus menolak nama yang kurang dari 3 karakter', () => {
    const invalidData = {
      fullName: 'Al',
      email: 'al@example.com',
      age: 20
    }
    const result = zodFormSchema.safeParse(invalidData)
    expect(result.success).toBe(false)
    if (!result.success) {
      const formatted = result.error.format()
      expect(formatted.fullName?._errors).toContain('Nama minimal 3 karakter')
    }
  })

  it('harus menolak format email yang tidak valid', () => {
    const invalidData = {
      fullName: 'Alex Smith',
      email: 'invalid-email-format',
      age: 22
    }
    const result = zodFormSchema.safeParse(invalidData)
    expect(result.success).toBe(false)
    if (!result.success) {
      const formatted = result.error.format()
      expect(formatted.email?._errors).toContain('Format email tidak valid')
    }
  })

  it('harus menolak usia di bawah 18 tahun atau di atas 100 tahun', () => {
    const underage = zodFormSchema.safeParse({
      fullName: 'Junior',
      email: 'junior@example.com',
      age: 15
    })
    expect(underage.success).toBe(false)

    const overage = zodFormSchema.safeParse({
      fullName: 'Senior',
      email: 'senior@example.com',
      age: 120
    })
    expect(overage.success).toBe(false)
  })

  it('harus menerima usia berupa string angka numerik dari inputmode="numeric"', () => {
    const stringNumeric = zodFormSchema.safeParse({
      fullName: 'Santoso',
      email: 'santoso@example.com',
      age: '30'
    })
    expect(stringNumeric.success).toBe(true)
    if (stringNumeric.success) {
      expect(stringNumeric.data.age).toBe(30)
    }
  })

  it('harus menyaring input string ilegal dengan regex digit ASCII', () => {
    const sanitizeNumeric = (val: string) => val.replace(/\D/g, '')

    expect(sanitizeNumeric('1e5')).toBe('15')
    expect(sanitizeNumeric('+-10')).toBe('10')
    expect(sanitizeNumeric('abc')).toBe('')
    expect(sanitizeNumeric(' 25 ')).toBe('25')
  })
})

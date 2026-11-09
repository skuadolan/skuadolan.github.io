import { describe, expect, it } from 'vitest'
import {
  fallbackEvents,
  fallbackMembers,
  fallbackMetrics,
  fallbackProjects,
  fallbackResources
} from '~/data/communityFallback'
import type { CommunityDiscipline, EventStatus } from '~/types/community'

describe('useCommunity Filtering & Invariant Logic', () => {
  it('harus memuat data fallback lengkap saat BaaS offline (Zero Broken Window)', () => {
    expect(fallbackEvents.length).toBeGreaterThan(0)
    expect(fallbackProjects.length).toBeGreaterThan(0)
    expect(fallbackMembers.length).toBeGreaterThan(0)
    expect(fallbackResources.length).toBeGreaterThan(0)
    expect(fallbackMetrics.length).toBeGreaterThan(0)
  })

  it('harus memastikan seluruh event terikat pada disiplin valid (Multi-Discipline Invariant)', () => {
    const validDisciplines: CommunityDiscipline[] = ['tech', 'game_dev', 'creative']
    fallbackEvents.forEach((evt) => {
      expect(validDisciplines).toContain(evt.discipline)
      expect(evt.eventDate).toBeDefined()
    })
  })

  it('harus memisahkan upcoming events dan past events secara tepat', () => {
    const activeStatuses: EventStatus[] = ['upcoming', 'registration_open', 'ongoing']
    const pastStatuses: EventStatus[] = ['completed', 'cancelled']

    const upcoming = fallbackEvents.filter(e => activeStatuses.includes(e.status))
    const past = fallbackEvents.filter(e => pastStatuses.includes(e.status))

    expect(upcoming.length).toBeGreaterThanOrEqual(1)
    expect(past.length).toBeGreaterThanOrEqual(1)

    // Tidak ada tumpang tindih status
    upcoming.forEach(e => expect(pastStatuses).not.toContain(e.status))
    past.forEach(e => expect(activeStatuses).not.toContain(e.status))
  })

  it('harus memfilter proyek berdasarkan disiplin ilmu', () => {
    const filterByDiscipline = (disc: CommunityDiscipline) => {
      return fallbackProjects.filter(p => p.discipline === disc)
    }

    const techProjects = filterByDiscipline('tech')
    const gameProjects = filterByDiscipline('game_dev')
    const creativeProjects = filterByDiscipline('creative')

    expect(techProjects.every(p => p.discipline === 'tech')).toBe(true)
    expect(gameProjects.every(p => p.discipline === 'game_dev')).toBe(true)
    expect(creativeProjects.every(p => p.discipline === 'creative')).toBe(true)
  })

  it('harus memfilter karya berdasarkan query teks pencarian', () => {
    const search = (query: string) => {
      const q = query.toLowerCase().trim()
      return fallbackProjects.filter(p =>
        p.title.toLowerCase().includes(q) ||
        p.tagline.toLowerCase().includes(q) ||
        p.tags.some(t => t.toLowerCase().includes(q))
      )
    }

    const results = search('Godot')
    expect(results.length).toBeGreaterThan(0)
    expect(results[0]?.title).toContain('Chronicles of Nusantara')
  })

  it('harus memastikan seluruh metrik bernilai non-negatif (Non-Negative Invariant)', () => {
    fallbackMetrics.forEach((m) => {
      expect(m.value).toBeGreaterThanOrEqual(0)
      expect(m.orderIndex).toBeGreaterThanOrEqual(0)
    })
  })
})

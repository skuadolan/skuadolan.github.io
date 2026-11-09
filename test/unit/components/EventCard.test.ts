import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import EventCard from '~/components/community/EventCard.vue'
import type { CommunityEvent } from '~/types/community'

describe('EventCard Component', () => {
  const mockEvent: CommunityEvent = {
    id: 'e-test',
    slug: 'nuxt-masterclass',
    title: 'Nuxt 4 Architecture Masterclass',
    description: 'Bedah arsitektur enterprise modern',
    coverImageUrl: 'https://example.com/cover.jpg',
    discipline: 'tech',
    status: 'registration_open',
    format: 'online',
    locationName: 'Discord Stage',
    eventDate: '2026-11-20T19:30:00+07:00',
    rsvpUrl: 'https://discord.gg/rsvp-test',
    speakers: [{ name: 'Aris R.', role: 'Tech Lead' }],
    tags: ['Nuxt', 'Vue'],
    createdAt: '2026-11-01T00:00:00Z',
    updatedAt: '2026-11-02T00:00:00Z'
  }

  const globalStubs = {
    Icon: {
      template: '<span class="mock-icon" />'
    }
  }

  it('harus merender judul, lokasi, dan badge status pendaftaran', () => {
    const wrapper = mount(EventCard, {
      props: { event: mockEvent },
      global: { stubs: globalStubs }
    })

    expect(wrapper.text()).toContain('Nuxt 4 Architecture Masterclass')
    expect(wrapper.text()).toContain('Discord Stage')
    expect(wrapper.text()).toContain('Buka Pendaftaran')
    expect(wrapper.text()).toContain('Tech & Web')
  })

  it('harus merender tombol RSVP dengan link ke pendaftaran', () => {
    const wrapper = mount(EventCard, {
      props: { event: mockEvent },
      global: { stubs: globalStubs }
    })

    const rsvpLink = wrapper.find('a[href="https://discord.gg/rsvp-test"]')
    expect(rsvpLink.exists()).toBe(true)
    expect(rsvpLink.text()).toContain('Daftar / RSVP')
    expect(rsvpLink.attributes('target')).toBe('_blank')
    expect(rsvpLink.attributes('rel')).toContain('noopener')
  })

  it('harus merender info nama pembicara pertama', () => {
    const wrapper = mount(EventCard, {
      props: { event: mockEvent },
      global: { stubs: globalStubs }
    })

    expect(wrapper.text()).toContain('Aris R.')
    expect(wrapper.text()).toContain('Tech Lead')
  })
})

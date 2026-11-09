import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import ProjectCard from '~/components/community/ProjectCard.vue'
import type { CommunityProject } from '~/types/community'

describe('ProjectCard Component', () => {
  const mockProject: CommunityProject = {
    id: 'p-test',
    slug: 'game-nusantara',
    title: 'Chronicles of Nusantara',
    tagline: 'Game Action RPG 2D dengan latar mitologi lokal',
    description: 'Deskripsi lengkap game',
    thumbnailUrl: 'https://example.com/thumb.jpg',
    discipline: 'game_dev',
    status: 'featured',
    featured: true,
    demoUrl: 'https://demo.example.com',
    repoUrl: 'https://github.com/example/repo',
    tags: ['Godot', 'RPG', 'PixelArt'],
    contributors: [{ name: 'Bima S.', role: 'Developer' }],
    createdAt: '2026-01-01T00:00:00Z',
    updatedAt: '2026-01-02T00:00:00Z'
  }

  const globalStubs = {
    Icon: {
      template: '<span class="mock-icon" />'
    }
  }

  it('harus merender judul, tagline, dan badge featured dengan benar', () => {
    const wrapper = mount(ProjectCard, {
      props: { project: mockProject },
      global: { stubs: globalStubs }
    })

    expect(wrapper.text()).toContain('Chronicles of Nusantara')
    expect(wrapper.text()).toContain('Game Action RPG 2D dengan latar mitologi lokal')
    expect(wrapper.text()).toContain('Featured')
    expect(wrapper.text()).toContain('Game Dev')
  })

  it('harus merender tag teknologi dengan prefix hash', () => {
    const wrapper = mount(ProjectCard, {
      props: { project: mockProject },
      global: { stubs: globalStubs }
    })

    expect(wrapper.text()).toContain('#Godot')
    expect(wrapper.text()).toContain('#RPG')
    expect(wrapper.text()).toContain('#PixelArt')
  })

  it('harus merender tautan demo dan repository dengan rel noopener noreferrer', () => {
    const wrapper = mount(ProjectCard, {
      props: { project: mockProject },
      global: { stubs: globalStubs }
    })

    const demoLink = wrapper.find('a[href="https://demo.example.com"]')
    const repoLink = wrapper.find('a[href="https://github.com/example/repo"]')

    expect(demoLink.exists()).toBe(true)
    expect(demoLink.attributes('target')).toBe('_blank')
    expect(demoLink.attributes('rel')).toContain('noopener')

    expect(repoLink.exists()).toBe(true)
    expect(repoLink.attributes('target')).toBe('_blank')
    expect(repoLink.attributes('rel')).toContain('noopener')
  })
})

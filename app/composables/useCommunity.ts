import type { ComputedRef, Ref } from 'vue'
import {
  fallbackEvents,
  fallbackMembers,
  fallbackMetrics,
  fallbackProjects,
  fallbackResources
} from '~/data/communityFallback'
import type {
  CommunityDiscipline,
  CommunityEvent,
  CommunityFilterState,
  CommunityLandingState,
  CommunityMetric,
  CommunityProject,
  CommunityResource,
  ResourceCategory,
  SquadMember
} from '~/types/community'

export interface UseCommunityReturn {
  // State refs
  state: Ref<CommunityLandingState>
  filters: Ref<CommunityFilterState>

  // Computed filtered views
  filteredEvents: ComputedRef<CommunityEvent[]>
  upcomingEvents: ComputedRef<CommunityEvent[]>
  pastEvents: ComputedRef<CommunityEvent[]>
  filteredProjects: ComputedRef<CommunityProject[]>
  featuredProjects: ComputedRef<CommunityProject[]>
  coreSquadMembers: ComputedRef<SquadMember[]>
  filteredResources: ComputedRef<CommunityResource[]>
  sortedMetrics: ComputedRef<CommunityMetric[]>

  // Actions
  fetchCommunityData: (forceRefresh?: boolean) => Promise<void>
  setDisciplineFilter: (discipline: CommunityDiscipline | 'all') => void
  setSearchQuery: (query: string) => void
  setEventStatusFilter: (status: 'all' | 'upcoming' | 'completed') => void
  setResourceCategoryFilter: (category: ResourceCategory | 'all') => void
  resetFilters: () => void
}

const CACHE_KEY = 'skuad_community_data_cache_v1'
const CACHE_TTL_MS = 30 * 60 * 1000 // 30 Menit

interface CachedPayload {
  timestamp: number
  data: {
    events: CommunityEvent[]
    projects: CommunityProject[]
    members: SquadMember[]
    resources: CommunityResource[]
    metrics: CommunityMetric[]
  }
}

/**
 * Composable: useCommunity
 * Pusat reaktivitas data landing page komunitas Skuad Production.
 * Mendukung client-side caching (SWR), live BaaS fetch, dan Zero Broken Window fallback.
 */
export function useCommunity(): UseCommunityReturn {
  // State terisolasi per aplikasi Nuxt menggunakan useState
  const state = useState<CommunityLandingState>('community_landing_state', () => ({
    events: fallbackEvents,
    projects: fallbackProjects,
    members: fallbackMembers,
    resources: fallbackResources,
    metrics: fallbackMetrics,
    loading: false,
    error: null
  }))

  const filters = useState<CommunityFilterState>('community_filter_state', () => ({
    discipline: 'all',
    searchQuery: '',
    eventStatus: 'all',
    resourceCategory: 'all'
  }))

  // Helper filter query text
  const matchQuery = (text: string, query: string): boolean => {
    if (!query) return true
    return text.toLowerCase().includes(query.toLowerCase().trim())
  }

  // Helper filter tags
  const matchTags = (tags: string[], query: string): boolean => {
    if (!query) return true
    const q = query.toLowerCase().trim()
    return tags.some(tag => tag.toLowerCase().includes(q))
  }

  // 1. Filtered Events
  const filteredEvents = computed<CommunityEvent[]>(() => {
    const q = filters.value.searchQuery
    const d = filters.value.discipline
    const s = filters.value.eventStatus

    return state.value.events.filter((item) => {
      // Filter disiplin ilmu
      if (d !== 'all' && item.discipline !== d) return false

      // Filter status tab
      if (s === 'upcoming' && !['upcoming', 'registration_open', 'ongoing'].includes(item.status)) {
        return false
      }
      if (s === 'completed' && !['completed', 'cancelled'].includes(item.status)) {
        return false
      }

      // Filter pencarian teks
      if (q) {
        const matchesTitle = matchQuery(item.title, q)
        const matchesDesc = matchQuery(item.description, q)
        const matchesTags = matchTags(item.tags, q)
        if (!matchesTitle && !matchesDesc && !matchesTags) return false
      }

      return true
    })
  })

  // 2. Upcoming Events
  const upcomingEvents = computed<CommunityEvent[]>(() => {
    return filteredEvents.value.filter(item =>
      ['upcoming', 'registration_open', 'ongoing'].includes(item.status)
    )
  })

  // 3. Past Events
  const pastEvents = computed<CommunityEvent[]>(() => {
    return filteredEvents.value.filter(item =>
      ['completed', 'cancelled'].includes(item.status)
    )
  })

  // 4. Filtered Projects
  const filteredProjects = computed<CommunityProject[]>(() => {
    const q = filters.value.searchQuery
    const d = filters.value.discipline

    return state.value.projects.filter((item) => {
      if (d !== 'all' && item.discipline !== d) return false

      if (q) {
        const matchesTitle = matchQuery(item.title, q)
        const matchesTagline = matchQuery(item.tagline, q)
        const matchesTags = matchTags(item.tags, q)
        if (!matchesTitle && !matchesTagline && !matchesTags) return false
      }

      return true
    })
  })

  // 5. Featured Projects
  const featuredProjects = computed<CommunityProject[]>(() => {
    return filteredProjects.value.filter(item => item.featured)
  })

  // 6. Core Squad Members
  const coreSquadMembers = computed<SquadMember[]>(() => {
    const d = filters.value.discipline
    return state.value.members
      .filter((member) => {
        if (!member.isCore) return false
        if (d !== 'all' && member.discipline !== d) return false
        return true
      })
      .sort((a, b) => a.orderIndex - b.orderIndex)
  })

  // 7. Filtered Resources
  const filteredResources = computed<CommunityResource[]>(() => {
    const q = filters.value.searchQuery
    const d = filters.value.discipline
    const c = filters.value.resourceCategory

    return state.value.resources.filter((item) => {
      if (d !== 'all' && item.discipline !== d) return false
      if (c !== 'all' && item.category !== c) return false

      if (q) {
        const matchesTitle = matchQuery(item.title, q)
        const matchesExcerpt = matchQuery(item.excerpt, q)
        const matchesTags = matchTags(item.tags, q)
        if (!matchesTitle && !matchesExcerpt && !matchesTags) return false
      }

      return true
    })
  })

  // 8. Sorted Metrics
  const sortedMetrics = computed<CommunityMetric[]>(() => {
    return [...state.value.metrics].sort((a, b) => a.orderIndex - b.orderIndex)
  })

  // Method Fetch Data (SWR Caching + BaaS + Fallback Safe)
  const fetchCommunityData = async (forceRefresh: boolean = false): Promise<void> => {
    state.value.loading = true
    state.value.error = null

    // Cek LocalStorage Cache di sisi client (jika bukan force refresh)
    if (import.meta.client && !forceRefresh) {
      try {
        const cachedRaw = localStorage.getItem(CACHE_KEY)
        if (cachedRaw) {
          const parsed = JSON.parse(cachedRaw) as CachedPayload
          if (Date.now() - parsed.timestamp < CACHE_TTL_MS) {
            state.value.events = parsed.data.events
            state.value.projects = parsed.data.projects
            state.value.members = parsed.data.members
            state.value.resources = parsed.data.resources
            state.value.metrics = parsed.data.metrics
            state.value.loading = false
            return
          }
        }
      } catch {
        // Abaikan parse error, lanjutkan request
      }
    }

    const config = useRuntimeConfig()
    const supabaseUrl = (config.public as Record<string, unknown>).supabaseUrl as string | undefined
    const supabaseKey = (config.public as Record<string, unknown>).supabaseAnonKey as string | undefined

    // Jika credential BaaS tidak dikonfigurasi, gunakan data fallback berkualitas tinggi
    if (!supabaseUrl || !supabaseKey) {
      state.value.events = fallbackEvents
      state.value.projects = fallbackProjects
      state.value.members = fallbackMembers
      state.value.resources = fallbackResources
      state.value.metrics = fallbackMetrics
      state.value.loading = false
      return
    }

    // Jika credential tersedia, panggil REST API Supabase
    try {
      const headers = {
        apikey: supabaseKey,
        Authorization: `Bearer ${supabaseKey}`
      }

      const [resEvents, resProjects, resMembers, resResources, resMetrics] = await Promise.allSettled([
        $fetch<unknown[]>(`${supabaseUrl}/rest/v1/community_events?select=*&order=event_date.asc`, { headers }),
        $fetch<unknown[]>(`${supabaseUrl}/rest/v1/community_projects?select=*&order=created_at.desc`, { headers }),
        $fetch<unknown[]>(`${supabaseUrl}/rest/v1/squad_members?select=*&order=order_index.asc`, { headers }),
        $fetch<unknown[]>(`${supabaseUrl}/rest/v1/community_resources?select=*&order=published_at.desc`, { headers }),
        $fetch<unknown[]>(`${supabaseUrl}/rest/v1/community_metrics?select=*&order=order_index.asc`, { headers })
      ])

      // Mapping events jika sukses
      if (resEvents.status === 'fulfilled' && Array.isArray(resEvents.value) && resEvents.value.length > 0) {
        state.value.events = resEvents.value.map((r: any) => ({
          id: r.id,
          slug: r.slug,
          title: r.title,
          description: r.description,
          coverImageUrl: r.cover_image_url || undefined,
          discipline: r.discipline,
          status: r.status,
          format: r.format,
          locationName: r.location_name,
          eventDate: r.event_date,
          rsvpUrl: r.rsvp_url || undefined,
          recordingUrl: r.recording_url || undefined,
          speakers: r.speakers || [],
          tags: r.tags || [],
          createdAt: r.created_at,
          updatedAt: r.updated_at
        }))
      } else {
        state.value.events = fallbackEvents
      }

      // Mapping projects jika sukses
      if (resProjects.status === 'fulfilled' && Array.isArray(resProjects.value) && resProjects.value.length > 0) {
        state.value.projects = resProjects.value.map((r: any) => ({
          id: r.id,
          slug: r.slug,
          title: r.title,
          tagline: r.tagline,
          description: r.description,
          thumbnailUrl: r.thumbnail_url || undefined,
          discipline: r.discipline,
          status: r.status,
          featured: Boolean(r.featured),
          demoUrl: r.demo_url || undefined,
          repoUrl: r.repo_url || undefined,
          tags: r.tags || [],
          contributors: r.contributors || [],
          createdAt: r.created_at,
          updatedAt: r.updated_at
        }))
      } else {
        state.value.projects = fallbackProjects
      }

      // Mapping members jika sukses
      if (resMembers.status === 'fulfilled' && Array.isArray(resMembers.value) && resMembers.value.length > 0) {
        state.value.members = resMembers.value.map((r: any) => ({
          id: r.id,
          name: r.name,
          role: r.role,
          bio: r.bio,
          avatarUrl: r.avatar_url,
          discipline: r.discipline,
          socialLinks: r.social_links || {},
          isCore: Boolean(r.is_core),
          orderIndex: r.order_index ?? 0
        }))
      } else {
        state.value.members = fallbackMembers
      }

      // Mapping resources jika sukses
      if (resResources.status === 'fulfilled' && Array.isArray(resResources.value) && resResources.value.length > 0) {
        state.value.resources = resResources.value.map((r: any) => ({
          id: r.id,
          slug: r.slug,
          title: r.title,
          excerpt: r.excerpt,
          contentUrl: r.content_url || undefined,
          category: r.category,
          discipline: r.discipline,
          author: r.author,
          readTimeMinutes: r.read_time_minutes ?? 5,
          tags: r.tags || [],
          publishedAt: r.published_at
        }))
      } else {
        state.value.resources = fallbackResources
      }

      // Mapping metrics jika sukses
      if (resMetrics.status === 'fulfilled' && Array.isArray(resMetrics.value) && resMetrics.value.length > 0) {
        state.value.metrics = resMetrics.value.map((r: any) => ({
          id: r.id,
          key: r.key,
          label: r.label,
          value: Number(r.value),
          prefix: r.prefix || '',
          suffix: r.suffix || '',
          orderIndex: r.order_index ?? 0
        }))
      } else {
        state.value.metrics = fallbackMetrics
      }

      // Simpan ke LocalStorage Cache di browser
      if (import.meta.client) {
        try {
          const payload: CachedPayload = {
            timestamp: Date.now(),
            data: {
              events: state.value.events,
              projects: state.value.projects,
              members: state.value.members,
              resources: state.value.resources,
              metrics: state.value.metrics
            }
          }
          localStorage.setItem(CACHE_KEY, JSON.stringify(payload))
        } catch {
          // Abaikan storage quota error
        }
      }
    } catch (err: any) {
      // Invarian Zero Broken Window: gunakan fallback lokal saat error
      state.value.error = err?.message || 'Gagal memuat data dari cloud'
      state.value.events = fallbackEvents
      state.value.projects = fallbackProjects
      state.value.members = fallbackMembers
      state.value.resources = fallbackResources
      state.value.metrics = fallbackMetrics
    } finally {
      state.value.loading = false
    }
  }

  const setDisciplineFilter = (discipline: CommunityDiscipline | 'all'): void => {
    filters.value.discipline = discipline
  }

  const setSearchQuery = (query: string): void => {
    filters.value.searchQuery = query
  }

  const setEventStatusFilter = (status: 'all' | 'upcoming' | 'completed'): void => {
    filters.value.eventStatus = status
  }

  const setResourceCategoryFilter = (category: ResourceCategory | 'all'): void => {
    filters.value.resourceCategory = category
  }

  const resetFilters = (): void => {
    filters.value.discipline = 'all'
    filters.value.searchQuery = ''
    filters.value.eventStatus = 'all'
    filters.value.resourceCategory = 'all'
  }

  return {
    state,
    filters,
    filteredEvents,
    upcomingEvents,
    pastEvents,
    filteredProjects,
    featuredProjects,
    coreSquadMembers,
    filteredResources,
    sortedMetrics,
    fetchCommunityData,
    setDisciplineFilter,
    setSearchQuery,
    setEventStatusFilter,
    setResourceCategoryFilter,
    resetFilters
  }
}

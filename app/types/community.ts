/**
 * Kontrak tipe domain untuk Landing Page Dinamis Skuad Production.
 * Mencakup 3 pilar disiplin: Tech, Game Dev, dan Creative Media.
 */

export type CommunityDiscipline = 'tech' | 'game_dev' | 'creative'

export type EventStatus =
  | 'draft'
  | 'upcoming'
  | 'registration_open'
  | 'ongoing'
  | 'completed'
  | 'cancelled'

export type EventFormat = 'online' | 'offline' | 'hybrid'

export type ProjectStatus = 'active' | 'archived' | 'featured'

export type ResourceCategory = 'article' | 'tutorial' | 'asset' | 'boilerplate'

export interface EventSpeaker {
  name: string
  role: string
  avatarUrl?: string
  organization?: string
}

export interface CommunityEvent {
  id: string
  slug: string
  title: string
  description: string
  coverImageUrl?: string
  discipline: CommunityDiscipline
  status: EventStatus
  format: EventFormat
  locationName: string
  eventDate: string
  rsvpUrl?: string
  recordingUrl?: string
  speakers: EventSpeaker[]
  tags: string[]
  createdAt: string
  updatedAt: string
}

export interface ProjectContributor {
  name: string
  avatarUrl?: string
  role?: string
}

export interface CommunityProject {
  id: string
  slug: string
  title: string
  tagline: string
  description: string
  thumbnailUrl?: string
  discipline: CommunityDiscipline
  status: ProjectStatus
  featured: boolean
  demoUrl?: string
  repoUrl?: string
  tags: string[]
  contributors: ProjectContributor[]
  createdAt: string
  updatedAt: string
}

export interface MemberSocialLinks {
  github?: string
  linkedin?: string
  artstation?: string
  twitter?: string
  website?: string
  itchio?: string
}

export interface SquadMember {
  id: string
  name: string
  role: string
  bio: string
  avatarUrl: string
  discipline: CommunityDiscipline
  socialLinks: MemberSocialLinks
  isCore: boolean
  orderIndex: number
}

export interface CommunityResource {
  id: string
  slug: string
  title: string
  excerpt: string
  contentUrl?: string
  category: ResourceCategory
  discipline: CommunityDiscipline
  author: string
  readTimeMinutes: number
  tags: string[]
  publishedAt: string
}

export interface CommunityMetric {
  id: string
  key: string
  label: string
  value: number
  prefix?: string
  suffix?: string
  orderIndex: number
}

export interface CommunityFilterState {
  discipline: CommunityDiscipline | 'all'
  searchQuery: string
  eventStatus: 'all' | 'upcoming' | 'completed'
  resourceCategory: ResourceCategory | 'all'
}

export interface CommunityLandingState {
  events: CommunityEvent[]
  projects: CommunityProject[]
  members: SquadMember[]
  resources: CommunityResource[]
  metrics: CommunityMetric[]
  loading: boolean
  error: string | null
}

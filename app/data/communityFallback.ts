import type {
  CommunityEvent,
  CommunityMetric,
  CommunityProject,
  CommunityResource,
  SquadMember
} from '~/types/community'

export const fallbackMetrics: CommunityMetric[] = [
  {
    id: 'm1',
    key: 'total_members',
    label: 'Total Anggota Komunitas',
    value: 2450,
    prefix: '',
    suffix: '+',
    orderIndex: 0
  },
  {
    id: 'm2',
    key: 'projects_shipped',
    label: 'Proyek & Karya Rilis',
    value: 48,
    prefix: '',
    suffix: '',
    orderIndex: 1
  },
  {
    id: 'm3',
    key: 'events_held',
    label: 'Meetup & Workshop',
    value: 36,
    prefix: '',
    suffix: '+',
    orderIndex: 2
  },
  {
    id: 'm4',
    key: 'active_contributors',
    label: 'Kontributor Aktif',
    value: 120,
    prefix: '',
    suffix: '+',
    orderIndex: 3
  }
]

export const fallbackEvents: CommunityEvent[] = [
  {
    id: 'e1',
    slug: 'modern-web-architecture-nuxt-4',
    title: 'Modern Web Architecture: Menguasai Nuxt 4 & Nitro Engine',
    description: 'Bedah arsitektur SSR, hybrid rendering, optimasi performa Core Web Vitals, dan integrasi backend tanpa overhead.',
    coverImageUrl: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=800&q=80',
    discipline: 'tech',
    status: 'registration_open',
    format: 'online',
    locationName: 'Discord Stage & Google Meet',
    eventDate: '2026-11-20T19:30:00+07:00',
    rsvpUrl: 'https://discord.gg/skuadproduction',
    recordingUrl: undefined,
    speakers: [
      {
        name: 'Aris R.',
        role: 'Tech Lead @ Skuad',
        organization: 'Skuad Production'
      }
    ],
    tags: ['Nuxt', 'Vue 3', 'SSR', 'TypeScript'],
    createdAt: '2026-11-01T10:00:00Z',
    updatedAt: '2026-11-05T12:00:00Z'
  },
  {
    id: 'e2',
    slug: 'game-jam-skuad-winter-2026',
    title: 'Skuad Game Jam: 48 Jam Bikin Game Indie',
    description: 'Tantangan kolaboratif 48 jam untuk game developer, pixel artist, dan sound designer menciptakan game bertema Cyber Fantasy.',
    coverImageUrl: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=800&q=80',
    discipline: 'game_dev',
    status: 'upcoming',
    format: 'hybrid',
    locationName: 'Bandung Creative Hub & Itch.io',
    eventDate: '2026-12-05T09:00:00+07:00',
    rsvpUrl: 'https://itch.io/jam/skuad-winter-2026',
    recordingUrl: undefined,
    speakers: [
      {
        name: 'Bima Satria',
        role: 'Indie Game Director',
        organization: 'Skuad Game Lab'
      }
    ],
    tags: ['Godot', 'Unity', 'Game Jam', 'Pixel Art'],
    createdAt: '2026-11-02T10:00:00Z',
    updatedAt: '2026-11-06T10:00:00Z'
  },
  {
    id: 'e3',
    slug: '3d-motion-design-blender-unreal',
    title: '3D Motion Design: Dari Blender ke Unreal Engine 5.5',
    description: 'Panduan lengkap pipeline animasi 3D, rigging karakter, dan sinematografi real-time menggunakan Lumen & Nanite.',
    coverImageUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80',
    discipline: 'creative',
    status: 'registration_open',
    format: 'online',
    locationName: 'YouTube Live & Discord Community',
    eventDate: '2026-11-28T20:00:00+07:00',
    rsvpUrl: 'https://discord.gg/skuadproduction',
    recordingUrl: undefined,
    speakers: [
      {
        name: 'Dina Kusuma',
        role: '3D Generalist & Animator',
        organization: 'Skuad Creative'
      }
    ],
    tags: ['Blender', 'Unreal Engine', '3D Motion', 'Animation'],
    createdAt: '2026-11-03T10:00:00Z',
    updatedAt: '2026-11-07T10:00:00Z'
  },
  {
    id: 'e4',
    slug: 'fullstack-api-design-architecture',
    title: 'Building Resilient APIs: Dari Monolith ke Modular Micro-Service',
    description: 'Dokumentasi dan rekaman workshop deep-dive isolasi database, anti-IDOR, dan idempotensi transaksi di backend.',
    coverImageUrl: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=800&q=80',
    discipline: 'tech',
    status: 'completed',
    format: 'online',
    locationName: 'Discord Stage',
    eventDate: '2026-10-15T19:30:00+07:00',
    rsvpUrl: undefined,
    recordingUrl: 'https://youtube.com/@skuadproduction',
    speakers: [
      {
        name: 'Rian Pratama',
        role: 'Backend Architect',
        organization: 'Skuad Production'
      }
    ],
    tags: ['Backend', 'PostgreSQL', 'Architecture', 'API'],
    createdAt: '2026-10-01T10:00:00Z',
    updatedAt: '2026-10-16T10:00:00Z'
  }
]

export const fallbackProjects: CommunityProject[] = [
  {
    id: 'p1',
    slug: 'skuad-ui-primitives',
    title: 'Skuad UI Design System',
    tagline: 'Koleksi komponen UI aksesibel dan ramah Tailwind untuk ekosistem Vue & Nuxt.',
    description: 'Design system modular yang dibangun dengan Tailwind CSS v3, TypeScript ketat, serta standar aksesibilitas WCAG AA.',
    thumbnailUrl: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=800&q=80',
    discipline: 'tech',
    status: 'featured',
    featured: true,
    demoUrl: 'https://skuadproduction.github.io/about',
    repoUrl: 'https://github.com/skuadproduction/skuadproduction.github.io',
    tags: ['Nuxt 4', 'Vue 3', 'Tailwind', 'Design System'],
    contributors: [
      { name: 'Aris R.', role: 'Maintainer' },
      { name: 'Fikri H.', role: 'Designer' }
    ],
    createdAt: '2026-09-10T00:00:00Z',
    updatedAt: '2026-11-01T00:00:00Z'
  },
  {
    id: 'p2',
    slug: 'chronicles-of-nusantara',
    title: 'Chronicles of Nusantara: Shadows of Majapahit',
    tagline: 'Game Action RPG 2D dengan cerita legenda kepulauan Indonesia dibuat dengan Godot Engine 4.4.',
    description: 'Proyek game kolaboratif komunitas yang memenangkan Game Jam Indie Choice 2026, menampilkan musik tradisional gamelan sintetis.',
    thumbnailUrl: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=800&q=80',
    discipline: 'game_dev',
    status: 'featured',
    featured: true,
    demoUrl: 'https://itch.io',
    repoUrl: 'https://github.com/skuadproduction',
    tags: ['Godot 4', 'Action RPG', 'Pixel Art', 'Open Game'],
    contributors: [
      { name: 'Bima S.', role: 'Game Dev' },
      { name: 'Citra W.', role: 'Pixel Artist' }
    ],
    createdAt: '2026-08-15T00:00:00Z',
    updatedAt: '2026-10-20T00:00:00Z'
  },
  {
    id: 'p3',
    slug: 'cyber-future-asset-pack',
    title: 'Cyberpunk Neo-Jakarta 3D Assets',
    tagline: 'Asset pack 3D modular bebas lisensi untuk visual artist dan game developer.',
    description: 'Lebih dari 100 aset gedung, gerobak futuristik, billboard holografik, dan props jalanan dioptimasi untuk Blender dan Unreal Engine.',
    thumbnailUrl: 'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?auto=format&fit=crop&w=800&q=80',
    discipline: 'creative',
    status: 'featured',
    featured: true,
    demoUrl: 'https://artstation.com',
    repoUrl: undefined,
    tags: ['Blender', '3D Asset', 'Creative Commons', 'Cyberpunk'],
    contributors: [
      { name: 'Dina K.', role: 'Lead 3D Artist' },
      { name: 'Reza A.', role: 'Texture Artist' }
    ],
    createdAt: '2026-07-01T00:00:00Z',
    updatedAt: '2026-10-30T00:00:00Z'
  },
  {
    id: 'p4',
    slug: 'skuad-cli-developer-assistant',
    title: 'Skuad CLI Tooling',
    tagline: 'Automasi setup starter boilerplate dan scaffolding arsitektur terstandarisasi.',
    description: 'Command line interface ringan berbasis Node.js untuk inisialisasi modul enterprise dengan checklist sanitasi keamanan bawaan.',
    thumbnailUrl: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80',
    discipline: 'tech',
    status: 'active',
    featured: false,
    demoUrl: 'https://npmjs.com',
    repoUrl: 'https://github.com/skuadproduction',
    tags: ['CLI', 'TypeScript', 'Node.js', 'Developer Tool'],
    contributors: [
      { name: 'Eko W.', role: 'Core Dev' }
    ],
    createdAt: '2026-09-01T00:00:00Z',
    updatedAt: '2026-11-02T00:00:00Z'
  }
]

export const fallbackMembers: SquadMember[] = [
  {
    id: 'u1',
    name: 'Aris Rahmat',
    role: 'Tech & Architecture Curator',
    bio: 'Software engineer berfokus pada ekosistem web modern, arsitektur serverless, dan standar performa web.',
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80',
    discipline: 'tech',
    isCore: true,
    orderIndex: 0,
    socialLinks: {
      github: 'https://github.com',
      linkedin: 'https://linkedin.com',
      website: 'https://skuadproduction.github.io'
    }
  },
  {
    id: 'u2',
    name: 'Bima Satria',
    role: 'Game Dev & Interactive Media Curator',
    bio: 'Pengembang game indie dengan pengalaman membangun sistem fisika, procedural generation, dan game jam enthusiast.',
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80',
    discipline: 'game_dev',
    isCore: true,
    orderIndex: 1,
    socialLinks: {
      github: 'https://github.com',
      itchio: 'https://itch.io'
    }
  },
  {
    id: 'u3',
    name: 'Dina Kusuma',
    role: 'Creative Media & 3D Art Director',
    bio: 'Visual artist dengan passion di bidang motion graphics, 3D worldbuilding, dan desain UI/UX interaktif.',
    avatarUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=300&q=80',
    discipline: 'creative',
    isCore: true,
    orderIndex: 2,
    socialLinks: {
      artstation: 'https://artstation.com',
      linkedin: 'https://linkedin.com'
    }
  },
  {
    id: 'u4',
    name: 'Siti Sarah',
    role: 'Community Engagement & Event Producer',
    bio: 'Menghubungkan talenta lintas disiplin melalui program kolaborasi, workshop berkala, dan partnership industri.',
    avatarUrl: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=300&q=80',
    discipline: 'creative',
    isCore: true,
    orderIndex: 3,
    socialLinks: {
      linkedin: 'https://linkedin.com',
      twitter: 'https://x.com'
    }
  }
]

export const fallbackResources: CommunityResource[] = [
  {
    id: 'r1',
    slug: 'panduan-arsitektur-frontend-enterprise',
    title: 'Panduan Arsitektur Frontend: Menghindari Spageti State & Memory Leak',
    excerpt: 'Langkah praktis menstrukturisasi composables, store Pinia, dan layer data fetcher pada proyek berskala besar.',
    contentUrl: 'https://github.com/skuadproduction',
    category: 'article',
    discipline: 'tech',
    author: 'Aris R.',
    readTimeMinutes: 7,
    tags: ['Architecture', 'Vue 3', 'State Management'],
    publishedAt: '2026-11-04T00:00:00Z'
  },
  {
    id: 'r2',
    slug: 'tutorial-finite-state-machine-godot',
    title: 'Tutorial: Membuat Sistem Finite State Machine Karakter di Godot 4',
    excerpt: 'Cara elegan mengelola transisi animasi Idle, Run, Jump, dan Attack tanpa if-else bertingkat yang rawan bug.',
    contentUrl: 'https://github.com/skuadproduction',
    category: 'tutorial',
    discipline: 'game_dev',
    author: 'Bima S.',
    readTimeMinutes: 10,
    tags: ['Godot 4', 'GDScript', 'FSM', 'Game Mechanics'],
    publishedAt: '2026-10-28T00:00:00Z'
  },
  {
    id: 'r3',
    slug: 'starter-asset-pack-retro-cyberpunk',
    title: 'Free Asset Pack: Sprite Karakter & Tileset Retro Cyberpunk',
    excerpt: 'Koleksi tileset 16x16 pixel dan sprite sheet animasi berjalan siap pakai untuk game prototipe Anda.',
    contentUrl: 'https://itch.io',
    category: 'asset',
    discipline: 'creative',
    author: 'Dina K.',
    readTimeMinutes: 3,
    tags: ['Pixel Art', 'Game Assets', 'Free Download'],
    publishedAt: '2026-10-18T00:00:00Z'
  }
]

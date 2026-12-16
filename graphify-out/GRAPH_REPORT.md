# Graph Report - skuadolan.github.io  (2026-12-16)

## Corpus Check
- 82 files · ~27,055 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 6 file(s) not represented in the graph (top: (none) 3, .example 1, .css 1)

## Summary
- 390 nodes · 592 edges · 22 communities (20 shown, 2 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 2 edges (avg confidence: 0.9)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `cba276e0`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- community.ts
- AppButton.vue
- SiteHeader.vue
- package.json
- ZodSection.vue
- locale.ts
- api.ts
- vitest
- 📌 CONTEXT.md — Domain State & Verification Contract
- dependencies
- Nuxt Frontend Starter Template (All-Around)
- trial.vue
- TODO — skuadolan.github.io (halaman legal TargetIn)
- tsconfig.json
- ui.ts
- devDependencies
- EventCard.vue
- AppCard.vue
- AppModal.vue
- JoinModal.vue
- VueUseSection.vue

## God Nodes (most connected - your core abstractions)
1. `cn()` - 13 edges
2. `ROUTES` - 11 edges
3. `vitest` - 11 edges
4. `UseCommunityReturn` - 10 edges
5. `vue` - 9 edges
6. `useCommunity()` - 8 edges
7. `CommunityEvent` - 8 edges
8. `CommunityProject` - 8 edges
9. `scripts` - 8 edges
10. `📌 CONTEXT.md — Domain State & Verification Contract` - 8 edges

## Surprising Connections (you probably didn't know these)
- `🚀 Fitur & Package yang Terintegrasi` --references--> `cn()`  [INFERRED]
  README.md → app/utils/cn.ts
- `Props` --references--> `CommunityEvent`  [EXTRACTED]
  app/components/community/EventCard.vue → app/types/community.ts
- `classes` --calls--> `cn()`  [EXTRACTED]
  app/components/site/ButtonLink.vue → app/utils/cn.ts
- `modalBoxClass` --calls--> `cn()`  [EXTRACTED]
  app/components/ui/AppModal.vue → app/utils/cn.ts
- `Props` --references--> `CommunityProject`  [EXTRACTED]
  app/components/community/ProjectCard.vue → app/types/community.ts

## Import Cycles
- None detected.

## Communities (22 total, 2 thin omitted)

### Community 0 - "community.ts"
Cohesion: 0.08
Nodes (42): disciplines, emit, { filters, setDisciplineFilter }, metricIcons, { sortedMetrics }, disciplineBadgeStyle, Props, { filters, setDisciplineFilter, setSearchQuery, filteredProjects } (+34 more)

### Community 1 - "AppButton.vue"
Cohesion: 0.18
Nodes (12): dynamicCustomClass, isButtonDanger, buttonClass, emit, props, sizeClasses, variantClasses, cardClass (+4 more)

### Community 2 - "SiteHeader.vue"
Cohesion: 0.06
Nodes (35): Crumb, crumbs, props, { t }, classes, isExternal, props, Variant (+27 more)

### Community 3 - "package.json"
Cohesion: 0.06
Nodes (28): name, private, scripts, build, dev, generate, postinstall, preview (+20 more)

### Community 4 - "ZodSection.vue"
Cohesion: 0.06
Nodes (19): faqs, isModalOpen, isSwitchEnabled, { $swal }, appStore, { $dayjs, $swal }, futureTime, now (+11 more)

### Community 5 - "locale.ts"
Cohesion: 0.12
Nodes (20): props, useSiteLocale(), DELETE_ACCOUNT, DeleteAccountContent, LegalSection, PRIVACY, PrivacyContent, en (+12 more)

### Community 6 - "api.ts"
Cohesion: 0.07
Nodes (21): axiosLoading, axiosResponse, { $swal, $api }, FetchHookContext, isNotFound, { locale, t }, props, text (+13 more)

### Community 7 - "vitest"
Cohesion: 0.13
Nodes (8): useAppStore, apiBaseSchema, validatedApiBase, pinia, vitest, @vue/test-utils, zod, zodFormSchema

### Community 8 - "📌 CONTEXT.md — Domain State & Verification Contract"
Cohesion: 0.12
Nodes (16): 1. Stack & Verification Commands, 2. Isolasi Data & Otorisasi (Multi-Tenancy / Ownership), 3. Domain Entities & Boundaries, 4. Critical Business Invariants, 5. State Machine Transitions (FSM), 6. Halaman Legal Projek Komunitas (Backlog — belum dikerjakan), 7. Struktur Situs, Bahasa, Tema & Brand (Disepakati 2026-12-16), A. Entitas: `community_events` (+8 more)

### Community 9 - "dependencies"
Cohesion: 0.12
Nodes (16): dependencies, axios, clsx, dayjs, @headlessui/vue, nuxt, @nuxt/icon, @nuxtjs/color-mode (+8 more)

### Community 10 - "Nuxt Frontend Starter Template (All-Around)"
Cohesion: 0.25
Nodes (7): Deploy ke GitHub Pages, 🚀 Fitur & Package yang Terintegrasi, ⚙️ Mode Rendering (SSR & CSR), Nuxt Frontend Starter Template (All-Around), 🛠️ Perintah CLI, SEO, 📁 Struktur Direktori

### Community 11 - "trial.vue"
Cohesion: 0.29
Nodes (5): appStore, colorMode, { $dayjs }, isHydrated, route

### Community 12 - "TODO — skuadolan.github.io (halaman legal TargetIn)"
Cohesion: 0.33
Nodes (5): Menunggu (bergantung pada Google Play), Sekarang (bisa dikerjakan), Setelah deploy, Struktur situs, bahasa, tema & logo (disepakati 2026-12-16), TODO — skuadolan.github.io (halaman legal TargetIn)

### Community 15 - "ui.ts"
Cohesion: 0.17
Nodes (11): fallbackId, inputId, modelValue, props, ButtonVariant, CardVariant, ComponentSize, InputMode (+3 more)

### Community 16 - "devDependencies"
Cohesion: 0.17
Nodes (12): devDependencies, happy-dom, @nuxtjs/tailwindcss, @pinia/nuxt, @tailwindcss/aspect-ratio, @tailwindcss/forms, @tailwindcss/typography, @types/node (+4 more)

### Community 17 - "EventCard.vue"
Cohesion: 0.22
Nodes (8): disciplineLabels, formattedDate, Props, statusBadgeConfig, activeTab, displayedEvents, { filters, setEventStatusFilter, upcomingEvents, pastEvents }, vue

### Community 18 - "AppCard.vue"
Cohesion: 0.22
Nodes (6): props, variantClasses, adminLoadedAt, appStore, { $dayjs }, CardProps

### Community 19 - "AppModal.vue"
Cohesion: 0.33
Nodes (6): emit, handleClose(), modalBoxClass, props, sizeClasses, ModalProps

### Community 20 - "JoinModal.vue"
Cohesion: 0.50
Nodes (4): channels, emit, handleClose(), Props

### Community 21 - "VueUseSection.vue"
Cohesion: 0.40
Nodes (4): { copy, copied }, isOnline, samplePersistedNote, { x: mouseX, y: mouseY }

## Knowledge Gaps
- **11 isolated node(s):** `@nuxt/icon`, `@nuxtjs/color-mode`, `@vueuse/core`, `@vueuse/nuxt`, `nuxt` (+6 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 236 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **2 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `vitest` connect `vitest` to `community.ts`, `package.json`, `locale.ts`?**
  _High betweenness centrality (0.150) - this node is a cross-community bridge._
- **What connects `@nuxt/icon`, `@nuxtjs/color-mode`, `@vueuse/core` to the rest of the system?**
  _11 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `community.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.07987012987012987 - nodes in this community are weakly interconnected._
- **Why does `vue` connect `EventCard.vue` to `community.ts`, `AppButton.vue`, `package.json`, `ui.ts`, `AppCard.vue`, `AppModal.vue`?**
  _High betweenness centrality (0.136) - this node is a cross-community bridge._
- **Should `SiteHeader.vue` be split into smaller, more focused modules?**
  _Cohesion score 0.05731523378582202 - nodes in this community are weakly interconnected._
- **Why does `cn()` connect `AppButton.vue` to `SiteHeader.vue`, `Nuxt Frontend Starter Template (All-Around)`, `ui.ts`, `AppCard.vue`, `AppModal.vue`?**
  _High betweenness centrality (0.111) - this node is a cross-community bridge._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.062388591800356503 - nodes in this community are weakly interconnected._
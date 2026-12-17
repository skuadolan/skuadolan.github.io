# Graph Report - skuadolan.github.io  (2026-12-17)

## Corpus Check
- 90 files · ~38,874 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 6 file(s) not represented in the graph (top: (none) 3, .example 1, .css 1)

## Summary
- 445 nodes · 678 edges · 23 communities (21 shown, 2 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 2 edges (avg confidence: 0.9)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `6b503170`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- community.ts
- ui.ts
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
- tester.vue
- cn
- AppInput.vue
- AppButton.vue
- EventCard.vue
- AppModal.vue
- navigation.ts
- JoinModal.vue

## God Nodes (most connected - your core abstractions)
1. `vitest` - 14 edges
2. `cn()` - 13 edges
3. `ROUTES` - 12 edges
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
- `buttonClass` --calls--> `cn()`  [EXTRACTED]
  app/components/ui/AppButton.vue → app/utils/cn.ts
- `cardClass` --calls--> `cn()`  [EXTRACTED]
  app/components/ui/AppCard.vue → app/utils/cn.ts
- `modalBoxClass` --calls--> `cn()`  [EXTRACTED]
  app/components/ui/AppModal.vue → app/utils/cn.ts

## Import Cycles
- None detected.

## Communities (23 total, 2 thin omitted)

### Community 0 - "community.ts"
Cohesion: 0.08
Nodes (42): disciplines, emit, { filters, setDisciplineFilter }, metricIcons, { sortedMetrics }, disciplineBadgeStyle, Props, { filters, setDisciplineFilter, setSearchQuery, filteredProjects } (+34 more)

### Community 1 - "ui.ts"
Cohesion: 0.17
Nodes (11): cardClass, props, variantClasses, ButtonProps, ButtonVariant, CardProps, CardVariant, ComponentSize (+3 more)

### Community 2 - "SiteHeader.vue"
Cohesion: 0.06
Nodes (34): Crumb, crumbs, props, { t }, props, { t }, props, pillars (+26 more)

### Community 3 - "package.json"
Cohesion: 0.04
Nodes (42): devDependencies, happy-dom, @iconify-json/heroicons, @nuxtjs/tailwindcss, @pinia/nuxt, @tailwindcss/aspect-ratio, @tailwindcss/forms, @tailwindcss/typography (+34 more)

### Community 4 - "ZodSection.vue"
Cohesion: 0.06
Nodes (19): faqs, isModalOpen, isSwitchEnabled, { $swal }, appStore, { $dayjs, $swal }, futureTime, now (+11 more)

### Community 5 - "locale.ts"
Cohesion: 0.16
Nodes (17): useSiteLocale(), DeleteAccountContent, LegalSection, PRIVACY, PrivacyContent, TESTER_PROGRAM, en, id (+9 more)

### Community 6 - "api.ts"
Cohesion: 0.08
Nodes (17): axiosLoading, axiosResponse, { $swal, $api }, FetchHookContext, isNotFound, { locale, t }, props, text (+9 more)

### Community 7 - "vitest"
Cohesion: 0.09
Nodes (15): useTesterStats(), testingStartIso, useAppStore, parseTesterStats(), TesterStats, TesterStatsSchema, toValidIso(), apiBaseSchema (+7 more)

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
Cohesion: 0.25
Nodes (7): Halaman penguji `/product/targetin/tester` (2026-12-17), Menunggu (bergantung pada Google Play), Miss: TargetIn sekarang juga login email + sandi (ditemukan 2026-12-16), Sekarang (bisa dikerjakan), Setelah deploy, Struktur situs, bahasa, tema & logo (disepakati 2026-12-16), TODO — skuadolan.github.io (halaman legal TargetIn)

### Community 15 - "tester.vue"
Cohesion: 0.07
Nodes (32): active, countdownTiles, devStartMs, devTiles, goTo(), isHovering, isPaused, isTestingDone (+24 more)

### Community 16 - "cn"
Cohesion: 0.21
Nodes (10): dynamicCustomClass, isButtonDanger, classes, isExternal, props, Variant, VARIANTS, cn() (+2 more)

### Community 17 - "AppInput.vue"
Cohesion: 0.18
Nodes (9): { copy, copied }, isOnline, samplePersistedNote, { x: mouseX, y: mouseY }, fallbackId, inputId, modelValue, props (+1 more)

### Community 18 - "AppButton.vue"
Cohesion: 0.18
Nodes (8): buttonClass, emit, props, sizeClasses, variantClasses, adminLoadedAt, appStore, { $dayjs }

### Community 19 - "EventCard.vue"
Cohesion: 0.22
Nodes (8): disciplineLabels, formattedDate, Props, statusBadgeConfig, activeTab, displayedEvents, { filters, setEventStatusFilter, upcomingEvents, pastEvents }, vue

### Community 20 - "AppModal.vue"
Cohesion: 0.33
Nodes (6): emit, handleClose(), modalBoxClass, props, sizeClasses, ModalProps

### Community 21 - "navigation.ts"
Cohesion: 0.33
Nodes (4): BreadcrumbItem, NavItem, RenderingMode, RouteRenderingPolicy

### Community 22 - "JoinModal.vue"
Cohesion: 0.50
Nodes (4): channels, emit, handleClose(), Props

## Knowledge Gaps
- **12 isolated node(s):** `@nuxt/icon`, `@nuxtjs/color-mode`, `@vueuse/core`, `@vueuse/nuxt`, `nuxt` (+7 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 263 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **2 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `vitest` connect `vitest` to `community.ts`, `package.json`, `locale.ts`, `tester.vue`?**
  _High betweenness centrality (0.150) - this node is a cross-community bridge._
- **What connects `@nuxt/icon`, `@nuxtjs/color-mode`, `@vueuse/core` to the rest of the system?**
  _12 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `community.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.07987012987012987 - nodes in this community are weakly interconnected._
- **Why does `cn()` connect `cn` to `ui.ts`, `Nuxt Frontend Starter Template (All-Around)`, `AppInput.vue`, `AppButton.vue`, `AppModal.vue`?**
  _High betweenness centrality (0.114) - this node is a cross-community bridge._
- **Should `SiteHeader.vue` be split into smaller, more focused modules?**
  _Cohesion score 0.058069381598793365 - nodes in this community are weakly interconnected._
- **Why does `vue` connect `EventCard.vue` to `community.ts`, `ui.ts`, `package.json`, `AppInput.vue`, `AppButton.vue`, `AppModal.vue`?**
  _High betweenness centrality (0.109) - this node is a cross-community bridge._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.04343971631205674 - nodes in this community are weakly interconnected._
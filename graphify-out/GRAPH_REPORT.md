# Graph Report - skuadolan.github.io  (2026-12-16)

## Corpus Check
- 82 files · ~26,444 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 6 file(s) not represented in the graph (top: (none) 3, .example 1, .css 1)

## Summary
- 386 nodes · 587 edges · 15 communities (13 shown, 2 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 2 edges (avg confidence: 0.9)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `03ae0038`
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

## God Nodes (most connected - your core abstractions)
1. `cn()` - 13 edges
2. `vitest` - 11 edges
3. `UseCommunityReturn` - 10 edges
4. `ROUTES` - 10 edges
5. `vue` - 9 edges
6. `useCommunity()` - 8 edges
7. `CommunityEvent` - 8 edges
8. `CommunityProject` - 8 edges
9. `scripts` - 8 edges
10. `📌 CONTEXT.md — Domain State & Verification Contract` - 8 edges

## Surprising Connections (you probably didn't know these)
- `🚀 Fitur & Package yang Terintegrasi` --references--> `cn()`  [INFERRED]
  README.md → app/utils/cn.ts
- `classes` --calls--> `cn()`  [EXTRACTED]
  app/components/site/ButtonLink.vue → app/utils/cn.ts
- `Props` --references--> `CommunityEvent`  [EXTRACTED]
  app/components/community/EventCard.vue → app/types/community.ts
- `Props` --references--> `CommunityProject`  [EXTRACTED]
  app/components/community/ProjectCard.vue → app/types/community.ts
- `Props` --references--> `CommunityResource`  [EXTRACTED]
  app/components/community/ResourceCard.vue → app/types/community.ts

## Import Cycles
- None detected.

## Communities (15 total, 2 thin omitted)

### Community 0 - "community.ts"
Cohesion: 0.07
Nodes (50): disciplines, emit, { filters, setDisciplineFilter }, metricIcons, { sortedMetrics }, disciplineLabels, formattedDate, Props (+42 more)

### Community 1 - "AppButton.vue"
Cohesion: 0.05
Nodes (43): channels, emit, handleClose(), Props, dynamicCustomClass, isButtonDanger, { copy, copied }, isOnline (+35 more)

### Community 2 - "SiteHeader.vue"
Cohesion: 0.06
Nodes (32): Crumb, crumbs, props, { t }, classes, isExternal, props, Variant (+24 more)

### Community 3 - "package.json"
Cohesion: 0.05
Nodes (40): devDependencies, happy-dom, @nuxtjs/tailwindcss, @pinia/nuxt, @tailwindcss/aspect-ratio, @tailwindcss/forms, @tailwindcss/typography, @types/node (+32 more)

### Community 4 - "ZodSection.vue"
Cohesion: 0.06
Nodes (19): faqs, isModalOpen, isSwitchEnabled, { $swal }, appStore, { $dayjs, $swal }, futureTime, now (+11 more)

### Community 5 - "locale.ts"
Cohesion: 0.11
Nodes (23): props, useSiteLocale(), DELETE_ACCOUNT, DeleteAccountContent, LegalSection, PRIVACY, PrivacyContent, en (+15 more)

### Community 6 - "api.ts"
Cohesion: 0.08
Nodes (17): axiosLoading, axiosResponse, { $swal, $api }, FetchHookContext, props, ApiError, ApiInterceptorConfig, ApiPaginationMeta (+9 more)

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

## Knowledge Gaps
- **11 isolated node(s):** `@nuxt/icon`, `@nuxtjs/color-mode`, `@vueuse/core`, `@vueuse/nuxt`, `nuxt` (+6 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 232 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **2 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `vitest` connect `vitest` to `community.ts`, `package.json`, `locale.ts`?**
  _High betweenness centrality (0.156) - this node is a cross-community bridge._
- **What connects `@nuxt/icon`, `@nuxtjs/color-mode`, `@vueuse/core` to the rest of the system?**
  _11 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `community.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.06573426573426573 - nodes in this community are weakly interconnected._
- **Why does `vue` connect `community.ts` to `AppButton.vue`, `package.json`?**
  _High betweenness centrality (0.142) - this node is a cross-community bridge._
- **Should `AppButton.vue` be split into smaller, more focused modules?**
  _Cohesion score 0.05241090146750524 - nodes in this community are weakly interconnected._
- **Why does `cn()` connect `AppButton.vue` to `SiteHeader.vue`, `Nuxt Frontend Starter Template (All-Around)`?**
  _High betweenness centrality (0.114) - this node is a cross-community bridge._
- **Should `SiteHeader.vue` be split into smaller, more focused modules?**
  _Cohesion score 0.061170212765957445 - nodes in this community are weakly interconnected._
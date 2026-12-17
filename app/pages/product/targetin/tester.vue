<script setup lang="ts">
import Breadcrumb from '~/components/site/Breadcrumb.vue'
import ButtonLink from '~/components/site/ButtonLink.vue'
import { TESTER_PROGRAM } from '~/content/targetin'
import { addDays, splitDuration } from '~/utils/countdown'
import { getTesterProgress } from '~/utils/testerProgress'
import { toValidIso } from '~/utils/testerStats'
import { ROUTES } from '~/utils/site'

const { t, locale } = useSiteLocale()

useSeoMeta({
  title: () => t.value.tester.seoTitle,
  description: () => t.value.tester.seoDescription,
  ogTitle: () => t.value.tester.seoTitle,
  ogDescription: () => t.value.tester.seoDescription,
  ogType: 'website'
})

// Waktu hanya jalan di klien: HTML prerender menampilkan "–" agar tidak ada hydration mismatch
const now = ref<number | null>(null)
let timer: ReturnType<typeof setInterval> | undefined
onMounted(() => {
  now.value = Date.now()
  timer = setInterval(() => { now.value = Date.now() }, 1000)
})
onBeforeUnmount(() => clearInterval(timer))

// Showcase: putar otomatis tiap 4 detik; berhenti saat dijeda, di-hover/fokus, atau prefers-reduced-motion
const SHOWCASE_INTERVAL_MS = 4000
const screens = computed(() => t.value.tester.screens.map((screen, index) => ({ ...screen, src: `/products/targetin/screens/screen-${index + 1}.webp` })))
const active = ref(0)
const isPaused = ref(false)
const isHovering = ref(false)
const prefersReducedMotion = ref(false)
let showcaseTimer: ReturnType<typeof setTimeout> | undefined
let motionQuery: MediaQueryList | undefined
const onMotionChange = () => {
  prefersReducedMotion.value = motionQuery?.matches ?? false
  if (prefersReducedMotion.value) isPaused.value = true
}
const goTo = (index: number) => {
  const total = screens.value.length
  active.value = (index + total) % total
}
onMounted(() => {
  motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
  onMotionChange()
  motionQuery.addEventListener('change', onMotionChange)
  scheduleNext()
})
// Jadwal ulang setiap kali layar/jeda/hover berubah, agar sinkron dengan bilah progres
function scheduleNext() {
  clearTimeout(showcaseTimer)
  if (isPaused.value || isHovering.value) return
  showcaseTimer = setTimeout(() => goTo(active.value + 1), SHOWCASE_INTERVAL_MS)
}
watch([active, isPaused, isHovering], scheduleNext)
onBeforeUnmount(() => {
  clearTimeout(showcaseTimer)
  motionQuery?.removeEventListener('change', onMotionChange)
})

/** Posisi kartu relatif terhadap layar aktif: 0 = depan, ±1 = samping, lainnya tersembunyi di belakang. */
const cardStyle = (index: number) => {
  const total = screens.value.length
  let rel = (index - active.value + total) % total
  if (rel > total / 2) rel -= total
  const isVisible = Math.abs(rel) <= 1
  return {
    transform: `translateX(-50%) translateX(${rel * 42}%) scale(${rel === 0 ? 1 : 0.82}) rotate(${rel * 6}deg)`,
    opacity: isVisible ? (rel === 0 ? 1 : 0.55) : 0,
    zIndex: 10 - Math.abs(rel),
    filter: rel === 0 ? 'none' : 'blur(1px)'
  }
}

const devStartMs = new Date(TESTER_PROGRAM.devStart).getTime()

// Angka live dari Supabase (override manual ?? hitungan otomatis); gagal/tanpa env = nilai statis
const { stats } = useTesterStats()
const testingStartIso = computed(() => toValidIso(stats.value?.testing_start) ?? TESTER_PROGRAM.testingStart)
const testingEndMs = computed(() => testingStartIso.value ? addDays(testingStartIso.value, TESTER_PROGRAM.testingDays) : null)

const pad = (value: number) => String(value).padStart(2, '0')
const toTiles = (ms: number | null) => {
  const parts = ms === null ? null : splitDuration(ms)
  return [
    { value: parts ? String(parts.days) : '–', label: t.value.tester.days },
    { value: parts ? pad(parts.hours) : '–', label: t.value.tester.hours },
    { value: parts ? pad(parts.minutes) : '–', label: t.value.tester.minutes },
    { value: parts ? pad(parts.seconds) : '–', label: t.value.tester.seconds }
  ]
}

const devTiles = computed(() => toTiles(now.value === null ? null : now.value - devStartMs))
const countdownTiles = computed(() => toTiles(now.value === null || testingEndMs.value === null ? null : testingEndMs.value - now.value))
const isTestingDone = computed(() => testingEndMs.value !== null && now.value !== null && now.value >= testingEndMs.value)

const testers = computed(() => getTesterProgress(stats.value?.testers ?? TESTER_PROGRAM.optedIn, TESTER_PROGRAM.required, TESTER_PROGRAM.max))
const testersText = computed(() => {
  const n = String(testers.value.left)
  if (testers.value.phase === 'needMore') return t.value.tester.testersNeeded.replace('{n}', n)
  if (testers.value.phase === 'openSeats') return t.value.tester.testersSeats.replace('{n}', n)
  return t.value.tester.testersDone.replace('{n}', String(TESTER_PROGRAM.max))
})
const testersSourceNote = computed(() => stats.value?.source === 'auto' ? t.value.tester.sourceAuto : t.value.tester.updatedNote)
const liveStatsText = computed(() => stats.value
  ? t.value.tester.liveStats.replace('{confirmed}', String(stats.value.confirmed_accounts)).replace('{active}', String(stats.value.active_24h))
  : null)

const steps = computed(() => [
  { title: t.value.tester.step1Title, text: t.value.tester.step1Text, action: t.value.tester.step1Action, to: TESTER_PROGRAM.groupUrl, icon: 'heroicons:user-group-20-solid' },
  { title: t.value.tester.step2Title, text: t.value.tester.step2Text, action: t.value.tester.step2Action, to: TESTER_PROGRAM.optInUrl, icon: 'heroicons:check-badge-20-solid' },
  { title: t.value.tester.step3Title, text: t.value.tester.step3Text, action: t.value.tester.step3Action, to: TESTER_PROGRAM.storeUrl, icon: 'heroicons:arrow-down-tray-20-solid' }
])

type MilestoneStatus = 'done' | 'now' | 'next'
const milestones = computed<{ title: string, date: string, status: MilestoneStatus }[]>(() => [
  { title: t.value.tester.milestoneDev, date: monthYear('2026-10-14'), status: 'done' },
  { title: t.value.tester.milestoneInternal, date: monthYear('2026-12-10'), status: 'done' },
  { title: t.value.tester.milestoneClosed, date: monthYear('2026-12-17'), status: isTestingDone.value ? 'done' : 'now' },
  { title: t.value.tester.milestoneProduction, date: testingEndMs.value === null ? '–' : monthYear(new Date(testingEndMs.value).toISOString()), status: isTestingDone.value ? 'now' : 'next' }
])
const monthYear = (iso: string) => new Date(iso).toLocaleDateString(locale.value === 'en' ? 'en-US' : 'id-ID', { month: 'short', year: 'numeric' })
const statusLabel = (status: MilestoneStatus) =>
  status === 'done' ? t.value.tester.statusDone : status === 'now' ? t.value.tester.statusNow : t.value.tester.statusNext
</script>

<template>
  <div class="mx-auto max-w-[1120px] px-6 pb-20 pt-6">
    <Breadcrumb :items="[{ label: t.header.products, to: ROUTES.products }, { label: 'TargetIn', to: ROUTES.targetin }, { label: t.tester.breadcrumb }]" />

    <!-- Hero -->
    <section class="relative mt-6 overflow-hidden rounded-[36px] bg-brand-navy px-6 py-10 text-white md:px-12 md:py-14">
      <div aria-hidden="true" class="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-brand-orange/25 blur-3xl" />
      <div aria-hidden="true" class="pointer-events-none absolute -bottom-24 left-1/3 h-64 w-64 rounded-full bg-brand-green/20 blur-3xl" />

      <div class="relative flex flex-col gap-8 md:flex-row md:items-center">
        <img src="/products/targetin/icon.svg" :alt="t.targetin.iconAlt" width="112" height="112" class="h-24 w-24 rounded-[28px] shadow-xl md:h-28 md:w-28 md:-rotate-6">
        <div class="max-w-[42rem]">
          <span class="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-sm font-semibold text-brand-cream-text">
            <span class="relative flex h-2.5 w-2.5" aria-hidden="true">
              <span class="absolute inline-flex h-full w-full rounded-full bg-brand-green opacity-75 motion-safe:animate-ping" />
              <span class="relative inline-flex h-2.5 w-2.5 rounded-full bg-brand-green" />
            </span>
            {{ t.tester.badge }}
          </span>
          <h1 class="mt-4 font-display text-[38px] font-bold leading-tight md:text-[52px]">{{ t.tester.title }}</h1>
          <p class="mt-3 text-lg leading-relaxed text-brand-body-dark">{{ t.tester.lead }}</p>
          <div class="mt-6">
            <ButtonLink to="#langkah" variant="orange">{{ t.tester.ctaStart }} ↓</ButtonLink>
          </div>
        </div>
      </div>

      <!-- Penghitung -->
      <div class="relative mt-10 grid gap-4 lg:grid-cols-3">
        <div class="rounded-3xl bg-white/[0.06] p-5 ring-1 ring-white/10">
          <p class="flex items-center gap-2 text-sm font-semibold text-brand-cream-text">
            <Icon name="heroicons:code-bracket-20-solid" class="h-5 w-5 text-brand-orange" aria-hidden="true" />
            {{ t.tester.devTitle }}
          </p>
          <div class="mt-3 grid grid-cols-4 gap-2" aria-hidden="true">
            <div v-for="tile in devTiles" :key="tile.label" class="rounded-2xl bg-brand-night/60 px-1 py-3 text-center">
              <span class="block font-display text-[26px] font-bold tabular-nums leading-none md:text-[30px]">{{ tile.value }}</span>
              <span class="mt-1 block text-xs text-brand-body-dark">{{ tile.label }}</span>
            </div>
          </div>
          <p class="sr-only">{{ t.tester.devTitle }} {{ devTiles[0]?.value }} {{ t.tester.days }}</p>
          <p class="mt-3 text-sm text-brand-body-dark">{{ t.tester.devSince }}</p>
        </div>

        <div class="rounded-3xl bg-white/[0.06] p-5 ring-1 ring-white/10">
          <p class="flex items-center gap-2 text-sm font-semibold text-brand-cream-text">
            <Icon name="heroicons:user-plus-20-solid" class="h-5 w-5 text-brand-green" aria-hidden="true" />
            {{ t.tester.testersTitle }}
          </p>
          <p class="mt-3 font-display font-bold">
            <span class="text-[44px] leading-none tabular-nums">{{ testers.count }}</span>
            <span class="ml-1.5 text-xl text-brand-body-dark">{{ t.tester.testersOf }} {{ TESTER_PROGRAM.max }}</span>
          </p>
          <div
            class="mt-4 h-3 overflow-hidden rounded-full bg-brand-night/60"
            role="progressbar"
            :aria-valuenow="testers.count"
            aria-valuemin="0"
            :aria-valuemax="TESTER_PROGRAM.max"
            :aria-label="t.tester.testersTitle"
          >
            <div class="h-full rounded-full bg-gradient-to-r from-brand-green to-brand-yellow motion-safe:transition-all" :style="{ width: `${Math.max(testers.percent, 3)}%` }" />
          </div>
          <!-- Penanda syarat minimum Google di atas skala kuota -->
          <div class="relative mt-1 h-4 text-[11px] font-semibold text-brand-cream-text" aria-hidden="true">
            <span class="absolute -translate-x-1/2 whitespace-nowrap" :style="{ left: `${testers.requiredPercent}%` }">▲ {{ t.tester.testersRequiredMark.replace('{n}', String(TESTER_PROGRAM.required)) }}</span>
          </div>
          <p class="mt-3 text-sm text-brand-body-dark">
            {{ testersText }}
          </p>
          <p v-if="liveStatsText" class="mt-1 flex items-center gap-1.5 text-xs text-brand-body-dark">
            <span class="h-1.5 w-1.5 rounded-full bg-brand-green" aria-hidden="true" />
            {{ liveStatsText }}
          </p>
        </div>

        <div class="rounded-3xl bg-white/[0.06] p-5 ring-1 ring-white/10">
          <p class="flex items-center gap-2 text-sm font-semibold text-brand-cream-text">
            <Icon name="heroicons:rocket-launch-20-solid" class="h-5 w-5 text-brand-yellow" aria-hidden="true" />
            {{ t.tester.countdownTitle }}
          </p>
          <template v-if="testingStartIso && !isTestingDone">
            <div class="mt-3 grid grid-cols-4 gap-2" aria-hidden="true">
              <div v-for="tile in countdownTiles" :key="tile.label" class="rounded-2xl bg-brand-night/60 px-1 py-3 text-center">
                <span class="block font-display text-[26px] font-bold tabular-nums leading-none md:text-[30px]">{{ tile.value }}</span>
                <span class="mt-1 block text-xs text-brand-body-dark">{{ tile.label }}</span>
              </div>
            </div>
            <p class="sr-only">{{ t.tester.countdownTitle }} {{ countdownTiles[0]?.value }} {{ t.tester.days }}</p>
          </template>
          <div v-else class="mt-3 flex items-center gap-3 rounded-2xl border border-dashed border-white/20 p-4">
            <span class="font-display text-[40px] font-bold leading-none text-brand-yellow">{{ isTestingDone ? '✓' : TESTER_PROGRAM.testingDays }}</span>
            <span class="text-sm leading-snug text-brand-body-dark">{{ isTestingDone ? t.tester.countdownDone : t.tester.countdownWaiting }}</span>
          </div>
          <p class="mt-3 text-sm text-brand-body-dark">{{ testersSourceNote }}</p>
        </div>
      </div>
    </section>

    <!-- Showcase -->
    <section class="mt-14" aria-labelledby="showcase-title" aria-roledescription="carousel">
      <div class="grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
        <div>
          <span class="inline-flex rounded-full bg-brand-game-tint px-3 py-1 text-sm font-semibold text-brand-game-ink dark:bg-brand-game-tint-dark dark:text-brand-game-ink-dark">{{ t.tester.showcaseTag }}</span>
          <h2 id="showcase-title" class="mt-3 font-display text-[30px] font-bold text-brand-navy dark:text-brand-cream-text md:text-[36px]">{{ t.tester.showcaseTitle }}</h2>
          <p class="mt-2 text-lg leading-relaxed">{{ t.tester.showcaseLead }}</p>

          <ul class="mt-6 grid gap-2 sm:grid-cols-2 lg:grid-cols-1" role="list">
            <li v-for="(screen, index) in screens" :key="screen.src">
              <button
                type="button"
                class="group relative flex min-h-11 w-full items-center gap-3 overflow-hidden rounded-2xl px-4 py-3 text-left transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-orange"
                :class="index === active ? 'bg-brand-navy text-white dark:bg-brand-cream dark:text-brand-navy' : 'bg-white hover:bg-brand-cream dark:bg-brand-night-card dark:hover:bg-brand-night-line'"
                :aria-pressed="index === active"
                @click="goTo(index); isPaused = true"
              >
                <span class="font-display text-sm font-bold tabular-nums opacity-70">0{{ index + 1 }}</span>
                <span class="min-w-0 flex-1">
                  <span class="block text-xs font-bold uppercase tracking-wider" :class="index === active ? 'text-brand-yellow dark:text-brand-game-ink' : 'text-brand-muted dark:text-brand-body-dark'">{{ screen.tag }}</span>
                  <span class="block truncate font-semibold" :class="index === active ? '' : 'text-brand-navy dark:text-brand-cream-text'">{{ screen.title }}</span>
                </span>
                <!-- Bilah progres putar otomatis -->
                <span
                  v-if="index === active && !isPaused && !isHovering && !prefersReducedMotion"
                  :key="`bar-${active}`"
                  aria-hidden="true"
                  class="showcase-bar absolute bottom-0 left-0 h-1 bg-brand-orange"
                />
              </button>
            </li>
          </ul>
        </div>

        <div
          class="relative overflow-x-clip py-2"
          @mouseenter="isHovering = true"
          @mouseleave="isHovering = false"
          @focusin="isHovering = true"
          @focusout="isHovering = false"
        >
          <div aria-hidden="true" class="absolute inset-x-10 bottom-6 top-10 rounded-full bg-brand-orange/25 blur-3xl dark:bg-brand-orange/15" />
          <div class="relative mx-auto aspect-[9/11] w-full max-w-[460px]">
            <img
              v-for="(screen, index) in screens"
              :key="screen.src"
              :src="screen.src"
              :alt="index === active ? screen.title : ''"
              :aria-hidden="index !== active"
              width="540"
              height="960"
              :loading="index === 0 ? 'eager' : 'lazy'"
              class="absolute left-1/2 top-0 w-[62%] rounded-[28px] shadow-2xl ring-1 ring-black/10 motion-safe:transition-all motion-safe:duration-700 motion-safe:ease-out"
              :style="cardStyle(index)"
            >
          </div>

          <div class="relative mt-4 flex items-center justify-center gap-2">
            <button type="button" class="inline-flex h-11 w-11 items-center justify-center rounded-full bg-white text-brand-navy transition hover:bg-brand-cream focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-orange dark:bg-brand-night-card dark:text-brand-cream-text" :aria-label="t.tester.showcasePrev" @click="goTo(active - 1); isPaused = true">
              <Icon name="heroicons:chevron-left-20-solid" class="h-5 w-5" aria-hidden="true" />
            </button>
            <button type="button" class="inline-flex h-11 w-11 items-center justify-center rounded-full bg-brand-navy text-white transition hover:bg-brand-navy-soft focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-orange dark:bg-brand-cream dark:text-brand-navy" :aria-label="isPaused ? t.tester.showcasePlay : t.tester.showcasePause" @click="isPaused = !isPaused">
              <Icon :name="isPaused ? 'heroicons:play-20-solid' : 'heroicons:pause-20-solid'" class="h-5 w-5" aria-hidden="true" />
            </button>
            <button type="button" class="inline-flex h-11 w-11 items-center justify-center rounded-full bg-white text-brand-navy transition hover:bg-brand-cream focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-orange dark:bg-brand-night-card dark:text-brand-cream-text" :aria-label="t.tester.showcaseNext" @click="goTo(active + 1); isPaused = true">
              <Icon name="heroicons:chevron-right-20-solid" class="h-5 w-5" aria-hidden="true" />
            </button>
            <span class="sr-only" aria-live="polite">{{ isPaused ? t.tester.showcaseCounter.replace('{i}', String(active + 1)).replace('{n}', String(screens.length)) : '' }}</span>
          </div>
        </div>
      </div>
    </section>

    <!-- Langkah -->
    <section id="langkah" class="mt-14 scroll-mt-24" aria-labelledby="steps-title">
      <h2 id="steps-title" class="font-display text-[30px] font-bold text-brand-navy dark:text-brand-cream-text">{{ t.tester.stepsTitle }}</h2>

      <p v-if="testers.phase === 'full'" class="mt-5 rounded-3xl bg-brand-explorer-tint p-5 font-semibold text-brand-explorer-ink dark:bg-brand-explorer-tint-dark dark:text-brand-explorer-ink-dark" role="status">
        {{ t.tester.testersFullNote.replace('{n}', String(TESTER_PROGRAM.max)) }}
      </p>

      <div class="mt-5 flex gap-4 rounded-3xl bg-brand-yellow-tint p-5 text-brand-navy dark:bg-brand-yellow-tint-dark dark:text-brand-cream-text" role="note">
        <Icon name="heroicons:exclamation-triangle-20-solid" class="mt-0.5 h-6 w-6 shrink-0 text-brand-yellow-ink dark:text-brand-yellow" aria-hidden="true" />
        <div>
          <p class="font-bold">{{ t.tester.sameAccountTitle }}</p>
          <p class="mt-1 text-base leading-relaxed">{{ t.tester.sameAccountText }}</p>
        </div>
      </div>

      <ol class="mt-6 grid gap-6 md:grid-cols-3" role="list">
        <li v-for="(step, index) in steps" :key="step.to" class="relative flex flex-col rounded-3xl bg-white p-7 dark:bg-brand-night-card">
          <div class="flex items-center justify-between">
            <span class="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-navy font-display text-xl font-bold text-white dark:bg-brand-cream dark:text-brand-navy">{{ index + 1 }}</span>
            <Icon :name="step.icon" class="h-8 w-8 text-brand-explorer-ink dark:text-brand-explorer-ink-dark" aria-hidden="true" />
          </div>
          <h3 class="mt-5 font-display text-xl font-bold text-brand-navy dark:text-brand-cream-text">{{ step.title }}</h3>
          <p class="mt-2 flex-1 text-base leading-relaxed">{{ step.text }}</p>
          <div class="mt-6">
            <ButtonLink :to="step.to" :variant="index === 0 ? 'orange' : 'navy'" size="md">
              {{ step.action }} ↗<span class="sr-only"> {{ t.tester.opensNewTab }}</span>
            </ButtonLink>
          </div>
        </li>
      </ol>
    </section>

    <!-- Perjalanan -->
    <section class="mt-14" aria-labelledby="timeline-title">
      <h2 id="timeline-title" class="mb-6 font-display text-[30px] font-bold text-brand-navy dark:text-brand-cream-text">{{ t.tester.timelineTitle }}</h2>
      <ol class="grid gap-4 md:grid-cols-4" role="list">
        <li
          v-for="milestone in milestones"
          :key="milestone.title"
          class="rounded-3xl border-2 p-5"
          :class="{
            'border-brand-green/40 bg-brand-explorer-tint dark:bg-brand-explorer-tint-dark': milestone.status === 'done',
            'border-brand-orange bg-white dark:bg-brand-night-card': milestone.status === 'now',
            'border-dashed border-[#EADFCF] dark:border-brand-night-line': milestone.status === 'next'
          }"
        >
          <span
            class="inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-bold"
            :class="{
              'bg-white text-brand-explorer-ink dark:bg-brand-night dark:text-brand-explorer-ink-dark': milestone.status === 'done',
              'bg-brand-game-tint text-brand-game-ink dark:bg-brand-game-tint-dark dark:text-brand-game-ink-dark': milestone.status === 'now',
              'bg-brand-cream text-brand-muted dark:bg-brand-night dark:text-brand-body-dark': milestone.status === 'next'
            }"
          >
            <Icon v-if="milestone.status === 'done'" name="heroicons:check-circle-20-solid" class="h-4 w-4" aria-hidden="true" />
            {{ statusLabel(milestone.status) }}
          </span>
          <p class="mt-3 font-display text-lg font-bold text-brand-navy dark:text-brand-cream-text">{{ milestone.title }}</p>
          <p class="mt-1 text-sm text-brand-muted dark:text-brand-body-dark">{{ milestone.date }}</p>
        </li>
      </ol>
    </section>

    <!-- Yang kami minta -->
    <section class="mt-14 grid gap-6 rounded-[36px] bg-white p-7 dark:bg-brand-night-card md:grid-cols-[1fr_auto] md:items-center md:p-10" aria-labelledby="ask-title">
      <div>
        <h2 id="ask-title" class="font-display text-[26px] font-bold text-brand-navy dark:text-brand-cream-text">{{ t.tester.askTitle }}</h2>
        <ul class="mt-4 space-y-3" role="list">
          <li v-for="item in [t.tester.ask1, t.tester.ask2, t.tester.ask3]" :key="item" class="flex gap-3 text-base leading-relaxed">
            <Icon name="heroicons:check-circle-20-solid" class="mt-0.5 h-5 w-5 shrink-0 text-brand-green" aria-hidden="true" />
            <span>{{ item }}</span>
          </li>
        </ul>
        <p class="mt-5 text-sm text-brand-muted dark:text-brand-body-dark">
          {{ t.tester.privacyNote }}
          <NuxtLink :to="ROUTES.targetinPrivacy" class="text-brand-link underline underline-offset-4 dark:text-brand-link-dark">{{ t.tester.privacyLink }}</NuxtLink>.
        </p>
      </div>
      <ButtonLink :to="TESTER_PROGRAM.groupUrl" variant="outline">
        <Icon name="heroicons:chat-bubble-left-right-20-solid" class="mr-2 h-5 w-5" aria-hidden="true" />
        {{ t.tester.feedbackAction }}<span class="sr-only"> {{ t.tester.opensNewTab }}</span>
      </ButtonLink>
    </section>
  </div>
</template>

<style scoped>
/* Bilah progres = durasi SHOWCASE_INTERVAL_MS */
.showcase-bar { animation: showcase-progress 4s linear forwards; }
@keyframes showcase-progress { from { width: 0; } to { width: 100%; } }
</style>

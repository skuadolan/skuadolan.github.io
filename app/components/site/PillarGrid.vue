<script setup lang="ts">
const { t } = useSiteLocale()

const pillars = computed(() => [
  { key: 'it', name: 'IT', text: t.value.pillars.it, icon: 'heroicons:command-line-20-solid', card: 'bg-brand-it-tint dark:bg-brand-it-tint-dark', ink: 'text-brand-it-ink dark:text-brand-link-dark' },
  { key: 'game', name: 'Game', text: t.value.pillars.game, icon: 'heroicons:puzzle-piece-20-solid', card: 'bg-brand-game-tint dark:bg-brand-game-tint-dark', ink: 'text-brand-game-ink dark:text-brand-game-ink-dark' },
  { key: 'explorer', name: 'Explorer', text: t.value.pillars.explorer, icon: 'heroicons:map-20-solid', card: 'bg-brand-explorer-tint dark:bg-brand-explorer-tint-dark', ink: 'text-brand-explorer-ink dark:text-brand-explorer-ink-dark' }
])
</script>

<template>
  <ul class="grid gap-6 md:grid-cols-3" role="list">
    <li v-for="pillar in pillars" :key="pillar.key" class="rounded-3xl p-7" :class="pillar.card">
      <Icon :name="pillar.icon" class="h-9 w-9" :class="pillar.ink" aria-hidden="true" />
      <h3 class="mt-3 font-display text-[26px] font-bold" :class="pillar.ink">{{ pillar.name }}</h3>
      <p class="mt-2 text-base leading-relaxed text-brand-body dark:text-brand-body-dark">{{ pillar.text }}</p>
    </li>
  </ul>
</template>

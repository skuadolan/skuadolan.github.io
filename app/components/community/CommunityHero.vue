<script setup lang="ts">
import AppButton from '~/components/ui/AppButton.vue'
import { useCommunity } from '~/composables/useCommunity'
import type { CommunityDiscipline } from '~/types/community'

const emit = defineEmits<{
  openJoinModal: []
}>()

const { filters, setDisciplineFilter } = useCommunity()

const disciplines: Array<{ id: CommunityDiscipline | 'all'; label: string; icon: string }> = [
  { id: 'all', label: 'Semua Disiplin', icon: 'heroicons:squares-2x2-20-solid' },
  { id: 'tech', label: 'Tech & Web', icon: 'heroicons:command-line-20-solid' },
  { id: 'game_dev', label: 'Game Dev', icon: 'heroicons:puzzle-piece-20-solid' },
  { id: 'creative', label: 'Creative 3D', icon: 'heroicons:paint-brush-20-solid' }
]

const scrollToSection = (id: string) => {
  if (typeof document !== 'undefined') {
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' })
    }
  }
}
</script>

<template>
  <section class="text-center py-10 sm:py-16 space-y-6">
    <!-- Top Badge -->
    <div class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
      <Icon name="heroicons:sparkles-20-solid" class="w-4 h-4" />
      <span>Skuad Production • Multi-Discipline Creative Hub</span>
    </div>

    <!-- Main Headline -->
    <h1 class="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight text-slate-900 dark:text-white max-w-4xl mx-auto leading-tight sm:leading-tight">
      Satu Wadah Kolaborasi Untuk
      <span class="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 dark:from-blue-400 dark:via-indigo-400 dark:to-purple-400">
        Tech, Game Dev & Creative Media
      </span>
    </h1>

    <!-- Subtitle -->
    <p class="max-w-2xl mx-auto text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
      Eksplorasi kode open-source, bangun game indie imersif, dan ciptakan karya 3D sinematik bersama ratusan kreator dan pengembang berbakat Indonesia.
    </p>

    <!-- Call to Actions -->
    <div class="flex flex-wrap items-center justify-center gap-3 pt-2">
      <AppButton
        variant="primary"
        size="lg"
        class="shadow-lg shadow-primary/20"
        @click="emit('openJoinModal')"
      >
        <template #iconLeft>
          <Icon name="heroicons:user-plus-20-solid" class="w-5 h-5" />
        </template>
        Gabung Komunitas
      </AppButton>

      <AppButton
        variant="secondary"
        size="lg"
        @click="scrollToSection('showcase-section')"
      >
        <template #iconLeft>
          <Icon name="heroicons:rocket-launch-20-solid" class="w-5 h-5" />
        </template>
        Eksplorasi Karya
      </AppButton>
    </div>

    <!-- Quick Discipline Selector Pills -->
    <div class="pt-6">
      <p class="text-xs font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-3">
        Filter Fokus Ekosistem:
      </p>
      <div class="inline-flex flex-wrap items-center justify-center gap-2 p-1.5 bg-slate-100 dark:bg-slate-800/80 rounded-2xl border border-slate-200 dark:border-slate-700">
        <button
          v-for="d in disciplines"
          :key="d.id"
          type="button"
          :class="[
            'inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all duration-200',
            filters.discipline === d.id
              ? 'bg-white dark:bg-slate-900 text-primary shadow-xs'
              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
          ]"
          @click="setDisciplineFilter(d.id)"
        >
          <Icon :name="d.icon" class="w-4 h-4" />
          <span>{{ d.label }}</span>
        </button>
      </div>
    </div>
  </section>
</template>

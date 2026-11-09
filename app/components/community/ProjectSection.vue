<script setup lang="ts">
import { computed } from 'vue'
import ProjectCard from './ProjectCard.vue'
import AppInput from '~/components/ui/AppInput.vue'
import { useCommunity } from '~/composables/useCommunity'
import type { CommunityDiscipline } from '~/types/community'

const { filters, setDisciplineFilter, setSearchQuery, filteredProjects } = useCommunity()

const searchModel = computed({
  get: () => filters.value.searchQuery,
  set: (val: string) => setSearchQuery(val)
})

const tabs: Array<{ id: CommunityDiscipline | 'all'; label: string }> = [
  { id: 'all', label: 'Semua Karya' },
  { id: 'tech', label: 'Tech & Web' },
  { id: 'game_dev', label: 'Game Dev' },
  { id: 'creative', label: 'Creative Media' }
]
</script>

<template>
  <section id="showcase-section" class="py-10 space-y-6">
    <!-- Header -->
    <div class="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-5">
      <div>
        <div class="inline-flex items-center gap-1.5 text-xs font-semibold text-primary uppercase tracking-wider mb-1">
          <Icon name="heroicons:rocket-launch-20-solid" class="w-4 h-4" />
          <span>Hall of Fame & Showcase</span>
        </div>
        <h2 class="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
          Karya & Proyek Kolaboratif
        </h2>
        <p class="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
          Eksplorasi prototipe game, library open-source, dan portofolio 3D yang dilahirkan oleh anggota komunitas.
        </p>
      </div>

      <!-- Search Input -->
      <div class="w-full md:w-72">
        <AppInput
          v-model="searchModel"
          type="search"
          placeholder="Cari judul, tagar, tech..."
          size="sm"
        />
      </div>
    </div>

    <!-- Filter Pills -->
    <div class="flex flex-wrap items-center gap-2">
      <button
        v-for="t in tabs"
        :key="t.id"
        type="button"
        :class="[
          'px-3.5 py-1.5 rounded-xl text-xs font-semibold border transition-all duration-200',
          filters.discipline === t.id
            ? 'bg-primary text-white border-primary shadow-xs'
            : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-primary/40'
        ]"
        @click="setDisciplineFilter(t.id)"
      >
        {{ t.label }}
      </button>
    </div>

    <!-- Projects Grid -->
    <div v-if="filteredProjects.length > 0" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <ProjectCard
        v-for="p in filteredProjects"
        :key="p.id"
        :project="p"
      />
    </div>

    <!-- Empty State -->
    <div
      v-else
      class="text-center py-12 p-8 rounded-2xl border-2 border-dashed border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/30"
    >
      <div class="w-12 h-12 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-400 flex items-center justify-center mx-auto mb-3">
        <Icon name="heroicons:magnifying-glass-20-solid" class="w-6 h-6" />
      </div>
      <h3 class="text-sm font-bold text-slate-900 dark:text-white">
        Tidak ditemukan karya yang cocok
      </h3>
      <p class="text-xs text-slate-500 dark:text-slate-400 mt-1 max-w-sm mx-auto">
        Coba ubah kata kunci pencarian atau reset filter disiplin untuk melihat portofolio lainnya.
      </p>
    </div>
  </section>
</template>

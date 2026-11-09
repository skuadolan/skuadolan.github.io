<script setup lang="ts">
import ResourceCard from './ResourceCard.vue'
import { useCommunity } from '~/composables/useCommunity'
import type { ResourceCategory } from '~/types/community'

const { filters, setResourceCategoryFilter, filteredResources } = useCommunity()

const categories: Array<{ id: ResourceCategory | 'all'; label: string }> = [
  { id: 'all', label: 'Semua Materi' },
  { id: 'article', label: 'Artikel' },
  { id: 'tutorial', label: 'Tutorial' },
  { id: 'asset', label: 'Asset Pack' }
]
</script>

<template>
  <section id="resources-section" class="py-10 space-y-6">
    <!-- Header -->
    <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-5">
      <div>
        <div class="inline-flex items-center gap-1.5 text-xs font-semibold text-primary uppercase tracking-wider mb-1">
          <Icon name="heroicons:book-open-20-solid" class="w-4 h-4" />
          <span>Knowledge & Resource Hub</span>
        </div>
        <h2 class="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
          Materi Belajar & Aset Gratis
        </h2>
        <p class="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
          Akselerasi proses kreasi Anda dengan artikel arsitektur, panduan game dev, dan paket aset teruji.
        </p>
      </div>

      <!-- Category Filter Tabs -->
      <div class="flex flex-wrap gap-1.5">
        <button
          v-for="cat in categories"
          :key="cat.id"
          type="button"
          :class="[
            'px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all duration-200',
            filters.resourceCategory === cat.id
              ? 'bg-primary text-white border-primary shadow-xs'
              : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-primary/40'
          ]"
          @click="setResourceCategoryFilter(cat.id)"
        >
          {{ cat.label }}
        </button>
      </div>
    </div>

    <!-- Grid -->
    <div v-if="filteredResources.length > 0" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <ResourceCard
        v-for="res in filteredResources"
        :key="res.id"
        :resource="res"
      />
    </div>

    <!-- Empty State -->
    <div
      v-else
      class="text-center py-12 p-8 rounded-2xl border-2 border-dashed border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/30"
    >
      <div class="w-12 h-12 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-400 flex items-center justify-center mx-auto mb-3">
        <Icon name="heroicons:document-text-20-solid" class="w-6 h-6" />
      </div>
      <h3 class="text-sm font-bold text-slate-900 dark:text-white">
        Belum ada materi pada kategori ini
      </h3>
      <p class="text-xs text-slate-500 dark:text-slate-400 mt-1 max-w-sm mx-auto">
        Materi baru sedang dalam proses penulisan oleh squad. Kunjungi kembali dalam beberapa hari ke depan.
      </p>
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import EventCard from './EventCard.vue'
import { useCommunity } from '~/composables/useCommunity'

const { filters, setEventStatusFilter, upcomingEvents, pastEvents } = useCommunity()

const activeTab = computed({
  get: () => (filters.value.eventStatus === 'completed' ? 'past' : 'upcoming'),
  set: (val: 'upcoming' | 'past') => {
    setEventStatusFilter(val === 'past' ? 'completed' : 'upcoming')
  }
})

const displayedEvents = computed(() => {
  return activeTab.value === 'upcoming' ? upcomingEvents.value : pastEvents.value
})
</script>

<template>
  <section id="events-section" class="py-10 space-y-6">
    <!-- Header with Title and Tabs -->
    <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-5">
      <div>
        <div class="inline-flex items-center gap-1.5 text-xs font-semibold text-primary uppercase tracking-wider mb-1">
          <Icon name="heroicons:calendar-days-20-solid" class="w-4 h-4" />
          <span>Agenda & Pertemuan</span>
        </div>
        <h2 class="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
          Events, Meetups & Game Jams
        </h2>
        <p class="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
          Tingkatkan kemampuan melalui workshop teknis, bedah karya 3D, dan kompetisi berkala.
        </p>
      </div>

      <!-- Tab Switcher -->
      <div class="inline-flex p-1 bg-slate-100 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700/80 self-start sm:self-auto">
        <button
          type="button"
          :class="[
            'px-4 py-1.5 rounded-lg text-xs font-bold transition-all duration-200',
            activeTab === 'upcoming'
              ? 'bg-white dark:bg-slate-900 text-primary shadow-xs'
              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
          ]"
          @click="activeTab = 'upcoming'"
        >
          Jadwal Mendatang ({{ upcomingEvents.length }})
        </button>
        <button
          type="button"
          :class="[
            'px-4 py-1.5 rounded-lg text-xs font-bold transition-all duration-200',
            activeTab === 'past'
              ? 'bg-white dark:bg-slate-900 text-primary shadow-xs'
              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
          ]"
          @click="activeTab = 'past'"
        >
          Dokumentasi & Rekaman ({{ pastEvents.length }})
        </button>
      </div>
    </div>

    <!-- Events Grid -->
    <div v-if="displayedEvents.length > 0" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <EventCard
        v-for="evt in displayedEvents"
        :key="evt.id"
        :event="evt"
      />
    </div>

    <!-- Empty State -->
    <div
      v-else
      class="text-center py-12 p-8 rounded-2xl border-2 border-dashed border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/30"
    >
      <div class="w-12 h-12 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-400 flex items-center justify-center mx-auto mb-3">
        <Icon name="heroicons:calendar-days-20-solid" class="w-6 h-6" />
      </div>
      <h3 class="text-sm font-bold text-slate-900 dark:text-white">
        Belum ada event pada kategori ini
      </h3>
      <p class="text-xs text-slate-500 dark:text-slate-400 mt-1 max-w-sm mx-auto">
        Jadwal event baru sedang dipersiapkan oleh tim kurator. Pantau terus kanal Discord kami untuk informasi terbaru.
      </p>
    </div>
  </section>
</template>

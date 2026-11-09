<script setup lang="ts">
import SquadCard from './SquadCard.vue'
import { useCommunity } from '~/composables/useCommunity'

const { coreSquadMembers } = useCommunity()
</script>

<template>
  <section id="squad-section" class="py-10 space-y-6">
    <!-- Header -->
    <div class="text-center max-w-2xl mx-auto space-y-2">
      <div class="inline-flex items-center gap-1.5 text-xs font-semibold text-primary uppercase tracking-wider">
        <Icon name="heroicons:user-group-20-solid" class="w-4 h-4" />
        <span>Core Squad & Curators</span>
      </div>
      <h2 class="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
        Digerakkan Oleh Para Praktisi
      </h2>
      <p class="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
        Kenali tim inisiator yang menjaga ritme workshop, memoderasi ruang kolaborasi, dan mengkurasi materi belajar.
      </p>
    </div>

    <!-- Squad Grid -->
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pt-4">
      <SquadCard
        v-for="member in coreSquadMembers"
        :key="member.id"
        :member="member"
      />
    </div>
  </section>
</template>

<script setup lang="ts">
definePageMeta({ layout: 'trial' })
import CommunityHero from '~/components/community/CommunityHero.vue'
import CommunityStats from '~/components/community/CommunityStats.vue'
import EventSection from '~/components/community/EventSection.vue'
import ProjectSection from '~/components/community/ProjectSection.vue'
import SquadSection from '~/components/community/SquadSection.vue'
import ResourceSection from '~/components/community/ResourceSection.vue'
import FaqSection from '~/components/community/FaqSection.vue'
import JoinModal from '~/components/community/JoinModal.vue'
import AppButton from '~/components/ui/AppButton.vue'
import { useCommunity } from '~/composables/useCommunity'

useSeoMeta({
  title: 'Skuad Production | Komunitas Multi-Disiplin Tech, Game Dev & Creative Media',
  description: 'Wadah kolaborasi terbuka bagi developer, pembuat game, dan kreator 3D di Indonesia. Ikuti workshop, eksplorasi karya kolaborasi, dan bangun proyek bersama.',
  ogTitle: 'Skuad Production | Komunitas Multi-Disiplin Tech, Game Dev & Creative Media',
  ogDescription: 'Wadah kolaborasi terbuka bagi developer, pembuat game, dan kreator 3D di Indonesia.',
  ogType: 'website',
  twitterCard: 'summary_large_image'
})

const { fetchCommunityData, state } = useCommunity()
const isJoinModalOpen = ref(false)

// Fetch data on client mount with caching
onMounted(() => {
  fetchCommunityData()
})
</script>

<template>
  <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-16">
    <!-- Hero Section -->
    <CommunityHero @open-join-modal="isJoinModalOpen = true" />

    <!-- Live Community Stats -->
    <CommunityStats />

    <!-- Events & Meetups Hub -->
    <EventSection />

    <!-- Showcase & Hall of Fame -->
    <ProjectSection />

    <!-- Core Squad Team & Curators -->
    <SquadSection />

    <!-- Resources & Articles Hub -->
    <ResourceSection />

    <!-- Interactive FAQ Section -->
    <FaqSection />

    <!-- Bottom Community Banner CTA -->
    <section class="rounded-3xl bg-gradient-to-br from-primary via-indigo-600 to-purple-700 p-8 sm:p-12 text-white text-center relative overflow-hidden shadow-xl">
      <div class="relative z-10 max-w-2xl mx-auto space-y-4">
        <h2 class="text-2xl sm:text-4xl font-extrabold tracking-tight">
          Siap Berkolaborasi & Merilis Karya Bersama?
        </h2>
        <p class="text-xs sm:text-sm text-blue-100 leading-relaxed">
          Pintu komunitas Skuad Production terbuka bagi siapa pun yang memiliki semangat berkreasi. Mari bangun ekosistem kreatif digital Indonesia yang inklusif dan produktif.
        </p>
        <div class="pt-2 flex flex-wrap items-center justify-center gap-3">
          <AppButton
            variant="secondary"
            size="lg"
            class="text-slate-900 bg-white hover:bg-slate-100 font-bold"
            @click="isJoinModalOpen = true"
          >
            <template #iconLeft>
              <Icon name="heroicons:user-plus-20-solid" class="w-5 h-5 text-primary" />
            </template>
            Gabung Sekarang (Gratis)
          </AppButton>
        </div>
      </div>

      <!-- Subtle background decoration circles -->
      <div class="absolute -top-12 -right-12 w-48 h-48 rounded-full bg-white/10 blur-2xl" />
      <div class="absolute -bottom-12 -left-12 w-48 h-48 rounded-full bg-black/10 blur-2xl" />
    </section>

    <!-- Developer & Showcase Quick Navigation -->
    <section class="border-t border-slate-200 dark:border-slate-800 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 dark:text-slate-400">
      <div class="flex items-center gap-2">
        <span class="inline-block w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
        <span>Skuad Production Web Engine • Nuxt 4 SSG Active</span>
      </div>

      <div class="flex items-center gap-4">
        <NuxtLink to="/trial/library" class="hover:text-primary transition-colors flex items-center gap-1 font-semibold">
          <Icon name="heroicons:sparkles-20-solid" class="w-4 h-4 text-primary" />
          <span>Showcase Primitif UI</span>
        </NuxtLink>
        <NuxtLink to="/trial/admin" class="hover:text-primary transition-colors flex items-center gap-1 font-semibold">
          <Icon name="heroicons:computer-desktop-20-solid" class="w-4 h-4 text-info" />
          <span>Admin SPA</span>
        </NuxtLink>
      </div>
    </section>

    <!-- Join Community Modal -->
    <JoinModal v-model="isJoinModalOpen" />
  </div>
</template>

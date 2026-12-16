<script setup lang="ts">
definePageMeta({ layout: 'trial' })
import ShowcaseSwiperSection from '~/components/showcase/SwiperSection.vue'
import ShowcaseTailwindSection from '~/components/showcase/TailwindSection.vue'
import ShowcaseHeadlessSection from '~/components/showcase/HeadlessSection.vue'
import ShowcaseVueUseSection from '~/components/showcase/VueUseSection.vue'
import ShowcasePiniaSection from '~/components/showcase/PiniaSection.vue'
import ShowcasePluginsSection from '~/components/showcase/PluginsSection.vue'
import ShowcaseZodSection from '~/components/showcase/ZodSection.vue'
import ShowcaseAxiosSection from '~/components/showcase/AxiosSection.vue'

useSeoMeta({
  title: 'Showcase Library | Nuxt Frontend Template',
  description: 'Showcase package dan fitur pada template Nuxt 4: Tailwind CSS, Pinia, VueUse, Headless UI, dan lainnya.',
  ogTitle: 'Showcase Library | Nuxt Frontend Template',
  ogDescription: 'Jelajahi arsitektur modular dan komponen yang terintegrasi pada template Nuxt 4.',
  ogType: 'website',
  twitterCard: 'summary'
})
</script>

<template>
  <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
    <!-- Header Showcase -->
    <header class="text-center space-y-3">
      <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
        <Icon name="heroicons:sparkles-20-solid" class="w-4 h-4 text-warning" />
        Halaman Rute /about (Modular Architecture)
      </div>
      <h1 class="text-3xl sm:text-4xl font-extrabold tracking-tight">
        Showcase Seluruh Library & Package
      </h1>
      <p class="max-w-2xl mx-auto text-sm sm:text-base text-slate-600 dark:text-slate-400">
        Seluruh fitur di bawah telah didekomposisi ke dalam subkomponen modular di <code>app/components/showcase/</code> sesuai standar SDLC.
      </p>
    </header>

    <!-- 1. Swiper Carousel -->
    <ShowcaseSwiperSection />

    <!-- 2. Tailwind CSS & Bootstrap Color Palette -->
    <ShowcaseTailwindSection />

    <!-- 3. Headless UI Interactive Components -->
    <ShowcaseHeadlessSection />

    <!-- 4. VueUse Utilities & Nuxt Icon (SSR Safe) -->
    <ShowcaseVueUseSection />

    <!-- 5. Pinia State Management -->
    <ShowcasePiniaSection />

    <!-- 6. SweetAlert2 & Day.js -->
    <ShowcasePluginsSection />

    <!-- 7. Zod Form Validation -->
    <ShowcaseZodSection />

    <!-- 8. Axios HTTP Client -->
    <ShowcaseAxiosSection />
  </div>
</template>

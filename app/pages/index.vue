<script setup lang="ts">
import ButtonLink from '~/components/site/ButtonLink.vue'
import PillarGrid from '~/components/site/PillarGrid.vue'
import ProductCards from '~/components/site/ProductCards.vue'
import { DISCORD_URL, ROUTES } from '~/utils/site'

const { t } = useSiteLocale()

useSeoMeta({
  title: () => t.value.home.seoTitle,
  description: () => t.value.home.seoDescription,
  ogTitle: () => t.value.home.seoTitle,
  ogDescription: () => t.value.home.seoDescription,
  ogType: 'website'
})
</script>

<template>
  <div>
    <section class="mx-auto grid max-w-[1120px] items-center gap-10 px-6 pb-16 pt-10 md:grid-cols-[1.2fr_1fr] md:pt-16">
      <div>
        <p class="font-display text-lg font-bold text-brand-game-ink dark:text-brand-game-ink-dark">Sekumpulan Arek Dolan</p>
        <h1 class="mt-3 font-display text-[44px] font-bold leading-[1.05] text-brand-navy dark:text-brand-cream-text md:text-[64px]">
          {{ t.home.title }}
        </h1>
        <p class="mt-5 max-w-[34rem] text-lg leading-relaxed">{{ t.home.lead }}</p>
        <div class="mt-8 flex flex-wrap gap-3">
          <ButtonLink :to="ROUTES.products" variant="orange">{{ t.home.seeProducts }}</ButtonLink>
          <ButtonLink :to="DISCORD_URL" variant="outline">{{ t.common.joinDiscord }}</ButtonLink>
        </div>
      </div>
      <div class="flex justify-center">
        <div class="w-full max-w-[420px] rounded-[40px] bg-brand-yellow-tint p-10 dark:bg-brand-cream">
          <img src="/logo-mark.svg" alt="" width="340" height="216" class="h-auto w-full rotate-[10deg]">
        </div>
      </div>
    </section>

    <section class="bg-white py-16 dark:bg-brand-night-card" aria-labelledby="pillars-title">
      <div class="mx-auto max-w-[1120px] px-6">
        <h2 id="pillars-title" class="font-display text-[34px] font-bold text-brand-navy dark:text-brand-cream-text">{{ t.pillars.title }}</h2>
        <p class="mb-8 mt-2 text-lg">{{ t.pillars.lead }}</p>
        <PillarGrid />
      </div>
    </section>

    <section class="mx-auto max-w-[1120px] px-6 py-16" aria-labelledby="products-title">
      <div class="mb-8 flex flex-wrap items-end justify-between gap-3">
        <h2 id="products-title" class="font-display text-[34px] font-bold text-brand-navy dark:text-brand-cream-text">{{ t.home.productsTitle }}</h2>
        <NuxtLink :to="ROUTES.products" class="inline-flex min-h-11 items-center font-semibold text-brand-link underline underline-offset-4 dark:text-brand-link-dark">
          {{ t.home.allProducts }}
        </NuxtLink>
      </div>
      <ProductCards />
      <p class="mt-10">
        <NuxtLink :to="ROUTES.about" class="inline-flex min-h-11 items-center font-semibold text-brand-link underline underline-offset-4 dark:text-brand-link-dark">
          {{ t.home.aboutMore }} →
        </NuxtLink>
      </p>
    </section>
  </div>
</template>

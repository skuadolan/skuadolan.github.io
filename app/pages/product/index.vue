<script setup lang="ts">
import ProductCards from '~/components/site/ProductCards.vue'

const { t } = useSiteLocale()

useSeoMeta({
  title: () => t.value.productsPage.seoTitle,
  description: () => t.value.productsPage.seoDescription,
  ogTitle: () => t.value.productsPage.seoTitle,
  ogType: 'website'
})
</script>

<template>
  <div class="mx-auto max-w-[1120px] px-6 pb-20 pt-10">
    <p class="font-display text-lg font-bold text-brand-game-ink dark:text-brand-game-ink-dark">{{ t.productsPage.label }}</p>
    <h1 class="mt-2 font-display text-[44px] font-bold leading-tight text-brand-navy dark:text-brand-cream-text">{{ t.productsPage.title }}</h1>
    <p class="mb-10 mt-3 max-w-[40rem] text-lg leading-relaxed">{{ t.productsPage.lead }}</p>
    <ProductCards />
  </div>
</template>

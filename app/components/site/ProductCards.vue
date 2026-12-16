<script setup lang="ts">
import { ROUTES } from '~/utils/site'

const { t } = useSiteLocale()
const link = 'inline-flex min-h-11 items-center font-semibold text-brand-link underline underline-offset-4 dark:text-brand-link-dark'
</script>

<template>
  <ul class="grid gap-6 md:grid-cols-2" role="list">
    <li class="flex flex-col rounded-3xl border border-[#EADFCF] bg-white p-7 dark:border-brand-night-line dark:bg-brand-night-card">
      <div class="flex items-center gap-4">
        <img src="/products/targetin/icon.svg" :alt="t.targetin.iconAlt" width="64" height="64" class="h-16 w-16 rounded-2xl">
        <div>
          <h3 class="font-display text-2xl font-bold text-brand-navy dark:text-brand-cream-text">TargetIn</h3>
          <p class="text-sm text-brand-muted dark:text-brand-body-dark">{{ t.targetin.categories }}</p>
        </div>
      </div>
      <p class="mt-4 flex-1 text-base leading-relaxed">{{ t.targetin.summary }}</p>
      <p class="mt-4">
        <span class="inline-flex rounded-full bg-brand-yellow-tint px-3 py-1 text-sm font-semibold text-brand-yellow-ink dark:bg-brand-yellow-tint-dark dark:text-brand-yellow">{{ t.targetin.status }}</span>
      </p>
      <div class="mt-4 flex flex-wrap gap-x-5">
        <NuxtLink :to="ROUTES.targetin" :class="link">{{ t.product.seeDetail }}</NuxtLink>
        <NuxtLink :to="ROUTES.targetinPrivacy" :class="link">{{ t.product.privacy }}</NuxtLink>
        <NuxtLink :to="ROUTES.targetinDeleteAccount" :class="link">{{ t.product.deleteAccount }}</NuxtLink>
      </div>
    </li>
    <li class="flex flex-col justify-center rounded-3xl border-2 border-dashed border-[#D9CBB5] p-7 dark:border-brand-night-line">
      <h3 class="font-display text-2xl font-bold text-brand-navy dark:text-brand-cream-text">{{ t.product.nextTitle }}</h3>
      <p class="mt-2 text-base leading-relaxed">{{ t.product.nextText }}</p>
    </li>
  </ul>
</template>

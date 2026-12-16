<script setup lang="ts">
import type { NuxtError } from 'nuxt/app'
import { ROUTES } from '~/utils/site'

const props = defineProps<{
  error: NuxtError
}>()

const { locale, t } = useSiteLocale()
useHead({ htmlAttrs: { lang: locale } })

const isNotFound = computed(() => props.error.statusCode === 404)
const title = computed(() => isNotFound.value ? t.value.error.notFoundTitle : t.value.error.serverTitle)
const text = computed(() => isNotFound.value ? t.value.error.notFoundText : t.value.error.serverText)
useSeoMeta({ title: () => `${props.error.statusCode || 500} · SKUAD Production`, robots: 'noindex' })

const handleError = () => clearError({ redirect: ROUTES.home })
</script>

<template>
  <main class="flex min-h-screen items-center justify-center bg-brand-cream p-6 font-body text-brand-body dark:bg-brand-night dark:text-brand-body-dark">
    <div class="w-full max-w-md text-center">
      <div class="mx-auto w-56 rounded-[32px] bg-brand-yellow-tint p-8 dark:bg-brand-cream">
        <img src="/logo-mark.svg" alt="" width="160" height="102" class="h-auto w-full rotate-[10deg]">
      </div>
      <p class="mt-8 font-display text-lg font-bold text-brand-game-ink dark:text-brand-game-ink-dark">{{ props.error.statusCode || 500 }}</p>
      <h1 class="mt-1 font-display text-[36px] font-bold leading-tight text-brand-navy dark:text-brand-cream-text">{{ title }}</h1>
      <p class="mt-3 text-base leading-relaxed">{{ text }}</p>
      <button
        type="button"
        class="mt-8 inline-flex h-[52px] items-center justify-center rounded-full bg-brand-orange px-6 text-[15px] font-bold text-brand-navy transition hover:brightness-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-orange"
        @click="handleError"
      >
        {{ t.error.backHome }}
      </button>
    </div>
  </main>
</template>

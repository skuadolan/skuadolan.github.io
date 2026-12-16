<script setup lang="ts">
import Breadcrumb from '~/components/site/Breadcrumb.vue'
import { ROUTES } from '~/utils/site'

const props = defineProps<{
  title: string
  breadcrumb: string
  intro: string
  governing: string
}>()
const { t } = useSiteLocale()
</script>

<template>
  <div class="mx-auto max-w-[860px] px-6 pb-20 pt-6">
    <Breadcrumb
      :items="[
        { label: t.header.products, to: ROUTES.products },
        { label: 'TargetIn', to: ROUTES.targetin },
        { label: props.breadcrumb }
      ]"
    />
    <h1 class="mt-4 font-display text-[36px] font-bold leading-tight text-brand-navy dark:text-brand-cream-text md:text-[44px]">{{ props.title }}</h1>
    <p class="mt-3 text-base">{{ props.intro }}</p>
    <p role="note" class="mt-4 rounded-2xl bg-brand-yellow-tint px-5 py-3 text-[15px] text-brand-navy dark:bg-brand-yellow-tint-dark dark:text-brand-cream-text">
      {{ props.governing }}
    </p>
    <div class="mt-8 space-y-6">
      <slot />
    </div>
  </div>
</template>

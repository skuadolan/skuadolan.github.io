<script setup lang="ts">
import { ROUTES } from '~/utils/site'

export interface Crumb {
  label: string
  to?: string
}

const props = defineProps<{ items: Crumb[] }>()
const { t } = useSiteLocale()
const crumbs = computed<Crumb[]>(() => [{ label: t.value.common.home, to: ROUTES.home }, ...props.items])
</script>

<template>
  <nav :aria-label="t.common.breadcrumb" class="text-[15px]">
    <ol class="flex flex-wrap items-center gap-x-2">
      <li v-for="(crumb, index) in crumbs" :key="crumb.label" class="flex items-center gap-x-2">
        <span v-if="index > 0" aria-hidden="true" class="text-brand-muted dark:text-brand-body-dark">/</span>
        <NuxtLink
          v-if="crumb.to"
          :to="crumb.to"
          class="inline-flex min-h-11 items-center text-brand-link underline underline-offset-4 dark:text-brand-link-dark"
        >
          {{ crumb.label }}
        </NuxtLink>
        <span v-else aria-current="page" class="font-semibold text-brand-navy dark:text-brand-cream-text">{{ crumb.label }}</span>
      </li>
    </ol>
  </nav>
</template>

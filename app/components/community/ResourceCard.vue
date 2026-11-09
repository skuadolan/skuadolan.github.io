<script setup lang="ts">
import AppCard from '~/components/ui/AppCard.vue'
import type { CommunityResource } from '~/types/community'

interface Props {
  resource: CommunityResource
}

const props = defineProps<Props>()

const categoryLabels: Record<string, { label: string; class: string }> = {
  article: {
    label: 'Artikel',
    class: 'bg-blue-50 text-blue-700 dark:bg-blue-950/40 dark:text-blue-400'
  },
  tutorial: {
    label: 'Tutorial',
    class: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-400'
  },
  asset: {
    label: 'Asset Pack',
    class: 'bg-purple-50 text-purple-700 dark:bg-purple-950/40 dark:text-purple-400'
  },
  boilerplate: {
    label: 'Boilerplate',
    class: 'bg-amber-50 text-amber-700 dark:bg-amber-950/40 dark:text-amber-400'
  }
}
</script>

<template>
  <AppCard variant="default" :padded="true" hoverable class="flex flex-col justify-between h-full group">
    <div class="space-y-3">
      <!-- Top badges -->
      <div class="flex items-center justify-between text-xs">
        <span
          :class="[
            'text-[10px] font-bold px-2.5 py-0.5 rounded-full',
            categoryLabels[props.resource.category]?.class ?? 'bg-blue-50 text-blue-700'
          ]"
        >
          {{ categoryLabels[props.resource.category]?.label ?? props.resource.category }}
        </span>
        <span class="flex items-center gap-1 text-[11px] text-slate-400">
          <Icon name="heroicons:clock-20-solid" class="w-3.5 h-3.5" />
          {{ props.resource.readTimeMinutes }} mnt baca
        </span>
      </div>

      <!-- Title -->
      <h3 class="text-base font-bold text-slate-900 dark:text-white group-hover:text-primary transition-colors line-clamp-2">
        {{ props.resource.title }}
      </h3>

      <!-- Excerpt -->
      <p class="text-xs text-slate-600 dark:text-slate-300 leading-relaxed line-clamp-3">
        {{ props.resource.excerpt }}
      </p>

      <!-- Tags -->
      <div class="flex flex-wrap gap-1.5 pt-1">
        <span
          v-for="t in props.resource.tags"
          :key="t"
          class="text-[10px] font-medium px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400"
        >
          #{{ t }}
        </span>
      </div>
    </div>

    <!-- Footer: Author & Link -->
    <div class="pt-4 mt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs">
      <span class="font-medium text-slate-500 dark:text-slate-400">
        Oleh {{ props.resource.author }}
      </span>

      <a
        v-if="props.resource.contentUrl"
        :href="props.resource.contentUrl"
        target="_blank"
        rel="noopener noreferrer"
        class="inline-flex items-center gap-1 font-bold text-primary group-hover:underline"
      >
        <span>Baca Materi</span>
        <Icon name="heroicons:arrow-up-right-20-solid" class="w-3.5 h-3.5" />
      </a>
    </div>
  </AppCard>
</template>

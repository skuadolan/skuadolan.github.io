<script setup lang="ts">
import AppCard from '~/components/ui/AppCard.vue'
import { useCommunity } from '~/composables/useCommunity'

const { sortedMetrics } = useCommunity()

const metricIcons: Record<string, string> = {
  total_members: 'heroicons:user-group-20-solid',
  projects_shipped: 'heroicons:rocket-launch-20-solid',
  events_held: 'heroicons:calendar-days-20-solid',
  active_contributors: 'heroicons:sparkles-20-solid'
}
</script>

<template>
  <section class="py-4">
    <div class="grid grid-cols-2 lg:grid-cols-4 gap-4">
      <AppCard
        v-for="item in sortedMetrics"
        :key="item.key"
        variant="default"
        class="text-center p-4 sm:p-6"
      >
        <div class="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-primary/10 text-primary mb-3">
          <Icon :name="metricIcons[item.key] || 'heroicons:chart-bar-20-solid'" class="w-5 h-5" />
        </div>
        <div class="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
          <span>{{ item.prefix }}</span>
          <span>{{ item.value.toLocaleString('id-ID') }}</span>
          <span>{{ item.suffix }}</span>
        </div>
        <p class="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1 font-medium">
          {{ item.label }}
        </p>
      </AppCard>
    </div>
  </section>
</template>

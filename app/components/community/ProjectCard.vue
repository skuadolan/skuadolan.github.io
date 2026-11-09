<script setup lang="ts">
import AppButton from '~/components/ui/AppButton.vue'
import AppCard from '~/components/ui/AppCard.vue'
import type { CommunityProject } from '~/types/community'

interface Props {
  project: CommunityProject
}

const props = defineProps<Props>()

const disciplineBadgeStyle: Record<string, { label: string; class: string }> = {
  tech: {
    label: 'Tech / Web',
    class: 'bg-blue-50 text-blue-700 dark:bg-blue-950/40 dark:text-blue-400 border-blue-200 dark:border-blue-800'
  },
  game_dev: {
    label: 'Game Dev',
    class: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-400 border-emerald-200 dark:border-emerald-800'
  },
  creative: {
    label: 'Creative 3D',
    class: 'bg-purple-50 text-purple-700 dark:bg-purple-950/40 dark:text-purple-400 border-purple-200 dark:border-purple-800'
  }
}
</script>

<template>
  <AppCard variant="default" :padded="false" hoverable class="overflow-hidden flex flex-col h-full group">
    <!-- Thumbnail with Badges -->
    <div class="relative w-full aspect-video bg-slate-100 dark:bg-slate-800 overflow-hidden">
      <img
        v-if="props.project.thumbnailUrl"
        :src="props.project.thumbnailUrl"
        :alt="props.project.title"
        class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        loading="lazy"
      >
      <div v-else class="w-full h-full flex items-center justify-center text-slate-400">
        <Icon name="heroicons:cube-20-solid" class="w-12 h-12" />
      </div>

      <!-- Overlay Badges -->
      <div class="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
        <span
          :class="[
            'text-[11px] font-bold px-2.5 py-1 rounded-full border shadow-xs backdrop-blur-xs',
            disciplineBadgeStyle[props.project.discipline]?.class ?? 'bg-blue-50 text-blue-700 border-blue-200'
          ]"
        >
          {{ disciplineBadgeStyle[props.project.discipline]?.label ?? props.project.discipline }}
        </span>

        <span
          v-if="props.project.featured"
          class="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-400 text-amber-950 shadow-xs flex items-center gap-1"
        >
          <Icon name="heroicons:star-20-solid" class="w-3 h-3" />
          Featured
        </span>
      </div>
    </div>

    <!-- Body Content -->
    <div class="p-5 flex-1 flex flex-col justify-between space-y-4">
      <div class="space-y-2">
        <h3 class="text-base font-bold text-slate-900 dark:text-white group-hover:text-primary transition-colors line-clamp-1">
          {{ props.project.title }}
        </h3>
        <p class="text-xs font-medium text-slate-500 dark:text-slate-400 line-clamp-2">
          {{ props.project.tagline }}
        </p>

        <!-- Tech Tags -->
        <div class="flex flex-wrap gap-1.5 pt-1">
          <span
            v-for="t in props.project.tags"
            :key="t"
            class="text-[10px] font-semibold px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300"
          >
            #{{ t }}
          </span>
        </div>
      </div>

      <!-- Footer: Contributors & Action Buttons -->
      <div class="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-3">
        <!-- Contributors preview -->
        <div class="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
          <Icon name="heroicons:user-group-20-solid" class="w-4 h-4 text-slate-400" />
          <span class="truncate max-w-[120px]">
            {{ props.project.contributors.map(c => c.name).join(', ') || 'Skuad Member' }}
          </span>
        </div>

        <!-- Links -->
        <div class="flex items-center gap-2">
          <a
            v-if="props.project.repoUrl"
            :href="props.project.repoUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="p-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:text-primary hover:border-primary/50 transition-colors"
            title="Lihat Source Code"
          >
            <Icon name="heroicons:code-bracket-20-solid" class="w-4 h-4" />
          </a>

          <a
            v-if="props.project.demoUrl"
            :href="props.project.demoUrl"
            target="_blank"
            rel="noopener noreferrer"
          >
            <AppButton variant="primary" size="sm">
              <template #iconRight>
                <Icon name="heroicons:arrow-up-right-20-solid" class="w-3.5 h-3.5" />
              </template>
              Demo / Preview
            </AppButton>
          </a>
        </div>
      </div>
    </div>
  </AppCard>
</template>

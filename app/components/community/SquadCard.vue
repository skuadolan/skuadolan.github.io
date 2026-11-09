<script setup lang="ts">
import AppCard from '~/components/ui/AppCard.vue'
import type { SquadMember } from '~/types/community'

interface Props {
  member: SquadMember
}

const props = defineProps<Props>()

const disciplineBadges: Record<string, { label: string; class: string }> = {
  tech: {
    label: 'Tech Lead',
    class: 'bg-blue-50 text-blue-700 dark:bg-blue-950/40 dark:text-blue-400 border-blue-200 dark:border-blue-800'
  },
  game_dev: {
    label: 'Game Dev',
    class: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-400 border-emerald-200 dark:border-emerald-800'
  },
  creative: {
    label: 'Creative Director',
    class: 'bg-purple-50 text-purple-700 dark:bg-purple-950/40 dark:text-purple-400 border-purple-200 dark:border-purple-800'
  }
}
</script>

<template>
  <AppCard variant="default" class="text-center p-6 flex flex-col justify-between h-full group hover:border-primary/40 transition-all duration-200">
    <div class="space-y-4">
      <!-- Avatar with Ring -->
      <div class="relative w-20 h-20 mx-auto">
        <img
          :src="props.member.avatarUrl"
          :alt="props.member.name"
          class="w-full h-full rounded-full object-cover ring-4 ring-slate-100 dark:ring-slate-700 group-hover:ring-primary/30 transition-all duration-200"
          loading="lazy"
        >
      </div>

      <!-- Info -->
      <div class="space-y-1">
        <h3 class="text-base font-bold text-slate-900 dark:text-white group-hover:text-primary transition-colors">
          {{ props.member.name }}
        </h3>
        <p class="text-xs font-semibold text-slate-500 dark:text-slate-400">
          {{ props.member.role }}
        </p>
        <div class="pt-1">
          <span
            :class="[
              'text-[10px] font-bold px-2.5 py-0.5 rounded-full border',
              disciplineBadges[props.member.discipline]?.class ?? 'bg-blue-50 text-blue-700 border-blue-200'
            ]"
          >
            {{ disciplineBadges[props.member.discipline]?.label ?? props.member.discipline }}
          </span>
        </div>
      </div>

      <!-- Bio -->
      <p class="text-xs text-slate-600 dark:text-slate-300 leading-relaxed line-clamp-3">
        {{ props.member.bio }}
      </p>
    </div>

    <!-- Social Links -->
    <div class="pt-4 mt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-center gap-2">
      <a
        v-if="props.member.socialLinks.github"
        :href="props.member.socialLinks.github"
        target="_blank"
        rel="noopener noreferrer"
        class="p-2 rounded-lg text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-700/60 transition-colors"
        aria-label="GitHub Profile"
      >
        <Icon name="heroicons:code-bracket-20-solid" class="w-4 h-4" />
      </a>

      <a
        v-if="props.member.socialLinks.linkedin"
        :href="props.member.socialLinks.linkedin"
        target="_blank"
        rel="noopener noreferrer"
        class="p-2 rounded-lg text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-slate-100 dark:hover:bg-slate-700/60 transition-colors"
        aria-label="LinkedIn Profile"
      >
        <Icon name="heroicons:briefcase-20-solid" class="w-4 h-4" />
      </a>

      <a
        v-if="props.member.socialLinks.artstation || props.member.socialLinks.itchio"
        :href="props.member.socialLinks.artstation || props.member.socialLinks.itchio"
        target="_blank"
        rel="noopener noreferrer"
        class="p-2 rounded-lg text-slate-400 hover:text-purple-600 dark:hover:text-purple-400 hover:bg-slate-100 dark:hover:bg-slate-700/60 transition-colors"
        aria-label="Portfolio Portfolio"
      >
        <Icon name="heroicons:paint-brush-20-solid" class="w-4 h-4" />
      </a>

      <a
        v-if="props.member.socialLinks.website"
        :href="props.member.socialLinks.website"
        target="_blank"
        rel="noopener noreferrer"
        class="p-2 rounded-lg text-slate-400 hover:text-emerald-600 dark:hover:text-emerald-400 hover:bg-slate-100 dark:hover:bg-slate-700/60 transition-colors"
        aria-label="Personal Website"
      >
        <Icon name="heroicons:globe-alt-20-solid" class="w-4 h-4" />
      </a>
    </div>
  </AppCard>
</template>

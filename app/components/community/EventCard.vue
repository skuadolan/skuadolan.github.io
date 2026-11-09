<script setup lang="ts">
import { computed } from 'vue'
import AppButton from '~/components/ui/AppButton.vue'
import AppCard from '~/components/ui/AppCard.vue'
import type { CommunityEvent } from '~/types/community'

interface Props {
  event: CommunityEvent
}

const props = defineProps<Props>()

let dayjsInstance: any = null
try {
  if (typeof useNuxtApp === 'function') {
    const nuxtApp = useNuxtApp()
    dayjsInstance = nuxtApp?.$dayjs
  }
} catch {
  dayjsInstance = null
}

const formattedDate = computed(() => {
  if (!dayjsInstance) return props.event.eventDate
  return dayjsInstance(props.event.eventDate).format('dddd, DD MMMM YYYY • HH:mm [WIB]')
})

const statusBadgeConfig: Record<string, { label: string; class: string }> = {
  registration_open: {
    label: 'Buka Pendaftaran',
    class: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-400 border-emerald-200 dark:border-emerald-800'
  },
  upcoming: {
    label: 'Segera Hadir',
    class: 'bg-amber-50 text-amber-700 dark:bg-amber-950/40 dark:text-amber-400 border-amber-200 dark:border-amber-800'
  },
  ongoing: {
    label: 'Sedang Berlangsung',
    class: 'bg-blue-50 text-blue-700 dark:bg-blue-950/40 dark:text-blue-400 border-blue-200 dark:border-blue-800 animate-pulse'
  },
  completed: {
    label: 'Selesai',
    class: 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300 border-slate-200 dark:border-slate-700'
  },
  cancelled: {
    label: 'Dibatalkan',
    class: 'bg-red-50 text-red-700 dark:bg-red-950/40 dark:text-red-400 border-red-200 dark:border-red-800'
  }
}

const disciplineLabels: Record<string, string> = {
  tech: 'Tech & Web',
  game_dev: 'Game Dev',
  creative: 'Creative Media'
}
</script>

<template>
  <AppCard variant="default" :padded="false" hoverable class="overflow-hidden flex flex-col h-full group">
    <!-- Image Header with Badges -->
    <div class="relative w-full aspect-video bg-slate-100 dark:bg-slate-800 overflow-hidden">
      <img
        v-if="props.event.coverImageUrl"
        :src="props.event.coverImageUrl"
        :alt="props.event.title"
        class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        loading="lazy"
      >
      <div v-else class="w-full h-full flex items-center justify-center text-slate-400">
        <Icon name="heroicons:calendar-days-20-solid" class="w-12 h-12" />
      </div>

      <!-- Top Badges Overlay -->
      <div class="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
        <span
          :class="[
            'text-[11px] font-bold px-2.5 py-1 rounded-full border shadow-xs backdrop-blur-xs',
            statusBadgeConfig[props.event.status]?.class ?? 'bg-amber-50 text-amber-700 border-amber-200'
          ]"
        >
          {{ statusBadgeConfig[props.event.status]?.label ?? props.event.status }}
        </span>

        <span class="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-slate-900/80 text-white backdrop-blur-xs border border-white/10 uppercase tracking-wider">
          {{ props.event.format }}
        </span>
      </div>
    </div>

    <!-- Body Content -->
    <div class="p-5 flex-1 flex flex-col justify-between space-y-4">
      <div class="space-y-2">
        <!-- Discipline Pill & Date -->
        <div class="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
          <span class="font-semibold text-primary">
            {{ disciplineLabels[props.event.discipline] || props.event.discipline }}
          </span>
          <span class="flex items-center gap-1">
            <Icon name="heroicons:map-pin-20-solid" class="w-3.5 h-3.5" />
            <span class="truncate max-w-[150px]">{{ props.event.locationName }}</span>
          </span>
        </div>

        <!-- Title -->
        <h3 class="text-base font-bold text-slate-900 dark:text-white line-clamp-2 group-hover:text-primary transition-colors">
          {{ props.event.title }}
        </h3>

        <!-- Description -->
        <p class="text-xs text-slate-600 dark:text-slate-300 line-clamp-2 leading-relaxed">
          {{ props.event.description }}
        </p>

        <!-- Date indicator -->
        <div class="flex items-center gap-1.5 text-xs font-medium text-slate-700 dark:text-slate-300 pt-1">
          <Icon name="heroicons:clock-20-solid" class="w-4 h-4 text-primary" />
          <span>{{ formattedDate }}</span>
        </div>
      </div>

      <!-- Footer: Speakers & Action Button -->
      <div class="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-3">
        <!-- Speaker info -->
        <div v-if="props.event.speakers.length > 0" class="flex items-center gap-2 min-w-0">
          <div class="w-7 h-7 rounded-full bg-slate-200 dark:bg-slate-700 flex items-center justify-center text-xs font-bold text-slate-600 dark:text-slate-300 flex-shrink-0">
            {{ props.event.speakers[0]?.name.charAt(0) }}
          </div>
          <div class="text-[11px] truncate">
            <p class="font-bold text-slate-900 dark:text-white truncate">
              {{ props.event.speakers[0]?.name }}
            </p>
            <p class="text-slate-500 dark:text-slate-400 truncate">
              {{ props.event.speakers[0]?.role }}
            </p>
          </div>
        </div>
        <div v-else />

        <!-- CTA Action -->
        <div class="flex-shrink-0">
          <a
            v-if="props.event.rsvpUrl && props.event.status !== 'completed'"
            :href="props.event.rsvpUrl"
            target="_blank"
            rel="noopener noreferrer"
          >
            <AppButton variant="primary" size="sm">
              Daftar / RSVP
            </AppButton>
          </a>
          <a
            v-else-if="props.event.recordingUrl"
            :href="props.event.recordingUrl"
            target="_blank"
            rel="noopener noreferrer"
          >
            <AppButton variant="secondary" size="sm">
              <template #iconLeft>
                <Icon name="heroicons:play-circle-20-solid" class="w-4 h-4" />
              </template>
              Rekaman
            </AppButton>
          </a>
          <span v-else class="text-xs text-slate-400 font-medium">
            Gratis
          </span>
        </div>
      </div>
    </div>
  </AppCard>
</template>

<script setup lang="ts">
import AppModal from '~/components/ui/AppModal.vue'
import AppButton from '~/components/ui/AppButton.vue'

interface Props {
  modelValue: boolean
}

const props = defineProps<Props>()

const emit = defineEmits<{
  'update:modelValue': [value: boolean]
}>()

const handleClose = () => {
  emit('update:modelValue', false)
}

const channels = [
  {
    name: 'Discord Community',
    desc: 'Voice lounge, panggung sharing, showcase karya harian & diskusi teknis.',
    icon: 'heroicons:chat-bubble-left-right-20-solid',
    url: 'https://discord.gg',
    badge: 'Paling Aktif',
    color: 'hover:border-indigo-500/50 hover:bg-indigo-50/30 dark:hover:bg-indigo-950/20'
  },
  {
    name: 'Telegram Group',
    desc: 'Notifikasi jadwal meetup kilat, tanya jawab santai, dan update rilis.',
    icon: 'heroicons:paper-airplane-20-solid',
    url: 'https://t.me',
    badge: 'Broadcast',
    color: 'hover:border-sky-500/50 hover:bg-sky-50/30 dark:hover:bg-sky-950/20'
  },
  {
    name: 'GitHub Organization',
    desc: 'Kolaborasi open-source, starter templates, issue tracking, dan pull requests.',
    icon: 'heroicons:code-bracket-20-solid',
    url: 'https://github.com/skuadproduction',
    badge: 'Open Source',
    color: 'hover:border-slate-500/50 hover:bg-slate-50/50 dark:hover:bg-slate-800/40'
  },
  {
    name: 'WhatsApp Community',
    desc: 'Grup pengumuman satu arah untuk reminder event offline dan webinar.',
    icon: 'heroicons:device-phone-mobile-20-solid',
    url: 'https://whatsapp.com',
    badge: 'Reminder',
    color: 'hover:border-emerald-500/50 hover:bg-emerald-50/30 dark:hover:bg-emerald-950/20'
  }
]
</script>

<template>
  <AppModal
    :model-value="props.modelValue"
    size="lg"
    title="Gabung Bersama Skuad Production"
    description="Pilih kanal kolaborasi yang paling sesuai dengan preferensi belajar dan berjejaring Anda."
    @update:model-value="emit('update:modelValue', $event)"
  >
    <div class="space-y-3 py-2">
      <a
        v-for="ch in channels"
        :key="ch.name"
        :href="ch.url"
        target="_blank"
        rel="noopener noreferrer"
        :class="[
          'flex items-start gap-4 p-4 rounded-xl border border-slate-200 dark:border-slate-700/80 transition-all duration-200 group',
          ch.color
        ]"
      >
        <div class="p-2.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 group-hover:text-primary transition-colors">
          <Icon :name="ch.icon" class="w-6 h-6" />
        </div>
        <div class="flex-1 min-w-0">
          <div class="flex items-center gap-2">
            <h4 class="text-sm font-bold text-slate-900 dark:text-white group-hover:text-primary transition-colors">
              {{ ch.name }}
            </h4>
            <span class="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400">
              {{ ch.badge }}
            </span>
          </div>
          <p class="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
            {{ ch.desc }}
          </p>
        </div>
        <Icon name="heroicons:arrow-up-right-20-solid" class="w-5 h-5 text-slate-400 group-hover:text-primary transition-colors" />
      </a>
    </div>

    <template #footer>
      <div class="flex items-center justify-between w-full pt-1">
        <span class="text-xs text-slate-500 dark:text-slate-400">100% Gratis & Terbuka</span>
        <AppButton variant="secondary" size="sm" @click="handleClose">
          Tutup
        </AppButton>
      </div>
    </template>
  </AppModal>
</template>

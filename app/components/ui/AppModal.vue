<script setup lang="ts">
import { computed } from 'vue'
import type { ModalProps } from '~/types/ui'
import { cn } from '~/utils/cn'

const props = withDefaults(defineProps<ModalProps>(), {
  modelValue: false,
  size: 'md',
  closable: true,
  closeOnBackdrop: true
})

const emit = defineEmits<{
  'update:modelValue': [value: boolean]
  close: []
}>()

const handleClose = () => {
  emit('update:modelValue', false)
  emit('close')
}

const sizeClasses: Record<string, string> = {
  sm: 'max-w-sm',
  md: 'max-w-md',
  lg: 'max-w-lg',
  xl: 'max-w-2xl',
  full: 'max-w-5xl'
}

const modalBoxClass = computed(() => {
  return cn(
    'w-full transform overflow-hidden rounded-2xl bg-white dark:bg-slate-800 p-6 text-left align-middle shadow-xl transition-all duration-200 border border-slate-100 dark:border-slate-700',
    sizeClasses[props.size] || sizeClasses.md
  )
})
</script>

<template>
  <ClientOnly>
    <div
      v-if="props.modelValue"
      class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in"
      @click.self="props.closeOnBackdrop ? handleClose() : null"
    >
      <div :class="modalBoxClass">
        <div class="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-700/60">
          <div>
            <h3 v-if="props.title" class="text-lg font-bold text-slate-900 dark:text-white">
              {{ props.title }}
            </h3>
            <p v-if="props.description" class="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              {{ props.description }}
            </p>
          </div>
          <button
            v-if="props.closable"
            type="button"
            class="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 transition"
            aria-label="Tutup modal"
            @click="handleClose"
          >
            <span class="text-lg font-bold leading-none">&times;</span>
          </button>
        </div>
        <div class="py-4 text-sm text-slate-600 dark:text-slate-300">
          <slot />
        </div>
        <div
          v-if="$slots.footer"
          class="pt-3 border-t border-slate-100 dark:border-slate-700/60 flex items-center justify-end gap-2"
        >
          <slot name="footer" />
        </div>
      </div>
    </div>
  </ClientOnly>
</template>

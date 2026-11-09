<script setup lang="ts">
import { computed } from 'vue'
import type { CardProps } from '~/types/ui'
import { cn } from '~/utils/cn'

const props = withDefaults(defineProps<CardProps>(), {
  variant: 'default',
  padded: true,
  hoverable: false
})

const variantClasses: Record<string, string> = {
  default: 'border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-800/60 shadow-xs',
  bordered: 'border-2 border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/40',
  elevated: 'border border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-800 shadow-md',
  flat: 'bg-slate-100 dark:bg-slate-800/50'
}

const cardClass = computed(() => {
  return cn(
    'rounded-2xl transition-all duration-200',
    variantClasses[props.variant] || variantClasses.default,
    props.padded ? 'p-5 sm:p-6' : '',
    props.hoverable ? 'hover:shadow-md hover:border-primary/40 cursor-pointer' : ''
  )
})
</script>

<template>
  <div :class="cardClass">
    <div
      v-if="$slots.header || props.title"
      class="border-b border-slate-100 dark:border-slate-700/60 pb-3 mb-4 flex items-center justify-between"
    >
      <slot name="header">
        <div>
          <h3 v-if="props.title" class="text-base font-bold text-slate-900 dark:text-white">
            {{ props.title }}
          </h3>
          <p v-if="props.subtitle" class="text-xs text-slate-500 dark:text-slate-400">
            {{ props.subtitle }}
          </p>
        </div>
      </slot>
    </div>
    <div class="card-body">
      <slot />
    </div>
    <div
      v-if="$slots.footer"
      class="border-t border-slate-100 dark:border-slate-700/60 pt-3 mt-4"
    >
      <slot name="footer" />
    </div>
  </div>
</template>

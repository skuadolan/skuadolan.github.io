<script setup lang="ts">
import { computed } from 'vue'
import type { ButtonProps } from '~/types/ui'
import { cn } from '~/utils/cn'

const props = withDefaults(defineProps<ButtonProps>(), {
  variant: 'primary',
  size: 'md',
  loading: false,
  disabled: false,
  type: 'button',
  block: false
})

const emit = defineEmits<{
  click: [event: MouseEvent]
}>()

const variantClasses: Record<string, string> = {
  primary: 'bg-primary text-white hover:bg-primary-600 focus:ring-primary/50 shadow-xs',
  secondary: 'bg-secondary text-white hover:bg-secondary-600 focus:ring-secondary/50 shadow-xs',
  danger: 'bg-danger text-white hover:bg-danger-600 focus:ring-danger/50 shadow-xs',
  warning: 'bg-warning text-slate-900 hover:bg-warning-600 focus:ring-warning/50 shadow-xs',
  info: 'bg-info text-slate-900 hover:bg-info-600 focus:ring-info/50 shadow-xs',
  success: 'bg-success text-white hover:bg-success-600 focus:ring-success/50 shadow-xs',
  outline: 'border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 focus:ring-primary/50',
  ghost: 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 focus:ring-primary/50'
}

const sizeClasses: Record<string, string> = {
  xs: 'px-2.5 py-1 text-xs gap-1',
  sm: 'px-3 py-1.5 text-xs gap-1.5',
  md: 'px-4 py-2 text-sm gap-2',
  lg: 'px-5 py-2.5 text-base gap-2.5',
  xl: 'px-6 py-3 text-lg gap-3'
}

const buttonClass = computed(() => {
  return cn(
    'inline-flex items-center justify-center font-medium rounded-xl transition-all duration-150',
    'focus:outline-none focus:ring-2 focus:ring-offset-2 dark:focus:ring-offset-slate-900',
    'disabled:opacity-50 disabled:cursor-not-allowed disabled:pointer-events-none',
    variantClasses[props.variant] || variantClasses.primary,
    sizeClasses[props.size] || sizeClasses.md,
    props.block ? 'w-full' : ''
  )
})
</script>

<template>
  <button
    :type="props.type"
    :disabled="props.disabled || props.loading"
    :class="buttonClass"
    @click="emit('click', $event)"
  >
    <slot name="iconLeft" />
    <span v-if="props.loading" class="animate-spin text-current">
      <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none">
        <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4" />
        <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
      </svg>
    </span>
    <slot />
    <slot name="iconRight" />
  </button>
</template>

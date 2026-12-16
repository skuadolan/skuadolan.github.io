<script setup lang="ts">
import { cn } from '~/utils/cn'

type Variant = 'navy' | 'orange' | 'white' | 'outline' | 'cream'

const props = withDefaults(defineProps<{
  to: string
  variant?: Variant
  size?: 'md' | 'lg'
}>(), {
  variant: 'navy',
  size: 'lg'
})

// Teks navy di atas oranye ±5:1, lolos WCAG AA (CONTEXT.md §7D)
const VARIANTS: Record<Variant, string> = {
  navy: 'bg-brand-navy text-white hover:bg-brand-navy-soft dark:bg-brand-cream dark:text-brand-navy dark:hover:bg-white',
  orange: 'bg-brand-orange text-brand-navy hover:brightness-105',
  white: 'bg-white text-brand-navy hover:bg-brand-cream',
  cream: 'bg-brand-cream text-brand-navy hover:bg-white',
  outline: 'border-2 border-brand-navy text-brand-navy hover:bg-brand-navy/5 dark:border-brand-cream-text dark:text-brand-cream-text dark:hover:bg-white/10'
}

const isExternal = computed(() => /^(https?:|mailto:)/.test(props.to))
const classes = computed(() => cn(
  'inline-flex items-center justify-center rounded-full font-bold no-underline transition',
  'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-orange',
  props.size === 'lg' ? 'h-[52px] px-6 text-[15px]' : 'h-11 px-[18px] text-[15px] font-semibold',
  VARIANTS[props.variant]
))
</script>

<template>
  <NuxtLink
    :to="props.to"
    :external="isExternal"
    :target="isExternal && props.to.startsWith('http') ? '_blank' : undefined"
    :rel="isExternal && props.to.startsWith('http') ? 'noopener' : undefined"
    :class="classes"
  >
    <slot />
  </NuxtLink>
</template>

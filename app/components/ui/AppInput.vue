<script setup lang="ts">
import { computed, useId } from 'vue'
import type { InputProps } from '~/types/ui'
import { cn } from '~/utils/cn'

const props = withDefaults(defineProps<InputProps>(), {
  type: 'text',
  disabled: false,
  readonly: false,
  required: false,
  size: 'md'
})

// Two-way binding standard Vue 3.4+
const modelValue = defineModel<string | number>({ default: '' })

// Fallback ID unik untuk memenuhi standar aksesibilitas WCAG 2.1 AA (Hydration-Safe)
const fallbackId = useId()
const inputId = computed(() => props.id || props.name || fallbackId)
</script>

<template>
  <div class="space-y-1.5 w-full">
    <!-- Accessible Label -->
    <label
      v-if="props.label"
      :for="inputId"
      class="block text-xs font-semibold text-slate-700 dark:text-slate-300"
    >
      {{ props.label }}
      <span v-if="props.required" class="text-danger font-bold">*</span>
    </label>

    <div class="relative rounded-xl shadow-2xs">
      <div v-if="$slots.iconLeft || props.iconLeft" class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
        <slot name="iconLeft" />
      </div>

      <input
        :id="inputId"
        v-model="modelValue"
        :type="props.type"
        :inputmode="props.inputmode"
        :name="props.name"
        :placeholder="props.placeholder"
        :disabled="props.disabled"
        :readonly="props.readonly"
        :required="props.required"
        :aria-invalid="!!props.error"
        :aria-describedby="props.error ? `${inputId}-error` : (props.hint ? `${inputId}-hint` : undefined)"
        class="w-full text-xs rounded-xl border transition-all duration-150 focus:outline-none focus:ring-2 disabled:bg-slate-100 disabled:cursor-not-allowed dark:bg-slate-800"
        :class="[
          props.error
            ? 'border-danger focus:ring-danger/40 focus:border-danger text-danger'
            : 'border-slate-300 dark:border-slate-700 focus:ring-primary/40 focus:border-primary text-slate-800 dark:text-slate-100',
          props.size === 'sm' ? 'px-3 py-1.5' : (props.size === 'lg' ? 'px-4 py-3 text-sm' : 'px-3.5 py-2'),
          $slots.iconLeft || props.iconLeft ? 'pl-9' : ''
        ]"
      >

      <div v-if="$slots.iconRight || props.iconRight" class="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none text-slate-400">
        <slot name="iconRight" />
      </div>
    </div>

    <!-- Error Message -->
    <p
      v-if="props.error"
      :id="`${inputId}-error`"
      class="text-[11px] text-danger font-medium flex items-center gap-1"
    >
      <span>⚠</span>
      <span>{{ props.error }}</span>
    </p>

    <!-- Hint Message -->
    <p
      v-else-if="props.hint"
      :id="`${inputId}-hint`"
      class="text-[11px] text-slate-400"
    >
      {{ props.hint }}
    </p>
  </div>
</template>

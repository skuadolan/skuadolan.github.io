<script setup lang="ts">
const props = defineProps<{ title: string }>()
</script>

<template>
  <section class="rounded-3xl bg-white p-7 dark:bg-brand-night-card">
    <h2 class="font-display text-[22px] font-bold text-brand-navy dark:text-brand-cream-text">{{ props.title }}</h2>
    <div class="mt-3 text-base leading-relaxed">
      <slot />
    </div>
  </section>
</template>

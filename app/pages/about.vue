<script setup lang="ts">
import ButtonLink from '~/components/site/ButtonLink.vue'
import PillarGrid from '~/components/site/PillarGrid.vue'
import { CONTACT_EMAIL, DISCORD_URL } from '~/utils/site'

const { t } = useSiteLocale()

useSeoMeta({
  title: () => t.value.about.seoTitle,
  description: () => t.value.about.seoDescription,
  ogTitle: () => t.value.about.seoTitle,
  ogType: 'website'
})

const values = computed(() => [
  { title: t.value.values.privacyTitle, text: t.value.values.privacyText },
  { title: t.value.values.openTitle, text: t.value.values.openText },
  { title: t.value.values.planTitle, text: t.value.values.planText }
])
</script>

<template>
  <div>
    <section class="mx-auto max-w-[1120px] px-6 pb-14 pt-10">
      <p class="font-display text-lg font-bold text-brand-game-ink dark:text-brand-game-ink-dark">{{ t.about.label }}</p>
      <h1 class="mt-2 font-display text-[40px] font-bold leading-tight text-brand-navy dark:text-brand-cream-text md:text-[52px]">{{ t.about.title }}</h1>
      <p class="mt-4 max-w-[46rem] text-lg leading-relaxed">{{ t.about.lead }}</p>

      <div class="mt-10 grid items-center gap-8 rounded-3xl bg-white p-8 dark:bg-brand-night-card md:grid-cols-[220px_1fr]">
        <div class="rounded-3xl bg-brand-yellow-tint p-6 dark:bg-brand-cream">
          <img src="/logo-mark.svg" alt="" width="172" height="110" class="h-auto w-full rotate-[10deg]">
        </div>
        <div>
          <h2 class="font-display text-[26px] font-bold text-brand-navy dark:text-brand-cream-text">{{ t.about.logoTitle }}</h2>
          <p class="mt-2 text-base leading-relaxed">{{ t.about.logoText }}</p>
        </div>
      </div>
    </section>

    <section class="bg-white py-14 dark:bg-brand-night-card" aria-labelledby="pillars-title">
      <div class="mx-auto max-w-[1120px] px-6">
        <h2 id="pillars-title" class="mb-8 font-display text-[34px] font-bold text-brand-navy dark:text-brand-cream-text">{{ t.pillars.title }}</h2>
        <PillarGrid />
      </div>
    </section>

    <section class="mx-auto max-w-[1120px] px-6 py-14" aria-labelledby="values-title">
      <h2 id="values-title" class="mb-8 font-display text-[34px] font-bold text-brand-navy dark:text-brand-cream-text">{{ t.about.valuesTitle }}</h2>
      <ul class="grid gap-6 md:grid-cols-3" role="list">
        <li v-for="value in values" :key="value.title" class="rounded-3xl border border-[#EADFCF] bg-white p-7 dark:border-brand-night-line dark:bg-brand-night-card">
          <h3 class="font-display text-xl font-bold text-brand-navy dark:text-brand-cream-text">{{ value.title }}</h3>
          <p class="mt-2 text-base leading-relaxed">{{ value.text }}</p>
        </li>
      </ul>
    </section>

    <section class="mx-auto max-w-[1120px] px-6 pb-20">
      <div class="flex flex-wrap items-center justify-between gap-6 rounded-3xl bg-brand-navy p-8 text-brand-cream-text md:p-10">
        <div>
          <h2 class="font-display text-[30px] font-bold text-white">{{ t.about.contactTitle }}</h2>
          <p class="mt-2 text-base">
            {{ t.about.contactBefore }}
            <a :href="`mailto:${CONTACT_EMAIL}`" class="font-semibold text-white underline underline-offset-4">{{ CONTACT_EMAIL }}</a>
            {{ t.about.contactAfter }}
          </p>
        </div>
        <ButtonLink :to="DISCORD_URL" variant="orange">{{ t.common.joinDiscord }}</ButtonLink>
      </div>
    </section>
  </div>
</template>

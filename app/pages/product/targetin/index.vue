<script setup lang="ts">
import Breadcrumb from '~/components/site/Breadcrumb.vue'
import ButtonLink from '~/components/site/ButtonLink.vue'
import { CONTACT_EMAIL, DISCORD_URL, ROUTES } from '~/utils/site'

const { t } = useSiteLocale()

useSeoMeta({
  title: 'TargetIn · SKUAD Production',
  description: () => t.value.targetin.seoDescription,
  ogTitle: 'TargetIn · SKUAD Production',
  ogType: 'website'
})

const features = computed(() => [
  { title: t.value.targetin.feature1Title, text: t.value.targetin.feature1Text, icon: 'heroicons:banknotes-20-solid' },
  { title: t.value.targetin.feature2Title, text: t.value.targetin.feature2Text, icon: 'heroicons:calendar-days-20-solid' },
  { title: t.value.targetin.feature3Title, text: t.value.targetin.feature3Text, icon: 'heroicons:user-group-20-solid' }
])
const legalCards = computed(() => [
  { to: ROUTES.targetinPrivacy, title: t.value.product.privacy, text: t.value.targetin.privacyCardText },
  { to: ROUTES.targetinDeleteAccount, title: t.value.product.deleteAccount, text: t.value.targetin.deleteCardText }
])
</script>

<template>
  <div class="mx-auto max-w-[1120px] px-6 pb-20 pt-6">
    <Breadcrumb :items="[{ label: t.header.products, to: ROUTES.products }, { label: 'TargetIn' }]" />

    <section class="mt-6 flex flex-col gap-8 md:flex-row md:items-center">
      <img src="/products/targetin/icon.svg" :alt="t.targetin.iconAlt" width="140" height="140" class="h-[120px] w-[120px] rounded-[32px] md:h-[140px] md:w-[140px]">
      <div>
        <div class="flex flex-wrap gap-2">
          <span class="inline-flex rounded-full bg-brand-yellow-tint px-3 py-1 text-sm font-semibold text-brand-yellow-ink dark:bg-brand-yellow-tint-dark dark:text-brand-yellow">{{ t.targetin.status }}</span>
          <span class="inline-flex rounded-full bg-brand-it-tint px-3 py-1 text-sm font-semibold text-brand-it-ink dark:bg-brand-it-tint-dark dark:text-brand-link-dark">{{ t.targetin.pillar }}</span>
        </div>
        <h1 class="mt-3 font-display text-[44px] font-bold leading-tight text-brand-navy dark:text-brand-cream-text md:text-[52px]">TargetIn</h1>
        <p class="mt-2 max-w-[40rem] text-lg leading-relaxed">{{ t.targetin.heroLead }}</p>
        <div class="mt-6 flex flex-wrap gap-3">
          <ButtonLink :to="ROUTES.targetinTester" variant="orange">{{ t.targetin.becomeTester }}</ButtonLink>
          <ButtonLink :to="DISCORD_URL" variant="navy">{{ t.targetin.requestAccess }}</ButtonLink>
          <ButtonLink :to="`mailto:${CONTACT_EMAIL}`" variant="outline">{{ t.targetin.sendEmail }}</ButtonLink>
        </div>
      </div>
    </section>

    <section class="mt-14" aria-labelledby="features-title">
      <h2 id="features-title" class="mb-6 font-display text-[30px] font-bold text-brand-navy dark:text-brand-cream-text">{{ t.targetin.featuresTitle }}</h2>
      <ul class="grid gap-6 md:grid-cols-3" role="list">
        <li v-for="feature in features" :key="feature.title" class="rounded-3xl bg-white p-7 dark:bg-brand-night-card">
          <Icon :name="feature.icon" class="h-8 w-8 text-brand-explorer-ink dark:text-brand-explorer-ink-dark" aria-hidden="true" />
          <h3 class="mt-3 font-display text-xl font-bold text-brand-navy dark:text-brand-cream-text">{{ feature.title }}</h3>
          <p class="mt-2 text-base leading-relaxed">{{ feature.text }}</p>
        </li>
      </ul>
    </section>

    <section class="mt-14" aria-labelledby="legal-title">
      <h2 id="legal-title" class="mb-6 font-display text-[30px] font-bold text-brand-navy dark:text-brand-cream-text">{{ t.targetin.legalTitle }}</h2>
      <ul class="grid gap-6 md:grid-cols-2" role="list">
        <li v-for="card in legalCards" :key="card.to">
          <NuxtLink
            :to="card.to"
            class="block rounded-3xl border border-[#EADFCF] bg-white p-7 no-underline transition hover:border-brand-navy focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-orange dark:border-brand-night-line dark:bg-brand-night-card dark:hover:border-brand-cream-text"
          >
            <span class="font-display text-xl font-bold text-brand-navy dark:text-brand-cream-text">{{ card.title }} →</span>
            <span class="mt-2 block text-base">{{ card.text }}</span>
          </NuxtLink>
        </li>
      </ul>
    </section>
  </div>
</template>

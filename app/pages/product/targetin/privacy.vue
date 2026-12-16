<script setup lang="ts">
import LegalPage from '~/components/site/LegalPage.vue'
import LegalSection from '~/components/site/LegalSection.vue'
import { PRIVACY } from '~/content/targetin'
import { CONTACT_EMAIL, ROUTES } from '~/utils/site'

const { locale } = useSiteLocale()
const c = computed(() => PRIVACY[locale.value])

useSeoMeta({
  title: () => c.value.seoTitle,
  description: () => c.value.seoDescription,
  ogTitle: () => c.value.seoTitle,
  ogType: 'article'
})

const link = 'font-semibold text-brand-link underline underline-offset-4 dark:text-brand-link-dark'
</script>

<template>
  <LegalPage :title="c.title" :breadcrumb="c.breadcrumb" :intro="c.intro" :governing="c.governing">
    <LegalSection v-for="section in c.sections" :key="section.title" :title="section.title">
      <ul class="list-disc space-y-2 pl-5">
        <li v-for="item in section.items" :key="item">{{ item }}</li>
      </ul>
    </LegalSection>

    <LegalSection :title="c.contactTitle">
      <p>
        {{ c.contactBefore }}
        <a :href="`mailto:${CONTACT_EMAIL}`" :class="link">{{ CONTACT_EMAIL }}</a>{{ c.contactMiddle }}
        <NuxtLink :to="ROUTES.targetinDeleteAccount" :class="link">{{ c.contactLink }}</NuxtLink>.
      </p>
    </LegalSection>
  </LegalPage>
</template>

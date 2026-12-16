<script setup lang="ts">
import LegalPage from '~/components/site/LegalPage.vue'
import LegalSection from '~/components/site/LegalSection.vue'
import { DELETE_ACCOUNT } from '~/content/targetin'
import { CONTACT_EMAIL, ROUTES } from '~/utils/site'

const { locale } = useSiteLocale()
const c = computed(() => DELETE_ACCOUNT[locale.value])
const mailto = computed(() => `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(c.value.emailSubject)}`)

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
    <LegalSection :title="c.appTitle">
      <ol class="list-decimal space-y-2 pl-5">
        <li v-for="step in c.appSteps" :key="step">{{ step }}</li>
      </ol>
    </LegalSection>

    <LegalSection :title="c.emailTitle">
      <p>
        {{ c.emailBefore }}
        <a :href="mailto" :class="link">{{ CONTACT_EMAIL }}</a>
        {{ c.emailAfter }}
      </p>
    </LegalSection>

    <LegalSection :title="c.deletedTitle">
      <ul class="list-disc space-y-2 pl-5">
        <li v-for="item in c.deleted" :key="item">{{ item }}</li>
      </ul>
    </LegalSection>

    <LegalSection :title="c.notDeletedTitle">
      <ul class="list-disc space-y-2 pl-5">
        <li v-for="item in c.notDeleted" :key="item">{{ item }}</li>
      </ul>
      <p class="mt-3">
        {{ c.seeAlso }}
        <NuxtLink :to="ROUTES.targetinPrivacy" :class="link">{{ c.seeAlsoLink }}</NuxtLink>.
      </p>
    </LegalSection>
  </LegalPage>
</template>

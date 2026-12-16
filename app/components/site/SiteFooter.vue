<script setup lang="ts">
import { CONTACT_EMAIL, ROUTES } from '~/utils/site'

const { t } = useSiteLocale()
const year = new Date().getFullYear()
</script>

<template>
  <footer class="bg-brand-navy py-8 text-[15px] text-brand-cream-text dark:bg-[#0B111A]">
    <div class="mx-auto flex max-w-[1120px] flex-wrap items-center justify-between gap-x-6 gap-y-3 px-6">
      <span>© {{ year }} SKUAD Production · SKumpulan Arek Dolan</span>
      <nav :aria-label="t.footer.legalNav" class="flex flex-wrap gap-x-5 gap-y-2">
        <NuxtLink :to="ROUTES.targetinPrivacy" class="text-brand-cream-text underline-offset-4 hover:underline">{{ t.footer.privacyTargetIn }}</NuxtLink>
        <NuxtLink :to="ROUTES.targetinDeleteAccount" class="text-brand-cream-text underline-offset-4 hover:underline">{{ t.footer.deleteTargetIn }}</NuxtLink>
        <a :href="`mailto:${CONTACT_EMAIL}`" class="text-brand-cream-text underline-offset-4 hover:underline">{{ CONTACT_EMAIL }}</a>
      </nav>
    </div>
  </footer>
</template>

<script setup lang="ts">
import SiteFooter from '~/components/site/SiteFooter.vue'
import SiteHeader from '~/components/site/SiteHeader.vue'

const { locale, t } = useSiteLocale()
useHead({ htmlAttrs: { lang: locale } })
</script>

<template>
  <div class="flex min-h-screen flex-col bg-brand-cream font-body text-brand-body dark:bg-brand-night dark:text-brand-body-dark">
    <a
      href="#main"
      class="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-brand-navy focus:px-4 focus:py-3 focus:text-white"
    >
      {{ t.common.skipToContent }}
    </a>
    <SiteHeader />
    <main id="main" class="flex-1">
      <slot />
    </main>
    <SiteFooter />
  </div>
</template>

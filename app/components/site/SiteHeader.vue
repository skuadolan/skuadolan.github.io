<script setup lang="ts">
import ButtonLink from '~/components/site/ButtonLink.vue'
import { DISCORD_URL, ROUTES } from '~/utils/site'

const { locale, t, setLocale } = useSiteLocale()
const colorMode = useColorMode()
const route = useRoute()

const isDark = computed(() => colorMode.value === 'dark')
const toggleTheme = () => {
  colorMode.preference = isDark.value ? 'light' : 'dark'
}
const toggleLocale = () => setLocale(locale.value === 'id' ? 'en' : 'id')

const navItems = computed(() => [
  { to: ROUTES.products, label: t.value.header.products },
  { to: ROUTES.about, label: t.value.header.about }
])
const isActive = (to: string) => route.path === to || route.path.startsWith(`${to}/`)

const iconButton = 'inline-flex h-11 min-w-11 items-center justify-center rounded-full border-2 border-brand-navy text-brand-navy transition hover:bg-brand-navy/5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-orange dark:border-brand-cream-text dark:text-brand-cream-text dark:hover:bg-white/10'
</script>

<template>
  <header class="bg-brand-cream dark:bg-brand-night">
    <div class="mx-auto flex max-w-[1120px] flex-wrap items-center justify-between gap-x-4 gap-y-3 px-6 py-4">
      <NuxtLink
        :to="ROUTES.home"
        :aria-label="t.header.home"
        class="group flex min-h-11 items-center gap-2.5 text-brand-navy no-underline dark:text-brand-cream-text"
      >
        <span class="flex h-9 items-center rounded-[10px] dark:bg-brand-cream dark:px-1">
          <img src="/logo-mark.svg" alt="" width="56" height="36" class="h-9 w-14 transition-transform duration-200 group-hover:rotate-[10deg] group-focus-visible:rotate-[10deg] motion-reduce:transition-none">
        </span>
        <span class="font-display text-[19px] font-bold">SKUAD Production</span>
      </NuxtLink>

      <nav :aria-label="t.header.mainNav" class="flex flex-wrap items-center gap-1.5">
        <NuxtLink
          v-for="item in navItems"
          :key="item.to"
          :to="item.to"
          :aria-current="isActive(item.to) ? 'page' : undefined"
          class="inline-flex min-h-11 items-center rounded-full px-3.5 text-[15px] font-semibold text-brand-navy no-underline hover:underline dark:text-brand-cream-text"
          :class="isActive(item.to) ? 'underline decoration-brand-orange decoration-2 underline-offset-8' : ''"
        >
          {{ item.label }}
        </NuxtLink>

        <button
          type="button"
          :aria-label="t.header.switchLanguage"
          :class="iconButton"
          class="px-3 text-sm font-bold"
          @click="toggleLocale"
        >
          {{ locale.toUpperCase() }}
        </button>

        <ClientOnly>
          <button
            type="button"
            :aria-label="isDark ? t.header.themeToLight : t.header.themeToDark"
            :class="iconButton"
            @click="toggleTheme"
          >
            <!-- SVG inline: ikon di dalam ClientOnly tidak ikut prerender, jangan bergantung pada CDN Iconify -->
            <svg v-if="isDark" viewBox="0 0 20 20" fill="currentColor" class="h-5 w-5" aria-hidden="true"><path d="M10 2a.75.75 0 0 1 .75.75v1.5a.75.75 0 0 1-1.5 0v-1.5A.75.75 0 0 1 10 2ZM10 15a.75.75 0 0 1 .75.75v1.5a.75.75 0 0 1-1.5 0v-1.5A.75.75 0 0 1 10 15ZM10 7a3 3 0 1 0 0 6 3 3 0 0 0 0-6ZM15.657 5.404a.75.75 0 1 0-1.06-1.06l-1.061 1.06a.75.75 0 0 0 1.06 1.06l1.06-1.06ZM6.464 14.596a.75.75 0 1 0-1.06-1.06l-1.06 1.06a.75.75 0 0 0 1.06 1.06l1.06-1.06ZM18 10a.75.75 0 0 1-.75.75h-1.5a.75.75 0 0 1 0-1.5h1.5A.75.75 0 0 1 18 10ZM5 10a.75.75 0 0 1-.75.75h-1.5a.75.75 0 0 1 0-1.5h1.5A.75.75 0 0 1 5 10ZM14.596 15.657a.75.75 0 0 0 1.06-1.06l-1.06-1.061a.75.75 0 1 0-1.06 1.06l1.06 1.06ZM5.404 6.464a.75.75 0 0 0 1.06-1.06l-1.06-1.06a.75.75 0 1 0-1.061 1.06l1.06 1.06Z"/></svg>
            <svg v-else viewBox="0 0 20 20" fill="currentColor" class="h-5 w-5" aria-hidden="true"><path fill-rule="evenodd" d="M7.455 2.004a.75.75 0 0 1 .26.77 7 7 0 0 0 9.958 7.967.75.75 0 0 1 1.067.853A8.5 8.5 0 1 1 6.647 1.921a.75.75 0 0 1 .808.083Z" clip-rule="evenodd"/></svg>
          </button>
          <template #fallback>
            <span :class="iconButton" aria-hidden="true">
              <svg viewBox="0 0 20 20" fill="currentColor" class="h-5 w-5" aria-hidden="true"><path fill-rule="evenodd" d="M7.455 2.004a.75.75 0 0 1 .26.77 7 7 0 0 0 9.958 7.967.75.75 0 0 1 1.067.853A8.5 8.5 0 1 1 6.647 1.921a.75.75 0 0 1 .808.083Z" clip-rule="evenodd"/></svg>
            </span>
          </template>
        </ClientOnly>

        <!-- Disembunyikan di HP agar header 2 baris; CTA Discord ada di konten halaman -->
        <ButtonLink :to="DISCORD_URL" variant="navy" size="md" class="hidden sm:inline-flex">
          {{ t.common.joinDiscord }}
        </ButtonLink>
      </nav>
    </div>
  </header>
</template>

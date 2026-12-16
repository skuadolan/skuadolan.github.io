<script setup lang="ts">
definePageMeta({ layout: 'trial' })
import AppButton from '~/components/ui/AppButton.vue'
import AppCard from '~/components/ui/AppCard.vue'

useSeoMeta({
  title: 'Admin Dashboard (CSR / SPA Mode) | Nuxt Template',
  description: 'Contoh rute CSR murni (SPA mode) dengan ssr: false pada routeRules.',
  ogTitle: 'Admin Dashboard (CSR Mode)',
  ogType: 'website'
})

const appStore = useAppStore()
const { $dayjs } = useNuxtApp()

const adminLoadedAt = ref($dayjs().format('HH:mm:ss'))
const refreshTimestamp = () => {
  adminLoadedAt.value = $dayjs().format('HH:mm:ss')
}
</script>

<template>
  <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
    <!-- Breadcrumb & Header -->
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
      <div>
        <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-info/10 text-info border border-info/20 mb-2">
          <Icon name="heroicons:computer-desktop-20-solid" class="w-4 h-4" />
          SPA Mode: ssr = false
        </div>
        <h1 class="text-3xl font-extrabold tracking-tight">Admin Dashboard</h1>
        <p class="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
          Rute ini dikonfigurasi melalui <code>routeRules: { '/trial/admin/**': { ssr: false } }</code> sebagai Client-Side Rendering murni.
        </p>
      </div>

      <div class="flex items-center gap-2">
        <NuxtLink to="/">
          <AppButton variant="outline" size="sm">
            Kembali ke Beranda
          </AppButton>
        </NuxtLink>
      </div>
    </div>

    <!-- Stats Grid -->
    <div class="grid grid-cols-1 sm:grid-cols-3 gap-5">
      <AppCard title="Mode Rendering" subtitle="Konfigurasi routeRules">
        <div class="flex items-center justify-between pt-2">
          <span class="text-2xl font-bold font-mono text-info">CSR Only</span>
          <span class="text-xs px-2 py-1 rounded bg-info/10 text-info font-bold">SPA</span>
        </div>
      </AppCard>

      <AppCard title="Sinkronisasi State" subtitle="Pinia Global Store">
        <div class="flex items-center justify-between pt-2">
          <span class="text-2xl font-bold font-mono text-primary">{{ appStore.counter }}</span>
          <AppButton size="xs" variant="primary" @click="appStore.increment">
            + Tambah
          </AppButton>
        </div>
      </AppCard>

      <AppCard title="Waktu Render Klien" subtitle="Timestamp Browser">
        <div class="flex items-center justify-between pt-2">
          <span class="text-2xl font-bold font-mono text-success">{{ adminLoadedAt }}</span>
          <AppButton size="xs" variant="outline" @click="refreshTimestamp">
            Refresh
          </AppButton>
        </div>
      </AppCard>
    </div>

    <!-- Architecture Info Card -->
    <AppCard
      title="Tentang Arsitektur Hybrid Nuxt 4"
      subtitle="Panduan penggunaan SSR vs CSR"
      variant="bordered"
    >
      <div class="space-y-3 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
        <p>
          Halaman admin ini tidak mengalami rendering di server Node.js. HTML awal dikirimkan sebagai shell kosong, dan Vue mounting langsung mengontrol lifecycle di browser, sangat ideal untuk:
        </p>
        <ul class="list-disc list-inside space-y-1 text-slate-500 dark:text-slate-400">
          <li>Dashboard yang terproteksi token otentikasi (JWT / OAuth).</li>
          <li>Aplikasi yang sarat interaksi grafis/tabel analitik besar.</li>
          <li>Mengurangi beban komputasi CPU pada server backend/Nitro di traffic tinggi.</li>
        </ul>
      </div>
    </AppCard>
  </div>
</template>

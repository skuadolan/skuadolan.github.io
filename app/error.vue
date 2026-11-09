<script setup lang="ts">
import type { NuxtError } from 'nuxt/app'
import AppButton from '~/components/ui/AppButton.vue'

const props = defineProps<{
  error: NuxtError
}>()

const handleError = () => clearError({ redirect: '/' })
</script>

<template>
  <div class="min-h-screen flex items-center justify-center p-6 bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-slate-100">
    <div class="max-w-md w-full text-center space-y-5 p-8 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-800/80 shadow-lg">
      <div class="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-danger/10 text-danger font-extrabold text-2xl font-mono">
        {{ props.error.statusCode || 500 }}
      </div>
      <h1 class="text-2xl font-bold tracking-tight">
        {{ props.error.statusCode === 404 ? 'Halaman Tidak Ditemukan' : 'Terjadi Kesalahan Server' }}
      </h1>
      <p class="text-xs text-slate-500 dark:text-slate-400">
        {{ props.error.statusMessage || props.error.message || 'Halaman yang kamu tuju mengalami kendala atau tidak tersedia.' }}
      </p>
      <div class="pt-2">
        <AppButton
          variant="primary"
          size="md"
          @click="handleError"
        >
          Kembali ke Beranda
        </AppButton>
      </div>
    </div>
  </div>
</template>

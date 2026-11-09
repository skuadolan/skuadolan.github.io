<script setup lang="ts">
import type { TodoItem } from '~/types/api'
import AppButton from '~/components/ui/AppButton.vue'

const { $swal, $api } = useNuxtApp()

const axiosLoading = ref(false)
const axiosResponse = ref<TodoItem | { error: string } | null>(null)

let abortController: AbortController | null = null

const fetchDemoData = async () => {
  // Batalkan request tertunda sebelumnya (Anti-Race Condition)
  abortController?.abort()
  abortController = new AbortController()

  axiosLoading.value = true
  axiosResponse.value = null
  try {
    const res = await $api.get<TodoItem>('https://jsonplaceholder.typicode.com/todos/1', {
      signal: abortController.signal
    })
    axiosResponse.value = res.data
    if ($swal) {
      $swal.fire({
        icon: 'success',
        title: 'Axios Berhasil!',
        text: `Data diterima: ${res.data.title}`,
        confirmButtonColor: '#0d6efd'
      })
    }
  } catch (error: unknown) {
    if (error instanceof Error && (error.name === 'CanceledError' || error.name === 'AbortError')) {
      return
    }
    const errorMessage = error instanceof Error ? error.message : 'Terjadi kesalahan pada request API'
    axiosResponse.value = { error: errorMessage }
  } finally {
    axiosLoading.value = false
  }
}

onUnmounted(() => {
  abortController?.abort()
})
</script>

<template>
  <section class="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-800/60 shadow-xs space-y-5">
    <div class="flex items-center justify-between border-b border-slate-100 dark:border-slate-700/60 pb-3">
      <div class="flex items-center gap-2">
        <div class="w-8 h-8 rounded-lg bg-blue-500 text-white flex items-center justify-center font-bold text-sm">
          <Icon name="heroicons:arrow-path-20-solid" class="w-5 h-5" />
        </div>
        <div>
          <h2 class="text-lg font-bold">8. Axios Client (axios)</h2>
          <p class="text-xs text-slate-500">Instance Axios plugin dengan interceptor request/response (Type-Safe)</p>
        </div>
      </div>
      <span class="text-xs px-2.5 py-1 rounded-md bg-slate-100 dark:bg-slate-700 font-mono text-slate-600 dark:text-slate-300">
        $api &lt;TodoItem&gt;
      </span>
    </div>

    <div class="flex flex-col sm:flex-row items-center justify-between gap-4">
      <p class="text-xs text-slate-600 dark:text-slate-400">
        Uji pemanggilan API eksternal via instance Axios yang terdaftar secara otomatis di Nuxt:
      </p>

      <AppButton
        variant="primary"
        size="sm"
        :loading="axiosLoading"
        @click="fetchDemoData"
      >
        <template #iconLeft>
          <Icon v-if="!axiosLoading" name="heroicons:cloud-arrow-down-20-solid" class="w-4 h-4 mr-1.5" />
        </template>
        {{ axiosLoading ? 'Memuat Data...' : 'Kirim Request Axios' }}
      </AppButton>
    </div>

    <!-- Result View -->
    <div v-if="axiosResponse" class="p-3 rounded-lg bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
      <span class="text-[11px] font-mono text-slate-400 block mb-1">Response JSON ($api - Typed DTO):</span>
      <pre class="text-xs font-mono text-slate-800 dark:text-slate-200 overflow-x-auto">{{ JSON.stringify(axiosResponse, null, 2) }}</pre>
    </div>
  </section>
</template>

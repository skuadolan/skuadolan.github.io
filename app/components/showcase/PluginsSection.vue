<script setup lang="ts">
import AppButton from '~/components/ui/AppButton.vue'

const { $dayjs, $swal } = useNuxtApp()

const triggerSuccessSwal = () => {
  $swal?.fire({
    title: 'Sukses!',
    text: 'Ini adalah SweetAlert2 standar dengan Bootstrap primary color.',
    icon: 'success',
    confirmButtonColor: '#0d6efd'
  })
}

const triggerConfirmSwal = async () => {
  if (!$swal) return
  const result = await $swal.fire({
    title: 'Apakah kamu yakin?',
    text: 'Aksi ini mendemonstrasikan dialog konfirmasi asinkron.',
    icon: 'warning',
    showCancelButton: true,
    confirmButtonColor: '#dc3545',
    cancelButtonColor: '#6c757d',
    confirmButtonText: 'Ya, eksekusi!',
    cancelButtonText: 'Batal'
  })

  if (result.isConfirmed) {
    $swal.fire({
      title: 'Dikonfirmasi!',
      text: 'Kamu menekan tombol konfirmasi.',
      icon: 'success',
      confirmButtonColor: '#198754'
    })
  }
}

const triggerToastSwal = () => {
  $swal?.fire({
    toast: true,
    position: 'top-end',
    icon: 'info',
    title: 'Toast notifikasi berhasil dimunculkan!',
    showConfirmButton: false,
    timer: 3000,
    timerProgressBar: true
  })
}

const now = computed(() => $dayjs().format('dddd, DD MMMM YYYY - HH:mm:ss'))
const pastTime = computed(() => $dayjs().subtract(4, 'hour').fromNow())
const futureTime = computed(() => $dayjs().add(3, 'day').format('DD/MM/YYYY (dddd)'))
</script>

<template>
  <section class="grid grid-cols-1 md:grid-cols-2 gap-6">
    <!-- SweetAlert2 Box -->
    <div class="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-800/60 shadow-xs space-y-4">
      <div class="flex items-center justify-between border-b border-slate-100 dark:border-slate-700/60 pb-3">
        <div class="flex items-center gap-2">
          <Icon name="heroicons:bell-20-solid" class="w-5 h-5 text-warning" />
          <h2 class="text-base font-bold">5. SweetAlert2 (sweetalert2)</h2>
        </div>
        <span class="text-xs px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-700 font-mono text-slate-500">CSR Plugin Safe</span>
      </div>

      <p class="text-xs text-slate-500">SweetAlert2 dikonfigurasi melalui plugin client-only sehingga 100% aman dan tidak menyebabkan error SSR.</p>

      <div class="flex flex-wrap gap-2.5">
        <AppButton
          variant="primary"
          size="sm"
          @click="triggerSuccessSwal"
        >
          Alert Sukses
        </AppButton>
        <AppButton
          variant="danger"
          size="sm"
          @click="triggerConfirmSwal"
        >
          Dialog Konfirmasi
        </AppButton>
        <AppButton
          variant="info"
          size="sm"
          @click="triggerToastSwal"
        >
          Toast Notification
        </AppButton>
      </div>
    </div>

    <!-- Day.js Box -->
    <div class="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-800/60 shadow-xs space-y-4">
      <div class="flex items-center justify-between border-b border-slate-100 dark:border-slate-700/60 pb-3">
        <div class="flex items-center gap-2">
          <Icon name="heroicons:clock-20-solid" class="w-5 h-5 text-primary" />
          <h2 class="text-base font-bold">6. Day.js (dayjs)</h2>
        </div>
        <span class="text-xs px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-700 font-mono text-slate-500">Locale Indonesia</span>
      </div>

      <ClientOnly>
        <div class="space-y-2 text-xs">
          <div class="p-2.5 rounded-lg bg-slate-50 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-700 flex justify-between">
            <span class="text-slate-500">Waktu Sekarang:</span>
            <span class="font-bold font-mono text-slate-800 dark:text-slate-200">{{ now }}</span>
          </div>
          <div class="p-2.5 rounded-lg bg-slate-50 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-700 flex justify-between">
            <span class="text-slate-500">Relative Time (fromNow):</span>
            <span class="font-semibold text-primary">{{ pastTime }}</span>
          </div>
          <div class="p-2.5 rounded-lg bg-slate-50 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-700 flex justify-between">
            <span class="text-slate-500">3 Hari ke Depan:</span>
            <span class="font-semibold text-success">{{ futureTime }}</span>
          </div>
        </div>
        <template #fallback>
          <div class="space-y-2 text-xs animate-pulse">
            <div class="p-2.5 rounded-lg bg-slate-50 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-700 flex justify-between">
              <span class="text-slate-400">Waktu Sekarang:</span>
              <span class="text-slate-400 font-mono">Memuat...</span>
            </div>
            <div class="p-2.5 rounded-lg bg-slate-50 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-700 flex justify-between">
              <span class="text-slate-400">Relative Time (fromNow):</span>
              <span class="text-slate-400">Memuat...</span>
            </div>
            <div class="p-2.5 rounded-lg bg-slate-50 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-700 flex justify-between">
              <span class="text-slate-400">3 Hari ke Depan:</span>
              <span class="text-slate-400">Memuat...</span>
            </div>
          </div>
        </template>
      </ClientOnly>
    </div>
  </section>
</template>

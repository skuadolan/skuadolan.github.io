<script setup lang="ts">
import AppCard from '~/components/ui/AppCard.vue'

const CONTACT_EMAIL = 'skuadproduction@gmail.com'
const MAIL_SUBJECT = encodeURIComponent('Hapus akun TargetIn')

useSeoMeta({
  title: 'Hapus Akun TargetIn',
  description: 'Cara menghapus akun TargetIn dan seluruh data di server, lewat app atau email.',
  ogTitle: 'Hapus Akun TargetIn',
  ogType: 'article'
})

const deleted = [
  'Akun TargetIn (login Google) kamu.',
  'Semua catatan keuangan yang tersinkron ke server: transaksi, target, tagihan, hutang, dompet, dan simulasi.',
  'Keanggotaan keluarga. Keluarga yang hanya beranggotakan kamu ikut dihapus.',
  'Laporan masukan yang pernah kamu kirim.'
]
const notDeleted = [
  'Data di HP lain yang masih memakai app tanpa login (mode tamu) tidak terhubung ke akunmu, jadi tidak ikut terhapus.',
  'Data yang diproses Google untuk iklan diatur oleh Kebijakan Privasi Google.'
]
</script>

<template>
  <div class="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-6">
    <header class="space-y-2">
      <h1 class="text-3xl font-extrabold tracking-tight">Hapus Akun TargetIn</h1>
      <p class="text-sm text-slate-600 dark:text-slate-400">
        Aplikasi Android TargetIn oleh SKUAD Production. Ada dua cara menghapus akun dan seluruh datamu.
      </p>
    </header>

    <AppCard title="Cara 1: Lewat aplikasi (langsung)">
      <ol class="list-decimal pl-5 space-y-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
        <li>Buka TargetIn dan pastikan kamu masuk dengan akun Google yang ingin dihapus.</li>
        <li>Buka <strong>Pengaturan</strong>, gulir ke paling bawah, lalu pilih <strong>Hapus akun</strong>.</li>
        <li>Ketik <strong>HAPUS</strong>, lalu konfirmasi. Data di server dan di HP itu langsung dihapus.</li>
      </ol>
    </AppCard>

    <AppCard title="Cara 2: Lewat email (jika app sudah tidak terpasang)">
      <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
        Kirim email ke
        <a :href="`mailto:${CONTACT_EMAIL}?subject=${MAIL_SUBJECT}`" class="text-primary underline">{{ CONTACT_EMAIL }}</a>
        dengan judul <strong>Hapus akun TargetIn</strong>, <strong>dari alamat email akun Google</strong> yang dipakai di TargetIn.
        Kami memakai alamat pengirim untuk memastikan permintaan datang dari pemilik akun,
        lalu menghapus akun dan datanya paling lambat 30 hari sejak email diterima, dan membalas setelah selesai.
      </p>
    </AppCard>

    <AppCard title="Data yang dihapus">
      <ul class="list-disc pl-5 space-y-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
        <li v-for="item in deleted" :key="item">{{ item }}</li>
      </ul>
    </AppCard>

    <AppCard title="Yang tidak ikut terhapus">
      <ul class="list-disc pl-5 space-y-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
        <li v-for="item in notDeleted" :key="item">{{ item }}</li>
      </ul>
      <p class="mt-3 text-sm text-slate-600 dark:text-slate-400">
        Lihat juga <NuxtLink to="/targetin/privacy" class="text-primary underline">Kebijakan Privasi TargetIn</NuxtLink>.
      </p>
    </AppCard>
  </div>
</template>

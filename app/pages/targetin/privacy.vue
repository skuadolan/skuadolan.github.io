<script setup lang="ts">
import AppCard from '~/components/ui/AppCard.vue'

const CONTACT_EMAIL = 'skuadproduction@gmail.com'
const UPDATED_AT = '15 Desember 2026'

useSeoMeta({
  title: 'Kebijakan Privasi TargetIn',
  description: 'Data apa yang dikumpulkan aplikasi TargetIn, untuk apa, dan cara menghapusnya.',
  ogTitle: 'Kebijakan Privasi TargetIn',
  ogType: 'article'
})

const sections = [
  {
    title: '1. Data yang disimpan',
    items: [
      'Tanpa login (mode tamu): semua catatan keuangan hanya tersimpan di HP kamu dan tidak dikirim ke server.',
      'Login dengan Google: kami menerima nama dan email akun Google-mu. Catatan keuangan (transaksi, target, tagihan, hutang, dompet, simulasi) dicadangkan dan disinkronkan ke server TargetIn agar bisa dipulihkan di HP lain.',
      'Fitur Keluarga: hanya nama tampilan dan angka Free Budget yang dibagikan ke anggota keluargamu. Transaksi tidak dibagikan.',
      'Masukan & laporan bug: isi pesan, email akunmu, dan info HP (versi app, versi Android, model HP) jika kamu centang. Hanya terkirim saat kamu menekan Kirim.',
      'Laporan error otomatis: jika pengingat latar belakang gagal, app mengirim jenis error, potongan stack trace, dan model HP. Tidak berisi data keuangan.'
    ]
  },
  {
    title: '2. Untuk apa data dipakai',
    items: [
      'Menjalankan fitur app: sinkronisasi, cadangan, pemulihan, dan fitur Keluarga.',
      'Membalas masukan dan memperbaiki bug.',
      'Menampilkan iklan (lihat bagian 4).',
      'Data tidak dijual dan tidak dipakai untuk penilaian kredit.'
    ]
  },
  {
    title: '3. Pihak lain yang memproses data',
    items: [
      'Supabase: penyedia server dan database TargetIn. Setiap akun hanya bisa membaca datanya sendiri (Row Level Security).',
      'Google: login Google dan iklan AdMob.',
      'Discord: masukan dan laporan error diteruskan ke kanal privat tim pengembang.',
      'Semua pengiriman data memakai koneksi terenkripsi (HTTPS).'
    ]
  },
  {
    title: '4. Iklan',
    items: [
      'TargetIn menampilkan iklan dari Google AdMob. Google dapat memakai Advertising ID dan data diagnostik sesuai Kebijakan Privasi Google (policies.google.com/privacy).',
      'Di wilayah yang mewajibkan persetujuan, app meminta persetujuanmu lewat formulir Google (UMP) sebelum iklan dipersonalisasi.'
    ]
  },
  {
    title: '5. Berapa lama data disimpan',
    items: [
      'Data akun, data tersinkron, dan laporan masukan disimpan sampai akunmu dihapus.',
      'Data di HP tersimpan sampai kamu menghapusnya, menghapus akun, atau meng-uninstall app.'
    ]
  },
  {
    title: '6. Hak dan kendali kamu',
    items: [
      'Cadangkan, pulihkan, ekspor, atau hapus datamu kapan saja di menu Pengaturan.',
      'Hapus akun beserta seluruh data di server: lihat halaman Hapus Akun.',
      'App ini ditujukan untuk pengguna dewasa (18 tahun ke atas).'
    ]
  }
]
</script>

<template>
  <div class="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-6">
    <header class="space-y-2">
      <h1 class="text-3xl font-extrabold tracking-tight">Kebijakan Privasi TargetIn</h1>
      <p class="text-sm text-slate-600 dark:text-slate-400">
        Aplikasi Android TargetIn oleh SKUAD Production. Terakhir diperbarui {{ UPDATED_AT }}.
      </p>
    </header>

    <AppCard v-for="section in sections" :key="section.title" :title="section.title">
      <ul class="list-disc pl-5 space-y-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
        <li v-for="item in section.items" :key="item">{{ item }}</li>
      </ul>
    </AppCard>

    <AppCard title="7. Kontak">
      <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
        Pertanyaan soal privasi atau datamu: kirim email ke
        <a :href="`mailto:${CONTACT_EMAIL}`" class="text-primary underline">{{ CONTACT_EMAIL }}</a>.
        Cara menghapus akun ada di
        <NuxtLink to="/targetin/hapus-akun" class="text-primary underline">halaman Hapus Akun</NuxtLink>.
      </p>
    </AppCard>
  </div>
</template>

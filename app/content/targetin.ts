import type { Locale } from '~/utils/locale'

/**
 * Teks legal TargetIn. Sumber kebenaran: `TargetIn/CONTEXT.md` & teks Kebijakan Privasi di app
 * (CONTEXT.md §6A). Versi `id` yang berlaku; setiap perubahan wajib diperbarui di kedua bahasa (§7B).
 */
export interface LegalSection {
  title: string
  items: string[]
}

export interface PrivacyContent {
  seoTitle: string
  seoDescription: string
  breadcrumb: string
  title: string
  intro: string
  governing: string
  sections: LegalSection[]
  contactTitle: string
  contactBefore: string
  contactMiddle: string
  contactLink: string
}

export interface DeleteAccountContent {
  seoTitle: string
  seoDescription: string
  breadcrumb: string
  title: string
  intro: string
  governing: string
  appTitle: string
  appSteps: string[]
  emailTitle: string
  emailSubject: string
  emailBefore: string
  emailAfter: string
  deletedTitle: string
  deleted: string[]
  notDeletedTitle: string
  notDeleted: string[]
  seeAlso: string
  seeAlsoLink: string
}

export const PRIVACY: Record<Locale, PrivacyContent> = {
  id: {
    seoTitle: 'Kebijakan Privasi TargetIn',
    seoDescription: 'Data apa yang dikumpulkan aplikasi TargetIn, untuk apa, dan cara menghapusnya.',
    breadcrumb: 'Kebijakan Privasi',
    title: 'Kebijakan Privasi TargetIn',
    intro: 'Aplikasi Android TargetIn oleh SKUAD Production. Terakhir diperbarui 17 Desember 2026.',
    governing: 'Tersedia dalam Bahasa Indonesia dan English. Jika ada perbedaan, versi Bahasa Indonesia yang berlaku.',
    sections: [
      {
        title: '1. Data yang disimpan',
        items: [
          'Tanpa login (mode tamu): semua catatan keuangan hanya tersimpan di HP kamu dan tidak dikirim ke server.',
          'Daftar/masuk dengan email: kami menerima nama, email, dan kata sandi. Kata sandi disimpan ter-hash oleh Supabase Auth, jadi kami tidak bisa melihatnya.',
          'Login dengan Google: kami menerima nama dan email akun Google-mu.',
          'Setelah masuk (email atau Google), catatan keuangan (transaksi, target, tagihan, hutang, dompet, simulasi) dicadangkan dan disinkronkan ke server TargetIn agar bisa dipulihkan di HP lain.',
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
          'Brevo: mengirim email konfirmasi pendaftaran dan atur ulang kata sandi; hanya menerima alamat email dan isi email tersebut.',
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
    ],
    contactTitle: '7. Kontak',
    contactBefore: 'Pertanyaan soal privasi atau datamu: kirim email ke',
    contactMiddle: '. Cara menghapus akun ada di',
    contactLink: 'halaman Hapus Akun'
  },
  en: {
    seoTitle: 'TargetIn Privacy Policy',
    seoDescription: 'What data the TargetIn app collects, why, and how to delete it.',
    breadcrumb: 'Privacy Policy',
    title: 'TargetIn Privacy Policy',
    intro: 'TargetIn Android app by SKUAD Production. Last updated December 17, 2026.',
    governing: 'Available in Bahasa Indonesia and English. If the versions differ, the Bahasa Indonesia version prevails.',
    sections: [
      {
        title: '1. Data we store',
        items: [
          'Without signing in (guest mode): all financial records stay on your phone only and are never sent to a server.',
          'Signing up or in with email: we receive your name, email, and password. The password is stored hashed by Supabase Auth, so we cannot see it.',
          'Signing in with Google: we receive your Google account name and email.',
          'Once signed in (email or Google), financial records (transactions, goals, bills, debts, wallets, simulations) are backed up and synced to the TargetIn server so you can restore them on another phone.',
          'Family feature: only your display name and Free Budget figure are shared with your family members. Transactions are not shared.',
          'Feedback & bug reports: the message, your account email, and phone info (app version, Android version, phone model) if you tick the box. Sent only when you tap Send.',
          'Automatic error reports: if a background reminder fails, the app sends the error type, a stack trace excerpt, and the phone model. No financial data is included.'
        ]
      },
      {
        title: '2. How data is used',
        items: [
          'Running app features: sync, backup, restore, and the Family feature.',
          'Replying to feedback and fixing bugs.',
          'Showing ads (see section 4).',
          'Data is not sold and is not used for credit scoring.'
        ]
      },
      {
        title: '3. Other parties that process data',
        items: [
          'Supabase: TargetIn’s server and database provider. Each account can read only its own data (Row Level Security).',
          'Google: Google sign-in and AdMob ads.',
          'Brevo: sends sign-up confirmation and password reset emails; receives only the email address and that email’s content.',
          'Discord: feedback and error reports are forwarded to the development team’s private channel.',
          'All data is sent over encrypted connections (HTTPS).'
        ]
      },
      {
        title: '4. Ads',
        items: [
          'TargetIn shows ads from Google AdMob. Google may use the Advertising ID and diagnostic data under the Google Privacy Policy (policies.google.com/privacy).',
          'In regions that require consent, the app asks for your consent through Google’s form (UMP) before ads are personalized.'
        ]
      },
      {
        title: '5. How long data is kept',
        items: [
          'Account data, synced data, and feedback reports are kept until your account is deleted.',
          'Data on your phone is kept until you delete it, delete your account, or uninstall the app.'
        ]
      },
      {
        title: '6. Your rights and controls',
        items: [
          'Back up, restore, export, or delete your data at any time in Settings.',
          'Delete your account and all server data: see the Delete Account page.',
          'This app is intended for adults (18 years and older).'
        ]
      }
    ],
    contactTitle: '7. Contact',
    contactBefore: 'Questions about privacy or your data: email',
    contactMiddle: '. How to delete your account is on the',
    contactLink: 'Delete Account page'
  }
}

export const DELETE_ACCOUNT: Record<Locale, DeleteAccountContent> = {
  id: {
    seoTitle: 'Hapus Akun TargetIn',
    seoDescription: 'Cara menghapus akun TargetIn dan seluruh data di server, lewat app atau email.',
    breadcrumb: 'Hapus Akun',
    title: 'Hapus Akun TargetIn',
    intro: 'Aplikasi Android TargetIn oleh SKUAD Production. Ada dua cara menghapus akun dan seluruh datamu.',
    governing: 'Tersedia dalam Bahasa Indonesia dan English. Jika ada perbedaan, versi Bahasa Indonesia yang berlaku.',
    appTitle: 'Cara 1: Lewat aplikasi (langsung)',
    appSteps: [
      'Buka TargetIn dan pastikan kamu masuk dengan akun (Google atau email) yang ingin dihapus.',
      'Buka Pengaturan, gulir ke paling bawah, lalu pilih Hapus akun.',
      'Ketik HAPUS, lalu konfirmasi. Data di server dan di HP itu langsung dihapus.'
    ],
    emailTitle: 'Cara 2: Lewat email (jika app sudah tidak terpasang)',
    emailSubject: 'Hapus akun TargetIn',
    emailBefore: 'Kirim email ke',
    emailAfter: 'dengan judul "Hapus akun TargetIn", dari alamat email akun TargetIn-mu (email Google atau email yang kamu daftarkan). Kami memakai alamat pengirim untuk memastikan permintaan datang dari pemilik akun, lalu menghapus akun dan datanya paling lambat 30 hari sejak email diterima, dan membalas setelah selesai.',
    deletedTitle: 'Data yang dihapus',
    deleted: [
      'Akun TargetIn kamu (login Google atau email + kata sandi).',
      'Semua catatan keuangan yang tersinkron ke server: transaksi, target, tagihan, hutang, dompet, dan simulasi.',
      'Keanggotaan keluarga. Keluarga yang hanya beranggotakan kamu ikut dihapus.',
      'Laporan masukan yang pernah kamu kirim.'
    ],
    notDeletedTitle: 'Yang tidak ikut terhapus',
    notDeleted: [
      'Data di HP lain yang masih memakai app tanpa login (mode tamu) tidak terhubung ke akunmu, jadi tidak ikut terhapus.',
      'Data yang diproses Google untuk iklan diatur oleh Kebijakan Privasi Google.'
    ],
    seeAlso: 'Lihat juga',
    seeAlsoLink: 'Kebijakan Privasi TargetIn'
  },
  en: {
    seoTitle: 'Delete Your TargetIn Account',
    seoDescription: 'How to delete your TargetIn account and all server data, in the app or by email.',
    breadcrumb: 'Delete Account',
    title: 'Delete Your TargetIn Account',
    intro: 'TargetIn Android app by SKUAD Production. There are two ways to delete your account and all your data.',
    governing: 'Available in Bahasa Indonesia and English. If the versions differ, the Bahasa Indonesia version prevails.',
    appTitle: 'Option 1: In the app (immediate)',
    appSteps: [
      'Open TargetIn and make sure you are signed in with the account (Google or email) you want to delete.',
      'Open Settings (Pengaturan), scroll to the bottom, and choose Delete account (Hapus akun).',
      'Type HAPUS, then confirm. Data on the server and on that phone is deleted right away.'
    ],
    emailTitle: 'Option 2: By email (if the app is no longer installed)',
    emailSubject: 'Hapus akun TargetIn',
    emailBefore: 'Send an email to',
    emailAfter: 'with the subject "Hapus akun TargetIn", from your TargetIn account email (your Google email or the email you signed up with). We use the sender address to confirm the request comes from the account owner, then delete the account and its data within 30 days of receiving the email, and reply once it is done.',
    deletedTitle: 'Data that is deleted',
    deleted: [
      'Your TargetIn account (Google sign-in or email + password).',
      'All financial records synced to the server: transactions, goals, bills, debts, wallets, and simulations.',
      'Your family memberships. A family whose only member is you is deleted too.',
      'Any feedback reports you have sent.'
    ],
    notDeletedTitle: 'What is not deleted',
    notDeleted: [
      'Data on other phones that use the app without signing in (guest mode) is not linked to your account, so it is not deleted.',
      'Data processed by Google for ads is governed by the Google Privacy Policy.'
    ],
    seeAlso: 'See also the',
    seeAlsoLink: 'TargetIn Privacy Policy'
  }
}

/**
 * Program penguji tertutup (Google Play, track Alpha). Nilai cadangan statis: dipakai bila
 * RPC `tester_stats()` Supabase TargetIn tidak dikonfigurasi/gagal (CONTEXT.md §7E). Update lalu deploy:
 * - `optedIn`: angka "Penguji" di Dasbor Play Console (tidak bisa dibaca otomatis).
 * - `required`: syarat minimum Google; `max`: target kursi (lewat dari ini tetap boleh bergabung).
 * - `testingStart`: isi ISO saat penguji opt-in mencapai `required`; sebelum itu `null`.
 * - Reset tampilan: `optedIn: 0` dan `testingStart: null`.
 */
export const TESTER_PROGRAM = {
  devStart: '2026-10-14T00:00:00+07:00',
  optedIn: 0,
  required: 12,
  max: 21,
  testingDays: 14,
  testingStart: null as string | null,
  groupUrl: 'https://groups.google.com/g/skuad-production',
  optInUrl: 'https://play.google.com/apps/testing/com.skuadproduction.targetin.app',
  storeUrl: 'https://play.google.com/store/apps/details?id=com.skuadproduction.targetin.app'
} as const

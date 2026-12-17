# 📌 CONTEXT.md — Domain State & Verification Contract

> **Aturan Mutlak:** Dokumen ini adalah *Single Source of Truth* spesifik proyek Skuad Production. Disusun pada fase Planning (`sdlc-planning`) dan menjadi referensi *immutable* selama fase Delivery (`sdlc-delivery`).

---

## 1. Stack & Verification Commands
Perintah otomatis yang wajib dijalankan sebelum menyatakan pekerjaan selesai atau saat melakukan audit:

- **Stack Utama:** Nuxt 4 (Vue 3.5+), TypeScript 5.9+, Tailwind CSS v3, Supabase BaaS (PostgreSQL)
- **Typecheck / Static Analysis:** `npm run typecheck`
- **Linter / Formatter Check:** `npm run typecheck`
- **Client & Unit Automated Test:** `npm run test`
- **Build / Static Site Generation Check:** `npm run generate`
- **UI Design System / Base Components Path:** `app/components/ui/` ([`AppButton.vue`](file:///home/wannacry021/Public/Project/Skuad/skuadproduction.github.io/app/components/ui/AppButton.vue), [`AppCard.vue`](file:///home/wannacry021/Public/Project/Skuad/skuadproduction.github.io/app/components/ui/AppCard.vue), [`AppInput.vue`](file:///home/wannacry021/Public/Project/Skuad/skuadproduction.github.io/app/components/ui/AppInput.vue), [`AppModal.vue`](file:///home/wannacry021/Public/Project/Skuad/skuadproduction.github.io/app/components/ui/AppModal.vue))

---

## 2. Isolasi Data & Otorisasi (Multi-Tenancy / Ownership)
- **Peran Akses Utama:**
  - `anon` (Pengunjung Publik): Read-only pada data yang dipublikasikan (bukan status `draft`).
  - `authenticated` (Pengurus Komunitas / Admin): Akses penuh CRUD melalui dashboard cloud BaaS / Supabase.
- **Aturan Keamanan RLS:**
  - Database PostgreSQL wajib mengaktifkan Row Level Security (RLS) pada seluruh tabel komunitas.
  - Anon key pada sisi klien dilarang memiliki izin `INSERT`, `UPDATE`, atau `DELETE`. Seluruh modifikasi konten wajib melewati otentikasi admin.

---

## 3. Domain Entities & Boundaries

| Entitas / Tabel | Kolom Kunci & Presisi | Strategi Konkurensi / Caching | Keterangan |
| :--- | :--- | :--- | :--- |
| `community_events` | `id (UUID)`, `slug (UNIQUE)`, `status`, `discipline`, `event_date (TIMESTAMPTZ)` | RLS Read-only + Stale-While-Revalidate (30m TTL via `useStorage`) | Mengelola agenda meetup, workshop, dan webinar |
| `community_projects` | `id (UUID)`, `slug (UNIQUE)`, `discipline`, `status`, `featured (BOOLEAN)` | RLS Read-only + Client cache SWR | Portofolio karya member lintas disiplin ilmu |
| `squad_members` | `id (UUID)`, `discipline`, `is_core (BOOLEAN)`, `order_index (INT >= 0)` | RLS Read-only + Client cache SWR | Profil pengurus inti dan kontributor aktif |
| `community_resources` | `id (UUID)`, `slug (UNIQUE)`, `category`, `discipline`, `read_time_minutes (> 0)` | RLS Read-only + Client cache SWR | Feed artikel, tutorial, dan asset pack belajar |
| `community_metrics` | `id (UUID)`, `key (UNIQUE)`, `value (BIGINT >= 0)`, `order_index (INT >= 0)` | RLS Read-only + Client cache SWR | Counter statistik pencapaian komunitas |

---

## 4. Critical Business Invariants
Daftar aturan bisnis mutlak yang tidak boleh dilanggar dalam kondisi apa pun:

1. **Invarian Draft Protection:** Entitas berstatus `draft` dilarang keras tampil atau dapat diakses oleh publik anonim di frontend.
2. **Invarian Non-Negative Counter:** Nilai statistik (`value` pada `community_metrics`) dan urutan tampil (`order_index`) wajib bernilai integer non-negatif (`CHECK >= 0`).
3. **Invarian Multi-Discipline Consistency:** Setiap event, proyek, resource, dan profil squad wajib terikat pada salah satu dari 3 disiplin valid: `'tech'`, `'game_dev'`, atau `'creative'`.
4. **Invarian Zero Broken Window (Offline Fallback):** Landing page wajib memiliki data *default fallback* statis. Jika request ke endpoint BaaS gagal atau terkena timeout/offline, UI wajib tetap me-render konten fallback secara anggun tanpa crash atau blank screen.
5. **Invarian Layout Shift Prevention (CLS = 0):** Selama pemuatan data asinkron dari BaaS, UI wajib menampilkan komponen *Skeleton Loader* dengan dimensi rasio yang presisi untuk mencegah pergeseran tata letak.

---

## 5. State Machine Transitions (FSM)

### A. Entitas: `community_events`
- **Status Valid:** `draft` · `upcoming` · `registration_open` · `ongoing` · `completed` · `cancelled`
- **Transisi Diizinkan:**
  - `draft` → `upcoming` (Aktor: Admin; Syarat: Judul, tanggal, dan lokasi lengkap)
  - `upcoming` → `registration_open` (Aktor: Admin / Cron; Syarat: `rsvp_url` terisi valid)
  - `registration_open` → `ongoing` (Aktor: Admin / Auto-time; Syarat: Jadwal hari-H tercapai)
  - `ongoing` → `completed` (Aktor: Admin / Auto-time; Syarat: Acara selesai, `recording_url` opsional)
  - `upcoming` / `registration_open` → `cancelled` (Aktor: Admin; Syarat: Alasan pembatalan dicatat)
- **Transisi Terlarang:**
  - `completed` → `draft` / `upcoming` (Ditolak: Arsip acara bersifat permanen).
  - `draft` → `ongoing` (Ditolak: Dilarang melewati fase pengumuman/registrasi).

### B. Entitas: `community_projects`
- **Status Valid:** `active` · `featured` · `archived`
- **Transisi Diizinkan:**
  - `active` → `featured` (Aktor: Admin; Syarat: Proyek memiliki thumbnail, demo/repo URL, dan kurasi minimum)
  - `featured` → `active` (Aktor: Admin; Syarat: Rotasi etalase berkala)
  - `active` / `featured` → `archived` (Aktor: Admin; Syarat: Proyek sudah tidak aktif dikembangkan)
- **Transisi Terlarang:** Proyek yang belum memiliki demo atau repositori publik dilarang diubah statusnya menjadi `featured`.

---

## 6. Halaman Legal Projek Komunitas (Backlog — belum dikerjakan)
Repo ini menaungi projek-projek komunitas, sehingga halaman legal publik setiap projek di-host di sini (statis, tanpa data BaaS, wajib ikut `npm run generate`).

### A. TargetIn (Android, `com.skuadproduction.targetin.app`)
Dibutuhkan untuk Google Play Console (formulir Data Safety & kebijakan penghapusan akun). Rute yang direncanakan:

| Rute | Wajib Play karena | Isi minimum |
| :--- | :--- | :--- |
| `/product/targetin/privacy` | App mengumpulkan email akun & memakai AdMob | Data yang dikumpulkan (email akun; data keuangan untuk backup/sync; pesan masukan + email akun + info HP opsional; laporan error worker), tujuan (fungsi app & dukungan), tidak dijual/dibagikan, HTTPS, AdMob/UMP, masa simpan, cara hapus, kontak |
| `/product/targetin/delete-account` | App bisa membuat akun → wajib ada jalur hapus di luar app | Langkah di app (Pengaturan → Hapus akun → ketik `HAPUS`), jalur manual via email bagi yang sudah tidak punya app, data yang dihapus (akun, data tersinkron, keluarga yang hanya beranggotakan dirinya, laporan masukan) vs yang tidak (data lokal di HP) |

- **Sumber kebenaran isi:** `TargetIn/CONTEXT.md` (§J Feedback, §Dompet, sinkronisasi Supabase) dan teks Kebijakan Privasi di app (`SettingsScreen.kt`). Halaman web wajib konsisten dengan keduanya.
- **Status:** halaman dibuat di `app/pages/product/targetin/privacy.vue` & `delete-account.vue`, teks dua bahasa di `app/content/targetin.ts` (prerender di `nuxt.config.ts`), `public/app-ads.txt` berisi publisher AdMob TargetIn.
- **Diputuskan (2026-12-15):** email kontak privasi/hapus akun = `skuadproduction@gmail.com` (publik di halaman). Permintaan hapus via email diproses maks. 30 hari, verifikasi dari alamat pengirim = email akun Google.
- **Masa simpan:** data akun & laporan masukan disimpan sampai akun dihapus (belum ada penghapusan otomatis berkala).
- **Pindah rute (2026-12-16):** `/targetin/privacy` → `/product/targetin/privacy`, `/targetin/hapus-akun` → `/product/targetin/delete-account`. Aman karena URL lama belum tayang & belum didaftarkan di Play Console. URL yang didaftarkan ke Play = versi default (Indonesia, tanpa `?lang`).

---

## 7. Struktur Situs, Bahasa, Tema & Brand (Disepakati 2026-12-16)

### A. Peta Rute
| Rute | Isi | Render | Navigasi publik |
| :--- | :--- | :--- | :--- |
| `/` | Beranda: hero, 3 pilar, kartu produk, ajakan gabung Discord (`https://bit.ly/joinSKUAD`) | prerender | ya |
| `/about` | Cerita SKUAD (SKumpulan Arek Dolan), visi, kontak | prerender | ya |
| `/product` | Daftar produk | prerender | ya |
| `/product/<produk>` | Halaman produk (mis. `targetin`: deskripsi, status "Uji coba tertutup", tautan legal) | prerender | via `/product` |
| `/product/<produk>/privacy` · `/product/<produk>/delete-account` | Halaman legal per produk | prerender | footer |
| `/product/targetin/tester` | Rekrut penguji closed testing: durasi development, progres penguji (min 12, target 21, tetap dibuka lewat 21), hitung mundur 14 hari, 3 langkah gabung (Google Group → opt-in → Play Store), showcase screenshot | prerender | via `/product/targetin` |
| `/trial/showcase` | Beranda komunitas lama (data contoh) | prerender | **tidak** |
| `/trial/library` | Showcase Library lama (`/about` lama) | prerender | **tidak** |
| `/trial/admin` | Admin SPA lama | `ssr: false` | **tidak** |

- Produk = folder statis `app/pages/product/<produk>/` (bukan rute dinamis `[slug]`), agar SSG GitHub Pages tidak perlu daftar prerender manual.
- **Invarian Demo Jujur:** semua `/trial/**` wajib berlabel "DEMO — data contoh", ber-`noindex`, di-`Disallow: /trial/` pada `public/robots.txt`, dan tidak ditautkan dari navigasi/footer publik. Data karangan (`app/data/communityFallback.ts`) dilarang tampil di luar `/trial/**`.

### B. Bahasa (i18n)
- Locale: `id` (default) dan `en`. **Path/slug sama untuk semua bahasa**; hanya isi yang berganti.
- Pemilihan bahasa lewat query `?lang=id|en`. Urutan prioritas: `?lang` di URL → pilihan tersimpan (cookie) → bahasa browser (otomatis) → `id`.
- Ganti bahasa dari tombol ID/EN di header memperbarui `?lang` di URL (tautan bisa dibagikan) dan menyimpan pilihan.
- `/trial/**` hanya bahasa Indonesia (di luar i18n).
- Halaman legal tersedia dua bahasa; **versi Indonesia yang berlaku** bila ada perbedaan (dinyatakan di halaman). Setiap perubahan isi legal wajib diperbarui di kedua bahasa dalam commit yang sama.
- **Trade-off yang diterima pengguna:** HTML hasil `npm run generate` selalu berbahasa Indonesia; versi `en` baru tampil setelah JavaScript jalan (sekilas teks Indonesia muncul dulu), dan SEO berbahasa Inggris lemah.

### C. Tema
- Mode terang & gelap, tombol ganti tema di header (`@nuxtjs/color-mode`, sudah terpasang; default ikut sistem).

### D. Brand
- Nama: **SKUAD Production** (SKUAD = SKumpulan Arek Dolan). Domain `skuadolan.github.io` sementara; custom domain ditunda.
- 3 pilar: **IT · Game · Explorer**.
- Logo: "Stik Berkacamata" varian **K2 shield kilap** (diputuskan 2026-12-16, menggantikan G1 dua lensa) — stik game navy berkacamata ski oranye satu lensa lebar dengan lekuk hidung; sisi kiri lensa prompt `>_` (IT & Game), sisi kanan bukit hijau + matahari (Explorer), garis kilap diagonal putih. Favicon (`favicon.svg`, `favicon.ico`) memakai K2 **tanpa** garis kilap agar tajam di 16–32px; `logo-mark.svg` dan `apple-touch-icon.png` dengan kilap. Sumber desain: https://claude.ai/artifact/1Q81tp7FwZpP4JSrJKkfUJ (artboard "Eksperimen · kacamata shield", K2).
- Palet: navy `#1F2E44`, oranye `#EE7F22`, hijau `#2E9E6B`, biru `#3B6FD8`, kuning `#FFC23C`, krem `#FFF8EF`. Oranye & kuning **bukan** untuk teks di atas latar terang (kontras < 4.5:1). Font: Space Grotesk (judul), Inter (isi).
- Wordmark "SKUAD Production" di header = teks HTML, bukan bagian dari gambar logo.
- Rotasi logo (diputuskan 2026-12-16): **ikon kecil tegak** (favicon, apple-touch-icon, logo header; header hanya miring 10° saat hover/fokus, mati bila `prefers-reduced-motion`). **Ilustrasi besar miring 10°** (hero beranda, kartu logo di `/about`, halaman error/404). Momen santai lain boleh memakai versi miring; jangan untuk aset ukuran kecil (≤ 64px) atau aset resmi seperti pendaftaran merek, yang memakai versi tegak.
- Ikon produk disalin dari repo produk masing-masing, mis. `TargetIn/docs/brand/targetin-icon.svg` → `public/products/targetin/icon.svg`. Jangan menggambar ulang ikon produk di repo ini.

### E. Di Luar Lingkup (siklus ini)
**Pengecualian (disetujui pengguna 2026-12-17):** `/product/targetin/tester` membaca RPC publik `tester_stats()` milik Supabase TargetIn (migration `TargetIn/supabase/migrations/20261222000000_public_stats.sql`), hanya angka (tanpa email/ID), dari browser setelah mount. Env `NUXT_PUBLIC_TARGETIN_SUPABASE_URL` / `NUXT_PUBLIC_TARGETIN_SUPABASE_PUBLISHABLE_KEY` (GitHub repo variables; terpisah dari `NUXT_PUBLIC_SUPABASE_*` milik `/trial/**`). Urutan angka: override manual `public_stats.targetin_testers` (diisi dari Play Console) → hitungan otomatis akun terverifikasi → `TESTER_PROGRAM` statis bila env kosong/RPC gagal. Label mengikuti `source` (`manual`/`auto`) agar angka perkiraan tidak tampil sebagai angka resmi Google.

Selain pengecualian di atas: Supabase/BaaS untuk konten publik, event, profil anggota, statistik, artikel, FAQ; custom domain; logo wordmark untuk merchandise (perlu text-to-path).

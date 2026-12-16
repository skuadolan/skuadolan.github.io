# TODO — skuadolan.github.io (halaman legal TargetIn)

Rujukan isi: `CONTEXT.md` §6 dan `TargetIn/CONTEXT.md` (§J feedback, §12 dompet, sinkronisasi Supabase).

## Menunggu (bergantung pada Google Play)
- [x] Tunggu email persetujuan verifikasi identitas Google Play (`skuadproduction@gmail.com`)
- [x] Verifikasi nomor telepon kontak di Konsol Play (setelah identitas disetujui)

## Sekarang (bisa dikerjakan)
- [x] Putuskan **email kontak** privasi & hapus akun (dipakai di halaman web dan Play Console)
- [x] Buat halaman `/targetin/privacy`: data yang dikumpulkan, tujuan, tidak dijual, HTTPS, AdMob/UMP, masa simpan, cara hapus, kontak
- [x] Buat halaman `/targetin/hapus-akun`: langkah di app (Pengaturan → Hapus akun → ketik `HAPUS`), jalur manual via email, data yang dihapus vs tidak
- [x] Pastikan teks kedua halaman sesuai teks Kebijakan Privasi di app (`SettingsScreen.kt`)
- [x] Buat `app-ads.txt` di root situs (isi dari AdMob setelah app ditambahkan)
- [x] Jalankan `npm run generate`, pastikan kedua rute terbuka di hasil build

## Struktur situs, bahasa, tema & logo (disepakati 2026-12-16)
Rujukan: `CONTEXT.md` §7. Desain logo: https://claude.ai/artifact/1Q81tp7FwZpP4JSrJKkfUJ (artboard "Logo final"). Rencana palet ungu & mockup A+ sebelumnya **dibatalkan**, palet baru mengikuti logo.
- [x] Pindah demo template: `/` → `/trial/showcase`, `/about` → `/trial/library`, `/admin` → `/trial/admin`; label "DEMO — data contoh", `noindex`, `Disallow: /trial/` di `public/robots.txt`; perbarui `routeRules`
- [x] Pindah legal: `/targetin/privacy` → `/product/targetin/privacy`, `/targetin/hapus-akun` → `/product/targetin/delete-account` (+ tautan silang & `routeRules`)
- [x] Pasang logo: `public/favicon.svg`, `public/favicon.ico`, `public/apple-touch-icon.png`, `public/logo-mark.svg` + tag `<link>` di `nuxt.config.ts`
- [x] Ganti `appName` & judul/meta "Nuxt Frontend Template" → "SKUAD Production"
- [x] Layout baru: header (logo + Produk, Tentang, tombol ID/EN, tombol tema, "Gabung Discord"), footer (©, kontak, tautan legal per produk); hapus badge SSR/CSR
- [x] i18n `id` (default) / `en` via `?lang=`: prioritas `?lang` → cookie → bahasa browser → `id`; path sama untuk semua bahasa (tanpa dependensi baru: `utils/locale.ts` + `composables/useSiteLocale.ts` + `plugins/locale.client.ts`)
- [x] Halaman baru: `/` (hero, 3 pilar IT · Game · Explorer, kartu produk, Discord), `/about`, `/product`, `/product/targetin`
- [x] Teks halaman legal versi `en` + catatan "versi Indonesia yang berlaku"
- [x] Token warna terang & gelap dari palet logo; tombol/tautan ≥ 44px; kontras WCAG AA di kedua tema; responsif di HP
- [x] Verifikasi: `npm run typecheck` · `npm run test` · `npm run generate` (cek semua rute ada di hasil build, `/trial/**` ber-`noindex`)
- [ ] Merge `docs/targetin-legal-pages` → `main` dan push (**hanya setelah pengguna setuju eksplisit**), tunggu GitHub Actions deploy

## Setelah deploy
- [ ] Cek URL publik `/product/targetin/privacy` & `/product/targetin/delete-account` bisa dibuka tanpa login (juga dengan `?lang=en`)
- [ ] Cek `app-ads.txt` bisa diakses di root domain
- [ ] Masukkan kedua URL di Konsol Play → App content (Privacy policy, Delete account) dan Data Safety
- [ ] Update `CONTEXT.md` §6: centang item yang sudah selesai, dan catat alamat email kontak yang dipakai

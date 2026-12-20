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
- [x] Merge `docs/targetin-legal-pages` → `main` (PR #1, 2026-12-16), deploy GitHub Actions selesai

## Setelah deploy
- [x] Cek URL publik `/product/targetin/privacy/` & `/product/targetin/delete-account/` → 200 tanpa login (2026-12-16; tanpa `/` di akhir → 301). Versi `?lang=en` belum dicek
- [x] Cek `app-ads.txt` bisa diakses di root domain (200)
- [ ] Masukkan kedua URL di Konsol Play → App content (Privacy policy, Delete account) dan Data Safety (URL hapus akun sudah diisi di Data Safety, pakai `/` di akhir). Kemungkinan sudah: `TargetIn/TODO.md` mencatat semua formulir Konten aplikasi terisi — konfirmasi lalu centang
- [ ] Update `CONTEXT.md` §6: centang item yang sudah selesai, dan catat alamat email kontak yang dipakai

## Miss: TargetIn sekarang juga login email + sandi (ditemukan 2026-12-16)
TargetIn 2.5.2 menambah daftar/masuk email + sandi (Supabase Auth, email konfirmasi & reset sandi lewat Brevo). Kedua halaman masih menulis login **Google saja**. Perbaiki sebelum review Play, supaya cocok dengan app & isian Keamanan Data.
- [x] `/product/targetin/delete-account`: Cara 1 "masuk dengan akun Google" → "masuk dengan akunmu (Google atau email)"; Cara 2 "dari alamat email akun Google" → "dari alamat email akun TargetIn-mu"; "Akun TargetIn (login Google)" → "Akun TargetIn (Google atau email + sandi)"
- [x] `/product/targetin/privacy`: tambah "Daftar/masuk dengan email: email, nama, sandi (disimpan ter-hash oleh Supabase Auth, kami tidak bisa melihatnya)"
- [x] `/product/targetin/privacy`: tambah pemroses pihak ketiga **Brevo** (mengirim email konfirmasi & reset sandi; menerima alamat email) dan **Supabase** (penyimpanan akun & data sinkron)
- [x] Versi `en` kedua halaman ikut diperbarui
- [ ] Samakan dengan teks Kebijakan Privasi di app (`TargetIn/.../SettingsScreen.kt` ~1727, masih "Jika login Google…"). Dikerjakan di rilis app 2.5.4: lihat `TargetIn/TODO.md` §3
- [x] Verifikasi: `npm run typecheck` · `npm run test` · `npm run generate`, lalu commit + push (**hanya setelah pengguna setuju**)


## Halaman penguji `/product/targetin/tester` (2026-12-17)
- [x] Jalankan migration `TargetIn/supabase/migrations/20261222000000_public_stats.sql` di Supabase prod (SQL Editor) — 2026-12-17, RPC 200, tabel 401 untuk anon, CORS ok
- [x] GitHub repo → Settings → Secrets and variables → Actions → **Variables** (2026-12-17): `NUXT_PUBLIC_TARGETIN_SUPABASE_URL`, `NUXT_PUBLIC_TARGETIN_SUPABASE_PUBLISHABLE_KEY` (sama dengan app TargetIn)
- [x] Merge `feat/targetin-tester-page` → `main` (PR #3, 2026-12-17): `/product/targetin/tester/` 200, angka live dari Supabase prod tampil
- [x] OAuth `In production` (2026-12-20); promosi tinggal menunggu tes login Google akun di luar Test users (lihat `TargetIn/TODO.md` §1)
- [x] Merge `chore/google-site-verification` → `main` (PR #4, 2026-12-17; file `public/google8055a7cbe624bfd3.html` 200, **jangan dihapus**) → Search Console terverifikasi
- [ ] **Domain sendiri** sebelum rilis publik: brand verification OAuth menolak `github.io` (2026-12-20). Tambah `public/CNAME`, ganti URL di `nuxt.config.ts`, DNS A 185.199.108–111.153 + CNAME `www`, GitHub Pages custom domain + Enforce HTTPS. File `google8055…html` boleh dihapus setelah pindah
- [ ] Selama testing: isi `public_stats.targetin_testers` dari Dasbor Play Console (kosong = hitungan otomatis); saat 12 penguji isi `targetin_testing_start` (ISO)

## Ide nanti (bukan siklus ini, fokus sekarang: halaman penguji)
Keduanya butuh login Supabase di situs + persetujuan pengecualian baru di `CONTEXT.md` §7E.
- [ ] **Laporan TargetIn via web:** lihat laporan/riwayat keuangan akun TargetIn dari situs (login email/Google → baca data sendiri lewat RLS `user_id = auth.uid()`). Butuh: halaman login, Google OAuth redirect ke `skuadolan.github.io`, update Kebijakan Privasi. Pengembangan besar.
- [ ] **Hapus akun mandiri via web:** login → ketik `HAPUS` → RPC `delete_my_account()`. Tidak wajib untuk Play (halaman `/product/targetin/delete-account` + email sudah memenuhi). Cek dulu perilaku app saat akun dihapus dari luar (sesi tidak valid saat sync).

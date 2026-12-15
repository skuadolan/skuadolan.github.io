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

## Setelah deploy
- [ ] Cek URL publik kedua halaman bisa dibuka tanpa login
- [ ] Cek `app-ads.txt` bisa diakses di root domain
- [ ] Masukkan kedua URL di Konsol Play → App content (Privacy policy, Delete account) dan Data Safety
- [ ] Update `CONTEXT.md` §6: centang item yang sudah selesai, dan catat alamat email kontak yang dipakai

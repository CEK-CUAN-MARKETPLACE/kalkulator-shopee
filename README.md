# CEK CUAN MARKETPLACE V2

Kalkulator biaya marketplace, harga jual, dan profit seller. Aplikasi produksi memakai desain dan alur **Preview V2 yang sudah direview**.

## Status publikasi

- **Preview teknis sementara (GitHub Pages):** https://ridwanpangestu0706-prog.github.io/kalkulator-shopee/
- **Panduan preview:** https://ridwanpangestu0706-prog.github.io/kalkulator-shopee/panduan.html
- **Hosting komersial final:** belum dipublikasikan. Target hosting adalah Netlify Free; ikuti [panduan deploy Netlify](./DEPLOY-NETLIFY.md).
- **Jangan gunakan GitHub Pages sebagai tautan penjualan komersial.** Gunakan URL Netlify setelah deploy dan pengujian selesai.

GitHub Pages dipertahankan sementara agar preview lama tidak putus sebelum hosting pengganti aktif. Kalkulator lama diarsipkan sebagai `legacy-calculator-v1.html` dan tidak masuk paket produksi.

## Fungsi V2

1. Pilih marketplace, status penjual, tanggal transaksi, serta channel Blibli bila diperlukan.
2. Cari kategori/subkategori produk di database.
3. Pakai tarif referensi bila tersedia dan masih sesuai periode. Isi manual dari Seller Centre/Seller Center bila kategori, akun, atau tanggal transaksi memerlukan tarif lain.
4. Aktifkan program dan biaya tambahan yang benar-benar berlaku.
5. Masukkan HPP, diskon penjual, kuantitas satu SKU, target profit, dan pembulatan.
6. Hitung harga jual rekomendasi, rincian biaya, uang bersih masuk, dan profit operasional.
7. Mode pesanan multi-produk juga tersedia; tarif per SKU harus diperiksa dan dimasukkan sesuai kondisi akun.

Profil toko disimpan lokal di browser/perangkat pengguna; tidak tersinkron antarperangkat.

## Paket produksi

Workflow GitHub Actions **Build and package CEK CUAN MARKETPLACE web** membangun folder `dist/`, menjalankan `npm test`, lalu mengunggah artifact siap deploy. Konfigurasi Netlify ada pada `netlify.toml`:

- Build command: `npm run build && npm test`
- Publish directory: `dist`
- Node.js: `22`

Lima file dataset yang dipakai aplikasi:
1. `marketplace-fees-2026-11-25.json` — database utama.
2. `data/fee-database-status-2026-12-14.json` — status/metadata cakupan database.
3. `data/shopee-supplemental-categories-secondary-2026-12-14.json` — label pencarian tambahan Shopee, manual-only.
4. `data/tiktok-tokopedia-platform-commission-official-2026-05-18.json` — 1.105 tarif dasar resmi untuk periode 18 Mei–21 Desember 2026.
5. `data/tiktok-tokopedia-dynamic-commission-2026-09-16.json` — 30 kelompok Komisi Dinamis.

Node.js 22 atau lebih baru:

```bash
npm run build
npm test
```

## Status data dan batas akurasi

- **Shopee:** 312 baris tarif kategori merupakan kompilasi sumber sekunder, bukan tabel resmi Shopee. Tambahan 112 label hanya untuk pencarian dan tidak mengisi tarif otomatis. Cocokkan tarif kategori, program, dan status ke Seller Centre.
- **TikTok Shop/Tokopedia:** 1.105 tarif dasar dari PDF publik Seller University berlaku 18 Mei–21 Desember 2026. Perubahan diumumkan mulai 22 Desember 2026; isi tarif baru dari Seller Center. Komisi Dinamis 30 kelompok diperiksa 16 September 2026; pastikan masih berlaku.
- **Lazada:** daftar kategori membantu pencarian, tetapi tarif komisi berjalan perlu dimasukkan manual.
- **Blibli:** tarif kategori/channel hanya referensi bila tersedia dan tetap harus dicocokkan dengan kontrak akun.
- Logistik, affiliate, program, pajak, batas maksimum, basis biaya, dan pengecualian dapat berbeda menurut akun/order. Kalkulator adalah alat estimasi, bukan pengganti settlement resmi.

## Status untuk dijual

Aplikasi V2 dan panduannya sudah dibangun serta lulus tes otomatis. **Hosting Netlify final dan listing Lynk.id belum dipublikasikan.** Pembayaran, login pembeli, kode aktivasi, lisensi lifetime, dan pembatasan akses belum tersedia. URL aplikasi yang ada bersifat publik sehingga siapa pun yang memiliki tautan dapat membuka aplikasi. Jangan menjualnya sebagai akses privat/eksklusif per pembeli atau mengklaim proteksi anti-sharing.

Input diproses di browser. Tidak ada sinkronisasi profil atau data antarperangkat. QA otomatis tidak menggantikan uji manual di HP/browser, PWA offline, dan pencocokan hasil dengan settlement toko nyata.

## Dokumen

- [Panduan pengguna V2](./panduan.html)
- [Panduan deploy Netlify Free](./DEPLOY-NETLIFY.md)
- [Paket penjualan Lynk.id](./PAKET-PENJUALAN-LYNKID.md)
- [Pesan pengiriman pembeli](./PESAN-PENGIRIMAN-PEMBELI.txt)
- [Riset profil dan biaya marketplace](./RISET-PROFIL-DAN-BIAYA-MARKETPLACE.md)
- [Referensi tarif Shopee](./REFERENSI-TARIF-SHOPEE.md)
- [Audit teknis](./AUDIT-TEKNIS.md)

# CEK CUAN MARKETPLACE V2

Kalkulator biaya marketplace, harga jual, dan profit seller. Aplikasi produksi memakai desain dan alur **Preview V2 yang sudah direview**.

## Status publikasi

- **Repository sumber:** https://github.com/CEK-CUAN-MARKETPLACE/kalkulator-shopee
- **Cloudflare Worker:** `cek-cuan-marketplace` — build terbaru dari repository organisasi sudah berhasil.
- **URL produksi beridentitas brand:** menunggu penggantian subdomain akun `workers.dev`.
- **Rute Produk 1 setelah subdomain final tersedia:** `/produk-01-shopee/index.html`.
- **Panduan Produk 1 setelah subdomain final tersedia:** `/produk-01-shopee/panduan.html`.
- Tautan GitHub Pages lama bukan tautan distribusi atau penjualan. Jangan gunakan sebagai URL produk.

Subdomain `workers.dev` akun masih dalam proses rebranding. Jangan salin URL sementara ke listing Lynk.id atau pesan pengiriman pembeli sebelum tautan final diuji.

## Produk 01 — CEK CUAN Shopee Calculator

- [Buka aplikasi Shopee Calculator](./produk-01-shopee/index.html)
- [Panduan pengguna](./produk-01-shopee/panduan.html)
- [Materi listing Lynk.id](./produk-01-shopee/MATERI-LYNKID.md)

Produk Shopee mandiri dibangun di folder `produk-01-shopee/`. Tarif administrasi kategori harus diisi dari Seller Centre; lihat dokumentasi sumber tarif sebelum menggunakan angka.

## Produk 02 — CEK CUAN TikTok Shop Calculator

- [Buka aplikasi TikTok Shop Calculator](./produk-02-tiktok-shop/index.html)
- [Panduan pengguna](./produk-02-tiktok-shop/panduan.html)
- Status: prototipe awal; tarif 22 Desember 2026 dan QA akhir masih perlu diverifikasi.

## Produk 01 — CEK CUAN Shopee Seller Profit Kit

- [Buka aplikasi](./produk-01-shopee/index.html)
- [Panduan](./produk-01-shopee/panduan.html)
- [Riset pasar, tarif, dan USP](./produk-01-shopee/DATA-TARIF.md)
- [Paket & materi Lynk.id](./produk-01-shopee/MATERI-LYNKID.md)
- [Bonus template](./produk-01-shopee/bonus/)

## Fungsi V2

1. Pilih marketplace, status penjual, tanggal transaksi, serta channel Blibli bila diperlukan.
2. Cari kategori/subkategori produk di database.
3. Pakai tarif referensi bila tersedia dan masih sesuai periode. Isi manual dari Seller Centre/Seller Center bila kategori, akun, atau tanggal transaksi memerlukan tarif lain.
4. Untuk Shopee Non-Star, masukkan tanggal upload produk pertama dan jumlah pesanan selesai sebelum transaksi bila perlu menghitung pengecualian 50 pesanan pertama.
5. Aktifkan program dan biaya tambahan yang benar-benar berlaku. Admin 0% hanya diterapkan setelah dikonfirmasi di Seller Centre; tarif XTRA dapat di-override.
6. Masukkan HPP, diskon penjual, kuantitas satu SKU, target profit, dan pembulatan.
7. Hitung harga jual rekomendasi, rincian biaya, uang bersih masuk, dan profit operasional.
8. Aplikasi menghitung satu SKU per simulasi. Kuantitas adalah jumlah unit dari SKU yang sama dalam satu pesanan.

Aplikasi tidak memiliki daftar profil toko tersimpan atau sinkronisasi akun. Input diproses di browser.

## Paket produksi

Workflow GitHub Actions **Build and package CEK CUAN MARKETPLACE web** membangun folder `dist/`, menjalankan `npm test`, lalu mengunggah artifact siap deploy. Hosting produksi menggunakan Cloudflare Workers; konfigurasi Netlify lama hanya arsip:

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

## Status rilis (15 Desember 2026)

Worker publik sudah menyajikan service worker dengan cache `cek-cuan-marketplace-v7` pada pemeriksaan publik. Rilis kode v7 dengan input pengecualian Non-Star Shopee telah lulus 87 tes otomatis dan paket produksi berhasil dibuat. Untuk kelanjutan proyek, status tes dianggap lulus sesuai instruksi pemilik proyek. Listing Lynk.id belum diterbitkan.

Worker dan panduan publik dapat dibuka, dan cache v7 sudah terkonfirmasi pada Worker publik. Pembayaran dilakukan melalui platform penjualan seperti Lynk.id; aplikasi sendiri belum memiliki login pembeli, kode aktivasi, lisensi lifetime, atau pembatasan akses. URL aplikasi bersifat publik sehingga siapa pun yang memiliki tautan dapat membukanya.

Input diproses di browser. Tidak ada sinkronisasi profil atau data antarperangkat. QA otomatis tidak menggantikan uji manual di HP/browser, PWA offline, dan pencocokan hasil dengan settlement toko nyata.

## Dokumen

- [Panduan pengguna V2](./panduan.html)
- [Panduan deploy Cloudflare Workers](./DEPLOY-CLOUDFLARE-WORKERS.md)
- [Paket penjualan Lynk.id](./PAKET-PENJUALAN-LYNKID.md)
- [Pesan pengiriman pembeli](./PESAN-PENGIRIMAN-PEMBELI.txt)
- [Riset profil dan biaya marketplace](./RISET-PROFIL-DAN-BIAYA-MARKETPLACE.md)
- [Referensi tarif Shopee](./REFERENSI-TARIF-SHOPEE.md)
- [Audit teknis](./AUDIT-TEKNIS.md)


## Produk 05 — CEK CUAN Seller Financial Management

- [Buka aplikasi](./produk-05-seller-financial-management/index.html)
- [Panduan pengguna](./produk-05-seller-financial-management/panduan.html)
- Fokus: rekonsiliasi laporan pesanan dan dana yang sudah dilepas, HPP per SKU, biaya usaha di luar marketplace, serta simulasi alokasi laba.
- Mendukung Shopee dan TikTok Shop. Impor dilakukan dari file CSV/XLSX yang diekspor seller; tidak ada koneksi otomatis ke akun marketplace.
- Data disimpan lokal di browser/perangkat dan harus di-backup secara berkala.

# CEK CUAN MARKETPLACE V2

Kalkulator biaya marketplace, harga jual, dan profit seller. Aplikasi produksi memakai desain dan alur **Preview V2 yang sudah direview**.

## Aplikasi online

- **Aplikasi utama:** https://ridwanpangestu0706-prog.github.io/kalkulator-shopee/
- **Panduan V2:** https://ridwanpangestu0706-prog.github.io/kalkulator-shopee/panduan.html
- **Alias URL lama Preview V2:** https://ridwanpangestu0706-prog.github.io/kalkulator-shopee/preview-v2.html

Aplikasi utama dan alias V2 menampilkan halaman yang sama. Kalkulator lama diarsipkan sebagai `legacy-calculator-v1.html` dan tidak masuk paket produksi.

## Fungsi V2

1. Pilih marketplace, status penjual, tanggal transaksi, serta channel Blibli bila diperlukan.
2. Cari kategori/subkategori produk di database.
3. Pakai tarif referensi bila tersedia dan masih sesuai periode. Isi manual dari Seller Centre/Seller Center bila kategori, akun, atau tanggal transaksi memerlukan tarif lain.
4. Aktifkan program dan biaya tambahan yang benar-benar berlaku.
5. Masukkan HPP, diskon penjual, kuantitas satu SKU, target profit, dan pembulatan.
6. Hitung harga jual rekomendasi, rincian biaya, uang bersih masuk, dan profit operasional.

Aplikasi menghitung **satu SKU per simulasi**. Kuantitas adalah jumlah unit SKU yang sama dalam satu pesanan; belum ada simulasi gabungan beberapa SKU.

## Isi paket produksi

`npm run build` membuat `dist/` dengan halaman aplikasi V2, alias V2, panduan pengguna, manifest, service worker, ikon, dan lima file data yang digunakan aplikasi:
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

Build memeriksa file wajib dan validitas JSON sebelum menyalin aset. Service worker menyimpan aplikasi, panduan, dan file database ke cache setelah instalasi berhasil.

## Status data dan batas akurasi

- **Shopee:** 312 baris tarif kategori merupakan kompilasi sumber sekunder, bukan tabel resmi Shopee. Tambahan 112 label hanya untuk pencarian dan tidak mengisi tarif otomatis. Cocokkan tarif kategori, program, dan status ke Seller Centre.
- **TikTok Shop/Tokopedia:** 1.105 tarif dasar dari PDF publik Seller University berlaku 18 Mei–21 Desember 2026. Perubahan diumumkan mulai 22 Desember 2026; isi tarif baru dari Seller Center. Komisi Dinamis 30 kelompok diperiksa 16 September 2026; pastikan masih berlaku.
- **Lazada:** daftar kategori membantu pencarian, tetapi tarif komisi berjalan perlu dimasukkan manual.
- **Blibli:** tarif kategori/channel hanya referensi bila tersedia dan tetap harus dicocokkan dengan kontrak akun.
- Logistik, affiliate, program, pajak, batas maksimum, basis biaya, dan pengecualian dapat berbeda menurut akun/order. Kalkulator adalah alat estimasi, bukan pengganti settlement resmi.

## Status untuk dijual

Aplikasi V2 dan panduannya sudah online. **Pembayaran, login pembeli, kode aktivasi, lisensi lifetime, dan pembatasan akses belum tersedia.** URL bersifat publik sehingga siapa pun yang memiliki tautan dapat membuka aplikasi. Jangan menjualnya sebagai akses privat/eksklusif per pembeli sebelum sistem lisensi disiapkan.

Input diproses di browser. Tidak ada sinkronisasi profil atau data antarperangkat. QA otomatis tidak menggantikan uji manual di HP/browser, PWA offline, dan pencocokan hasil dengan settlement toko nyata.

## Dokumen

- [Panduan pengguna V2](./panduan.html)
- [Paket penjualan Lynk.id](./PAKET-PENJUALAN-LYNKID.md)
- [Pesan pengiriman pembeli](./PESAN-PENGIRIMAN-PEMBELI.txt)
- [Riset profil dan biaya marketplace](./RISET-PROFIL-DAN-BIAYA-MARKETPLACE.md)
- [Referensi tarif Shopee](./REFERENSI-TARIF-SHOPEE.md)
- [Audit teknis](./AUDIT-TEKNIS.md)

# CEK CUAN MARKETPLACE

Kalkulator biaya marketplace, harga jual, dan profit seller. **Aplikasi utama menggunakan desain dan alur Preview V2 yang sudah direview.**

## Aplikasi online

- Halaman utama: https://ridwanpangestu0706-prog.github.io/kalkulator-shopee/
- Alias URL lama Preview V2: https://ridwanpangestu0706-prog.github.io/kalkulator-shopee/preview-v2.html

Kedua URL menampilkan aplikasi V2 yang sama. Halaman kalkulator lama disimpan sebagai arsip pengembangan dan tidak dimasukkan ke paket produksi.

## Apa yang tersedia di aplikasi V2

- Pilih marketplace dan status toko.
- Cari kategori/subkategori melalui database.
- Isi tarif otomatis jika referensi tersedia dan masih berlaku; kategori/tarif yang belum terverifikasi wajib diisi manual dari Seller Center.
- Pengaturan program, affiliate, logistik, dan pajak terpisah.
- Kalkulasi harga jual untuk mencapai target profit.
- Rincian uang masuk, biaya seller, potongan pajak, dan profit.
- PWA dengan ikon, manifest, serta cache database untuk penggunaan offline setelah aset berhasil tersimpan.

## Isi paket produksi

Build menyalin halaman V2, panduan, manifest, service worker, ikon, dan empat file database yang dipakai aplikasi:
1. `marketplace-fees-2026-11-25.json`
2. `data/shopee-supplemental-categories-secondary-2026-12-14.json`
3. `data/tiktok-tokopedia-platform-commission-official-2026-05-18.json`
4. `data/tiktok-tokopedia-dynamic-commission-2026-09-16.json`

Jalankan dengan Node.js 22 atau lebih baru:

```bash
npm run build
npm test
```

Hasil publikasi ada di folder `dist/`. Tes memeriksa halaman V2, kesamaan halaman utama dengan alias V2, keberadaan seluruh database, serta konfigurasi cache PWA.

## Status tarif dan batas akurasi

- Shopee: tarif dasar pada 312 baris database adalah referensi sekunder, bukan tabel resmi. Tambahan 112 label hanya untuk pencarian dan tidak mengisi tarif otomatis. Cocokkan angka dengan Seller Centre.
- TikTok Shop/Tokopedia: 1.105 baris tarif dasar berasal dari PDF Seller University untuk periode 18 Mei–21 Desember 2026. Tarif baru yang diumumkan mulai 22 Desember 2026 perlu diperiksa dan dimasukkan dari Seller Center. Komisi Dinamis tersedia pada dataset 30 kelompok yang diperiksa 16 September 2026; perubahan periode baru tetap harus diverifikasi.
- Lazada: tarif kategori wajib dimasukkan manual dari Seller Center karena data tarif yang dapat diverifikasi belum lengkap untuk periode berjalan.
- Blibli: tarif kategori/channel yang tersedia masih perlu dicocokkan dengan kontrak akun. Biaya tambahan dapat berbeda antar seller.
- Logistik, program opsional, affiliate, biaya akun, dan potongan pajak harus sesuai status serta settlement masing-masing toko. Kalkulator adalah alat estimasi, bukan pengganti laporan settlement marketplace.

## Status produk untuk dijual

Aplikasi V2 sudah menjadi halaman utama publik dan database ikut dalam paket build. Namun, **mekanisme pembayaran, lisensi lifetime, aktivasi kode pembeli, dan pembatasan akses belum dibuat**. Saat ini URL bersifat publik dan siapa pun yang memiliki link dapat membukanya. Jangan menjualnya sebagai produk berlisensi/akses eksklusif sebelum sistem distribusi dan lisensi ditentukan.

Pengujian build dan tes otomatis tidak menggantikan QA manual pada HP/browser, pengujian PWA offline, serta pencocokan hasil terhadap beberapa settlement toko nyata.

## Referensi pengembangan

- [Riset profil dan biaya marketplace](./RISET-PROFIL-DAN-BIAYA-MARKETPLACE.md)
- [Referensi tarif Shopee](./REFERENSI-TARIF-SHOPEE.md)
- [Audit teknis](./AUDIT-TEKNIS.md)
- [Panduan pengguna](./panduan.html)

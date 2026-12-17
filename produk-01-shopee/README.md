# Produk 01 — CEK CUAN Shopee Seller Profit Kit

Produk digital untuk seller Shopee pemula, reseller, dropshipper, dan UMKM. Positioning: **Seller Profit Decision Kit**, bukan sekadar kalkulator potongan.

## Aplikasi dan panduan
- Aplikasi: [index.html](./index.html)
- Panduan pengguna: [panduan.html](./panduan.html)
- Mulai di sini: [MULAI-DI-SINI.md](./MULAI-DI-SINI.md)
- Ketentuan penggunaan: [KETENTUAN-PENGGUNAAN.md](./KETENTUAN-PENGGUNAAN.md)
- Riset kompetitor, tarif, dan USP: [DATA-TARIF.md](./DATA-TARIF.md)
- Materi listing Lynk.id: [MATERI-LYNKID.md](./MATERI-LYNKID.md)
- Strategi harga: [PRICE-STRATEGY.md](./PRICE-STRATEGY.md)

## Bonus
- [Template pembukuan seller CSV](./bonus/template-pembukuan-seller.csv)
- [Template simulasi SKU CSV](./bonus/template-simulasi-sku.csv)
- [Checklist optimasi Shopee CSV](./bonus/checklist-optimasi-shopee.csv)
- [Template judul listing Shopee CSV](./bonus/template-listing-shopee.csv)
- [20 hook konten seller](./bonus/bank-hook-konten-seller.md)

## Fitur
- Status toko Non-Star, Star, Star+, Shopee Mall.
- Pemeriksaan pengecualian biaya admin dan biaya proses untuk Non-Star lama berdasarkan tanggal upload produk pertama dan jumlah pesanan selesai.
- Input tarif administrasi aktual dan biaya program dari Seller Centre.
- Simulasi Gratis Ongkir XTRA, Promo XTRA/XTRA+, Pre-order, affiliate, biaya Mall, PPh 22, biaya logistik, kemasan, dan iklan.
- Harga rekomendasi berdasarkan target profit persentase HPP atau nominal rupiah per unit.
- Profit setelah HPP, kemasan, logistik, dan biaya iklan per pesanan.
- ROAS aktual dan ROAS impas minimum.
- Simpan simulasi SKU pada browser lokal.
- Rincian potongan, estimasi dana bersih, salin ringkasan.
- Responsive untuk HP dan desktop; tanpa login, backend berbayar, atau langganan.

## Akurasi dan batasan
- Tarif kategori administrasi diinput manual dari Seller Centre; tidak ada klaim tarif otomatis.
- Aplikasi bukan produk resmi Shopee dan tidak terhubung ke akun Shopee.
- Simpan SKU hanya di browser lokal, bukan cloud sync.
- Hasil adalah estimasi berdasarkan input; cocokkan dengan rincian settlement pesanan.
- Tidak ada proteksi lisensi teknis atau login. Akses personal diberlakukan melalui ketentuan penggunaan, bukan DRM.

## Paket penjualan yang direncanakan
- Basic Rp29.900 — aplikasi + panduan.
- Growth Rp49.900 — Basic + template pembukuan/SKU + checklist.
- Complete Rp69.900 — Growth + template listing dan bank 20 hook konten.

Harga adalah hipotesis awal untuk diuji; jangan tampilkan sebagai harga live sebelum diatur pada Lynk.id.

## Build & tests
- `npm run build` menghasilkan folder `dist/` dengan aplikasi, panduan, dan bonus.
- `npm test` menjalankan tes otomatis proyek.
- Checklist QA ada di [QA-CHECKLIST.md](./QA-CHECKLIST.md).

## Status rilis
Build produksi berhasil, 100 tes otomatis lulus, dan GitHub Pages berhasil dideploy pada 18 Desember 2026. Halaman publik: https://ridwanpangestu0706-prog.github.io/kalkulator-shopee/produk-01-shopee/index.html. Uji browser nyata HP/desktop dan pencocokan settlement masih belum selesai. Listing Lynk.id yang ada perlu diperbarui ke paket dan harga baru, lalu delivery pascapembayaran harus diuji.

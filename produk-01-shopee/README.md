# Produk 01 — CEK CUAN Shopee Calculator

Produk kalkulator mandiri untuk seller Shopee, dibuat sebagai bagian dari katalog CEK CUAN.

## File produk
- Aplikasi: [produk-01-shopee/index.html](./produk-01-shopee/index.html)
- Panduan: [produk-01-shopee/panduan.html](./produk-01-shopee/panduan.html)
- Kebijakan data tarif: [DATA-TARIF.md](./produk-01-shopee/DATA-TARIF.md)
- Materi listing: [MATERI-LYNKID.md](./produk-01-shopee/MATERI-LYNKID.md)

## Prinsip akurasi
Tarif administrasi Shopee wajib diinput berdasarkan kategori, tipe toko, dan tanggal transaksi dari Seller Centre. Aplikasi tidak mengisi tarif kategori dari estimasi pihak ketiga. Biaya proses Rp1.250/transaksi dan biaya Pre-order 3% untuk kategori tertentu dirujuk dari Syarat Layanan Shopee yang diperiksa 17 Desember 2026. Program lain diinput manual.

## Fitur
- Status Non-Star, Star, Star+, Shopee Mall.
- Input biaya administrasi dan biaya proses.
- Simulasi Gratis Ongkir XTRA, Promo XTRA/XTRA+, Pre-order, affiliate, biaya Mall, pajak, logistik, dan biaya manual.
- Harga jual rekomendasi berdasarkan target profit.
- Pemeriksaan harga jual manual.
- Rincian biaya, estimasi profit, uang bersih, dan salin ringkasan.
- Responsive untuk HP dan desktop.
- Tanpa login, backend, database berbayar, atau langganan.

## Build
Build root scripts/build.js menyalin aplikasi dan panduan ke dist/produk-01-shopee/. Perintah build: npm run build. Perintah tes proyek: npm test.

## Batasan rilis
- Belum terhubung ke akun Shopee; tidak mengambil tarif otomatis.
- Tidak ada login, kode aktivasi, atau pembatasan per pembeli. URL web publik dapat dibagikan.
- Build statis dan 95 tes otomatis proyek lulus, termasuk 7 tes khusus kalkulator Shopee pada 17 Desember 2026; sintaks JavaScript dan beberapa skenario logika produk juga diperiksa.
- Belum menyelesaikan verifikasi QA manual pada HP dan desktop serta perbandingan hasil dengan settlement toko riil.
- Listing Lynk.id belum dipublikasikan.
- Jangan menyatakan siap dijual sebelum uji browser dan deploy publik selesai.

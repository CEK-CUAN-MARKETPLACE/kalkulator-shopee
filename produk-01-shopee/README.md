# CEK CUAN — Kalkulator Profit Seller Shopee

Aplikasi praktis untuk seller Shopee pemula, reseller, dropshipper, dan UMKM. Positioning: seller profit decision tool, bukan sekadar kalkulator potongan.

## Aplikasi dan panduan
- Aplikasi: index.html
- Mesin perhitungan: calculator-core.mjs
- Database kategori: data/shopee-rates.json
- Panduan pengguna: panduan.html
- Mulai di sini: MULAI-DI-SINI.md
- Ketentuan penggunaan: KETENTUAN-PENGGUNAAN.md
- Riset tarif dan posisi produk: DATA-TARIF.md

## Pengalaman utama
- Form utama hanya meminta pencarian kategori, harga jual, dan HPP.
- Pencarian kategori menggunakan 312 baris data referensi Shopee; 276 jalur kategori/subkategori unik.
- Tarif admin Non-Star/Star/Star+ dan Mall ditampilkan sesuai baris kategori yang dipilih, bila tersedia.
- Koreksi tarif manual tersedia bila tarif kategori tidak ditemukan atau tidak sama dengan Seller Centre.
- Biaya proses Rp1.250 per pesanan selesai.
- Gratis Ongkir XTRA sebagai program opsional; tanggal efektif dan batas biaya diproses otomatis oleh sistem.
- Pengaturan tipe toko dan program disimpan pada browser lokal.
- Hasil: laba bersih estimasi, dana diterima, total potongan, harga jual rekomendasi, margin, dan ROAS impas.
- Input lanjutan opsional: diskon penjual, iklan, kemasan, dan affiliate.
- Tidak ada input tanggal transaksi, tanggal upload pertama, atau jumlah pesanan untuk penggunaan normal.
- Responsif untuk HP dan desktop; tanpa login, backend berbayar, atau langganan.

## Akurasi dan batasan
- Data tarif kategori adalah kompilasi sekunder snapshot 25 November 2026, diekstrak 14 Desember 2026; bukan feed resmi Shopee.
- Cakupan parsial: 312 baris dan 276 jalur kategori/subkategori unik. Sumber inventaris menyebut 356 jenis/subkategori, sehingga 44 belum tercakup dalam dataset utama.
- Biaya admin tergantung subkategori produk; pilih hasil yang sama dengan Seller Centre.
- Jika kategori Mall tidak memiliki tarif, aplikasi tidak menggunakan tarif Non-Mall sebagai pengganti.
- Biaya proses standar Rp1.250 per transaksi selesai; program XTRA hanya dihitung bila diaktifkan.
- PPh 22, retur, komponen settlement lain, dan biaya yang tidak dimasukkan dapat membuat hasil aktual berbeda.
- Aplikasi bukan bagian dari Shopee, tidak berafiliasi, dan tidak terhubung ke akun Shopee.
- Pengaturan toko hanya disimpan di browser lokal, bukan cloud.

## Harga paket
- Basic Rp29.900 — aplikasi dan panduan.
- Growth Rp49.900 — Basic + template pembukuan/SKU + checklist optimasi.
- Complete Rp69.900 — Growth + template listing dan bank 20 hook konten.
Harga adalah keputusan produk untuk diuji, bukan jaminan konversi. Jangan mengklaim listing sudah diperbarui sebelum halaman publik Lynk.id diverifikasi.

## Build dan tests
- Build menyalin aplikasi, mesin hitung, data kategori, panduan, dan bonus ke folder dist/.
- Test dijalankan dengan Node test runner melalui npm test.
- Checklist QA tersedia pada QA-CHECKLIST.md.

## Status rilis
Perombakan UI, database kategori, dan mesin hitung berada pada cabang ce-cuan-marketplace-redesign. Sebelum menyatakan rilis akhir, jalankan tes, build, periksa GitHub Pages, dan cocokkan hasil dengan rincian penghasilan toko nyata.
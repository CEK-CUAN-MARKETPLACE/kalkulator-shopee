# QA Checklist — CEK CUAN Shopee Calculator

## Uji fungsi wajib
- [ ] Halaman aplikasi terbuka tanpa error.
- [ ] Tampilan HP 360px, 390px, dan desktop.
- [ ] Tarif administrasi kosong menahan perhitungan dan menampilkan instruksi.
- [ ] Tarif 5%, HPP Rp40.000, qty 1, diskon 0, target 30% menghasilkan harga yang mencapai profit minimal Rp12.000.
- [ ] Biaya proses Rp1.250 dihitung satu kali walau qty lebih dari 1.
- [ ] Diskon seller mengurangi basis penjualan dan administrasi.
- [ ] Batas maksimum program diterapkan per unit jika diisi.
- [ ] Program nonaktif tidak menambah biaya.
- [ ] Pre-order hanya masuk saat checkbox aktif.
- [ ] Affiliate dan pajak atas komisi dihitung terpisah.
- [ ] Biaya Mall ditolak untuk tipe toko non-Mall.
- [ ] PPh 22 tampil terpisah dari profit operasional.
- [ ] Harga manual dibandingkan dengan harga rekomendasi.
- [ ] Reset mengembalikan input default.
- [ ] Salin ringkasan berfungsi atau memberi fallback yang jelas.

## Uji integritas
- [ ] Cocokkan satu transaksi nyata dengan rincian settlement Shopee.
- [ ] Cocokkan biaya admin dengan Seller Centre akun dan kategori yang benar.
- [ ] Uji tanggal transaksi dan perubahan tarif.
- [ ] Periksa konsol browser bebas error.
- [ ] Uji link panduan dari aplikasi.
- [ ] Pastikan halaman publik dapat diakses tanpa login.

## Status
Belum dijalankan pada browser produksi. Checklist ini adalah kriteria penerimaan, bukan klaim bahwa semua tes telah lulus.

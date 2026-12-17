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

## Status pemeriksaan 17 Desember 2026
- [x] Build statis berhasil pada GitHub Actions; output dist berhasil dibuat dan artifact diunggah.
- [x] Suite pengujian proyek: 95 lulus, 0 gagal (termasuk 7 tes khusus kalkulator Shopee).
- [x] Sintaks JavaScript inline pada halaman produk berhasil dikompilasi.
- [x] Simulasi logika: target profit, biaya proses satu kali per pesanan, batas program per unit, dan validasi biaya Shopee Mall untuk toko non-Mall.
- [ ] Uji browser nyata pada HP dan desktop.
- [ ] Cocokkan hasil dengan settlement pesanan toko nyata.
- [ ] Verifikasi URL produksi setelah hosting memperbarui aset.

Checklist ini membedakan tes build/logika dari uji manual. Produk belum boleh diklaim lolos QA penuh sebelum tiga pemeriksaan terakhir selesai.

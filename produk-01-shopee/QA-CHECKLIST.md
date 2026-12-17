# QA Checklist — CEK CUAN Shopee Seller Profit Kit

## A. Fungsi aplikasi
- [ ] Halaman terbuka tanpa error pada browser Chrome Android dan desktop.
- [ ] Layout terbaca pada lebar 360px, 390px, dan 1366px.
- [ ] Tarif administrasi kosong menahan perhitungan jika pengecualian tidak berlaku.
- [ ] Non-Star lama yang masih dalam 6 bulan dan belum mencapai 50 pesanan mendapat admin 0%.
- [ ] Non-Star lama yang sudah melewati 6 bulan dikenai tarif admin input.
- [ ] 50 pesanan proses pertama Non-Star lama dibebaskan; pesanan ke-51 dikenai biaya proses.
- [ ] Toko Non-Star baru setelah 1 Agustus 2026 tidak mendapat pengecualian lama.
- [ ] Biaya proses dihitung sekali per pesanan, bukan per unit.
- [ ] Diskon seller mengurangi dasar administrasi.
- [ ] Program per unit dan batas maksimal per unit dihitung benar.
- [ ] Program nonaktif tidak menambah biaya.
- [ ] Pre-order hanya masuk saat checkbox aktif.
- [ ] Affiliate dan pajak komisi dihitung terpisah.
- [ ] Biaya Mall ditolak untuk toko non-Mall.
- [ ] Target profit nominal mengalahkan target persentase jika diisi.
- [ ] Profit mengurangi HPP, kemasan, logistik, dan iklan.
- [ ] Dana bersih marketplace dipisahkan dari biaya operasional.
- [ ] ROAS aktual = omzet / biaya iklan.
- [ ] ROAS impas minimum dihitung berdasarkan sisa kontribusi untuk biaya iklan.
- [ ] Simpan dan muat SKU berjalan pada browser yang sama.
- [ ] Reset mengembalikan input default.
- [ ] Salin ringkasan berfungsi atau menampilkan fallback yang jelas.

## B. Integritas data
- [ ] Cocokkan satu transaksi nyata dengan rincian settlement Shopee.
- [ ] Cocokkan tarif admin dengan Seller Centre dan kategori yang tepat.
- [ ] Cocokkan biaya program dengan rincian penghasilan toko.
- [ ] Periksa tanggal dan masa pengecualian Non-Star lama.
- [ ] Pastikan tanggal pemeriksaan sumber dan batasan tarif terlihat.

## C. Paket penjualan
- [ ] Aplikasi, panduan, template pembukuan, template SKU, checklist bisa dibuka.
- [ ] File bonus bisa diunduh dan dibuka di Excel/Google Sheets.
- [ ] Gambar utama Lynk terbaca di layar HP.
- [ ] Deskripsi menyebut batasan tarif manual dan penyimpanan SKU lokal.
- [ ] Harga paket sama antara listing, materi promosi, dan file produk.
- [ ] Pengiriman produk otomatis setelah pembayaran berhasil.
- [ ] Pembelian uji berhasil dan buyer menerima file/link.

## Status pemeriksaan 18 Desember 2026
- [x] Build produksi berhasil pada GitHub Actions.
- [x] 100 tes otomatis lulus, 0 gagal.
- [x] Deployment GitHub Pages berhasil.
- [x] Halaman aplikasi publik berhasil dibuka dan konten form terbaca.
- [ ] Uji browser nyata pada HP dan desktop.
- [ ] Cocokkan hasil dengan settlement pesanan toko nyata.
- [ ] Uji pembelian dan pengiriman file di Lynk.id setelah listing diperbarui.
- Tes browser nyata dan pencocokan settlement masih belum selesai.
- Status publik Lynk harus diverifikasi ulang setelah edit listing.

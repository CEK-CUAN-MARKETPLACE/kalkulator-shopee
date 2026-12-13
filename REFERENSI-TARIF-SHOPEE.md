# Referensi Tarif Shopee — Status Verifikasi

Tanggal pemeriksaan: 14 Desember 2026  
Status: referensi untuk pengembangan; **bukan tabel tarif lengkap untuk otomatisasi**.

## Ketentuan yang berhasil diverifikasi

### Biaya administrasi Non-Star dan Star/Star+

Syarat Layanan Shopee menampilkan rumus berdasarkan harga original produk dikurangi potongan/voucher penjual. Untuk Star/Star+ dan Non-Star, daftar persentase yang ditampilkan adalah 10,00%, 9,50%, 9,00%, 8,25%, 6,75%, 6,50%, 5,25%, 4,25%, dan 2,50%, bergantung pada kategori produk.

Untuk Non-Star, ketentuan juga membedakan tanggal upload produk pertama:
- Upload pertama sebelum 1 Agustus 2026: tabel resmi memuat kondisi jumlah pesanan selesai dan lamanya sejak upload pertama, termasuk tarif 0% pada kondisi yang disebutkan di dokumen.
- Upload pertama setelah 1 Agustus 2026: tabel menyebut semua pesanan dikenakan persentase sesuai kategori.

**Catatan:** halaman syarat layanan menautkan tabel kategori/subkategori ke Seller Education Hub, tetapi tabel tersebut tidak terbaca melalui akses publik yang tersedia pada pemeriksaan ini. Jangan mengarang mapping kategori ke persentase.

### Biaya proses pesanan

Syarat Layanan Shopee menyatakan biaya proses pesanan sebesar Rp1.250 per transaksi selesai, berlaku sejak 20 Juli 2025. Dokumen tersebut juga menyebut pembebasan biaya untuk 50 pesanan pertama seumur hidup bagi Penjual Non-Star yang meng-upload produk pertama sebelum 1 Agustus 2026, kecuali disepakati lain.

Karena itu, nilai Rp1.250 tidak boleh selalu dipaksakan ke semua profil. Pengguna harus dapat memasukkan Rp0 atau nilai yang sesuai dengan status/kelayakan akunnya.

### Gratis Ongkir XTRA

Pusat Bantuan Shopee menyatakan biaya Gratis Ongkir XTRA merupakan biaya tambahan, dihitung dari harga produk setelah potongan/voucher yang disediakan peserta program, dikalikan persentase kategori produk.

Ketentuan maksimum biaya yang diumumkan:
- Non-Mall: efektif 1 Desember 2026.
- Shopee Mall: efektif 1 Januari 2027.
- Maksimum Rp60.000 per kuantitas untuk produk ukuran biasa.
- Maksimum Rp80.000 per kuantitas untuk produk ukuran khusus.

Persentase kategori dan aturan ukuran harus diambil dari tabel terbaru yang dapat diverifikasi sebelum dibuat sebagai preset otomatis.

## Hal yang belum dapat dipastikan dari sumber resmi yang terbaca

1. Mapping lengkap persentase administrasi untuk setiap kategori/subkategori.
2. Tabel lengkap administrasi Shopee Mall dan tanggal efektif tiap kelompok tarif.
3. Mapping kelas A–H Gratis Ongkir XTRA ke seluruh subkategori dan perlakuan khusus bagi penjual yang ikut program lain.
4. Seluruh batas maksimum, pengecualian, basis hitung, dan aturan promo opsional seperti Promo XTRA, Live/Video XTRA, SPayLater XTRA, affiliate/AMS, Pre-order, serta program pengiriman lainnya.

## Keputusan implementasi sementara

- Biaya tetap dan persentase masih dapat diinput manual melalui aplikasi.
- Profil toko menyimpan status toko, marketplace, kategori, tanggal berlaku, tanggal pemeriksaan, dan catatan sumber.
- Aplikasi tidak boleh menyebut tarif otomatis terbaru atau menjamin akurasi tarif ketika sumber/mapping belum lengkap.
- Untuk fitur preset otomatis, data kategori harus diverifikasi ulang pada Seller Centre atau halaman resmi terkait dan diberi tanggal berlaku serta versi.

## Sumber resmi

- Syarat Layanan Shopee, bagian 19 Biaya-biaya bagi Penjual: https://help.shopee.co.id/portal/4/article/71187-Syarat-Layanan-Shopee
- Syarat dan Ketentuan Program Gratis Ongkir XTRA: https://help.shopee.co.id/portal/4/article/71196-1
- Seller Education Hub — tabel biaya administrasi kategori/subkategori: https://seller.shopee.co.id/edu/article/15965
- Seller Education Hub — Program Gratis Ongkir XTRA: https://seller.shopee.co.id/edu/article/7216

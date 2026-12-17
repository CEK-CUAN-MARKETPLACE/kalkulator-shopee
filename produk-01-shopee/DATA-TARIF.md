# CEK CUAN — Riset Kategori, Tarif, dan Posisi Produk

Pembaruan rancangan: 18 Desember 2026. Fokus: seller Shopee pemula yang membutuhkan input sedikit, transparansi tarif, dan keputusan harga/profit yang lebih mudah.

## 1. Temuan pasar dan UX
Kalkulator gratis sudah tersedia dengan pencarian kategori otomatis, kalkulasi biaya, dan penyimpanan produk. CEK CUAN tidak boleh mengklaim menjadi satu-satunya kalkulator yang menawarkan fitur tersebut.
Peluang produk ada pada pengalaman pemula: cari kategori + masukkan harga + HPP; simpan pengaturan toko sekali; biaya lanjutan disembunyikan; hasil langsung menjawab laba, harga saran, dan ROAS impas.

## 2. Kompetitor yang pernah diperiksa
| Produk | Penawaran publik | Akses | Fokus CEK CUAN |
|---|---|---|---|
| CekPotongan | Kalkulator biaya Shopee, TikTok Shop, Tokopedia; pencarian kategori, harga/penghasilan, dan simpan produk | Gratis | Keputusan profit per SKU dan alur seller pemula |
| ShopeeBoost Calculator | Auto-fill kategori, tarif, HPP, biaya program, target profit | Gratis | Input minimal dan penjelasan hasil |
| LarisID | Riset produk, analisis pasar, dan kalkulator multi-marketplace | Gratis | Unit economics per SKU dan batas aman biaya iklan |

Daftar kompetitor dan fiturnya dapat berubah; tidak ada klaim jumlah pengguna atau penjualan kompetitor.

## 3. Tarif dan sumber
### Sumber primer
- Syarat Layanan Shopee: https://help.shopee.co.id/portal/4/article/71187
- Ketentuan Gratis Ongkir XTRA: https://help.shopee.co.id/portal/4/article/71196-1
- Sumber edukasi kategori: https://seller.shopee.co.id/edu/article/15965

Hal yang dapat disimpulkan dari ketentuan resmi yang diperiksa:
- Biaya administrasi tergantung kategori dan dihitung dari harga produk setelah diskon/voucher yang ditanggung penjual.
- Non-Star dikenai biaya administrasi kategori pada seluruh pesanan menurut teks Syarat Layanan yang berlaku saat diperiksa.
- Biaya proses Rp1.250 per transaksi selesai.
- Gratis Ongkir XTRA adalah program opsional; biaya dan batas maksimum mengikuti ketentuan aktif.
- Detail tarif kategori pada halaman edukasi publik tidak berhasil diverifikasi karena halaman mengarah ke landing page generik. Karena itu data tarif subkategori di bawah tidak boleh disebut sebagai feed resmi.

### Database kategori
- File: data/shopee-rates.json
- Snapshot: 25 November 2026; diekstrak 14 Desember 2026.
- 312 baris data; 276 jalur kategori/subkategori unik.
- Sumber kompilasi sekunder: https://kaliolab.com/tabel-tarif/
- Inventaris sumber menyebut 356 jenis/subkategori, sehingga cakupan dataset utama tidak lengkap.
- Tarif otomatis adalah referensi awal berdasarkan subkategori/jenis produk yang dipilih. Seller tetap harus mencocokkan angka final di Seller Centre.
- Untuk tarif Mall yang tidak tersedia, aplikasi tidak memakai tarif Non-Mall sebagai pengganti.

### Pembanding tambahan
- Shopilitik: https://shopilitik.com/biaya-admin-shopee
- TakarLaba: https://takarlaba.com/tarif/shopee

## 4. Aturan implementasi
- Tanggal transaksi tidak ditanyakan; sistem memakai tanggal WIB untuk memilih periode tarif program.
- Tanggal upload pertama dan jumlah pesanan dihapus dari alur utama karena tidak lagi menjadi bagian kalkulasi standar berdasarkan Syarat Layanan terbaru yang diperiksa.
- Pencarian menampilkan kategori dan subkategori yang relevan; nama produk yang ambigu tetap membutuhkan pilihan pengguna.
- Jika kategori/rate tidak ditemukan, pengguna dapat memakai kategori manual dan memasukkan angka Seller Centre.
- Biaya proses Rp1.250 dihitung satu kali untuk simulasi satu transaksi.
- Gratis Ongkir XTRA hanya dihitung jika pengguna mengaktifkannya.
- Biaya tambahan seperti iklan, kemasan, diskon penjual, dan affiliate bersifat opsional.
- Pajak PPh 22 tidak diasumsikan atau dimasukkan diam-diam.

## 5. Positioning dan unique selling point
**CEK CUAN — Hitung. Putuskan. Untung.**
- Cari kategori produk dengan bahasa sehari-hari.
- Masukkan hanya harga jual dan modal untuk memulai.
- Simpan tipe toko dan program yang diikuti sekali saja.
- Lihat laba bersih, harga saran, dan ROAS impas dalam satu hasil.
Tagline: **Jualan jangan cuma ramai. Pastikan tetap cuan.**

## 6. Transparansi dan batasan
- Bukan aplikasi resmi atau afiliasi Shopee.
- Tidak login atau mengakses akun pengguna.
- Pengaturan profil toko tersimpan lokal di browser.
- Hasil merupakan estimasi satu unit dalam satu pesanan; settlement aktual bisa memiliki komponen tambahan.
- Tarif subkategori harus diverifikasi pada Seller Centre.
- Tidak ada testimoni, logo pelanggan, jumlah pengguna, atau klaim pemakaian tanpa bukti yang dapat diverifikasi.
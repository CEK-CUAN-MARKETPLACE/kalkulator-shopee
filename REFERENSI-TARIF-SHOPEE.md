# Referensi Tarif Shopee — Status Verifikasi

Tanggal pemeriksaan: 14 Desember 2026  
Status: referensi untuk pengembangan; **bukan tabel tarif lengkap untuk otomatisasi**.

## Ketentuan yang berhasil diverifikasi

### Biaya administrasi Non-Star dan Star/Star+

Syarat Layanan Shopee menampilkan rumus berdasarkan harga original produk dikurangi potongan/voucher penjual. Untuk Star/Star+ dan Non-Star, daftar persentase yang ditampilkan adalah 10,00%, 9,50%, 9,00%, 8,25%, 6,75%, 6,50%, 5,25%, 4,25%, dan 2,50%, bergantung pada kategori produk.

Untuk Non-Star, tabel pada Syarat Layanan yang berlaku saat pemeriksaan ini secara eksplisit menampilkan **“Semua pesanan”** pada kolom jumlah pesanan selesai. Tabel tersebut tidak menampilkan pembebasan berdasarkan tanggal upload produk pertama, hitungan 50 pesanan, atau masa enam bulan. Kalkulator karena itu menerapkan tarif kategori Non-Star untuk semua pesanan dan tidak lagi memodelkan pengecualian lama tersebut.

**Catatan:** halaman syarat layanan menautkan tabel kategori/subkategori ke Seller Education Hub, tetapi tabel tersebut tidak terbaca melalui akses publik yang tersedia pada pemeriksaan ini. Jangan mengarang mapping kategori ke persentase.

### Biaya proses pesanan

Syarat Layanan Shopee menyatakan biaya proses pesanan sebesar Rp1.250 per transaksi selesai sejak 20 Juli 2025. Teks yang tersedia saat pemeriksaan ini tidak memuat pengecualian 50 pesanan pertama. Ketentuan menyebut “kecuali disepakati lain antara Shopee dan Penjual”, sehingga nominal berbeda hanya boleh digunakan bila memang ada kesepakatan atau ketentuan akun yang dapat dibuktikan. Kalkulator memakai default Rp1.250 dan tetap mengizinkan input manual sesuai dokumen akun.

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


---

## Implementasi kalkulator Shopee — 14 Desember 2026

### Komponen terstruktur yang telah diprogram

| Komponen | Dasar / aturan dalam mesin | Yang harus diperiksa pengguna |
|---|---|---|
| Administrasi Non-Star / Star / Star+ | Tarif input manual × nilai produk setelah potongan/voucher penjual; Non-Star mengikuti tarif kategori untuk semua pesanan pada tabel Syarat Layanan yang diperiksa | Pilih tarif subkategori yang tepat dan centang konfirmasi Seller Centre |
| Administrasi Shopee Mall | Tarif Mall dimasukkan manual | Jangan gunakan tarif Star/Star+ untuk Mall |
| Biaya proses pesanan | Rp1.250 per transaksi selesai | Gunakan nilai berbeda hanya bila ada kesepakatan atau instruksi akun yang dapat dibuktikan |
| Biaya Pembayaran Mall | 1,8%, maksimal Rp50.000 per kuantitas produk | Nilai persentase dan cap dibuat dapat diubah pada pengembangan berikutnya bila ketentuan berubah |
| Gratis Ongkir XTRA | Persentase kelas A–H × harga setelah potongan, cap per kuantitas dan tanggal efektif ukuran | Periksa kelas dan ukuran; tarif override disediakan karena tabel kelas/subkategori belum terbaca penuh |
| Pre-order | 3% bila produk memenuhi kriteria | Centang hanya jika subkategori produk termasuk daftar berbayar |
| Promo XTRA | Nilai awal 4,5%, cap awal Rp60.000/unit | Dapat diedit; cocokkan dengan Seller Centre |
| Promo XTRA+ | Nilai awal 6,5%, cap awal Rp80.000/unit | Dapat diedit; cocokkan dengan Seller Centre |
| Shopee Live XTRA / Video XTRA | Dihitung bila pesanan memenuhi syarat, persentase dan cap per unit dimasukkan manual | Isi tarif dan cap sesuai Seller Centre; nilai nol tidak diizinkan bila diaktifkan |
| SPayLater XTRA 0% | Dihitung jika pesanan memenuhi syarat dan persentase dimasukkan | Isi sesuai tenor/ketentuan akun |
| Affiliate / AMS | Komisi dihitung dari Nilai Pembelian Selesai Bersih setelah diskon, ongkir, voucher, dan potongan lain seperti Koin Shopee; PPN komisi terpisah | Isi tarif, pengurang tambahan per pesanan, serta PPN sesuai invoice; gunakan hanya pada pesanan teratribusi |
| Hemat Biaya Kirim | Biaya flat sekali per pesanan | Default Rp520 hanya panduan; ketentuan resmi menyebut biaya dapat berbeda antarpenjual |
| Biaya tambahan | Dapat ditulis per unit dan per pesanan | Cocokkan dengan laporan penghasilan/settlement |

### Ketentuan penggunaan aman

- Promo XTRA dan Promo XTRA+ dipilih salah satu; aplikasi menolak perhitungan jika keduanya dinyalakan sekaligus.
- Status Shopee `Custom` tidak dihitung sebagai Non-Star. Gunakan status Shopee yang benar; jangan memaksa skema yang belum dikenali.
- Tarif administrasi harus dikonfirmasi sudah dicek di Seller Centre. Nilai 0% hanya digunakan bila tarif akun memang 0% atau ada kesepakatan berbeda yang dapat dibuktikan; kalkulator tidak menerapkan pembebasan Non-Star berdasarkan first upload/50 pesanan.
- Program Live, Video, SPayLater, affiliate dan Hemat Biaya Kirim tidak dipukul rata untuk semua pesanan. Pengguna harus memilih pesanan yang memenuhi syarat.
- Nilai Promo XTRA/XTRA+, tarif kelas A–H XTRA, dan beberapa program layanan berasal dari kombinasi syarat resmi dan referensi sekunder; periksa kembali nominal aktual akun karena program dapat berubah.
- Semua hasil adalah estimasi. Settlement/income details Shopee merupakan rujukan akhir.


## Penjelasan komponen tambahan pada aplikasi — 14 Desember 2026

### Promo XTRA dan Promo XTRA+
- Syarat Promo XTRA yang dibuka menyebut tarif 4,5% dengan maksimum Rp60.000 per kuantitas.
- Syarat Promo XTRA+ yang dibuka menyebut tarif 6,5% dengan maksimum Rp80.000 per kuantitas.
- Keduanya program tambahan dan tidak boleh dianggap biaya umum semua pesanan. Aplikasi meminta pengguna memilih satu program dan menyediakan input perubahan tarif/batas untuk menyesuaikan ketentuan akun.
- Sumber: https://help.shopee.co.id/portal/4/article/71223-Syarat%20dan%20Ketentuan%20Program%20Promo%20Xtra dan https://help.shopee.co.id/portal/4/article/196507

### Shopee Live XTRA dan Shopee Video XTRA
Publikasi sekunder yang merangkum pemberitahuan Seller Education menyebut:
- Tarif rujukan sekitar 3%, dengan kemungkinan 2% pada kondisi tertentu bila seller juga menggunakan Promo XTRA/Promo XTRA+.
- Batas maksimum rujukan Rp20.000 per unit.
- Variasi tersebut belum dapat dipastikan dari teks ketentuan resmi yang dapat dibaca secara langsung untuk seluruh akun. Aplikasi karena itu meminta tarif dan batas dari Seller Centre, dengan angka Rp20.000 hanya sebagai nilai awal referensi yang dapat diubah.
- Rujukan sekunder: https://risetika.com/rincian-biaya-admin-shopee/ dan https://labajelas.id/biaya-admin-shopee-terbaru-2026/

### SPayLater XTRA, Affiliate/AMS dan Hemat Biaya Kirim
- SPayLater: komponen dapat mengikuti tenor dan program akun. Jangan menganggap tarif persentase berlaku universal; pengguna memasukkan nilai sesuai Seller Centre.
- Affiliate/AMS: komisi berlaku pada pesanan yang teratribusi dan mengikuti pengaturan komisi produk/toko. Aplikasi hanya menerapkannya jika pesanan ditandai berasal dari affiliate.
- Hemat Biaya Kirim: panduan pihak ketiga menyebut Rp520 per pesanan mulai 1 Desember 2026, tetapi sumber ketentuan Shopee menyatakan biaya dapat berbeda antarpenjual. Aplikasi tidak memberi nilai default; isi sesuai rincian penghasilan akun.
- Rujukan sekunder untuk ringkasan program: https://risetika.com/rincian-biaya-admin-shopee/

### Pengamanan input dan profil
- Tarif administrasi harus dicentang sudah diperiksa di Seller Centre sebelum perhitungan berjalan untuk semua status toko.
- Kelas XTRA A–H dan ukuran biasa/khusus wajib dipilih secara eksplisit; tidak ada auto-pilihan A/ukuran biasa.
- Tarif XTRA khusus akun dapat diisi sebagai override dan hasil menampilkan label override, berbeda dari tarif kelas standar.
- Tarif/cap Promo XTRA dan XTRA+ dapat disesuaikan, disimpan pada profil toko, dan dimasukkan ke mesin hitung.
- Keikutsertaan program di profil toko tidak otomatis mengenakan biaya pada semua pesanan. Pengguna tetap menandai transaksi yang memenuhi syarat untuk Live/Video, SPayLater, affiliate, Hemat Biaya Kirim, dan Pre-order.
- Hemat Biaya Kirim tidak memiliki default Rp520; input wajib diisi jika program ditandai berlaku.

**Batasan:** basis hitung sejumlah komponen masih menggunakan nilai produk setelah diskon sebagai estimasi. Jika settlement Shopee pada komponen tertentu menggunakan basis, refund, atau penyesuaian lain yang berbeda, settlement tetap menjadi rujukan akhir.


## Rincian resmi Promo XTRA dan Promo XTRA+

### Promo XTRA
Syarat resmi Shopee yang diperiksa menyebut:
- Tarif layanan 4,5% pada nilai original produk dikurangi diskon/voucher yang ditanggung penjual.
- Maksimum Rp60.000 per kuantitas produk.
- Tarif tersebut belum termasuk biaya administrasi toko.
- Program untuk penjual terundang; keikutsertaan mulai berlaku setelah konfirmasi Shopee.
- Biaya dikenakan pada transaksi berhasil ketika pembeli menerima produk dan penjual menerima pembayaran, tanpa pengembalian dana/barang.

Sumber resmi: https://help.shopee.co.id/portal/4/article/71223-Syarat-dan-Ketentuan-Program-Cashback-Xtra

### Promo XTRA+
Syarat resmi Shopee yang terakhir diubah 10 Oktober 2026 menyebut:
- Tarif layanan 6,5% pada harga original produk setelah diskon/voucher penjual.
- Maksimum Rp80.000 per kuantitas produk.
- Berlaku untuk Non-Star, Star/Star+, dan Mall; biaya administrasi dan Mall Payment Fee tetap terpisah.
- Program hanya untuk penjual terundang yang memenuhi kriteria dan telah menerima konfirmasi Shopee.
- Biaya layanan dibebankan ketika voucher program telah tersedia di toko dan pada setiap transaksi berhasil, meskipun pembeli tidak menggunakan voucher.

Sumber resmi: https://help.shopee.co.id/portal/4/article/196507-Syarat-dan-Ketentuan-Program-Promo-XTRA

### Affiliate Marketing Solution (AMS) — dasar komisi
Ketentuan resmi AMS untuk penjual menyebut:
- Biaya komisi dibayarkan untuk Pembelian Selesai yang berasal dari tautan affiliate.
- Tarif komisi ditentukan penjual melalui pengaturan di platform.
- Nilai Pembelian Selesai Bersih adalah total nilai pembelian selesai dikurangi potongan harga, biaya kirim, biaya voucher, dan potongan lain seperti Koin Shopee.
- Biaya komisi = tarif komisi × Nilai Pembelian Selesai Bersih.
- Biaya komisi yang dibayar penjual belum termasuk PPN; penjual membayar komisi beserta PPN kepada Shopee, lalu Shopee meneruskan komisi ke affiliate.

Sumber resmi: https://help.shopee.co.id/portal/4/article/73983

### Pengaturan Affiliate/AMS dalam aplikasi
- Pengguna mengisi tarif komisi per pesanan yang teratribusi.
- Pengguna mengisi pengurang tambahan untuk diskon/voucher/ongkir/koin yang belum tercermin pada diskon penjual di data produk.
- Mesin menampilkan nilai pembelian bersih, komisi, dan PPN secara terpisah.
- PPN default pada form adalah 11% sebagai nilai efektif referensi; pengguna dapat mengubahnya sesuai invoice/bukti pungut yang diterima. DJP menyatakan tarif PPN 12% dengan DPP nilai lain 11/12 untuk skema PMSE; cek bukti pungut akun untuk perlakuan yang dikenakan pada komisi AMS.

Sumber PPN DJP: https://pajak.go.id/id/tentang-pajak/digital


## Affiliate Marketing Solution (AMS) — dasar komisi dan PPN

Syarat resmi AMS untuk penjual yang berpartisipasi (bagian 4.1–4.2) menyatakan:
- Komisi affiliate/PPS hanya dibayar untuk Pembelian Selesai yang berasal dari tautan affiliate yang memenuhi persyaratan.
- **Nilai Pembelian Selesai Bersih** berarti total nilai Pembelian Selesai dikurangi potongan harga, biaya kirim, voucher, dan potongan lain seperti Koin Shopee.
- Biaya Komisi dihitung dengan mengalikan Tarif Komisi dengan Nilai Pembelian Selesai Bersih.
- Biaya Komisi yang dibayarkan penjual **belum termasuk PPN**; penjual wajib membayar komisi beserta PPN kepada Shopee.

Implementasi CEK CUAN:
- Harga setelah diskon penjual menjadi dasar awal.
- Pengguna dapat memasukkan pengurang tambahan per pesanan untuk ongkir, voucher, Koin Shopee, dan potongan lain yang belum tercermin pada harga setelah diskon penjual.
- Komisi AMS dihitung dari nilai bersih tersebut dikalikan tarif komisi yang diisi pengguna.
- PPN atas komisi dihitung terpisah, ditambahkan ke komisi, dan ditampilkan sebagai baris hasil tersendiri.
- Nilai PPN default 11% adalah referensi efektif yang dapat diedit; DJP menjelaskan tarif nominal PPN PMSE 12% dengan dasar pengenaan 11/12, sehingga perhitungan efektifnya 11% pada basis nilai yang tidak termasuk PPN. Cocokkan dengan invoice/bukti pungut Shopee karena perlakuan dan dokumen aktual yang diterima penjual menjadi rujukan akhir.

Sumber:
- Syarat dan Ketentuan Program Affiliate Marketing Solution — Penjual yang Berpartisipasi, bagian 4.1–4.2: https://help.shopee.co.id/portal/4/article/73983
- Informasi tarif PPN PMSE DJP: https://pajak.go.id/id/tentang-pajak/digital


### Perhitungan Affiliate/AMS pada CEK CUAN

Implementasi kalkulator:
- Nilai dasar = harga jual × kuantitas, setelah diskon penjual yang dicatat pada Data Produk.
- Pengurang tambahan per pesanan diinput terpisah untuk voucher lain, biaya kirim, Koin Shopee, atau potongan lain yang belum masuk di diskon penjual.
- Dasar nilai bersih AMS = nilai dasar dikurangi pengurang tambahan, minimum Rp0.
- Komisi = tarif affiliate × dasar nilai bersih AMS.
- PPN komisi dihitung setelah komisi, ditampilkan terpisah, dan dijumlahkan ke total biaya.

Ketentuan resmi AMS menyatakan komisi berlaku pada Pembelian Selesai yang berasal dari tautan affiliate dan komisi penjual belum termasuk PPN. Pastikan pengurang tambahan tidak menggandakan diskon yang telah dimasukkan pada Data Produk. Tarif PPN awal di kalkulator 11% efektif adalah referensi yang dapat diubah; invoice/bukti pungut aktual adalah rujukan terakhir.

Sumber resmi:
- https://help.shopee.co.id/portal/4/article/73983
- https://pajak.go.id/id/tentang-pajak/digital

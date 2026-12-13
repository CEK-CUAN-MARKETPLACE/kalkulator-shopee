# Riset Profil Toko dan Struktur Biaya Marketplace — CEK CUAN MARKETPLACE

Tanggal riset: 14 Desember 2026  
Branch: `ce-cuan-marketplace-redesign`  
Tujuan: memastikan pilihan marketplace, tipe penjual, status toko, program, dan catatan biaya tidak disamakan antarplatform.

## Ringkasan keputusan untuk antarmuka

| Marketplace | Pilihan status/tipologi yang disediakan | Konteks tambahan |
|---|---|---|
| Shopee | Non-Star, Star, Star+, Shopee Mall | Tanggal upload produk pertama, jumlah pesanan selesai, Gratis Ongkir XTRA, Promo XTRA, Live/Video XTRA, SPayLater XTRA, Pre-order, affiliate/AMS |
| TikTok Shop | Marketplace (Non-Mall), Mall | GMV Max, Growth Xtra, Pre-order, pembebasan biaya pemrosesan 50 pesanan pertama, catatan logistik |
| Tokopedia | Marketplace (Non-Mall), Mall; status Custom jika akun belum terintegrasi/skema akun berbeda | Status integrasi dengan TikTok Shop Seller Center, GMV Max, Growth Xtra, Pre-order, pembebasan biaya pemrosesan, catatan logistik |
| Lazada | Marketplace Seller (Non-LazMall), LazMall | Seller lokal Indonesia atau cross-border, Free Shipping Max, FBL, tanggal toko aktif, Pre-order |
| Blibli | Merchant/Seller, Blibli Official Store | Seller fulfilled atau Fulfillment by Blibli, Click & Collect, Blibli Instore, relasi merek |
| Custom | Manual / Custom | Nama tipe toko dan catatan perjanjian |

Status bukan sinonim dari program promosi. Contoh: Gratis Ongkir XTRA, Growth Xtra, Free Shipping Max, FBL, dan Click & Collect bukan status toko.

---

## 1. Shopee

### Tipe/status toko
- **Non-Star**: penjual yang bukan Star, Star+, atau Shopee Mall.
- **Star**.
- **Star+**.
- **Shopee Mall**: ketentuan biaya administrasi Mall diatur terpisah dari Star/Star+ dan Non-Star.

Star dan Star+ berada pada ketentuan biaya administrasi yang sama dalam syarat layanan yang berhasil dibaca; tetap dipisahkan pada profil karena status toko yang ditampilkan penjual berbeda.

### Pengecualian Non-Star yang perlu dicatat
Syarat layanan Shopee menyatakan:
- Jika produk pertama di-upload **sebelum 1 Agustus 2026**, biaya administrasi Non-Star 0% selama jumlah pesanan terselesaikan masih <=50 atau masa sejak upload pertama masih <=6 bulan, mana yang lebih dulu tercapai. Setelah melewati >50 pesanan atau >6 bulan, tarif kategori berlaku.
- Jika produk pertama di-upload **pada/setelah 1 Agustus 2026**, semua pesanan menggunakan tarif kategori sejak awal menurut tabel yang berlaku.
- Biaya proses pesanan Rp1.250 per transaksi selesai. Terdapat pembebasan biaya untuk 50 pesanan pertama seumur hidup bagi Non-Star yang upload produk pertama sebelum 1 Agustus 2026, kecuali disepakati lain.

Aplikasi karena itu menyediakan tanggal upload pertama dan jumlah pesanan selesai, bukan hanya dropdown Non-Star.

### Komponen biaya dan program
- Administrasi per kategori/subkategori; persentase Star/Star+ dan Non-Star yang tercantum dalam syarat layanan adalah 10%, 9,5%, 9%, 8,25%, 6,75%, 6,5%, 5,25%, 4,25%, atau 2,5% menurut kategori. Tabel per kategori tetap harus diambil dari Seller Centre.
- Shopee Mall memiliki biaya administrasi Mall dan biaya pembayaran di samping biaya proses pesanan; jangan memakai tarif Star/Star+ untuk Mall.
- Biaya proses pesanan Rp1.250 per transaksi selesai, bukan per SKU.
- Pre-order: biaya 3% per kuantitas produk pre-order untuk beberapa kategori yang memenuhi ketentuan.
- Gratis Ongkir XTRA bersifat program opsional/berbasis keikutsertaan dan menggunakan tarif kategori terpisah. Maksimum biaya yang tercantum: Rp60.000 per kuantitas untuk ukuran biasa dan Rp80.000 untuk ukuran khusus; efektif 1 Desember 2026 untuk Non-Mall dan 1 Januari 2027 untuk Mall.
- Promo XTRA, Shopee Live XTRA, Shopee Video XTRA, SPayLater XTRA, affiliate/AMS dan program promosi lain harus dicatat terpisah berdasarkan program yang diaktifkan dan rincian transaksi. Komisi affiliate bukan tarif administrasi umum seluruh order.

Sumber resmi:
- Syarat Layanan Shopee, bagian biaya penjual: https://help.shopee.co.id/portal/4/article/71187-Syarat-Layanan-Shopee
- Program Gratis Ongkir XTRA: https://help.shopee.co.id/portal/4/article/71196
- Syarat Layanan Shopee Mall: https://help.shopee.co.id/portal/4/article/71190
- Tabel kategori administrasi: https://seller.shopee.co.id/edu/article/15965
- Program Gratis Ongkir XTRA: https://seller.shopee.co.id/edu/article/7216

---

## 2. TikTok Shop dan Tokopedia

### Hubungan Seller Center
Syarat layanan penjual Shop yang diperbarui 9 Februari 2026 mengatur penggunaan TikTok Shop dan penggunaan Platform Tokopedia oleh penjual Tokopedia yang telah mengintegrasikan akun Tokopedia dengan akun Shop. Riset biaya yang mengumpulkan sumber Seller University menyatakan akun terintegrasi memakai satu Seller Center dan struktur biaya inti yang sama.

Karena itu:
- TikTok Shop dan Tokopedia tetap dapat dipilih masing-masing di dropdown untuk membedakan kanal.
- Status biaya inti memakai **Marketplace (Non-Mall)** atau **Mall**.
- Untuk Tokopedia, aplikasi menanyakan apakah akun telah terintegrasi. Bila belum/tidak diketahui, gunakan status Custom dan salin tarif aktual dari Seller Center. Jangan otomatis menganggap status lama Regular Merchant, Power Merchant, atau Power Merchant Pro berlaku untuk semua akun.

### Komponen biaya yang harus dipisahkan
Sumber Seller University yang dapat ditelusuri melalui halaman riset biaya menyebut:
1. **Komisi Platform**: berbasis subkategori produk dan harga barang setelah diskon penjual. Dapat mengalami pengurangan melalui skema seperti GMV Max / Platform Commission Savings.
2. **Komisi Dinamis**: tarif berbeda per kategori; periode berjalan yang diberitakan sejak 16 September 2026 dibatasi maksimum Rp60.000 per item. Biaya ini terpisah dari Komisi Platform.
3. **Biaya Pemrosesan Order**: Rp1.250 per pesanan yang berhasil dikirim, tanpa bergantung pada jumlah SKU. Seller baru mendapat pembebasan 50 pesanan pertama menurut keterangan Seller University yang dikutip sumber riset.
4. **Biaya Layanan Logistik**: tergantung kanal, layanan pengiriman, rute, berat/dimensi paket, dan aturan yang berlaku. Jangan memakai satu nominal default untuk semua pesanan.
5. **Mall Service Fee**: 1,8%, maksimum Rp50.000 per produk terjual. Basis hitungnya adalah pembayaran pelanggan dikurangi pengembalian dana pelanggan; basis ini berbeda dari Komisi Platform.
6. **Growth Xtra**: program opsional dengan biaya berbeda per kategori. Program juga dapat terkait pengurangan komisi platform; biaya program dan pengurangan komisi harus ditampilkan sebagai dua komponen berbeda.
7. **Pre-order**: 3% untuk produk pre-order yang memenuhi ketentuan.

### Perubahan yang akan datang pada 22 Desember 2026
Pada 14 Desember 2026, ada pemberitahuan perubahan mulai 22 Desember 2026 pada tiga komponen: Komisi Dinamis, Komisi Platform, dan Diskon Komisi Platform. Rincian tarif kategori yang baru belum tersedia secara terbuka pada saat riset ini. Karena tanggal efektif masih akan datang, aplikasi tidak boleh menanam tarif sebelum/sesudah tanggal itu sebagai angka permanen. Penjual harus memeriksa Seller Center pada tanggal efektif dan memperbarui tanggal serta sumber tarif profil.

Sumber:
- Ketentuan Layanan Penjual untuk Shop, diperbarui 9 Februari 2026: https://seller-id.tiktok.com/university/article/agreement?identity=1&knowledge_id=10001020
- Rangkuman terstruktur berbasis 10 sumber Seller University, diperiksa 20 Juli 2026 (berguna untuk struktur biaya dan link sumber; bukan pengganti tarif akun): https://kalkulatorku.com/biaya-marketplace/tokopedia-tiktokshop
- Komisi Dinamis maksimum Rp60.000 per item, 16 September 2026: https://ekonomi.bisnis.com/read/20260917/12/2005089/tiktok-shop-tetapkan-batas-biaya-komisi-dinamis-rp60000-per-item
- Pemberitahuan penyesuaian 22 Desember 2026 dan ketidaktersediaan tarif baru sebelum efektif: https://kargoku.id/biaya-tiktok-shop-tokopedia-22-desember-2026/
- Biaya layanan logistik mulai 1 Mei 2026: https://katadata.co.id/digital/e-commerce/69d891b708dd3/pedagang-tokopedia-dan-tiktok-shop-kena-biaya-logistik-mulai-mei-2026

Catatan mutu data: halaman Seller University resmi berbasis JavaScript tidak dapat dibaca penuh melalui peramban riset ini. Tabel tarif 1.105 subkategori tidak ditanam ke aplikasi dari hasil kutipan pihak ketiga. Angka per subkategori harus diverifikasi langsung di Seller Center / Seller University pada akun penjual.

---

## 3. Lazada

### Tipe/status toko dan konteks tambahan
- **Marketplace Seller / Non-LazMall**.
- **LazMall Seller**.
- Asal akun perlu dibedakan antara **Local Seller Indonesia** dan **Cross-border seller**.
- **Fulfillment by Lazada (FBL)** adalah layanan pemenuhan/pengiriman, bukan status toko.
- **Free Shipping Max** merupakan program yang harus dipilih secara terpisah; bukan status toko.

### Struktur biaya
Biaya Lazada dapat mencakup komisi berdasarkan kategori, biaya transaksi/pembayaran, biaya pemrosesan pesanan, ongkos/layanan logistik, FBL, serta program Free Shipping Max atau layanan lain bila diikuti. Tabel dan pengecualian seller lokal harus diambil dari Seller Center lokal.

Halaman publik LazMall yang ditemukan memuat baris dan label berakhiran “-CN” untuk komisi/transaction fee cross-border China. Angka tersebut tidak boleh digunakan sebagai preset Lazada Indonesia Local Seller. Halaman FAQ Seller Center lokal yang ditemukan dirender dengan JavaScript dan tidak memberi teks rinci yang dapat diverifikasi pada pemeriksaan ini.

Sumber:
- Lazada Seller Center / LazMall onboarding (termasuk pembeda Local Seller dan Cross-border, serta layanan FBL; sebagian tarif pada halaman diberi label CN): https://m.sellercenter.lazada.co.id/portal/register/lazmall/joining
- Seller Center Help Center — biaya proses pesanan dan Free Shipping Max: https://sellercenter.lazada.co.id/helpcenter/s/faq/knowledge?categoryId=1000028269&m_station=BuyerHelp&questionId=1000156724
- Seller Center Help Center — biaya proses pesanan: https://sellercenter.lazada.co.id/helpcenter/s/faq/knowledge?categoryId=1000028269&m_station=BuyerHelp&questionId=1000156725

**Keputusan:** jangan mengisi tabel biaya lokal Lazada secara otomatis sampai angka lokal per kategori dan program terbukti dari Seller Center akun Indonesia.

---

## 4. Blibli

### Tipe penjual dan layanan
- **Merchant / Seller**.
- **Blibli Official Store**: layanan yang ditujukan antara lain bagi penjual atau pemegang hak merek.
- **Fulfillment by Blibli (FBL)**, **Click & Collect**, dan **Blibli Instore** adalah layanan/opsi operasional, bukan level status toko.

Blibli menyebut fitur layanan merchant dan Official Store secara publik, tetapi tabel biaya merchant lokal terkini berdasarkan kategori tidak dapat diverifikasi dari sumber publik yang terbuka pada riset ini. Gunakan tarif di merchant center/perjanjian akun.

Sumber:
- Informasi layanan mitra penjual Blibli (Official Store, Blibli Instore, Click & Collect, FBL): https://about.blibli.com/investor-relations/FS%20Consolidated_Global%20Digital%20Niaga_Dec%202021.pdf

---

## 5. Pajak marketplace — jangan dicampur dengan biaya platform

DJP mengumumkan pemungutan PPh Pasal 22 marketplace dimulai 1 Oktober 2026 oleh Shopee, Blibli (PT Global Digital Niaga Tbk), Tokopedia, dan Lazada.
- Tarif pemungutan: 0,5% dari peredaran bruto/omzet, tidak termasuk PPN dan PPnBM.
- Wajib Pajak orang pribadi dengan omzet sampai Rp500 juta dalam satu tahun pajak tidak dipungut sepanjang menyampaikan surat pernyataan sesuai ketentuan.
- Ini adalah pemungutan pajak atas penghasilan pedagang, bukan komisi/biaya layanan marketplace. Jangan gabungkan ke field Komisi/Admin. Bila kelak ditampilkan sebagai arus kas, tampilkan di panel pajak terpisah dan catat sebagai pemungutan pajak.

Sumber resmi DJP:
https://www.pajak.go.id/berkas/publikasi/VlxINBkrxQxcGBhNd8LZArAt0DTC7uwR5zX0pitYH848BPqar1iUejtwK1UnhzK1D-6j6bvdooekInKN3_XVGqyjlGKt4j8wg8ZhFDmvC-Xm2p0Lmr1Qo4w2tJJviEwAICQ2mGTpjshRqJc8NT5ievJ3soPEMpeTCKBvz7WWrsaewEotQCIjUSMtn9lcfPHTxcHHpTmBAd0CrA?n=SP-23_2026+Pemungutan+PPh+Pasal+22+melalui+marketplace+mulai+dilaksanakan+1+Oktober+2026.pdf

---

## Implementasi yang sudah ada pada aplikasi

Formulir profil toko kini:
- Menampilkan status toko sesuai marketplace yang dipilih.
- Menambah input khusus sesuai platform (contoh: tanggal upload pertama Shopee, integrasi Tokopedia, seller origin Lazada, metode fulfillment Blibli).
- Menyimpan detail tersebut pada profil lokal browser.
- Menyesuaikan label empat input persentase biaya agar istilahnya mengikuti marketplace.
- Memisahkan catatan PPh 22 dari komisi/biaya platform.
- Menampilkan peringatan perubahan tarif TikTok Shop/Tokopedia tanggal 22 Desember 2026.

## Batasan perhitungan aplikasi yang masih harus diselesaikan sebelum penjualan

- Tarif kategori/subkategori lengkap belum tersedia sebagai tabel otomatis untuk semua marketplace.
- Engine saat ini masih menyederhanakan persentase ke satu basis hitung. Ia belum memperlakukan tiap komponen dengan basis berbeda, batas maksimum per item, batas maksimum per transaksi, syarat refund, diskon komisi, atau basis pembayaran-pengembalian dana Mall.
- Komisi dinamis TikTok/Tokopedia, Mall Service Fee, biaya logistik, Free Shipping Max, Gratis Ongkir XTRA, dan biaya promo harus menjadi komponen perhitungan terpisah sebelum mengklaim hasil “profit bersih” yang akurat untuk semua marketplace.
- Profil menyimpan pilihan dan catatan, tetapi belum mengaktifkan tarif otomatis hanya dari nama status.
- Perubahan biaya 22 Desember 2026 perlu diperiksa lagi setelah efektif sebelum tarif periode berikutnya dipasang.

Kesimpulan implementasi: profil toko sekarang spesifik per marketplace, tetapi engine fee lengkap belum selesai. Sampai engine dan tarif diverifikasi, gunakan angka manual dari settlement/Seller Center dan jangan mengiklankan aplikasi seolah-olah seluruh tarif semua marketplace sudah otomatis akurat.

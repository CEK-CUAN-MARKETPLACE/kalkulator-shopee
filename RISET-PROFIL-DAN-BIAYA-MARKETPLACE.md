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
- **Non-Star**.
- **Star**.
- **Star+**.
- **Shopee Mall**.

Star dan Star+ menggunakan daftar persentase administrasi yang sama pada syarat layanan yang diperiksa; keduanya tetap dipisahkan sebagai pilihan status toko.

### Administrasi
Rumus yang tertulis pada syarat layanan Shopee untuk Non-Star, Star, dan Star+ adalah:

`(Harga original produk − potongan/voucher yang ditanggung penjual) × tarif administrasi kategori`.

Daftar tarif Non-Star/Star/Star+ yang tercantum pada syarat resmi adalah 10%, 9,5%, 9%, 8,25%, 6,75%, 6,5%, 5,25%, 4,25%, dan 2,5% bergantung subkategori. Shopee Mall memiliki tabel terpisah. Tabel Seller Education Hub kategori/subkategori (artikel 15965) tidak dapat dibaca penuh melalui peramban riset; oleh karena itu aplikasi tidak memilih tarif otomatis dari kategori besar. Pengguna memasukkan tarif yang tampil untuk subkategori tepat di Seller Centre.

**Pengecualian Non-Star:** syarat layanan memuat 0% untuk seller yang upload produk pertama sebelum 1 Agustus 2026 dan masih berada dalam masa/pesanan awal (ambang 50 pesanan atau 6 bulan, mana yang tercapai lebih dahulu). Pada aplikasi, pengecualian hanya dipakai jika tanggal upload dan jumlah pesanan terisi serta kedua ambang belum terlampaui. Ini merupakan penerapan operasional dari ketentuan “mana yang lebih dulu”; bila data akun berbeda, gunakan tarif aktual pada rincian pesanan.

### Biaya Pembayaran Shopee Mall
- Tarif pada syarat layanan Mall: **1,8%**.
- Basis: harga original produk dikurangi diskon/voucher Mall yang ditanggung penjual.
- Batas maksimum: **Rp50.000 per kuantitas produk**.
- Tidak berlaku untuk Non-Star, Star, atau Star+.
- Biaya ini terpisah dari administrasi Mall, biaya proses, dan program opsional.

### Biaya proses pesanan
- **Rp1.250 per transaksi selesai**, bukan per SKU/unit.
- Pengecualian: 50 pesanan pertama seumur hidup untuk Non-Star yang upload produk pertama sebelum 1 Agustus 2026, kecuali disepakati lain.
- Aplikasi mengurangi biaya ini menjadi Rp0 hanya bila status Non-Star, tanggal upload sebelum cut-off, dan jumlah pesanan sebelumnya masih di bawah 50. Isian jumlah pesanan harus menunjukkan pesanan selesai sebelum transaksi yang sedang disimulasikan.

### Gratis Ongkir XTRA — program opsional
Rumus resmi: (harga original produk − potongan/voucher yang ditanggung peserta) × tarif kategori. Ini biaya tambahan di luar administrasi.

**Perubahan periode:**
- Non-Mall (Non-Star, Star, Star+): tarif dan batas baru efektif **1 Desember 2026**.
- Shopee Mall: tarif dan batas baru efektif **1 Januari 2027**.
- Tarif lama untuk produk ukuran biasa menurut kelas A–H: 1%, 2%, 3,5%, 5,5%, 6%, 6,5%, 7,5%, 8%.
- Tarif lama untuk ukuran khusus A–H: 2,5%, 3,5%, 5%, 7%, 7,5%, 8%, 9%, 9,5%.
- Tarif baru ukuran biasa A–H: **1,5%, 5%, 6,5%, 8,5%, 9%, 9,5%, 10,5%, 11%**.
- Tarif baru ukuran khusus A–H: **3,5%, 7%, 8,5%, 10,5%, 11%, 11,5%, 12,5%, 13%**.
- Batas lama: Rp40.000 (biasa) / Rp60.000 (khusus) per kuantitas.
- Batas baru: **Rp60.000 (biasa) / Rp80.000 (khusus) per kuantitas**.

Kelas kategori tetap harus dipilih dari informasi subkategori Seller Centre; aplikasi tidak menebak kelas dari kategori besar. Ukuran biasa/khusus juga dipilih manual berdasarkan ketentuan berat/dimensi/volume akun.

Catatan akses sumber: halaman bantuan resmi 71196-1 mengonfirmasi tanggal efektif dan batas baru, tetapi tabel tarif persentase A–H yang ditautkan melalui Seller Education Hub tidak terbaca langsung oleh browser riset. Angka kelas A–H di aplikasi merupakan referensi yang dicocokkan dari beberapa publikasi industri yang merujuk pembaruan Seller Education Hub 16 November 2026; konfirmasi kelas dan persentase di Seller Centre tetap wajib.

### Promo XTRA dan Promo XTRA+
Kedua program merupakan biaya tambahan di luar biaya administrasi dan hanya untuk seller yang diundang/terkonfirmasi ikut.

- **Promo XTRA:** 4,5% dari harga original produk dikurangi diskon/voucher yang ditanggung penjual; maksimum Rp60.000 per kuantitas produk.
- **Promo XTRA+:** 6,5% dari basis harga yang sama; maksimum Rp80.000 per kuantitas produk.
- Program XTRA dan XTRA+ dipilih sebagai satu opsi dalam aplikasi agar tidak terhitung ganda tanpa sengaja.

### Pre-order dan biaya program lain
- Syarat layanan menyebut biaya Pre-order **3% per kuantitas** untuk produk Pre-order dalam kategori tertentu.
- Daftar kategori serta basis rinci Pre-order berada di artikel Seller Education Hub 26517, yang tidak terbaca penuh pada riset publik.
- Untuk simulasi saat ini, aplikasi memperkirakan 3% dari nilai produk setelah diskon. Ini ditandai sebagai estimasi; cocokkan dengan rincian penghasilan sebelum digunakan untuk keputusan harga.
- Shopee Live/Video XTRA, SPayLater XTRA, affiliate/AMS, Hemat Biaya Kirim, dan biaya lain dimasukkan sebagai nominal manual per unit/per pesanan berdasarkan laporan akun. Biaya Hemat Biaya Kirim secara resmi dapat bervariasi antarpenjual, sehingga tidak diberi angka default tetap.

### Program Live/Video, SPayLater, Affiliate dan Hemat Biaya Kirim — tingkat kepastian

Komponen ini tidak boleh dianggap berlaku pada semua pesanan:
- **Live XTRA / Video XTRA:** ringkasan pihak ketiga yang merujuk Seller Education menyebut tarif rujukan 3%, dengan variasi 2% pada kondisi tertentu saat Promo XTRA/XTRA+ digunakan, dan cap Rp20.000 per unit. Angka/variasi per akun belum dapat diverifikasi langsung dari ketentuan resmi yang terbaca; aplikasi meminta tarif serta cap manual dan menampilkannya sebagai nilai sesuai akun.
- **SPayLater XTRA 0%:** komponen mengikuti tenor/program. Tarif tenor tidak ditanam otomatis; pengguna memasukkan angka sesuai Seller Centre.
- **Affiliate / AMS:** hanya diterapkan jika transaksi benar-benar teratribusi dan tarif komisi cocok dengan pengaturan produk/toko. Bukan biaya administrasi universal.
- **Program Hemat Biaya Kirim:** sumber sekunder menyebut contoh Rp520/pesanan sejak 1 Desember 2026, tetapi ketentuan menyatakan biaya dapat berbeda antarpenjual. Aplikasi membiarkan kolom kosong dan meminta nominal yang tampak di rincian akun.

**Affiliate / AMS — ketentuan resmi untuk seller yang berpartisipasi:**
- Komisi hanya berlaku bagi Pembelian Selesai yang berasal dari tautan Affiliate yang sah/tervalidasi.
- Nilai Pembelian Selesai Bersih = total nilai Pembelian Selesai dikurangi potongan harga, biaya kirim, voucher dan potongan lain seperti Koin Shopee.
- Biaya Komisi dihitung sebagai Tarif Komisi × Nilai Pembelian Selesai Bersih.
- Biaya Komisi dari penjual belum termasuk PPN; penjual membayar komisi beserta PPN kepada Shopee terlebih dahulu.
- CEK CUAN menyediakan pengurang tambahan dasar AMS per pesanan dan memisahkan komisi dengan PPN. Tarif PPN awal 11% dapat diedit sesuai invoice/bukti pungut. DJP menyebut tarif nominal PPN PMSE 12% dengan DPP 11/12; perlakuan invoice aktual tetap menjadi acuan.
- Rujukan resmi: https://help.shopee.co.id/portal/4/article/73983 (bagian 4.1–4.2) dan https://pajak.go.id/id/tentang-pajak/digital.

Rujukan sekunder untuk konteks, bukan pengganti ketentuan akun:
- https://risetika.com/rincian-biaya-admin-shopee/
- https://labajelas.id/biaya-admin-shopee-terbaru-2026/

### Implementasi mesin hitung Shopee
1. Administrasi: persentase manual dari subkategori, memakai harga jual setelah diskon/voucher penjual.
2. Biaya Pembayaran Mall: 1,8%, capped Rp50.000/unit, hanya Mall.
3. Gratis Ongkir XTRA: kelas A–H dan ukuran biasa/khusus; tarif serta cap berubah menurut tanggal transaksi dan status Mall/Non-Mall.
4. Promo XTRA atau XTRA+: dipilih satu; tarif dan cap diterapkan per kuantitas.
5. Pre-order: 3% estimasi pada nilai setelah diskon, hanya jika pengguna menandai kategori memenuhi syarat.
6. Biaya proses: sekali per transaksi, dengan pengecualian 50 pesanan pertama Non-Star yang memenuhi syarat.
7. Biaya program lain: input aktual per unit dan/atau per pesanan.

PPh Pasal 22 marketplace ditampilkan sebagai catatan pajak terpisah dan tidak dijumlahkan ke biaya platform.

### Sumber resmi Shopee
- Syarat Layanan Shopee, bagian 19 Biaya bagi Penjual: https://help.shopee.co.id/portal/4/article/71187-Syarat-Layanan-Shopee
- Persyaratan Layanan Shopee Mall, bagian 5.3–5.7: https://help.shopee.co.id/portal/4/article/71190
- Syarat Program Gratis Ongkir XTRA, termasuk periode perubahan batas: https://help.shopee.co.id/portal/4/article/71196-1
- Syarat Program Promo XTRA (4,5%, cap Rp60.000): https://help.shopee.co.id/portal/4/article/71223-Syarat%20dan%20Ketentuan%20Program%20Promo%20Xtra
- Syarat Program Promo XTRA+ (6,5%, cap Rp80.000): https://help.shopee.co.id/portal/4/article/196507
- Tabel kategori administrasi: https://seller.shopee.co.id/edu/article/15965
- Program Pre-order: https://seller.shopee.co.id/edu/article/26517
- Gratis Ongkir XTRA dan tabel kelas: https://seller.shopee.co.id/edu/article/7216
- Program Hemat Biaya Kirim: https://help.shopee.co.id/portal/4/article/149586-Syarat-dan-Ketentuan-Layanan%3A-Program-Hemat-Biaya-Kirim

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


### Implementasi pagar tanggal pada kandidat rilis — 14 Desember 2026

Per tanggal pemeriksaan ini, tarif baru 22 Desember belum dapat diverifikasi dari tabel publik yang ditemukan. Aplikasi tidak memasang angka baru secara otomatis. Untuk transaksi TikTok Shop/Tokopedia pada atau setelah 22 Desember 2026, kalkulator meminta pengguna mencentang konfirmasi tarif baru pada profil, mengisi tanggal berlaku dan tanggal pemeriksaan yang tidak lebih awal dari 22 Desember, serta mencatat sumber tarif. Jika salah satu belum lengkap, kalkulator menolak perhitungan agar tarif lama tidak dipakai tanpa sengaja.

Pengguna perlu memasukkan Komisi Platform sebagai tarif efektif setelah Diskon Komisi Platform yang berlaku untuk akun, dan Komisi Dinamis secara terpisah. Input persentase generik masih memakai asumsi basis hitung yang sama; biaya logistik dan biaya tetap tetap harus dicocokkan secara terpisah dengan Seller Center/settlement.

Rujukan perubahan yang diperbarui 7 Desember 2026 dan menyatakan rincian tarif baru belum diumumkan: https://kargoku.id/biaya-tiktok-shop-tokopedia-22-desember-2026/ (sumber sekunder). Halaman Seller University resmi berbasis JavaScript masih belum menyediakan tabel publik yang dapat diverifikasi penuh dalam pemeriksaan ini.

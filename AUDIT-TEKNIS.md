# Audit Teknis — CEK CUAN MARKETPLACE

Tanggal: 14 Desember 2026  
Cabang kerja: `ce-cuan-marketplace-redesign`  
Status: audit awal; belum merupakan persetujuan rilis produksi.

## Ruang lingkup

Audit ini memeriksa kode kalkulator satu produk pada `index.html` lama dan rancangan identitas pada cabang redesign. Pengujian angka di bawah mereplikasi rumus kalkulator secara aritmetika. Ini belum menggantikan pengujian browser lintas perangkat, validasi tarif resmi, ataupun pengujian transaksi marketplace nyata.

## Temuan utama

### 1. Rumus harga jual satu produk

Rumus dasar saat ini:

- Tarif gabungan = jumlah semua input persentase.
- Dasar potongan = harga jual setelah diskon penjual.
- Harga jual sebelum pembulatan = `(HPP × (1 + target profit) + biaya proses) / (1 - tarif gabungan) + diskon penjual`.
- Harga jual dibulatkan ke atas sesuai pilihan.
- Profit bersih = harga setelah diskon − potongan persentase − biaya proses − HPP.

Rumus ini konsisten untuk simulasi sederhana satu item/satu pesanan, dengan asumsi semua tarif persentase memiliki basis hitung yang sama dan biaya proses dikenakan satu kali. Asumsi itu tidak selalu cocok untuk semua komponen biaya marketplace.

### 2. Hasil uji aritmetika

| Skenario | Input | Hasil yang dihitung | Catatan |
|---|---|---:|---|
| Dasar | HPP Rp40.000, target 50%, tarif 24,5%, biaya proses Rp1.250, pembulatan Rp1.000 | Harga jual Rp82.000; profit Rp20.660 | Target Rp20.000 tercapai |
| Tanpa tarif persentase | HPP Rp40.000, target 0%, tarif 0%, biaya Rp1.250, pembulatan Rp1.000 | Harga jual Rp42.000; profit Rp750 | Selisih positif berasal dari pembulatan |
| Diskon penjual | Sama dengan skenario dasar, diskon Rp10.000 | Harga jual Rp92.000; harga setelah diskon Rp82.000; profit Rp20.660 | Secara matematis konsisten dengan asumsi basis potongan |
| Diskon melebihi HPP | Sama dengan skenario dasar, diskon Rp45.000 | Harga jual Rp127.000; harga setelah diskon Rp82.000; profit Rp20.660 | Peringatan saat ini menyebut diskon harus dicek, tetapi belum menghalangi perhitungan |
| HPP nol/kosong | HPP Rp0, target 50%, tarif 24,5%, biaya proses Rp1.250 | Harga jual Rp0 tetapi profit -Rp1.250 | Perlu validasi input; jangan tampilkan hasil seolah perhitungan sah |

### 3. Bug dan risiko yang perlu diperbaiki

1. **HPP kosong/nol:** kalkulator masih memasukkan biaya proses dan menghasilkan profit negatif meskipun harga jual Rp0. Validasi HPP wajib sebelum hasil ditampilkan.
2. **Tarif tidak valid:** ketika total tarif mencapai 100% atau lebih, fungsi berhenti lebih awal tetapi objek hasil kalkulasi sebelumnya dapat tetap tersimpan. Tombol salin berpotensi menyalin hasil lama. Reset hasil dan nonaktifkan tombol salin saat input tidak valid.
3. **Biaya proses per pesanan:** UI belum memiliki kuantitas atau daftar beberapa SKU. Rp1.250 tidak boleh dipotong penuh pada setiap produk dalam satu checkout.
4. **Model tarif terlalu sederhana:** menjumlah semua persentase mengasumsikan seluruh potongan memakai basis yang sama. Tarif nyata dapat memiliki kategori, status toko, batas maksimum per unit, program opsional, dan tanggal efektif yang berbeda.
5. **Validasi input:** batas HTML `min` dan `max` belum ditegakkan secara penuh oleh fungsi hitung. Perlu validasi nilai, batas wajar, pesan kesalahan, dan format angka.
6. **Kalkulator masih berorientasi Shopee:** nama merek sudah menjadi CEK CUAN MARKETPLACE, tetapi cakupan tarif selain Shopee belum tersedia. Jangan memberi kesan bahwa semua marketplace sudah didukung.
7. **PWA belum lengkap di root repository:** HTML lama merujuk ke manifest, service worker, dan ikon yang tidak ditemukan pada akar repository. Rancangan tahap pertama belum memasang ulang aset PWA; fitur instalasi perlu dibuat dan diuji terpisah.
8. **Tidak ada profil tarif tersimpan:** tarif masih dimasukkan manual setiap kali. Profil toko, status penjual, kategori produk, serta tanggal berlaku perlu disimpan di perangkat.
9. **Belum ada riwayat/simpan simulasi:** belum tersedia penyimpanan hasil, duplikasi produk, atau ekspor ringkasan.
10. **Rilis belum diuji:** perlu pengujian browser dan perangkat nyata, termasuk mode offline bila PWA didukung.

## Desain perhitungan multi-produk yang disarankan

Untuk biaya proses pesanan Rp1.250 yang dibagi proporsional:

- Nilai bersih item = harga per unit setelah diskon penjual × kuantitas.
- Total nilai bersih semua item = jumlah seluruh nilai bersih item.
- Alokasi biaya proses per SKU = nilai bersih SKU / total nilai bersih pesanan × biaya proses pesanan.
- Biaya proses per unit = alokasi biaya proses SKU / kuantitas SKU.

Setiap SKU perlu menampilkan harga, diskon, kuantitas, potongan persentase, alokasi biaya proses, uang bersih, dan profit. Pembagian harus diuji agar jumlah seluruh alokasi sama persis dengan biaya proses pesanan (dengan penanganan selisih pembulatan).

## Rekomendasi arsitektur fitur

### Prioritas P0 — akurasi dasar
- Pisahkan mesin hitung dari antarmuka.
- Validasi input HPP, diskon, tarif, dan target profit.
- Tangani input tidak valid tanpa menyisakan hasil lama.
- Buat tes otomatis untuk rumus, pembulatan, diskon, dan error cases.
- Tegaskan asumsi setiap biaya dan basis perhitungannya.

### Prioritas P1 — fitur inti seller
- Mode satu produk dan mode satu pesanan multi-produk.
- Alokasi biaya proses per pesanan secara proporsional.
- Kuantitas, tambah/hapus SKU, dan ringkasan pesanan.
- Profil toko yang bisa disimpan dan dipilih.

### Prioritas P2 — tarif dan pembaruan
- Pilih marketplace dan status toko.
- Pilih kategori/subkategori produk.
- Pisahkan biaya wajib, biaya program opsional, biaya promosi, serta komisi afiliasi.
- Simpan sumber tarif, tanggal efektif, tanggal pembaruan, dan versi.
- Peringatan tarif lama dan input manual dengan label sumber.

### Prioritas P3 — pengalaman produk berbayar
- PWA: manifest, ikon, service worker, dan pengujian instalasi.
- Riwayat simulasi, ekspor/berbagi ringkasan, serta panduan.
- Halaman tentang aplikasi, versi kalkulator, dan ketentuan penggunaan.
- Pengujian QA sebelum deployment dan listing Lynk.id.

## Batasan dan keputusan rilis

- Rancangan ulang identitas yang berada di pull request masih berupa tahap awal.
- Jangan merge ke branch utama atau mengganti website aktif sebelum seluruh tes P0 lulus dan pengguna menyetujui hasilnya.
- Jangan menyatakan tarif otomatis selalu terbaru sebelum ada sumber tarif resmi, proses pembaruan, dan tanggal efektif yang dapat diverifikasi.
- CEK CUAN adalah alat estimasi; pengguna tetap harus mencocokkan biaya aktual dengan laporan transaksi marketplace.


## Status validasi otomatis

Per 14 Desember 2026, workflow GitHub Actions `Calculator tests` pada commit `3040d6f3e9a4b7cefd02baadcc780044a8100d93` selesai dengan status **success**. Job `test` berhasil menjalankan `npm test`. 17 tes lulus, termasuk contoh alokasi biaya proses Rp1.250 untuk tiga SKU, simulasi profit multi-produk, biaya proses sekali untuk beberapa unit produk yang sama, pemeriksaan sintaks skrip halaman, dan pemeriksaan kelengkapan aset PWA.

Validasi ini menguji mesin hitung dan fungsi alokasi biaya. Tampilan browser, instalasi PWA pada perangkat nyata, mode offline, kompatibilitas iOS, serta alur deployment Netlify tetap harus diuji sebelum rilis.


## Perkembangan setelah audit awal

- Mesin hitung satu produk telah dipisahkan dari antarmuka dan menolak HPP kosong/nol, nilai negatif, pembulatan nol, serta total tarif persentase 100% atau lebih.
- Tombol salin dinonaktifkan saat input tidak valid, sehingga tidak lagi menyalin hasil perhitungan lama.
- Mode simulasi pesanan multi-produk telah ditambahkan ke antarmuka. Pengguna dapat memasukkan beberapa SKU, HPP, harga jual, diskon, kuantitas, dan total biaya persentase per SKU.
- Biaya proses tingkat pesanan dialokasikan proporsional terhadap nilai setelah diskon dengan metode sisa terbesar; jumlah alokasi rupiah dijaga tepat sama dengan biaya proses pesanan.
- Manifest, ikon SVG, dan service worker telah ditambahkan untuk fondasi PWA.

### Batasan implementasi saat ini

Mode multi-produk saat ini menghitung profit dari harga jual yang dimasukkan pengguna; mode tersebut belum mencari harga jual optimal secara otomatis untuk semua SKU dalam satu checkout. Tarif persentase per SKU masih merupakan input manual dan menggunakan basis nilai setelah diskon yang disederhanakan. Data tarif resmi otomatis dan batas maksimum biaya belum dimodelkan. Pengujian browser/perangkat nyata dan deployment ke Netlify belum dilakukan.


- Kalkulator harga jual satu produk kini menerima kuantitas. Biaya proses pesanan dikenakan sekali untuk seluruh kuantitas, bukan Rp1.250 berulang untuk tiap unit.
- Profil toko dapat disimpan secara lokal; profil tidak disinkronkan ke cloud.
- Konfigurasi Netlify gratis disiapkan melalui `netlify.toml`, tetapi site/subdomain belum dibuat atau di-deploy.


### Profil toko — cakupan saat ini

Profil toko menggunakan `localStorage` pada browser/perangkat pengguna. Field yang disimpan meliputi nama profil, marketplace, status toko, kategori, tanggal tarif berlaku, tanggal pemeriksaan, catatan sumber, serta input persentase dan biaya proses. Aplikasi memberi pengingat jika tanggal pemeriksaan lebih dari 30 hari atau belum dicatat. Ini bukan sinkronisasi cloud dan bukan verifikasi otomatis terhadap sumber resmi.


## Build Netlify

Konfigurasi Netlify menggunakan perintah `npm run build && npm test` dan menerbitkan folder `dist`. Script build menyalin hanya file aplikasi web dan aset PWA ke folder tersebut; dokumen audit dan tes tidak ikut dipublikasikan. Pengujian GitHub Actions juga menjalankan build sebelum tes. Tes terbaru mencakup pemeriksaan sintaks service worker.

Akun Netlify belum diotorisasi/ditautkan melalui percakapan ini. Karena itu site dan subdomain belum dibuat, dan deployment belum boleh dianggap live.


## Revisi alur tampilan — 14 Desember 2026

Susunan antarmuka telah diubah berdasarkan alur penggunaan seller:
1. `01 — Pengaturan toko`
2. `02 — Data produk`
3. `03 — Biaya marketplace`
4. `04 — Hasil perhitungan`
5. `05 — Simulasi pesanan`

Panel pengaturan toko dipindahkan ke bagian paling atas sebelum data produk. Urutan dan nomor bagian kini diverifikasi oleh tes otomatis.

## Riset biaya publikasi Netlify — 14 Desember 2026

Netlify Free saat ini tercantum sebagai **US$0/selamanya**, dengan batas pemakaian **300 credits per bulan**. Publikasi ke akses publik tersedia pada paket Free; membuat proyek menjadi public sendiri bukan fitur yang mengharuskan upgrade. Subdomain bawaan `.netlify.app` dapat digunakan tanpa membeli domain sendiri.

Batas penting:
- Production deploy menggunakan 15 credits.
- Bandwidth web menggunakan 20 credits per GB.
- Request web menggunakan 2 credits per 10.000 request.
- Bila batas bulanan tercapai, situs dijeda sampai siklus berikutnya.
- Paket Free memiliki hard limit dan tidak dapat melampaui limit sehingga menimbulkan tagihan tambahan.

Hindari menekan Upgrade, memilih paket berbayar, membeli domain khusus, atau mengaktifkan layanan berbayar/auto recharge. Fitur publikasi standar dan subdomain Netlify tetap berada dalam jalur gratis selama akun tetap pada Free dan penggunaan tidak melebihi batas.

Sumber resmi:
- https://www.netlify.com/pricing/
- https://docs.netlify.com/manage/security/secure-access-to-sites/project-visibility/
- https://www.netlify.com/blog/new-netlify-projects-are-now-private-by-default/


## Riset marketplace dan profil toko — 14 Desember 2026

Dokumen lengkap: `RISET-PROFIL-DAN-BIAYA-MARKETPLACE.md`.

Form profil kini memakai tipe penjual berbeda per marketplace:
- Shopee: Non-Star, Star, Star+, Shopee Mall; profil menyimpan pilihan program dan data biaya. Tanggal upload produk pertama dan hitungan pesanan tidak lagi dipakai untuk menentukan pengecualian biaya.
- TikTok Shop: Marketplace (Non-Mall) atau Mall; ada GMV Max, Growth Xtra, Pre-order, pembebasan 50 pesanan pertama, dan catatan logistik.
- Tokopedia: Marketplace (Non-Mall) atau Mall; ada status integrasi Seller Center, program, dan catatan logistik.
- Lazada: Marketplace Seller (Non-LazMall) atau LazMall; dibedakan seller lokal/cross-border, Free Shipping Max, FBL, dan tanggal toko aktif.
- Blibli: Merchant/Seller atau Official Store; metode fulfillment, Click & Collect, Instore, dan relasi merek dicatat terpisah dari status.
- Custom: status dan catatan biaya manual.

Label biaya pada bagian kalkulator ikut berubah menurut marketplace. Catatan PPh Pasal 22 dipisah dari komisi/biaya platform.

### Batasan yang harus diperhatikan
Perubahan ini memperbaiki data profil dan panduan UI; belum berarti mesin hitung sudah menerapkan semua struktur biaya marketplace. Tarif kategori lengkap belum dipasang otomatis. Mesin hitung masih menyederhanakan semua input persentase ke satu basis. Mall Service Fee Tokopedia/TikTok memiliki basis dan batas maksimum berbeda; komisi dinamis, biaya logistik, Gratis Ongkir XTRA/Free Shipping Max, Growth Xtra, dan program lain membutuhkan perhitungan komponen terpisah sebelum hasil boleh disebut profit bersih akurat.

Tarif Komisi Platform, Komisi Dinamis dan pengurangan komisi Tokopedia/TikTok Shop diumumkan berubah mulai 22 Desember 2026. Tarif baru perlu diverifikasi setelah efektif; jangan mengandalkan preset lama untuk periode sesudah tanggal tersebut.

### Pajak
DJP menyatakan pemungutan PPh Pasal 22 marketplace dimulai 1 Oktober 2026 oleh Shopee, Blibli, Tokopedia, dan Lazada. Tarif 0,5% omzet di luar PPN/PPnBM. Wajib Pajak orang pribadi beromzet <=Rp500 juta setahun tidak dipungut bila surat pernyataan disampaikan sesuai ketentuan. PPh 22 ditampilkan sebagai catatan pajak terpisah, bukan biaya administrasi marketplace.


## Mesin biaya Shopee — implementasi dan QA tahap pertama

Per 14 Desember 2026, kalkulator Shopee satu produk telah dipisahkan dari mesin biaya marketplace generik. Mesin pencari harga jual memakai pencarian biner untuk mencari harga minimum yang memenuhi target profit setelah komponen yang diaktifkan.

### Komponen Shopee yang sudah dimodelkan

1. **Biaya administrasi** — persentase input berdasarkan status dan subkategori; dihitung pada nilai produk setelah potongan/voucher penjual. Untuk Non-Star, Syarat Layanan yang diperiksa menampilkan “Semua pesanan” dikenakan tarif kategori. Pengguna wajib mencentang konfirmasi bahwa tarif telah diperiksa di Seller Centre. Status `Custom` ditolak agar tidak otomatis dianggap Non-Star. Konfirmasi tarif administrasi disimpan dalam profil.
2. **Aturan Non-Star** — kode lama yang menggunakan tanggal upload produk pertama, jumlah pesanan, dan masa enam bulan telah dihapus karena tabel Syarat Layanan terkini yang diperiksa tidak lagi menampilkan pengecualian tersebut.
3. **Biaya proses pesanan** — default Rp1.250 per transaksi selesai, bukan per SKU atau per kuantitas. Nominal berbeda hanya digunakan jika ada kesepakatan atau ketentuan akun yang dapat dibuktikan.
4. **Biaya Pembayaran Shopee Mall** — default 1,8%, maksimum Rp50.000 per kuantitas produk.
5. **Gratis Ongkir XTRA** — kelas A–H, ukuran biasa/khusus, pergantian tanggal tarif Non-Mall/Mall, batas maksimum per kuantitas; pengguna dapat memasukkan override tarif akun.
6. **Pre-order** — 3% hanya jika pengguna menandai produk sebagai kategori Pre-order yang memenuhi syarat.
7. **Promo XTRA atau Promo XTRA+** — pilihan saling eksklusif; tarif dan batas per unit dapat diedit dan disimpan dalam profil sesuai Seller Centre.
8. **Shopee Live XTRA dan Shopee Video XTRA** — dihitung hanya ketika pesanan memenuhi syarat dan pengguna memasukkan tarif/batas per unit dari akun.
9. **SPayLater XTRA** — dihitung hanya untuk pesanan yang memenuhi syarat; tarif berdasarkan tenor harus dimasukkan.
10. **Affiliate/AMS** — komisi dihitung hanya bila pesanan teratribusi; dasar nilai pembelian bersih dikurangi voucher/ongkir/koin dan pengurang tambahan, lalu PPN komisi ditampilkan terpisah.
11. **Program Hemat Biaya Kirim** — biaya flat per pesanan, bukan per unit. Default Rp520 hanya nilai referensi yang dapat diedit; syarat resmi menyatakan biaya dapat bervariasi antarpenjual.
12. **Biaya manual tambahan** — dapat dimasukkan per unit dan per pesanan untuk komponen yang belum mempunyai aturan terstruktur.

Semua komponen biaya yang dihitung ditampilkan sebagai baris terpisah pada ringkasan, salinan hasil, serta dipakai dalam pencarian harga jual target-profit.

### Batas verifikasi tarif yang wajib disampaikan

- Tabel resmi administrasi per subkategori tidak dapat dibaca dari akses publik Seller Education Hub pada saat pemeriksaan. Nilainya tetap harus dimasukkan dan dikonfirmasi oleh pemilik toko.
- Mapping persentase kelas A–H Gratis Ongkir XTRA yang dipakai sebagai nilai awal belum diverifikasi dari tabel kategori resmi yang dapat dibaca. Override tarif disediakan; periksa kelas dan angka aktual di Seller Centre.
- Nilai awal Promo XTRA 4,5% / batas Rp60.000, Promo XTRA+ 6,5% / batas Rp80.000, serta batas Live/Video XTRA Rp20.000 berasal dari bahan referensi sekunder/aturan program yang dapat berubah. Nilai tersebut dapat diedit dan tidak boleh dipromosikan sebagai tarif universal.
- Tarif Live/Video, SPayLater, Affiliate/AMS, dan Hemat Biaya Kirim disyaratkan untuk diisi dari ketentuan akun atau rincian transaksi. Program tidak dikenakan hanya karena toko tergabung; untuk program berbasis atribusi, pengguna harus memilih pesanan yang benar-benar memenuhi syarat.
- Beberapa komponen persentase saat ini disimulasikan pada basis harga setelah diskon penjual. Untuk komponen yang mempunyai basis, refund, atau aturan khusus berbeda, angka harus dicocokkan dengan settlement. Kalkulator tetap alat estimasi, bukan pengganti rincian penghasilan resmi.

### Status QA

Build statis berhasil pada branch `ce-cuan-marketplace-redesign`. Cakupan tes mencakup rumus, alokasi biaya per pesanan, tarif Non-Star untuk semua pesanan, Mall fee cap, XTRA caps/tanggal, program opsional, konfirmasi admin, status Custom, sintaks halaman dan service worker, serta urutan bagian.

Pengujian otomatis belum menggantikan QA browser/perangkat nyata, khususnya perilaku instalasi PWA/offline dan penggunaan profil tersimpan di Netlify.


### Pengaturan Promo XTRA yang dapat diedit

Kolom tarif dan batas maksimum Promo XTRA / Promo XTRA+ sekarang tersedia secara terpisah dan tersimpan pada profil toko. Nilai awal merupakan referensi, bukan jaminan tarif akun. Bagian yang aktif mengikuti pilihan program; kalkulator menolak jika kedua program dipilih bersamaan.


### Cakupan rinci mesin Shopee — 14 Desember 2026

Bagian 03 kini memakai panel Shopee khusus dan tidak menjumlah seluruh komponen ke satu tarif gabungan. Mesin Shopee menghitung komponen terpisah:
- Administrasi per subkategori, dengan checkbox konfirmasi bahwa nilai diperiksa pada Seller Centre.
- Tarif administrasi Non-Star dihitung untuk semua pesanan sesuai kategori pada ketentuan terkini yang diperiksa.
- Biaya proses Rp1.250 dikenakan per transaksi selesai, kecuali terdapat kesepakatan berbeda yang dapat dibuktikan.
- Biaya Pembayaran Shopee Mall 1,8%, maksimum Rp50.000 per kuantitas.
- Gratis Ongkir XTRA berdasarkan kelas A–H, ukuran biasa/khusus, tanggal efektif menurut Mall/Non-Mall, dan tarif override akun.
- Pre-order 3% untuk kategori yang memenuhi syarat; basis nilai setelah diskon ditandai sebagai estimasi karena tabel dan basis rinci kategori tidak dapat dibaca penuh dari halaman publik.
- Promo XTRA 4,5% / cap referensi Rp60.000 dan Promo XTRA+ 6,5% / cap referensi Rp80.000. Rate dan cap dapat diedit untuk mencerminkan tarif akun; kedua program saling eksklusif.
- Live XTRA, Video XTRA, SPayLater, affiliate/AMS, Hemat Biaya Kirim, serta biaya manual per unit/per pesanan. Program berbasis akun/atribusi memerlukan pilihan bahwa transaksi memenuhi syarat dan nominal aktual dari Seller Centre.

### Peringatan kualitas data Shopee

- Mapping lengkap tarif administrasi kategori/subkategori tidak tersedia dari halaman Seller Education yang bisa dibaca publik. Tarif administrasi tetap input manual dan memerlukan konfirmasi.
- Tabel kelas Gratis Ongkir XTRA A–H yang dipakai adalah referensi perubahan program yang dirujuk publikasi industri/Seller Education; kelas produk tetap harus dicocokkan di Seller Centre. Tarif override tersedia.
- Promo XTRA/Promo XTRA+ mempunyai nilai awal berdasarkan ketentuan publik, tetapi dapat diubah pada profil sesuai Seller Centre.
- Rujukan publik sekunder menyebut Live/Video XTRA sekitar 3% (kadang 2% bila digabung program Promo XTRA tertentu) dengan batas Rp20.000 per unit. Karena tidak seluruh variasi tarif dapat diverifikasi langsung dari ketentuan akun resmi, tarif dan cap tetap input manual.
- Tarif SPayLater dan komisi affiliate berbeda sesuai tenor, pengaturan toko/produk, atau atribusi pesanan; tidak diisi otomatis.
- Program Hemat Biaya Kirim dapat berbeda antarpenjual. Walau panduan sekunder menyebut Rp520 per pesanan sejak 1 Desember 2026, aplikasi tidak mengisi angka itu otomatis; pengguna memasukkan biaya sesuai rincian akun.
- Seluruh persentase selain yang dihitung secara khusus masih memakai basis estimasi harga setelah diskon penjual. Bila settlement memakai basis lain, refund, atau batas tambahan, cocokkan hasil dengan rincian penghasilan.

**QA terakhir:** commit `9a3fa3678b067562ea6c18ac545dd7f5482b39af` menjalankan build statis dan 55 tes otomatis dengan hasil lulus. Tes otomatis tidak menggantikan QA browser/HP dan pemeriksaan transaksi riil.


### Affiliate/AMS — tambahan validasi sumber resmi

Syarat resmi AMS menyatakan dasar komisi adalah Nilai Pembelian Selesai Bersih (total pembelian selesai dikurangi potongan harga, biaya kirim, voucher, dan potongan lain seperti Koin Shopee). Biaya komisi belum termasuk PPN. Syarat resmi AMS mendefinisikan Nilai Pembelian Selesai Bersih sebagai nilai transaksi selesai dikurangi potongan harga, biaya kirim, voucher dan potongan lain seperti Koin Shopee; tarif komisi dikalikan nilai bersih tersebut. Biaya komisi penjual belum termasuk PPN dan penjual membayar komisi beserta PPN. Form dan mesin sekarang memiliki input pengurang tambahan per pesanan, tarif PPN yang dapat diedit, serta baris hasil terpisah untuk nilai bersih, komisi, dan PPN. Nilai awal PPN 11% adalah acuan efektif (tarif nominal 12% dengan DPP 11/12 menurut informasi DJP) dan tetap harus dicocokkan dengan invoice/bukti pungut Shopee.


Sumber AMS resmi untuk dasar nilai bersih dan PPN:
- Syarat Affiliate Marketing Solution — Penjual yang Berpartisipasi, bagian 4.1–4.2: https://help.shopee.co.id/portal/4/article/73983
- DJP, PPN PMSE: tarif nominal 12% pada dasar pengenaan pajak 11/12: https://pajak.go.id/id/tentang-pajak/digital


QA build terbaru setelah revisi aturan Shopee: **67 tes otomatis lulus, 0 gagal**. Cakupan mencakup AMS net-purchase base, pengurang tambahan, PPN komisi, dan tes regresi yang memastikan tanggal upload/jumlah pesanan tidak lagi membuat pengecualian Non-Star.

## QA tampilan bagian 03 — 14 Desember 2026

Dari tangkapan layar Netlify, panel biaya generik tetap terlihat ketika Shopee dipilih, sedangkan panel biaya Shopee khusus masih tersembunyi. Akar masalahnya adalah aturan CSS `.fields { display:grid }` menimpa perilaku atribut HTML `hidden`.

Perbaikan:
- Menambahkan aturan global `[hidden]{display:none!important}` agar panel yang tidak aktif benar-benar disembunyikan, termasuk subpanel program.
- Saat Shopee dipilih, panel generik disembunyikan dan panel khusus Shopee ditampilkan.
- Judul bagian 03 berubah menjadi **Biaya Shopee**.
- Label biaya generik tidak lagi diubah ketika marketplace Shopee dipilih.
- Catatan Shopee di bagian 03 tidak lagi menyatakan seluruh komponen dihitung dengan satu basis yang sama.

Validasi CI pada commit `7252374c210013678ccb5b28abd32e469d0a0fc6`: `npm run build` berhasil, `npm test` berhasil, **67 tes lulus, 0 gagal**. Pengujian visual lintas browser/HP, PWA/offline, dan rekonsiliasi settlement transaksi riil tetap diperlukan sebelum rilis produksi.

## QA publikasi V2 — 14 Desember 2026

Pemeriksaan publik dilakukan dengan cache-buster agar halaman lama yang tersimpan tidak tertukar dengan versi aktif:
- Halaman utama `/`, `index.html`, dan alias `preview-v2.html` mengembalikan susunan CEK CUAN MARKETPLACE V2 yang sama.
- Lima file database (database utama, metadata status, tambahan kategori Shopee manual-only, tarif Platform TikTok/Tokopedia, dan Komisi Dinamis) berhasil diambil dari alamat publik.
- `manifest.webmanifest` tersedia di alamat publik. Ikon SVG tersedia dalam source dan termasuk daftar file wajib build.
- GitHub Actions run `49222400781` pada commit `384fbb7a736fef2917c6e80242cdabfb7b884306` menyelesaikan `npm run build` dan `npm test` dengan sukses. **74 tes lulus, 0 gagal**.

Cakupan tes terbaru memeriksa pemuatan database kategori, status sumber sekunder Shopee, 112 label tambahan yang hanya untuk pencarian/manual, 1.105 baris tarif Platform resmi, 30 kelompok Komisi Dinamis, penguncian tarif lama TikTok Shop/Tokopedia mulai 22 Desember 2026, pemisahan komponen biaya, serta aset PWA/build.

QA ini belum merupakan persetujuan rilis penuh. Interaksi browser nyata (memilih marketplace/kategori, menghitung harga, menguji pergantian tanggal, dan tampilan HP) serta uji instalasi/offline di perangkat nyata belum selesai. Pemeriksaan settlement transaksi riil tetap perlu dilakukan menggunakan contoh order seller.

Status keamanan penjualan juga belum berubah: repository masih publik, halaman GitHub Pages dapat dibuka tanpa aktivasi, dan belum ada Worker/API + database lisensi server-side. Jangan menjanjikan kode aktivasi, akses privat, atau lisensi lifetime yang terlindungi sampai lapisan tersebut diterapkan dan diuji.

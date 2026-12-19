# Product 02 — CEK CUAN TikTok Shop Calculator
## Riset awal dan spesifikasi produksi
Tanggal riset: 19 Desember 2026
Wilayah: Indonesia
Status: prototipe awal dibangun; belum siap dijual atau dipublikasikan.

## 1. Keputusan produk
Bangun kalkulator mandiri untuk TikTok Shop by Tokopedia, bukan kalkulator multi-marketplace. Target utama seller pemula, reseller, dan dropshipper yang perlu memahami potongan berlapis sebelum menetapkan harga.

Nilai utama yang harus ditunjukkan:
- Memisahkan komisi platform, komisi dinamis, biaya proses, biaya logistik, dan biaya program.
- Menampilkan dana bersih, profit, margin, dan rekomendasi harga.
- Menunjukkan batas komisi affiliate yang masih aman agar seller tidak memberi komisi kreator melebihi ruang profit.
- Mengutamakan input inti yang sedikit; biaya akun/program ditempatkan sebagai input lanjutan.

Jangan memakai klaim “paling lengkap”, “paling akurat”, “tarif resmi selalu terbaru”, atau “otomatis update”.

## 2. Temuan struktur biaya
Sebelum 22 Desember 2026, sumber yang diperiksa menjelaskan komponen berikut:
1. Komisi Platform: persentase berdasarkan subkategori dan jenis seller (Marketplace/Mall), dihitung dari harga barang setelah diskon seller; diskon platform dan ongkir tidak menjadi basis komisi.
2. Komisi Dinamis: persentase kategori, batas yang diberitakan Rp60.000 per item sejak 16 September 2026.
3. Biaya Pemrosesan Order: Rp1.250 per pesanan terkirim; seller baru mendapat pembebasan untuk 50 pesanan pertama yang memenuhi syarat, dengan mekanisme pengembalian biaya.
4. Biaya Layanan Logistik: bervariasi menurut rute, layanan, dan berat/dimensi; jangan gunakan satu angka tetap untuk semua pesanan.
5. Biaya Layanan Mall: 1,8%, maksimal Rp50.000 per produk. Dasar hitung pembayaran pelanggan dikurangi refund, berbeda dari basis Komisi Platform.
6. Growth Xtra: biaya program opsional dan dapat berhubungan dengan pengurangan komisi platform. Dua dampak ini harus dipisahkan.
7. Pre-order: biaya layanan 3% bila syarat produk pre-order terpenuhi.
8. Affiliate: komisi sesuai pengaturan seller dan hanya untuk transaksi yang teratribusi.
9. Pajak/PPh 22 dan biaya lain perlu diperiksa pada rincian penghasilan/invoice; jangan menganggap berlaku sama untuk semua seller.

Sumber utama dan silang:
- Seller University TikTok Shop/Tokopedia, biaya penjual dan tarif komisi: https://seller-id.tokopedia.com/university/essay?knowledge_id=5411650459305729
- Seller University, komisi dinamis: https://seller-id.tokopedia.com/university/essay?knowledge_id=6385751723132688
- Tabel 1.105 subkategori dan rumus komisi: https://kalkulatorku.com/biaya-marketplace/tokopedia-tiktokshop
- Ringkasan biaya seller dan komisi dinamis (diperbarui 8 Desember 2026): https://labajelas.com/panduan/biaya-admin-tiktok-shop/
- Perubahan batas komisi dinamis 16 September 2026: https://katadata.co.id/digital/e-commerce/6aab834bb86d3/biaya-admin-tiktok-shop-tokopedia-turun-jadi-maksimal-rp60-ribu-ini-hitungannya

## 3. Risiko tarif 22 Desember 2026 — penghalang rilis utama
Pemberitahuan kepada seller menyatakan Komisi Platform, Komisi Dinamis, dan Diskon Komisi Platform berubah mulai 22 Desember 2026. Sampai riset 19 Desember 2026, tarif baru per kategori belum dapat diverifikasi dari sumber publik yang ditemukan.

Karena itu:
- Dataset official PDF yang sudah ada di repo hanya berlaku 18 Mei–21 Desember 2026.
- Jangan gunakan tarif lama untuk transaksi tanggal 22 Desember atau sesudahnya.
- Untuk tanggal setelah 21 Desember, prototipe meminta seller memasukkan komisi platform, komisi dinamis, dan batas komisi dinamis dari Seller Center serta memberi konfirmasi.
- Sebelum rilis, periksa kembali Seller Center setelah 22 Desember dan ganti dataset hanya dengan tabel baru yang benar-benar diverifikasi.
- Jangan mengasumsikan biaya proses, logistik, Growth Xtra, Mall, atau pre-order tidak berubah hanya berdasarkan pengumuman tiga komponen; cek ketentuan masing-masing.

Referensi perubahan:
- https://kargoku.id/biaya-tiktok-shop-tokopedia-22-desember-2026/
- https://ibuat.link/id/blog/tiktok-shop-tokopedia-seller-fees

## 4. Kompetitor dan posisi pasar
| Produk | Cakupan/fungsi yang terlihat | Harga yang terlihat | Ancaman |
|---|---|---:|---|
| TakarLaba TikTok/Tokopedia | Kalkulator gratis; kategori/subkategori; komisi platform/dinamis; biaya proses/logistik; HPP; affiliate; Growth Xtra; GMV Max; preorder; target harga; simpan produk | Kalkulator gratis; Pro Rp39.000/30 hari atau promo Rp99.000/tahun | Tinggi. Paling dekat dengan kebutuhan dan fitur target. |
| UGC Live TikTok Shop Calculator | Kalkulator gratis; kategori/subkategori; Mall/non-Mall; jenis pengiriman; rute; berat/dimensi; Growth Xtra; affiliate; HPP; preorder; 50 pesanan pertama | Tool gratis tanpa akun | Tinggi. Input logistik dan fee berlapis cukup rinci. |
| LabaPas | Kalkulator biaya TikTok Shop/Tokopedia dan tool seller/pajak lain | Tool gratis | Menengah-tinggi. Banyak tool pendamping dan sumber update. |
| Kalkulatorku | Referensi biaya, 1.105 subkategori, rumus, sumber tiap komponen; lebih kuat sebagai referensi/edukasi | Konten gratis | Menengah. Kredibilitas data dan penjelasan cukup kuat. |
| LabaJelas | Kalkulator contoh dan layanan analisis laporan seller, laba, pajak, multi-toko | Paket mulai Rp49.000/bulan | Tinggi untuk seller yang sudah berkembang; segmen berbeda dari kalkulator sekali pakai. |

Referensi kompetitor:
- https://takarlaba.com/kalkulator/tiktok-tokopedia
- https://takarlaba.com/harga
- https://ugc.live/id/biaya-admin-tiktok-shop
- https://ugc.live/pricing
- https://labapas.com/kalkulator-biaya-tiktok-shop/
- https://kalkulatorku.com/biaya-marketplace/tokopedia-tiktokshop
- https://labajelas.com/

## 5. Celah dan USP yang layak diuji
Pasar sudah memiliki kalkulator gratis yang kuat. Tidak layak bersaing hanya dengan “bisa menghitung fee TikTok Shop”.

USP sementara untuk diuji:
**Kalkulator TikTok Shop yang mudah dipahami seller pemula, sekaligus menunjukkan batas komisi affiliate yang masih aman dan rekomendasi harga berdasarkan target profit.**

Diferensiasi yang perlu benar-benar berfungsi:
- Tampilan awal hanya menonjolkan kategori, harga jual, HPP, kuantitas, dan hasil.
- Biaya lanjutan disimpan di bagian opsional/lanjutan.
- Rincian biaya menjelaskan biaya per item versus per pesanan.
- Batas komisi affiliate aman dihitung otomatis dari profit sebelum affiliate.
- Rekomendasi harga menghitung seluruh komponen yang diisi, bukan hanya komisi platform.
- Peringatan tanggal berlaku tarif mencegah seller memakai data lama.

Ini masih hipotesis, bukan klaim keunikan pasar yang sudah terbukti.

## 6. Spesifikasi kalkulator
### Input inti
- Kategori/subkategori produk.
- Harga jual per unit.
- HPP/modal per unit.
- Kuantitas SKU dalam satu pesanan.
- Jenis toko: Marketplace atau Mall.
- Tanggal transaksi.

### Input lanjutan (opsional)
- Diskon yang ditanggung seller per unit.
- Biaya logistik per pesanan (manual dari Seller Center).
- Komisi affiliate.
- Biaya Growth Xtra.
- Pengurangan komisi platform.
- Biaya kemasan dan iklan per pesanan.
- Pajak/biaya tambahan manual.
- Produk Pre-order.
- Konfirmasi pembebasan biaya proses 50 pesanan pertama jika benar-benar memenuhi syarat.
- Tarif manual setelah perubahan 22 Desember.

### Output
- Dana diterima.
- Total biaya marketplace.
- Profit dan margin.
- Rincian setiap komponen.
- Harga jual saran berdasarkan target profit dan pembulatan.
- Batas komisi affiliate maksimum sebelum profit menjadi nol.

### Formula/batas penting
- Komisi platform dan dinamis menggunakan harga barang setelah diskon seller.
- Komisi dinamis dibatasi per item, bukan per pesanan.
- Biaya pemrosesan dan logistik dihitung per pesanan, bukan per unit.
- Biaya Growth Xtra dan pengurangan komisi platform tidak boleh digabung menjadi satu angka.
- Biaya Mall memakai basis pembayaran pelanggan dikurangi refund; prototipe saat ini memakai harga setelah diskon sebagai pendekatan dan harus diberi catatan/validasi lebih lanjut.
- Biaya logistik belum otomatis; wajib dicocokkan dengan rute, layanan, dan berat aktual.
- Satu simulasi saat ini adalah satu SKU per pesanan; belum mendukung gabungan banyak SKU.

## 7. Status prototipe saat ini
Branch GitHub: `product-02-tiktok-shop`
Repository: https://github.com/CEK-CUAN-MARKETPLACE/kalkulator-shopee/tree/product-02-tiktok-shop

File:
- `produk-02-tiktok-shop/index.html`
- `produk-02-tiktok-shop/calculator-core.mjs`
- `produk-02-tiktok-shop/panduan.html`
- `tests/product-02-tiktok-shop.test.mjs`

Sudah dibuat:
- UI awal kalkulator.
- Pencarian 1.105 subkategori dari dataset yang ada.
- Data tarif lama diberi tanggal kedaluwarsa 21 Desember 2026.
- Mode input manual untuk komisi platform, komisi dinamis, dan cap setelah 22 Desember.
- Perhitungan biaya platform, dinamis, Mall, Growth Xtra, Pre-order, affiliate, proses, logistik manual, biaya tambahan, profit, harga saran, dan batas affiliate aman.
- Tes otomatis awal.
- Build script sudah memasukkan halaman Product 02.
- Workflow validasi GitHub Actions disiapkan.

Belum selesai:
- QA browser/HP dan tes hitungan nyata.
- Memastikan seluruh data kategori tampil dengan label Indonesia yang mudah dicari.
- Menguji biaya Mall dengan basis pembayaran yang benar.
- Memverifikasi tarif baru setelah 22 Desember 2026.
- Menentukan apakah biaya logistik akan tetap manual atau dapat dipetakan secara aman.
- Menyelesaikan panduan, listing, bonus, dan harga.
- Jangan publish atau menjual sampai seluruh tes selesai.

## 8. Aturan rilis
Tidak boleh dijual sebelum:
1. Tarif pasca-22 Desember diverifikasi.
2. Semua komponen biaya dan basis hitung diuji.
3. Hasil kalkulator dibandingkan dengan settlement beberapa skenario.
4. UI diuji di HP dan desktop.
5. Panduan dan batasan produk sesuai fitur aktual.
6. File/akses pembeli dan alur pengiriman diuji.
7. Harga ditetapkan setelah riset nilai dan kompetitor selesai.


## 9. Status checkpoint terakhir
- Draft PR #3: https://github.com/CEK-CUAN-MARKETPLACE/kalkulator-shopee/pull/3
- Branch: `product-02-tiktok-shop`
- Belum di-merge, belum dideploy, dan belum dipublikasikan.
- Tes otomatis sudah ditulis, tetapi belum ada hasil eksekusi CI yang terkonfirmasi.
- QA browser/HP dan perbandingan settlement belum dilakukan.
- KYC Lynk.id Product 01 tetap berjalan terpisah dan tidak menghalangi pengembangan Product 02.
- Langkah berikutnya: verifikasi tarif baru setelah 22 Desember, perbarui dataset, jalankan tes otomatis, lakukan QA desktop/HP, lalu validasi settlement sebelum menetapkan harga.

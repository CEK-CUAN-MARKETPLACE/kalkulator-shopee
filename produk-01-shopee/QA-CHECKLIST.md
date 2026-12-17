# QA Checklist — CEK CUAN

## A. Pengalaman penggunaan
- [ ] Halaman terbuka tanpa error pada Chrome Android dan desktop.
- [ ] Layout terbaca pada lebar 360px, 390px, 768px, dan 1366px.
- [ ] Logo Shopee termuat; fallback tulisan Shopee tampil jika gambar eksternal gagal.
- [ ] Pencarian kategori menemukan jalur kategori/subkategori relevan.
- [ ] Istilah ambigu seperti sandal menampilkan lebih dari satu jalur untuk dipilih.
- [ ] Kategori manual dapat dipakai saat tidak ada kecocokan.
- [ ] Tipe toko dan program tersimpan di localStorage.
- [ ] Tidak ada input tanggal transaksi, tanggal upload pertama, atau jumlah pesanan pada form normal.
- [ ] Tidak ada label urutan produk internal pada tampilan publik.
- [ ] Area update kecil tampil tanpa klaim pengguna/testimoni fiktif.

## B. Logika biaya
- [ ] Non-Star dan Star/Star+ memakai kolom tarif admin non-Mall.
- [ ] Mall memakai kolom Mall dan tidak fallback ke tarif Non-Mall bila data Mall kosong.
- [ ] Biaya proses Rp1.250 dihitung sekali per transaksi selesai.
- [ ] Dasar biaya persentase berkurang sebesar diskon/voucher yang ditanggung seller.
- [ ] Gratis Ongkir XTRA tidak dihitung jika toggle mati.
- [ ] XTRA menghormati rate, batas, tanggal efektif Mall 1 Januari 2027, dan ukuran produk.
- [ ] Biaya pembayaran Mall 1,8% maksimal Rp50.000 dihitung terpisah.
- [ ] Affiliate hanya dihitung jika persentasenya diisi.
- [ ] Laba bersih mengurangi HPP, kemasan, dan iklan yang diinput.
- [ ] Harga saran memenuhi target profit setelah pembulatan.
- [ ] ROAS impas dihitung dari kontribusi tersisa sebelum biaya iklan.
- [ ] PPh 22 tidak dinyatakan sudah termasuk bila tidak diinput.
- [ ] Kategori manual tanpa rate tidak menghasilkan estimasi palsu.

## C. Data
- [ ] Database berisi 312 baris dan 276 jalur kategori/subkategori unik.
- [ ] Sumber dan status kompilasi sekunder dijelaskan pada panduan.
- [ ] Kategori yang tak ditemukan meminta verifikasi Seller Centre.
- [ ] Tarif diperiksa silang dengan detail Seller Centre sebelum rilis komersial.

## D. Build dan distribusi
- [ ] npm test lulus.
- [ ] npm run build lulus.
- [ ] dist memuat index.html, calculator-core.mjs, data/shopee-rates.json, dan panduan.
- [ ] ZIP buyer bisa mengakses file data kategori setelah ekstraksi melalui local server.
- [ ] Pembelian dan delivery Lynk.id diuji sebelum status produk dinyatakan selesai.

## Status
UI baru, database kategori, dan mesin hitung sudah ditambahkan pada cabang pengembangan. Uji otomatis, deployment, uji HP, dan pencocokan settlement harus diperiksa sebelum rilis final.
# CEK CUAN Seller Financial Management

Produk #05 untuk seller Shopee dan TikTok Shop. Mengubah laporan ekspor pesanan dan penghasilan menjadi ringkasan dana cair, HPP, biaya usaha, dan estimasi laba.

## File aplikasi
- `index.html` — aplikasi utama.
- `panduan.html` — panduan pengguna.
- `bonus/template-daftar-hpp-seller.csv` — template HPP massal.

## Cara pakai
1. Ekspor laporan pesanan dari Seller Centre/Seller Center.
2. Ekspor laporan penghasilan dengan dana yang sudah dilepas.
3. Impor kedua file ke aplikasi sesuai marketplace.
4. Lengkapi HPP dengan daftar produk atau impor template CSV.
5. Catat biaya di luar marketplace dan baca ringkasan.

## Batasan
- Tidak meminta password/OTP dan tidak mengambil data otomatis dari akun marketplace.
- Mendukung Shopee dan TikTok Shop. Tokopedia tidak termasuk versi ini.
- Data tersimpan di browser/perangkat lokal, bukan cloud. Gunakan backup JSON berkala.
- CSV diproses langsung di browser. XLSX memerlukan pustaka SheetJS dari CDN dan koneksi internet.
- Format laporan dapat berubah; hasil impor harus dicocokkan dengan laporan asli dan saldo seller.
- Estimasi laba menggunakan dana bersih yang sudah dilepas dikurangi HPP pesanan dan biaya di luar marketplace. Potongan marketplace ditampilkan sebagai informasi, tidak dipotong dua kali.

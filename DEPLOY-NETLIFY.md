# Deploy CEK CUAN MARKETPLACE V2 ke Netlify Free

Dokumen ini untuk pemilik repositori. Tidak perlu domain berbayar, kartu kredit, database, atau layanan berlangganan.

## Konfigurasi yang benar

- Repository: `ridwanpangestu0706-prog/kalkulator-shopee`
- Branch: `ce-cuan-marketplace-redesign`
- Build command: `npm run build && npm test`
- Publish directory: `dist`
- Node.js: `22`
- Base directory: kosong
- Environment variables aplikasi: tidak ada yang wajib

Semua nilai di atas sudah dicantumkan pada `netlify.toml`. Site statis ini tidak membutuhkan server/database untuk fungsi kalkulator yang tersedia.

## Cara publikasi melalui Git (disarankan)

1. Buat/masuk akun Netlify Free di https://app.netlify.com/signup.
2. Pilih **Add new project** → **Import an existing project**.
3. Hubungkan GitHub dan pilih repositori `ridwanpangestu0706-prog/kalkulator-shopee`.
4. Pilih branch `ce-cuan-marketplace-redesign`.
5. Pastikan build command `npm run build && npm test` dan publish directory `dist`. Jika Netlify membaca `netlify.toml`, nilai tersebut akan terisi otomatis.
6. Pilih **Deploy**.
7. Setelah selesai, uji URL `*.netlify.app` melalui jendela incognito dan perangkat HP.
8. Jangan menghapus situs GitHub Pages lama sebelum URL Netlify lolos pengujian.

## Cara publikasi manual

1. Jalankan workflow GitHub **Build and package CEK CUAN MARKETPLACE web**.
2. Unduh artifact `CEK-CUAN-MARKETPLACE-WEB-V1.0.0`.
3. Ekstrak ZIP. File `index.html` harus berada di akar folder hasil ekstraksi.
4. Buka https://app.netlify.com/drop lalu unggah folder hasil ekstraksi.
5. Uji URL `*.netlify.app` sebelum menggunakannya di produk Lynk.id.

## Otomatis deploy dari GitHub Actions (opsional)

Workflow `.github/workflows/web-package.yml` akan selalu build, menjalankan tes, dan membuat artifact ZIP. Workflow hanya menjalankan deploy Netlify otomatis bila dua GitHub Actions secrets ini sudah dibuat:

- `NETLIFY_AUTH_TOKEN`
- `NETLIFY_SITE_ID`

Token tidak boleh ditulis ke file repository atau dikirim lewat chat. Buat secret dari **GitHub → Settings → Secrets and variables → Actions**. Jika tidak disiapkan, workflow tetap menghasilkan ZIP dan tidak melakukan deployment.

## Batas paket gratis

Netlify Free saat ini menyediakan 300 credits per bulan dengan hard limit. Bila kuota habis, project dapat dijeda sampai siklus berikutnya atau sampai pemilik memilih paket lain. Matikan opsi auto-recharge bila tersedia; jangan upgrade agar tujuan Rp0/bulan tetap terjaga. Paket Free Netlify mengizinkan proyek komersial, tetapi tidak menjanjikan SLA/uptime untuk layanan gratis.

## Checklist verifikasi pascadeploy

- [ ] Halaman utama terbuka dan judulnya CEK CUAN MARKETPLACE.
- [ ] Tidak ada kesalahan pemuatan database kategori.
- [ ] Pilihan marketplace dan profil toko bekerja.
- [ ] Kalkulator satu produk menghasilkan angka dan rincian biaya.
- [ ] Mode simulasi beberapa produk bekerja.
- [ ] Simpan profil dan muat ulang halaman.
- [ ] Panduan pengguna terbuka.
- [ ] Tambahkan aplikasi ke layar utama bila browser mendukung PWA.
- [ ] Aktifkan mode pesawat setelah kunjungan pertama dan uji halaman/database yang sudah di-cache.
- [ ] Uji di HP Android dan satu browser desktop.
- [ ] Salin URL Netlify final ke halaman produk dan pesan pengiriman Lynk.id.

## Catatan komersial dan lisensi

Ini adalah aplikasi statis sisi-browser. Jangan mengklaim login, kode aktivasi, proteksi dari pembagian tautan, atau lisensi individual per pembeli karena fitur tersebut belum ada. Semua pembeli yang memiliki URL aplikasi dapat membukanya. Jangan menjanjikan sinkronisasi cloud atau update tarif otomatis. Tarif marketplace harus diverifikasi oleh pengguna terhadap Seller Centre/Seller Center dan settlement aktual.

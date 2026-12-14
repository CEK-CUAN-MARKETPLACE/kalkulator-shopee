# CEK CUAN MARKETPLACE

Kalkulator potongan marketplace, harga jual, dan profit seller.

## Branch pengembangan

Urutan antarmuka aplikasi: 01 Pengaturan Toko → 02 Data Produk → 03 Biaya Marketplace → 04 Hasil Perhitungan → 05 Simulasi Pesanan.\n\nGunakan branch `ce-cuan-marketplace-redesign` untuk deployment awal. Branch `main` masih menyimpan versi lama dan tidak perlu diubah sampai versi baru lolos QA dan disetujui.

## Deploy gratis ke Netlify

**Kode sudah siap untuk Netlify, tetapi project Netlify belum dibuat karena membutuhkan otorisasi akun Netlify milik pemilik repository.**

1. Buka https://app.netlify.com/start dan masuk menggunakan akun Netlify.
2. Pilih **Add new project** → **Import an existing project**.
3. Pilih GitHub dan izinkan Netlify mengakses repository ini.
4. Pilih repository `ridwanpangestu0706-prog/kalkulator-shopee`.
5. Pilih `ce-cuan-marketplace-redesign` sebagai **production branch**. Ini membuat website baru terpisah dari situs GitHub Pages lama.
6. Netlify akan membaca `netlify.toml`. Konfigurasi yang disiapkan:
   - Build command: `npm run build && npm test`
   - Publish directory: `dist`
   - Node version: `22`
7. Klik **Deploy**. Setelah berhasil, buka **Domain management** dan ubah nama site menjadi `cekcuanmarketplace` jika nama tersebut tersedia. Alamat akhirnya menjadi `https://cekcuanmarketplace.netlify.app` hanya apabila slug itu tersedia.

Panduan resmi: https://docs.netlify.com/start/quickstarts/deploy-from-repository/

## Build dan tes lokal

Memerlukan Node.js 22 atau lebih baru.

```bash
npm run build
npm test
```

Build menghasilkan folder `dist` yang hanya berisi file web aplikasi. File audit dan source tes tidak ikut diterbitkan.

GitHub Actions menjalankan build dan tes otomatis ketika ada perubahan di branch pengembangan maupun pull request ke `main`.

## Fitur di branch pengembangan

- Kalkulator harga jual rekomendasi untuk produk dengan kuantitas pesanan.
- Biaya proses dikenakan sekali per pesanan dalam kalkulator satu produk.
- Simulasi profit pesanan multi-SKU.
- Pembagian biaya proses pesanan secara proporsional berdasarkan nilai bersih produk.
- Profil tarif toko lokal di browser/perangkat dengan status khusus per marketplace (Shopee, TikTok Shop, Tokopedia, Lazada, Blibli).
- Peringatan jika tanggal pemeriksaan tarif lebih dari 30 hari.
- Pagar tanggal efektif untuk perubahan tarif TikTok Shop/Tokopedia mulai 22 Desember 2026: transaksi pasca-tanggal tersebut menolak perhitungan sampai tarif baru dari Seller Center dikonfirmasi pada profil.
- Fondasi PWA: manifest, ikon, dan service worker dengan cache offline.

## Batasan sebelum dijual

- Tarif kategori/subkategori Shopee dan komponen seller-specific tetap perlu dikonfirmasi atau diisi manual dari Seller Centre; belum ada sinkronisasi tarif resmi otomatis. Label field dan pilihan status menyesuaikan marketplace.
- Perhitungan multi-produk menghitung profit dari harga jual yang dimasukkan, belum mencari harga jual optimal untuk semua SKU sekaligus.
- Batas maksimum biaya per kategori/produk dan seluruh aturan program khusus belum dimodelkan.
- PWA, mode offline, serta tampilan di browser dan perangkat nyata masih perlu diuji.
- Deployment dan ketersediaan alamat Netlify belum dikonfirmasi sampai project dihubungkan melalui akun pemilik.


## Catatan paket gratis dan publikasi

Netlify Free adalah US$0/selamanya dan mendukung proyek publik, dengan batas 300 credits/bulan. Jika batas tercapai, site dijeda hingga siklus berikutnya; paket Free memiliki hard limit dan tidak menimbulkan tagihan melewati batas. Subdomain bawaan `.netlify.app` dapat digunakan tanpa membeli domain. Jangan memilih Upgrade, paket berbayar, atau domain custom berbayar jika ingin tetap Rp0.

Referensi: https://www.netlify.com/pricing/ dan https://docs.netlify.com/manage/security/secure-access-to-sites/project-visibility/


Riset lengkap status seller dan struktur biaya tiap marketplace ada di [RISET-PROFIL-DAN-BIAYA-MARKETPLACE.md](./RISET-PROFIL-DAN-BIAYA-MARKETPLACE.md). Mesin hitung belum menerapkan seluruh basis hitung khusus, batas maksimum, dan biaya logistik semua marketplace; hasil tetap simulasi sampai modul biaya per platform selesai.


## Cakupan kalkulator Shopee saat ini

Mesin Shopee sudah memisahkan biaya administrasi Non-Star untuk semua pesanan, biaya proses per transaksi selesai, biaya Mall, Gratis Ongkir XTRA, Pre-order, Promo XTRA/XTRA+, Live/Video XTRA, SPayLater, affiliate/AMS, Hemat Biaya Kirim, dan biaya manual. Lihat `REFERENSI-TARIF-SHOPEE.md` untuk aturan, batas sumber tarif, dan hal yang tetap harus dicocokkan di Seller Centre.

**Penting:** nilai tabel kategori/subkategori lengkap tidak diisi otomatis. Tarif administrasi harus dikonfirmasi manual; program yang bersifat per pesanan hanya dihitung jika pengguna menandai pesanan yang benar-benar memenuhi syarat. Nilai Promo XTRA/XTRA+, Live/Video, dan Hemat Biaya Kirim bisa berbeda menurut akun atau ketentuan aktif dan perlu diverifikasi.

QA otomatis terbaru pada branch ini: build dan 74 tes lulus. Pagar tarif TikTok Shop/Tokopedia mulai 22 Desember 2026 wajib dikonfirmasi melalui tanggal transaksi, tanggal berlaku/pemeriksaan, sumber, dan checkbox profil. Ini belum menggantikan QA browser/HP, pengujian PWA/offline, atau pencocokan settlement transaksi riil.


### Detail penting mesin Shopee

- Tarif administrasi tetap dimasukkan manual per subkategori dan memerlukan konfirmasi Seller Centre.
- Mall payment fee 1,8% dengan cap Rp50.000/unit dipisahkan dari administrasi.
- Gratis Ongkir XTRA menggunakan tanggal transaksi, tipe ukuran, kelas A–H, batas per kuantitas, dan opsi override tarif akun.
- Promo XTRA/XTRA+ bisa disesuaikan tarif dan cap akun; hanya satu program dapat aktif pada satu waktu.
- Live/Video, SPayLater, affiliate/AMS dan Hemat Biaya Kirim hanya dihitung saat pesanan memenuhi syarat dan nilai akun sudah diisi.
- Pre-order 3% adalah estimasi untuk kategori yang memenuhi syarat; basis hitung harus dicocokkan dengan Seller Centre.
- Nilai kelas XTRA A–H serta beberapa program Live/Video berasal dari referensi yang perlu dikonfirmasi di Seller Centre. Aplikasi tidak menjanjikan tarif universal yang selalu terbaru.


### Affiliate / AMS

Dasar komisi AMS adalah Nilai Pembelian Selesai Bersih: nilai pembelian selesai dikurangi diskon, ongkir, voucher, dan pengurang lain seperti Koin Shopee. Komisi penjual belum termasuk PPN. Di kalkulator, pengurang tambahan per pesanan dan tarif PPN dapat diedit, lalu hasil komisi dan PPN ditampilkan terpisah. Nilai PPN awal 11% adalah referensi efektif dan harus dicocokkan dengan invoice/bukti pungut akun.

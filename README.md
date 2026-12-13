# CEK CUAN MARKETPLACE

Kalkulator potongan marketplace, harga jual, dan profit seller.

## Branch pengembangan

Gunakan branch `ce-cuan-marketplace-redesign` untuk preview/deployment awal. Branch `main` masih menyimpan versi lama dan tidak perlu diubah sampai versi baru lolos QA dan disetujui.

## Deploy gratis ke Netlify

1. Masuk ke Netlify menggunakan akun GitHub.
2. Pilih **Add new project** → **Import an existing project**.
3. Hubungkan repository `ridwanpangestu0706-prog/kalkulator-shopee`.
4. Pilih branch `ce-cuan-marketplace-redesign` sebagai branch deployment.
5. Build configuration sudah disiapkan pada `netlify.toml`:
   - Build command: `npm test`
   - Publish directory: `.`
   - Node version: `22`
6. Setelah deploy, buka **Domain management** dan ubah nama site menjadi nama unik yang tersedia, misalnya `cekcuanmarketplace`. Alamat akhirnya mengikuti ketersediaan nama di Netlify.

Jangan ganti production branch menjadi `main` sebelum perubahan memang ingin diterapkan ke website lama.

## Menjalankan tes

Memerlukan Node.js 22 atau lebih baru.

```bash
npm test
```

GitHub Actions menjalankan tes otomatis ketika ada perubahan di branch pengembangan maupun pull request ke `main`.

## Fitur yang ada di cabang pengembangan

- Kalkulator harga jual rekomendasi untuk satu produk dengan kuantitas pesanan.
- Simulasi profit satu pesanan dengan beberapa SKU.
- Pembagian biaya proses pesanan secara proporsional berdasarkan nilai bersih produk.
- Profil tarif toko lokal pada browser/perangkat.
- Peringatan ketika tanggal pemeriksaan tarif telah lebih dari 30 hari.
- Fondasi PWA: manifest, ikon, dan service worker.

## Batasan yang harus diselesaikan sebelum dijual

- Tarif persentase masih diinput manual; belum ada sinkronisasi tarif resmi otomatis.
- Perhitungan multi-produk menghitung profit dari harga jual yang dimasukkan, belum mencari harga jual optimal semua SKU sekaligus.
- Batas maksimum biaya per kategori/produk dan aturan program khusus belum seluruhnya dimodelkan.
- PWA, mode offline, serta tampilan pada browser dan perangkat nyata harus diuji sebelum rilis.
- Alamat Netlify baru hanya dibuat setelah akun/repository dihubungkan dan nama site tersedia.

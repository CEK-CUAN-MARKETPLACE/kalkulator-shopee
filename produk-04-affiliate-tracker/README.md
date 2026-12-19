# CEK CUAN Affiliate Tracker

## Tujuan
Aplikasi pencatatan pribadi untuk afiliator Shopee Affiliate dan TikTok Shop Affiliate agar dapat membedakan komisi estimasi, menunggu validasi, disetujui, dibayar, serta batal/refund. Juga mencatat biaya produksi konten dan promosi.

## Fitur
- Catatan komisi per order / produk / konten.
- Perkiraan komisi sederhana dari nilai order x tarif yang diinput sendiri.
- Potongan, biaya layanan, dan pajak dapat dicatat manual.
- Status komisi: estimasi, menunggu validasi, disetujui, dibayar, batal/refund.
- Ringkasan berdasarkan periode dan platform.
- Catatan biaya affiliate untuk menghitung komisi dibayar dikurangi biaya.
- Analisis performa berdasarkan nama konten/campaign.
- Impor CSV dengan template CEK CUAN, ekspor CSV, backup dan pemulihan JSON.

## Batasan penting
- Tidak terhubung otomatis ke akun Shopee atau TikTok Shop.
- Tidak membaca dashboard, order, atau pencairan secara otomatis.
- Tidak ada sinkronisasi cloud; data tersimpan pada browser/perangkat ini.
- CSV impor menggunakan format template CEK CUAN. Format file ekspor asli platform belum dijamin kompatibel tanpa pemetaan khusus.
- Tarif komisi, biaya, pajak, masa validasi, dan jadwal pembayaran harus mengikuti dashboard serta kebijakan terbaru platform. Jangan menggunakan angka tarif tetap bawaan sebagai janji pendapatan.

## Prinsip pencatatan
- Komisi bersih per catatan = komisi kotor - potongan yang dimasukkan pengguna.
- Komisi estimasi/menunggu belum dianggap uang diterima.
- Komisi dibayar dicatat menurut tanggal pembayaran bila tanggal pembayaran diisi.
- Laba bersih affiliate sederhana = komisi dibayar dalam periode - biaya affiliate yang dicatat dalam periode.
- Hasil merupakan catatan dan estimasi pribadi, bukan laporan resmi platform atau jaminan pembayaran.

## Rujukan kebijakan yang mendasari pemisahan status
- Shopee Affiliate Performance Report: estimasi komisi bersifat bruto dan masih dapat berubah; komisi hanya diperoleh untuk pesanan selesai dan lolos validasi. https://help.shopee.co.id/portal/4/article/123077
- Shopee Affiliate Commission & Payment Report: https://help.shopee.co.id/portal/10/article/123370
- Shopee Affiliate commission payment schedule: https://help.shopee.co.id/portal/4/article/72049

## Akses
GitHub Pages: `/produk-04-affiliate-tracker/`

# Raystore Top Up — UI/UX Upgrade

Prototype front-end top up game yang ditingkatkan dari versi awal satu-file. UI mengikuti arah **claymorphism + vibrant block-based** yang terinspirasi dari referensi Pet Grooming, tetapi disesuaikan untuk konteks gaming dan transaksi digital.

## Peningkatan utama

- UI baru yang lebih ramah, organik, dan responsif.
- Katalog game dinamis dengan pencarian, kategori, sortir, dan favorit.
- Checkout bertahap: akun → nominal → pembayaran → ringkasan.
- Validasi input langsung dan perhitungan biaya secara dinamis.
- Promo `RAYHEMAT` dan `MEMBER5`.
- Invoice demo, pelacakan status, dan riwayat transaksi berbasis `localStorage`.
- Login/register demo lokal.
- Membership dengan diskon otomatis pada checkout.
- FAQ interaktif, mobile menu, toast feedback, dan dukungan reduced motion.
- Manifest + service worker untuk cache shell saat dijalankan melalui HTTP/HTTPS.

## Struktur

```text
Raystore-topup-upgraded/
├── index.html
├── css/style.css
├── js/app.js
├── assets/favicon.svg
├── assets/og-cover.svg
├── manifest.webmanifest
├── sw.js
└── README.md
```

## Menjalankan

Bisa dibuka langsung melalui `index.html`. Untuk service worker/PWA, jalankan melalui server lokal:

```powershell
python -m http.server 8000
```

Lalu buka `http://localhost:8000`.

## Catatan produksi penting

Versi ini masih prototype front-end. Login, pembayaran, status transaksi, dan pengiriman produk **belum nyata**. Untuk produksi dibutuhkan:

- Backend dan database.
- Autentikasi server-side dengan password hashing.
- Payment gateway dan webhook terverifikasi.
- API distributor top up.
- Validasi harga dan produk di server.
- Rate limiting, audit log, dan proteksi transaksi.

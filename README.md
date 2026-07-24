<div align="center">
  <img src="assets/og-cover.svg" alt="RayStore Top Up" width="900" />

  <br />

  <img alt="Status" src="https://img.shields.io/badge/status-Front--End%20Prototype-f59e0b?style=for-the-badge" />
  <img alt="HTML5" src="https://img.shields.io/badge/HTML5-Semantic-e34f26?style=for-the-badge&logo=html5&logoColor=white" />
  <img alt="CSS3" src="https://img.shields.io/badge/CSS3-Responsive-1572b6?style=for-the-badge&logo=css3&logoColor=white" />
  <img alt="JavaScript" src="https://img.shields.io/badge/JavaScript-Vanilla-f7df1e?style=for-the-badge&logo=javascript&logoColor=111827" />
  <img alt="PWA" src="https://img.shields.io/badge/PWA-Ready-5a0fc8?style=for-the-badge&logo=pwa&logoColor=white" />
  <img alt="Storage" src="https://img.shields.io/badge/Data-localStorage-0ea5e9?style=for-the-badge" />

  <h3>Prototype platform top-up game dan produk digital dengan alur transaksi interaktif, katalog dinamis, membership, serta pengalaman UI yang lebih ramah dan responsif.</h3>

  <p>
    <strong>Vanilla JavaScript</strong> • <strong>Responsive UI</strong> • <strong>Claymorphism-inspired Design</strong> •
    <strong>Local Transaction Demo</strong> • <strong>Progressive Web App</strong>
  </p>
</div>

---

## Tentang RayStore

**RayStore Top Up** adalah prototype front-end platform pembelian produk game dan voucher digital yang dikembangkan sebagai project eksperimen UI/UX, interaksi web, dan simulasi alur transaksi.

Project ini merupakan peningkatan dari versi awal satu-file menjadi struktur yang lebih terorganisasi dengan pemisahan HTML, CSS, JavaScript, aset, manifest, dan service worker. Desainnya menggunakan pendekatan visual yang lebih organik, cerah, dan ramah pengguna, lalu disesuaikan agar tetap relevan dengan konteks gaming dan transaksi digital.

> RayStore dikembangkan oleh **Muhammad Rafi Priyo** sebagai project pembelajaran, eksperimen front-end, dan portofolio pribadi. Versi repository saat ini belum terhubung ke payment gateway, backend, database, maupun distributor produk digital nyata.

## Status Project

| Komponen | Status |
|---|---|
| UI responsif | Tersedia |
| Katalog produk dinamis | Tersedia |
| Checkout multi-step | Tersedia sebagai simulasi |
| Favorit dan riwayat | Tersimpan secara lokal |
| Login dan membership | Demo lokal |
| Invoice dan tracking | Simulasi berbasis waktu |
| PWA dasar | Tersedia |
| Backend dan database | Belum tersedia |
| Pembayaran nyata | Belum tersedia |
| Pengiriman diamond atau voucher | Belum tersedia |

## Karakteristik Utama

- **UI lebih ramah:** menggunakan card membulat, warna cerah, hierarchy yang jelas, dan interaksi yang tidak terasa kaku.
- **Mobile-first:** komponen katalog, navigasi, modal, checkout, dan FAQ menyesuaikan berbagai ukuran layar.
- **Tanpa framework:** seluruh interaksi utama dibuat menggunakan HTML, CSS, dan JavaScript murni.
- **Data lokal:** favorit, profil, membership, invoice, dan riwayat transaksi disimpan menggunakan `localStorage`.
- **Checkout terarah:** proses pembelian dibagi menjadi beberapa tahap agar pengguna tidak dibebani terlalu banyak input sekaligus.
- **Jujur terhadap status:** seluruh transaksi dan autentikasi pada versi ini adalah simulasi front-end, bukan sistem produksi.

## Fitur Utama

### Katalog Game dan Produk Digital

- 12 pilihan game, voucher, dan layanan digital.
- Pencarian berdasarkan nama, kategori, dan deskripsi.
- Filter kategori:
  - Semua
  - Favorit
  - Mobile
  - PC
  - Voucher
  - Aplikasi
- Pengurutan berdasarkan popularitas, nama, dan harga terendah.
- Harga awal dan rating popularitas pada setiap card.
- Sistem favorit yang tetap tersimpan setelah halaman dimuat ulang.

### Checkout Multi-Step

Alur checkout dirancang menjadi empat tahap:

1. Mengisi data akun game.
2. Memilih nominal atau produk.
3. Memilih metode pembayaran.
4. Memeriksa ringkasan transaksi.

Fitur checkout meliputi:

- Validasi User ID dan Server ID.
- Validasi nomor WhatsApp.
- Perhitungan harga produk secara otomatis.
- Biaya metode pembayaran secara dinamis.
- Diskon promo dan membership.
- Ringkasan transaksi sebelum konfirmasi.
- Pembuatan invoice demo otomatis.

### Metode Pembayaran Demo

| Metode | Biaya Demo |
|---|---:|
| QRIS | Rp1.000 |
| GoPay | Rp1.500 |
| DANA | Rp1.500 |
| Virtual Account | Rp2.500 |

> Metode pembayaran di atas hanya digunakan untuk menghitung simulasi total pembayaran. Tidak ada transaksi keuangan nyata yang diproses.

### Promo Demo

| Kode | Fungsi |
|---|---|
| `RAYHEMAT` | Promo simulasi untuk pengguna umum |
| `MEMBER5` | Promo simulasi khusus membership |

### Membership

RayStore memiliki tiga paket membership demo:

| Paket | Harga Demo | Benefit Utama |
|---|---:|---|
| Explorer | Gratis | Harga reguler dan riwayat lokal |
| Player Plus | Rp25.000/bulan | Diskon tambahan 3% dan bonus poin |
| Sultan Play | Rp75.000/bulan | Diskon tambahan 6% dan benefit lebih tinggi |

Membership disimpan secara lokal di browser dan tidak melibatkan pembayaran atau akun server.

### Invoice dan Tracking

- Kode invoice dibuat otomatis setelah checkout.
- Riwayat transaksi disimpan dalam browser.
- Status transaksi berubah secara simulatif:
  - Dibuat
  - Diproses
  - Selesai
- Invoice dapat dicari kembali melalui fitur tracking.
- Menghapus data browser akan menghapus seluruh riwayat lokal.

### Pengalaman Pengguna

- Navigasi responsif dan mobile menu.
- Modal login, registrasi, checkout, dan riwayat.
- FAQ interaktif.
- Toast notification untuk feedback tindakan.
- Focus state dan semantic HTML dasar.
- Dukungan `prefers-reduced-motion`.
- Manifest dan service worker untuk cache dasar saat dijalankan melalui HTTP/HTTPS.

## Produk yang Tersedia

- Mobile Legends
- Free Fire
- PUBG Mobile
- Genshin Impact
- Valorant
- Steam Wallet
- Roblox
- Honkai: Star Rail
- Call of Duty Mobile
- PlayStation Store
- Netflix Gift
- Spotify Premium

Seluruh nama produk, harga, nominal, dan benefit pada prototype dapat diubah melalui array data di `js/app.js`.

## Alur Pengguna

```mermaid
flowchart LR
    USER[Pengguna] --> CATALOG[Katalog Produk]
    CATALOG --> SEARCH[Pencarian dan Filter]
    SEARCH --> SELECT[Pilih Game atau Voucher]
    SELECT --> ACCOUNT[Isi Data Akun]
    ACCOUNT --> PRODUCT[Pilih Nominal]
    PRODUCT --> PAYMENT[Pilih Pembayaran]
    PAYMENT --> PROMO[Promo dan Membership]
    PROMO --> SUMMARY[Ringkasan]
    SUMMARY --> INVOICE[Invoice Demo]
    INVOICE --> HISTORY[Riwayat dan Tracking Lokal]
```

## Arsitektur Prototype

```mermaid
flowchart TD
    BROWSER[Browser] --> HTML[index.html]
    HTML --> CSS[css/style.css]
    HTML --> JS[js/app.js]

    JS --> CATALOG[Data Game dan Produk]
    JS --> CHECKOUT[Checkout Runtime]
    JS --> AUTH[Login dan Membership Demo]
    JS --> TRACKING[Invoice dan Tracking]
    JS --> STORAGE[localStorage]

    BROWSER --> MANIFEST[manifest.webmanifest]
    BROWSER --> SW[Service Worker]

    STORAGE --> FAVORITES[Favorit]
    STORAGE --> PROFILE[Profil]
    STORAGE --> MEMBERSHIP[Membership]
    STORAGE --> TRANSACTIONS[Riwayat Transaksi]
```

## Teknologi

| Teknologi | Penggunaan |
|---|---|
| HTML5 | Struktur halaman dan semantic markup |
| CSS3 | Responsive layout, clay-style surface, animasi, dan komponen UI |
| JavaScript | Katalog, filter, checkout, modal, tracking, dan state lokal |
| localStorage | Penyimpanan favorit, profil, membership, dan transaksi demo |
| Web App Manifest | Metadata aplikasi web |
| Service Worker | Cache shell dasar untuk pengalaman PWA |
| GitHub Pages | Dapat digunakan sebagai static hosting |

## Menjalankan Project

Clone repository:

```powershell
git clone https://github.com/muhrafi-fsdev/Raystore-topup.git
cd Raystore-topup
```

### Cara Cepat

Buka file berikut langsung melalui browser:

```text
index.html
```

Sebagian besar fitur akan berjalan, tetapi service worker membutuhkan HTTP atau HTTPS.

### Menjalankan dengan Local Server

Menggunakan Python:

```powershell
python -m http.server 8000
```

Kemudian buka:

```text
http://localhost:8000
```

Alternatif menggunakan Visual Studio Code:

1. Instal extension **Live Server**.
2. Klik kanan `index.html`.
3. Pilih **Open with Live Server**.

## Deployment ke GitHub Pages

1. Buka repository RayStore di GitHub.
2. Masuk ke **Settings**.
3. Pilih **Pages**.
4. Pada bagian Source, pilih **Deploy from a branch**.
5. Pilih branch `main` dan folder `/ (root)`.
6. Simpan konfigurasi.

Setelah deployment selesai, website biasanya tersedia melalui alamat:

```text
https://muhrafi-fsdev.github.io/Raystore-topup/
```

## Struktur Project

```text
Raystore-topup/
├── assets/
│   ├── favicon.svg
│   └── og-cover.svg
├── css/
│   └── style.css
├── js/
│   └── app.js
├── index.html
├── manifest.webmanifest
├── sw.js
└── README.md
```

## Penyimpanan Data Lokal

RayStore menggunakan key berikut pada `localStorage`:

| Key | Isi |
|---|---|
| `raystore_favorites_v2` | Daftar produk favorit |
| `raystore_transactions_v2` | Riwayat transaksi demo |
| `raystore_profile_v2` | Profil pengguna lokal |
| `raystore_membership_v2` | Paket membership aktif |

Reset data dapat dilakukan melalui Developer Tools browser atau dengan menghapus data situs.

## Cara Menambahkan Produk Baru

Tambahkan object baru pada array `games` di `js/app.js`:

```javascript
{
  id: "example",
  name: "Example Game",
  short: "EX",
  category: "Mobile",
  description: "Diamonds dan item digital",
  minPrice: 10000,
  popularity: 4.5,
  color: "#A9D8E8",
  serverRequired: false,
  products: [
    ["10 Diamonds", 10000],
    ["50 Diamonds", 45000]
  ]
}
```

Pastikan `id` bersifat unik dan harga menggunakan angka tanpa format mata uang.

## Kesiapan Produksi

RayStore saat ini **belum siap digunakan untuk menerima transaksi nyata**. Implementasi produksi memerlukan:

- Backend dan database terpusat.
- Autentikasi server-side.
- Password hashing dan session management.
- Product catalog yang bersumber dari server.
- Validasi harga di backend.
- Payment gateway resmi.
- Webhook dengan signature verification.
- API distributor top-up atau voucher.
- Idempotency key untuk mencegah transaksi ganda.
- Rate limiting dan anti-abuse protection.
- Audit log.
- Monitoring dan error reporting.
- Sistem refund dan rekonsiliasi pembayaran.
- Kebijakan privasi dan syarat layanan.

## Keamanan dan Privasi

- Jangan menyimpan password, token, secret key, atau credential di JavaScript front-end.
- Jangan mempercayai harga yang dikirim dari browser untuk transaksi produksi.
- Jangan menggunakan login lokal pada prototype sebagai autentikasi nyata.
- Payment status harus ditentukan oleh webhook server, bukan timer browser.
- Seluruh input pengguna harus divalidasi kembali di backend.
- Data transaksi sensitif tidak boleh hanya disimpan pada `localStorage`.
- Gunakan HTTPS, Content Security Policy, cookie aman, dan proteksi CSRF saat backend ditambahkan.

## Batasan Prototype

- Tidak mengirim diamond, UC, VP, Robux, voucher, atau produk digital apa pun.
- Tidak memproses uang sungguhan.
- Login hanya berupa profil lokal tanpa password server.
- Status transaksi berubah berdasarkan waktu simulasi.
- Harga dan produk ditulis langsung pada JavaScript.
- Data hanya tersedia pada browser dan perangkat yang sama.
- Service worker hanya menyediakan cache shell dasar.

## Roadmap

- [x] Redesign UI responsif.
- [x] Katalog dinamis dan pencarian.
- [x] Filter, sortir, dan favorit.
- [x] Checkout multi-step.
- [x] Promo dan membership demo.
- [x] Invoice, tracking, dan riwayat lokal.
- [x] Manifest dan service worker dasar.
- [ ] Backend API.
- [ ] Database produk dan transaksi.
- [ ] Autentikasi aman.
- [ ] Dashboard admin.
- [ ] Payment gateway sandbox.
- [ ] Webhook pembayaran.
- [ ] Integrasi distributor top-up.
- [ ] Email atau WhatsApp notification.
- [ ] Automated testing.
- [ ] Production security review.

## Status Lisensi

Repository ini belum menetapkan lisensi open-source. Visibilitas publik di GitHub tidak otomatis memberikan izin untuk menyalin, memodifikasi, menggunakan secara komersial, atau mendistribusikan ulang source code.

## Developer

<div align="center">
  <strong>Muhammad Rafi Priyo</strong><br />
  Junior Full-Stack Developer • Web, AI, IoT & Software Engineering Enthusiast

  <br /><br />

  <a href="https://github.com/muhrafi-fsdev">
    <img alt="GitHub" src="https://img.shields.io/badge/GitHub-muhrafi--fsdev-181717?style=for-the-badge&logo=github" />
  </a>
  <a href="https://www.linkedin.com/in/rafipriyo">
    <img alt="LinkedIn" src="https://img.shields.io/badge/LinkedIn-rafipriyo-0a66c2?style=for-the-badge&logo=linkedin&logoColor=white" />
  </a>
</div>

---

<div align="center">
  <sub>RayStore adalah project prototype dan portofolio. Seluruh transaksi, pembayaran, membership, serta pengiriman produk pada versi ini bersifat simulasi.</sub>
</div>

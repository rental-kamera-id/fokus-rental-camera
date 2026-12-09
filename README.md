# Fokus Rental Camera — Sistem Penyewaan Kamera Online

Aplikasi berbasis web yang dirancang untuk mendigitalisasi dan mengotomatisasi operasional penyewaan peralatan fotografi dan videografi (kamera, lensa, drone, tripod, lighting, dan aksesori pendukung). Sistem ini menggantikan pencatatan manual, mencegah pemesanan ganda (*double booking*) melalui penjadwalan *real-time*, serta mempermudah pelanggan memantau ketersediaan alat kapan saja.

Proyek ini disusun sebagai kelengkapan tugas **Spesifikasi Kebutuhan Perangkat Lunak (SKPL)** dan **Perencanaan Strategis & Rekayasa Sistem** pada Program Studi Sistem Informasi, Fakultas Ilmu Komputer, **Universitas Darwan Ali (UNDA)**, Sampit.

---

## Fitur Utama

### Akses Penyewa (Pelanggan)
* **Registrasi & Otentikasi:** Pendaftaran akun dan login penyewa untuk melakukan transaksi pemesanan secara daring.
* **Katalog & Pencarian Interaktif:** Eksplorasi peralatan fotografi dan videografi dilengkapi filter kategori, merek, spesifikasi, kelengkapan paket, serta tarif sewa per hari.
* **Real-Time Inventory & Kalender Sewa:** Pengecekan status ketersediaan unit secara *real-time* melalui kalender interaktif untuk mencegah jadwal bentrok (*double booking*).
* **Pemesanan & Kalkulasi Biaya Otomatis:** Pemilihan durasi sewa dan jadwal pengambilan unit di toko dengan perhitungan total biaya sewa secara otomatis.
* **Pembayaran Elektronik (VA / E-Wallet):** Dukungan pembayaran daring melalui Virtual Account atau E-Wallet sebagai pengunci jadwal sewa.
* **Transparansi Rincian Denda:** Pemantauan status transaksi serta informasi rincian denda keterlambatan maupun kerusakan alat.

### Akses Administrator (Pengelola Toko)
* **Manajemen Data & Inventaris:** Pengelolaan data penyewa, kategori produk, katalog alat, dan ketersediaan unit inventaris.
* **Pemantauan Pesanan & Jadwal:** Monitoring transaksi masuk dan kalender penyewaan secara terpusat.
* **Verifikasi Pembayaran & Jaminan On-Site:** Validasi pembayaran elektronik serta pencatatan jaminan fisik (KTP asli, Paspor, atau Motor) dan deposit saat penyewa mengambil alat di toko.
* **Manajemen Pengembalian & Inspeksi:** Pencatatan kondisi fisik unit saat dikembalikan, pengembalian jaminan, serta kalkulasi denda keterlambatan atau kerusakan secara presisi.

---

## Struktur Repositori

```text
fokus-rental-camera/
├── index.html              # Antarmuka utama aplikasi web
├── README.md               # Dokumentasi utama repositori
├── assets/                 # Aset antarmuka (CSS, JavaScript, dan gambar produk)
│   ├── css/
│   ├── js/
│   └── img/
└── docs/                   # Dokumentasi rekayasa & pengujian perangkat lunak
    ├── SKPL_Kelompok_2.docx
    ├── System_Request_Sistem_Rental_Kamera_Online.docx
    └── Test_Case_Kelompok_2.xlsx

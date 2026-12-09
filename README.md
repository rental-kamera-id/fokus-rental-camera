# Fokus Rental Camera - Sistem Penyewaan Kamera Online

Aplikasi berbasis web yang dirancang untuk mendigitalisasi dan mengotomatisasi operasional penyewaan peralatan fotografi dan videografi (kamera, lensa, drone, tripod, lighting, dan aksesori pendukung). Sistem ini menggantikan pencatatan manual, mencegah pemesanan ganda (*double booking*) melalui penjadwalan *real-time*, serta mempermudah pelanggan memantau ketersediaan alat kapan saja.

Proyek ini disusun sebagai kelengkapan tugas **Spesifikasi Kebutuhan Perangkat Lunak (SKPL)** dan **Perencanaan Strategis & Rekayasa Sistem** pada Program Studi Sistem Informasi, Fakultas Ilmu Komputer, **Universitas Darwan Ali (UNDA)**, Sampit.

🌐 **Live Demo:** [rental-kamera-id.github.io/fokus-rental-camera](https://rental-kamera-id.github.io/fokus-rental-camera/)

---

## Pratinjau Antarmuka (Screenshots)

> *Catatan: Unggah gambar tangkapan layar ke folder `assets/img/` lalu sesuaikan nama file di bawah ini.*

| Halaman Katalog & Beranda | Kalender Sewa & Checkout | Dashboard Administrator |
| :---: | :---: | :---: |
| ![Katalog](assets/img/preview-katalog.png) | ![Kalender](assets/img/preview-kalender.png) | ![Admin](assets/img/preview-admin.png) |

---

## Fitur Utama

### Akses Penyewa (Pelanggan)
- **Registrasi & Otentikasi:** Pendaftaran akun dan login penyewa untuk melakukan transaksi pemesanan secara daring.
- **Katalog & Pencarian Interaktif:** Eksplorasi peralatan fotografi dan videografi dilengkapi filter kategori, merek, spesifikasi, kelengkapan paket, serta tarif sewa per hari.
- **Real-Time Inventory & Kalender Sewa:** Pengecekan status ketersediaan unit secara *real-time* melalui kalender interaktif untuk mencegah jadwal bentrok (*double booking*).
- **Pemesanan & Kalkulasi Biaya Otomatis:** Pemilihan durasi sewa dan jadwal pengambilan unit di toko dengan perhitungan total biaya sewa secara otomatis.
- **Pembayaran Elektronik (VA / E-Wallet):** Dukungan simulasi pembayaran daring melalui Virtual Account atau E-Wallet sebagai pengunci jadwal sewa.
- **Transparansi Rincian Denda:** Pemantauan status transaksi serta informasi rincian denda keterlambatan maupun kerusakan alat.

### Akses Administrator (Pengelola Toko)
- **Manajemen Data & Inventaris:** Pengelolaan data penyewa, kategori produk, katalog alat, dan ketersediaan unit inventaris.
- **Pemantauan Pesanan & Jadwal:** Monitoring transaksi masuk dan kalender penyewaan secara terpusat.
- **Verifikasi Pembayaran & Jaminan On-Site:** Validasi pembayaran elektronik serta pencatatan jaminan fisik (KTP asli, Paspor, atau Motor) dan deposit saat penyewa mengambil alat di toko.
- **Manajemen Pengembalian & Inspeksi:** Pencatatan kondisi fisik unit saat dikembalikan, pengembalian jaminan, serta kalkulasi denda keterlambatan atau kerusakan secara presisi.

---

## Panduan Pengujian & Akun Demo

Aplikasi ini berjalan sebagai prototipe statis berbasis browser (`localStorage`), sehingga seluruh data transaksi tersimpan secara lokal pada perangkat masing-masing dan metode pembayaran bersifat simulasi.

### Kredensial Akun Pengujian
*(Sesuaikan email dan kata sandi berikut dengan data default yang tertanam di `assets/js/app.js`)*

| Peran | Email / Username | Kata Sandi |
| :--- | :--- | :--- |
| **Administrator** | `admin@fokusrental.id` | `admin123` |
| **Penyewa (Demo)** | `penyewa@gmail.com` | `penyewa123` |

### Cara Menjalankan Secara Lokal
1. Clone repositori ini:
   ```bash
   git clone [https://github.com/rental-kamera-id/fokus-rental-camera.git](https://github.com/rental-kamera-id/fokus-rental-camera.git)

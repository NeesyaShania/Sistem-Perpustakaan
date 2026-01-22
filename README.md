# 📚 Sistem Informasi Perpustakaan 

Aplikasi web manajemen perpustakaan modern yang dibangun menggunakan **Laravel (Backend)** dan **React.js + Vite (Frontend)**. Aplikasi ini memfasilitasi pengelolaan buku, anggota, transaksi peminjaman, pengembalian, denda, serta pelaporan.

## 🚀 Teknologi yang Digunakan

### Backend
* **Laravel** - Framework PHP.
* **MySQL** - Database Management System.
* **JWT Auth** - Autentikasi aman (JSON Web Token).
* **Eloquent ORM** - Manajemen database.

### Frontend
* **React.js** - Library JavaScript untuk UI.
* **Vite** - Build tool yang cepat.
* **Bootstrap 5** - Styling & Layout.
* **Axios** - HTTP Client untuk koneksi ke API.
* **React Router DOM** - Manajemen navigasi halaman.

---

## 🌟 Fitur Utama

Sistem ini memiliki 3 hak akses (Role): **Admin**, **Petugas**, dan **Anggota**.

### 👮‍♂️ Admin
* Full akses ke semua fitur.
* **Kelola Petugas:** Tambah, Edit, Hapus data petugas.
* **Laporan:** Melihat dan mencetak laporan transaksi.
* **Manajemen Buku:** Tambah, Edit, Hapus, dan Cek Stok buku.
* **Manajemen Kategori:** Mengelola kategori buku.
* **Manajemen Anggota:** Mengelola data anggota perpustakaan.
### 👩‍💼 Petugas
* **Manajemen Buku:** Tambah, Edit, Hapus, dan Cek Stok buku.
* **Manajemen Kategori:** Mengelola kategori buku.
* **Manajemen Anggota:** Mengelola data anggota perpustakaan.
* **Transaksi:**
    * Peminjaman Buku (Cek stok otomatis).
    * Pengembalian Buku (Hitung denda keterlambatan otomatis).
* **Laporan:** Filter laporan berdasarkan tanggal dan status.

### 👤 Anggota
* **Katalog Buku:** Mencari dan melihat daftar buku yang tersedia.
* **Filter Pencarian:** Cari buku berdasarkan Judul, Pengarang, atau Kategori.
* **Cek Stok:** Melihat status ketersediaan buku (Tersedia/Habis).
* **Riwayat Peminjaman:** Melihat buku yang sedang dipinjam, deadline, dan status denda pribadi.

---

## 🛠️ Cara Instalasi & Menjalankan Project

Ikuti langkah-langkah berikut untuk menjalankan aplikasi di komputer lokal.

### 1. Persiapan Backend (Laravel)

1.  Clone repositori ini atau download source code.
2.  Buka terminal, masuk ke folder backend/laravel(app_perpustakaan).
3.  Install dependencies:
    ```bash
    composer install
    ```
4.  Salin file konfigurasi `.env`:
    ```bash
    cp .env.example .env
    ```
5.  Buka file `.env` dan atur koneksi database:
    ```env
    DB_DATABASE=nama_database_kamu
    DB_USERNAME=root
    DB_PASSWORD=
    ```
6.  Generate Application Key & JWT Secret:
    ```bash
    php artisan key:generate
    php artisan jwt:secret
    ```
7.  Jalankan migrasi database:
    ```bash
    php artisan migrate
    ```
8.  Jalankan server Laravel:
    ```bash
    php artisan serve
    ```
    *(Server akan berjalan di `http://127.0.0.1:8000`)*

### 2. Persiapan Frontend (React)

1.  Buka terminal baru, masuk ke folder frontend/react(perpus_fe).
2.  Install dependencies:
    ```bash
    npm install
    ```
3.  Pastikan konfigurasi API URL di `src/services/api.js` (atau file axios config) sudah mengarah ke backend:
    ```javascript
    baseURL: "[http://127.0.0.1:8000/api](http://127.0.0.1:8000/api)"
    ```
4.  Jalankan server React:
    ```bash
    npm run dev
    ```
5. untuk mencoba login: 
    - admin: email: admin@gmail.com, password: admin123
    - petugas: email: yuyun@gmail.com, password: yuyun123
    - anggota: email: baba@gmail.com, password: baba123

---

## 📂 Struktur Database (Relasi)

* **Users:** Menyimpan data login (email, password, role).
* **Petugas:** Data detail petugas (terhubung ke Users).
* **Anggota:** Data detail anggota (terhubung ke Users).
* **Buku:** Data buku dan stok.
* **Kategori_Buku:** Pengelompokan jenis buku.
* **Peminjamans:** Header transaksi peminjaman.
* **Detail_Peminjamans:** Detail buku yang dipinjam dalam satu transaksi.


---

## 📄 Lisensi

Project ini dibuat untuk tujuan pembelajaran/tugas.
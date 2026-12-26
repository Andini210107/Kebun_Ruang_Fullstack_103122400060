# Struktur Proyek KebunRuang

KebunRuang merupakan aplikasi pengelolaan dan pemantauan tanaman berbasis web. Aplikasi ini dikembangkan menggunakan React sebagai frontend, NestJS sebagai backend, serta PostgreSQL sebagai database dengan Prisma ORM.

Dokumen ini menjelaskan struktur direktori, teknologi, pembagian komponen, dan fitur utama dalam proyek KebunRuang.

## 1. Struktur Direktori

```text
KebunRuang/
├── .github/
├── backend/
│   ├── prisma/
│   │   ├── migrations/
│   │   ├── schema.prisma
│   │   └── seed.ts
│   ├── src/
│   │   ├── auth/
│   │   │   ├── dto/
│   │   │   ├── guards/
│   │   │   ├── auth.controller.ts
│   │   │   ├── auth.module.ts
│   │   │   └── auth.service.ts
│   │   ├── plants/
│   │   │   ├── dto/
│   │   │   ├── plants.controller.ts
│   │   │   ├── plants.module.ts
│   │   │   └── plants.service.ts
│   │   ├── prisma/
│   │   │   ├── prisma.module.ts
│   │   │   └── prisma.service.ts
│   │   ├── app.module.ts
│   │   └── main.ts
│   ├── .env
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   └── package.json
│
├── docs/
│   ├── screenshots/
│   │   ├── tugas-09/
│   │   ├── tugas-10/
│   │   ├── tugas-11/
│   │   └── daftar-screenshot.md
│   ├── API.md
│   └── STRUKTUR.md
│
└── README.md
```

## 2. Teknologi yang Digunakan

### 2.1 Frontend

- **React:** Membangun antarmuka aplikasi berbasis komponen.
- **Vite:** Menjalankan server pengembangan dan proses build frontend.
- **JavaScript:** Bahasa pemrograman untuk logika frontend.
- **CSS:** Mengatur tampilan dan tata letak aplikasi.
- **Lucide React:** Menyediakan ikon untuk antarmuka aplikasi.

### 2.2 Backend

- **NestJS:** Framework Node.js untuk membangun REST API.
- **Node.js:** Runtime JavaScript untuk menjalankan backend.
- **TypeScript:** Bahasa pemrograman untuk implementasi backend.
- **JWT:** Mengelola autentikasi dan otorisasi pengguna.
- **bcrypt:** Melakukan hashing password sebelum disimpan.
- **class-validator:** Memvalidasi data yang diterima melalui request.
- **Helmet:** Menambahkan HTTP security headers.
- **Throttler:** Membatasi jumlah request ke API.

### 2.3 Database

- **PostgreSQL:** Sistem manajemen database relasional.
- **Prisma ORM:** Menghubungkan backend dengan database dan mengelola operasi data melalui model serta migrasi.

## 3. Pembagian Komponen

### 3.1 Frontend

Frontend bertanggung jawab terhadap interaksi pengguna dan tampilan aplikasi.

Bagian ini mencakup:

- Halaman registrasi dan login.
- Dashboard statistik tanaman.
- Tampilan koleksi tanaman.
- Form tambah dan edit tanaman.
- Fitur pencarian dan filter.
- Penghapusan data tanaman.
- Komunikasi dengan backend melalui API service.

### 3.2 Backend

Backend bertanggung jawab memproses request dari frontend dan menjalankan logika aplikasi.

Modul utama backend terdiri dari:

**a. Auth Module**

Menangani proses autentikasi pengguna, meliputi:

- Registrasi pengguna.
- Login pengguna.
- Hashing dan verifikasi password menggunakan bcrypt.
- Pembuatan JWT access token.
- Verifikasi token melalui JWT Guard.

**b. Plants Module**

Menangani pengelolaan data tanaman, meliputi:

- Mengambil daftar tanaman.
- Mengambil statistik tanaman.
- Menambahkan tanaman.
- Memperbarui informasi tanaman.
- Menghapus tanaman.
- Membatasi akses data berdasarkan pengguna yang login.

**c. Prisma Module**

Menangani koneksi dan komunikasi antara backend dengan database PostgreSQL melalui Prisma Client.

**d. App Module**

Menjadi modul utama yang mengintegrasikan modul autentikasi, pengelolaan tanaman, database, konfigurasi, dan pembatasan request.

### 3.3 Database

Database menyimpan data pengguna dan koleksi tanaman.

Model utama yang digunakan:

| Model | Fungsi |
|---|---|
| User | Menyimpan informasi akun pengguna. |
| Plant | Menyimpan informasi koleksi dan kondisi tanaman. |

Relasi antara User dan Plant memungkinkan setiap pengguna memiliki dan mengelola koleksi tanamannya sendiri.

### 3.4 Dokumentasi

Folder `docs/` digunakan untuk menyimpan dokumentasi teknis dan bukti pengerjaan proyek, meliputi:

- `API.md`: Dokumentasi endpoint REST API.
- `STRUKTUR.md`: Dokumentasi struktur dan komponen proyek.
- `screenshots/`: Bukti visual implementasi dan pengujian Tugas 9, Tugas 10, dan Tugas 11.
- `daftar-screenshot.md`: Daftar screenshot yang dikumpulkan.

## 4. Fitur Utama Aplikasi

1. Registrasi akun pengguna.
2. Login dan autentikasi menggunakan JWT.
3. Dashboard statistik tanaman.
4. Menampilkan koleksi tanaman.
5. Menambahkan data tanaman.
6. Mengubah informasi tanaman.
7. Menghapus data tanaman.
8. Pencarian tanaman.
9. Filter koleksi tanaman.
10. Pemantauan status kesehatan tanaman.
11. Pencatatan lokasi dan jadwal penyiraman.
12. Pengelolaan data berdasarkan akun pengguna.

## 5. Alur Kerja Sistem

1. Pengguna membuka aplikasi melalui browser.
2. Pengguna melakukan registrasi atau login.
3. Frontend mengirimkan data autentikasi ke backend.
4. Backend memvalidasi data dan memproses autentikasi.
5. Backend menghasilkan JWT access token setelah login berhasil.
6. Frontend menggunakan token untuk mengakses endpoint tanaman.
7. JWT Guard memverifikasi token sebelum request diproses.
8. Backend menjalankan operasi data melalui Prisma ORM.
9. PostgreSQL menyimpan dan menyediakan data sesuai permintaan.
10. Frontend menampilkan hasil pemrosesan kepada pengguna.

## 6. Dokumentasi Pengerjaan

Pengerjaan proyek KebunRuang dibagi menjadi tiga tahapan utama:

| Tugas | Materi |
|---|---|
| Tugas 9 | Implementasi NestJS, struktur backend, MVC, DTO, validasi, dan REST API CRUD. |
| Tugas 10 | Integrasi PostgreSQL, Prisma ORM, migrasi, seed, dan persistensi data. |
| Tugas 11 | Implementasi autentikasi JWT, keamanan password, perlindungan endpoint, dan integrasi tampilan frontend. |

Bukti pengerjaan setiap tahapan tersedia pada folder `docs/screenshots/` sesuai pembagian tugas.
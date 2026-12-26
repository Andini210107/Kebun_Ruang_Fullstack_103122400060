**Nama: Andini Pratiwi**
**NIM: 103122400060**

# KebunRuang 🌱

**KebunRuang** adalah aplikasi pengelolaan dan pemantauan tanaman berbasis web yang membantu pengguna mencatat koleksi tanaman, mengelola jadwal penyiraman, serta memantau kondisi tanaman melalui satu dashboard.

Aplikasi ini dikembangkan dengan frontend React dan backend NestJS yang terhubung ke database PostgreSQL menggunakan Prisma ORM.

## Fitur Aplikasi

- Registrasi dan login pengguna.
- Autentikasi menggunakan JSON Web Token (JWT).
- Dashboard statistik tanaman.
- Menambahkan data tanaman.
- Melihat daftar koleksi tanaman.
- Mengedit informasi tanaman.
- Menghapus data tanaman.
- Pencarian dan filter tanaman.
- Pemantauan status kesehatan tanaman.
- Pencatatan lokasi dan jadwal penyiraman.
- Pengelolaan data tanaman berdasarkan akun pengguna.

## Teknologi yang Digunakan

| Bagian | Teknologi |
|---|---|
| Frontend | React, Vite, JavaScript |
| Backend | NestJS, Node.js, TypeScript |
| Database | PostgreSQL |
| ORM | Prisma |
| Autentikasi | JSON Web Token (JWT) |
| Password Hashing | bcrypt |
| Validasi | class-validator |
| Keamanan HTTP | Helmet |
| Icons | Lucide React |
| Version Control | Git |

## Struktur Proyek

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
│   │   ├── plants/
│   │   ├── prisma/
│   │   ├── app.module.ts
│   │   └── main.ts
│   ├── .env
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── services/
│   │   ├── App.jsx
│   │   └── App.css
│   └── package.json
├── docs/
│   ├── screenshots/
│   │   ├── tugas-09/
│   │   ├── tugas-10/
│   │   └── tugas-11/
│   ├── API.md
│   ├── STRUKTUR.md
│   └── screenshots/
│       └── daftar-screenshot.md
└── README.md
```

## Persyaratan Sistem

Sebelum menjalankan aplikasi, pastikan perangkat sudah memiliki:

- Node.js dan npm.
- PostgreSQL.
- Browser modern.
- Git (opsional).
- Terminal PowerShell atau terminal lainnya.

## Instalasi dan Konfigurasi

### 1. Persiapan Proyek

Clone repositori atau salin seluruh folder proyek KebunRuang ke komputer.

Buka terminal pada folder utama proyek.

### 2. Konfigurasi Backend

Masuk ke direktori backend:

```powershell
cd backend
npm install
```

Buat file `.env` di dalam folder `backend/` dengan konfigurasi berikut:

```env
DATABASE_URL="postgresql://postgres:PASSWORD_POSTGRES@localhost:5432/kebunruang?schema=public"
JWT_SECRET="GANTI_DENGAN_SECRET_RANDOM_YANG_AMAN"
JWT_EXPIRES_IN="1h"
PORT=3000
```

Keterangan:

- `DATABASE_URL`: alamat koneksi database PostgreSQL.
- `JWT_SECRET`: secret untuk proses penandatanganan JWT.
- `JWT_EXPIRES_IN`: konfigurasi masa berlaku token.
- `PORT`: port backend.

Ganti `PASSWORD_POSTGRES` dengan password PostgreSQL yang digunakan pada komputer masing-masing. Gunakan JWT secret yang panjang dan acak.

### 3. Persiapan Database

Pastikan PostgreSQL sudah berjalan dan database `kebunruang` sudah tersedia.

Jalankan perintah berikut dari direktori `backend/`:

```powershell
npx prisma generate
npx prisma migrate dev
```

Perintah tersebut digunakan untuk membuat Prisma Client dan menerapkan migrasi database.

Untuk mengisi data awal, jalankan:

```powershell
npm run prisma:seed
```

Seed menyediakan akun demo dan data tanaman awal.

### 4. Menjalankan Backend

Dari direktori `backend/`, jalankan:

```powershell
npm start
```

Backend berjalan pada:

```text
http://localhost:3000
```

Base URL REST API:

```text
http://localhost:3000/api
```

### 5. Menjalankan Frontend

Buka terminal baru, kemudian masuk ke direktori frontend:

```powershell
cd frontend
npm install
```

Jalankan aplikasi:

```powershell
npm run dev
```

Frontend berjalan pada:

```text
http://localhost:5173
```

Buka alamat tersebut melalui browser untuk menggunakan aplikasi KebunRuang.

## Akun Demo

Akun berikut tersedia melalui proses seed database:

| Informasi | Akun Demo |
|---|---|
| Email | `demo@kebunruang.com` |
| Password | `KebunRuang123!` |

Akun demo dapat digunakan untuk mencoba fitur login dan pengelolaan tanaman.

## Dokumentasi API

Dokumentasi REST API tersedia pada:

`docs/API.md`

Daftar endpoint utama:

| Method | Endpoint | Keterangan |
|---|---|---|
| POST | `/api/auth/register` | Registrasi pengguna |
| POST | `/api/auth/login` | Login pengguna |
| GET | `/api/plants` | Mengambil daftar tanaman |
| GET | `/api/plants/stats` | Mengambil statistik tanaman |
| POST | `/api/plants` | Menambahkan tanaman |
| PATCH | `/api/plants/:id` | Memperbarui tanaman |
| DELETE | `/api/plants/:id` | Menghapus tanaman |

Endpoint tanaman membutuhkan autentikasi JWT melalui header:

```http
Authorization: Bearer <jwt-token>
```

## Keamanan Aplikasi

KebunRuang menerapkan beberapa mekanisme keamanan:

1. Password pengguna di-hash menggunakan bcrypt sebelum disimpan.
2. Autentikasi menggunakan JSON Web Token (JWT).
3. Endpoint tanaman dilindungi menggunakan JWT Guard.
4. Data tanaman dibatasi berdasarkan identitas pengguna yang login.
5. Validasi input menggunakan class-validator dan ValidationPipe.
6. Helmet digunakan untuk menambahkan HTTP security headers.
7. Throttler digunakan untuk membatasi jumlah request.

## Dokumentasi dan Bukti Pengujian

Dokumentasi teknis dan bukti pengerjaan tersedia di dalam folder `docs/`.

| File atau Folder | Keterangan |
|---|---|
| `docs/API.md` | Dokumentasi endpoint REST API |
| `docs/STRUKTUR.md` | Dokumentasi struktur dan komponen proyek |
| `docs/screenshots/tugas-09/` | Bukti pengerjaan Tugas 9 |
| `docs/screenshots/tugas-10/` | Bukti pengerjaan Tugas 10 |
| `docs/screenshots/tugas-11/` | Bukti pengerjaan Tugas 11 |
| `docs/screenshots/daftar-screenshot.md` | Daftar screenshot seluruh tugas |

## Catatan

- Pastikan PostgreSQL aktif sebelum menjalankan backend.
- Backend dan frontend harus dijalankan pada terminal terpisah.
- File `.env` berisi informasi rahasia dan tidak boleh dibagikan.
- Jangan memasukkan password database atau JWT secret asli ke repositori publik.
- Gunakan `.env.example` sebagai contoh konfigurasi tanpa menyertakan informasi rahasia.
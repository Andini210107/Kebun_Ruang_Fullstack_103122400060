# Dokumentasi API KebunRuang

Dokumentasi ini menjelaskan endpoint REST API yang digunakan pada aplikasi KebunRuang untuk autentikasi pengguna dan pengelolaan data tanaman.

## Informasi Server

| Komponen | Teknologi |
|---|---|
| Backend | NestJS |
| Database | PostgreSQL |
| ORM | Prisma |
| Autentikasi | JWT Bearer Token |
| Validasi | class-validator |
| Keamanan HTTP | Helmet |

**Base URL:**

```text
http://localhost:3000/api
```

---

## 1. Autentikasi

Endpoint autentikasi digunakan untuk melakukan registrasi dan login pengguna.

### 1.1 Register

Mendaftarkan akun pengguna baru.

| Properti | Nilai |
|---|---|
| Method | POST |
| Endpoint | `/auth/register` |
| Authentication | Tidak diperlukan |
| Content-Type | `application/json` |

**Request Body:**

```json
{
  "name": "Andini",
  "email": "andini@example.com",
  "password": "Password123!"
}
```

**Respons berhasil (201 Created):**

```json
{
  "message": "Registrasi berhasil",
  "user": {
    "id": 1,
    "name": "Andini",
    "email": "andini@example.com",
    "createdAt": "2026-12-26T10:00:00.000Z"
  }
}
```

Password tidak dikembalikan dalam respons.

### 1.2 Login

Melakukan autentikasi menggunakan email dan password.

| Properti | Nilai |
|---|---|
| Method | POST |
| Endpoint | `/auth/login` |
| Authentication | Tidak diperlukan |
| Content-Type | `application/json` |

**Request Body:**

```json
{
  "email": "andini@example.com",
  "password": "Password123!"
}
```

**Respons berhasil (200 OK):**

```json
{
  "message": "Login berhasil",
  "accessToken": "<jwt-token>",
  "tokenType": "Bearer",
  "expiresIn": "1h",
  "user": {
    "id": 1,
    "name": "Andini",
    "email": "andini@example.com"
  }
}
```

Access token digunakan untuk mengakses endpoint tanaman yang dilindungi autentikasi.

---

## 2. Pengelolaan Tanaman

Seluruh endpoint pengelolaan tanaman membutuhkan autentikasi JWT.

**Header Authorization:**

```http
Authorization: Bearer <jwt-token>
```

### 2.1 Daftar Endpoint

| Method | Endpoint | Fungsi |
|---|---|---|
| GET | `/plants` | Mengambil daftar tanaman pengguna |
| GET | `/plants/stats` | Mengambil statistik tanaman pengguna |
| POST | `/plants` | Menambahkan tanaman baru |
| PATCH | `/plants/:id` | Memperbarui data tanaman |
| DELETE | `/plants/:id` | Menghapus tanaman |

### 2.2 Menambahkan Tanaman

**Method:** POST

**Endpoint:** `/plants`

Contoh request:

```json
{
  "name": "Monstera Deliciosa",
  "scientific": "Monstera deliciosa",
  "category": "Tanaman Hias",
  "location": "Ruang Tamu",
  "wateringDays": 7,
  "notes": "Letakkan di tempat dengan cahaya tidak langsung"
}
```

### 2.3 Memperbarui Tanaman

**Method:** PATCH

**Endpoint:** `/plants/:id`

Contoh request:

```json
{
  "name": "Monstera Variegata",
  "location": "Teras",
  "wateringDays": 5
}
```

### 2.4 Menghapus Tanaman

**Method:** DELETE

**Endpoint:** `/plants/:id`

Contoh:

```http
DELETE /api/plants/1
Authorization: Bearer <jwt-token>
```

---

## 3. Struktur Data Tanaman

Data tanaman dikelola menggunakan model `Plant` pada Prisma.

| Field | Tipe Data | Keterangan |
|---|---|---|
| id | Int | ID unik tanaman |
| name | String | Nama tanaman |
| scientific | String? | Nama ilmiah tanaman |
| category | String | Kategori tanaman |
| location | String | Lokasi penempatan tanaman |
| wateringDays | Int | Interval penyiraman dalam hari |
| lastWatered | DateTime? | Waktu terakhir tanaman disiram |
| status | PlantStatus | Status kondisi tanaman |
| notes | String? | Catatan tambahan |
| userId | Int | ID pemilik tanaman |
| createdAt | DateTime | Waktu data dibuat |
| updatedAt | DateTime | Waktu data diperbarui |

Tanda `?` menunjukkan bahwa field bersifat opsional.

### Status Tanaman

Status tanaman menggunakan enum `PlantStatus` dengan pilihan:

| Status | Keterangan |
|---|---|
| `SEHAT` | Tanaman dalam kondisi sehat |
| `PERLU_DISIRAM` | Tanaman membutuhkan penyiraman |
| `PERLU_PERAWATAN` | Tanaman membutuhkan perawatan |

---

## 4. Kode Status HTTP

| Kode | Keterangan |
|---|---|
| 200 | Request berhasil |
| 201 | Data berhasil dibuat |
| 400 | Input tidak valid |
| 401 | Belum terautentikasi atau token tidak valid |
| 404 | Data atau endpoint tidak ditemukan |
| 409 | Terjadi konflik data |
| 500 | Kesalahan internal server |

---

## 5. Keamanan API

KebunRuang menerapkan beberapa mekanisme keamanan:

1. **Password Hashing:** Password pengguna di-hash menggunakan bcrypt sebelum disimpan ke database.
2. **JWT Authentication:** Autentikasi menggunakan JSON Web Token.
3. **JWT Guard:** Endpoint tanaman dilindungi menggunakan JWT Guard untuk memverifikasi token.
4. **User Data Isolation:** Pengguna hanya dapat mengakses dan mengelola data tanaman miliknya sendiri.
5. **Input Validation:** Validasi data request menggunakan `class-validator` dan `ValidationPipe`.
6. **HTTP Security Headers:** Helmet digunakan untuk menambahkan HTTP security headers.
7. **Rate Limiting:** Throttler digunakan untuk membatasi jumlah request API.

---

## 6. Alur Penggunaan API

1. Pengguna melakukan registrasi melalui `POST /auth/register`.
2. Pengguna melakukan login melalui `POST /auth/login`.
3. Backend memverifikasi email dan password.
4. Backend menghasilkan JWT access token.
5. Frontend menyimpan token untuk digunakan selama sesi autentikasi.
6. Frontend mengirimkan token melalui header `Authorization` ketika mengakses endpoint tanaman.
7. JWT Guard memverifikasi token sebelum request diproses.
8. Backend memproses operasi data tanaman sesuai identitas pengguna.

---

## 7. Catatan

- Backend berjalan pada port `3000`.
- Seluruh endpoint menggunakan prefix `/api`.
- Request dengan body JSON menggunakan header `Content-Type: application/json`.
- Endpoint tanaman membutuhkan JWT yang valid.
- Data tanaman tersimpan pada PostgreSQL melalui Prisma ORM.
- Pengelolaan data tanaman dilakukan berdasarkan akun pengguna yang sedang login.
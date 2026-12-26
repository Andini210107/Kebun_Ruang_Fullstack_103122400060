# Daftar Screenshot Pengerjaan Tugas – KebunRuang

Dokumentasi screenshot pengerjaan proyek **KebunRuang** disimpan berdasarkan tugas di dalam folder `docs/screenshots/`.

Screenshot digunakan sebagai bukti implementasi, pengujian, dan hasil pengerjaan setiap tahapan pengembangan aplikasi.

## Daftar Tugas

- [Tugas 9: NestJS Dasar dan Struktur MVC](#tugas-9-nestjs-dasar-dan-struktur-mvc)
- [Tugas 10: PostgreSQL dan Prisma ORM](#tugas-10-postgresql-dan-prisma-orm)
- [Tugas 11: JWT Authentication dan Keamanan Dasar](#tugas-11-jwt-authentication-dan-keamanan-dasar)


## Tugas 9: NestJS Dasar dan Struktur MVC

Folder: `docs/screenshots/tugas-09/`

Screenshot berikut merupakan bukti implementasi backend KebunRuang menggunakan NestJS dengan struktur MVC, DTO, validasi, dan pengujian REST API.

| No. | Nama File | Keterangan |
|---|---|---|
| 1 | `01-instalasi-nestjs.png` | Instalasi NestJS dan persiapan lingkungan pengembangan. |
| 2 | `02-struktur-backend.png` | Struktur folder backend KebunRuang. |
| 3 | `03-server-nestjs-berjalan.png` | Bukti server NestJS berhasil dijalankan. |
| 4 | `04-plants-module.png` | Implementasi Plants Module untuk mengelola fitur tanaman. |
| 5 | `05-plants-controller.png` | Implementasi Plants Controller untuk menangani request API tanaman. |
| 6 | `06-plants-service.png` | Implementasi Plants Service untuk mengelola logika aplikasi tanaman. |
| 7 | `07-create-plant-dto.png` | DTO untuk validasi data saat menambahkan tanaman. |
| 8 | `08-update-plant-dto.png` | DTO untuk validasi data saat memperbarui tanaman. |
| 9 | `09-validation-pipe.png` | Konfigurasi ValidationPipe untuk validasi request secara global. |
| 10 | `10-API-POST.png` | Pengujian endpoint POST untuk menambahkan data tanaman. |
| 11 | `11-API-GET.png` | Pengujian endpoint GET untuk mengambil data tanaman. |
| 12 | `12-API-PATCH.png` | Pengujian endpoint PATCH untuk memperbarui data tanaman. |
| 13 | `13-API-DELETE.png` | Pengujian endpoint DELETE untuk menghapus data tanaman. |


## Tugas 10: PostgreSQL dan Prisma ORM

Folder: `docs/screenshots/tugas-10/`

Screenshot berikut merupakan bukti konfigurasi database PostgreSQL, penggunaan Prisma ORM, serta penyimpanan data KebunRuang.

| No. | Nama File | Keterangan |
|---|---|---|
| 1 | `01-postgresql.png` | PostgreSQL sebagai sistem database yang digunakan oleh KebunRuang. |
| 2 | `02-prisma-schema.png` | Struktur model database yang didefinisikan dalam `schema.prisma`. |
| 3 | `03-prisma-migrate.png` | Proses migrasi database menggunakan Prisma. |
| 4 | `04-prisma-generate.png` | Proses pembuatan Prisma Client. |
| 5 | `05-prisma-service.png` | Implementasi Prisma Service untuk menghubungkan backend dengan database. |
| 6 | `06-prisma-module.png` | Konfigurasi Prisma Module pada aplikasi NestJS. |
| 7 | `07-seed-data.png` | Proses pengisian data awal menggunakan seed. |
| 8 | `08-persistence.png` | Bukti data berhasil tersimpan secara permanen di database. |


## Tugas 11: JWT Authentication dan Keamanan Dasar

Folder: `docs/screenshots/tugas-11/`

Screenshot berikut merupakan bukti implementasi autentikasi JWT, pengamanan endpoint, keamanan password, serta tampilan frontend KebunRuang.

### A. Struktur dan Implementasi Authentication

| No. | Nama File | Keterangan |
|---|---|---|
| 1 | `01-struktur-auth.png` | Struktur folder dan file modul authentication. |
| 2 | `02-register.png` | Pengujian proses registrasi pengguna. |
| 3 | `03-login.png` | Pengujian proses login pengguna. |
| 4 | `04-jwt-token.png` | Bukti respons login menghasilkan access token JWT. |
| 5 | `05-unauthorized.png` | Pengujian akses endpoint tanpa token yang menghasilkan respons Unauthorized. |
| 6 | `06-protected-endpoint.png` | Pengujian akses endpoint yang dilindungi menggunakan autentikasi. |
| 7 | `07-jwt-guard.png` | Implementasi JWT Guard untuk memverifikasi token. |

### B. Keamanan Dasar

| No. | Nama File | Keterangan |
|---|---|---|
| 8 | `08-bcrypt-hashing.png` | Implementasi hashing password menggunakan bcrypt. |
| 9 | `09-helmet.png` | Implementasi Helmet untuk menambahkan HTTP security headers. |
| 10 | `10-validation-dto.png` | Implementasi validasi input menggunakan Data Transfer Object (DTO). |

### C. Tampilan Frontend

| No. | Nama File | Keterangan |
|---|---|---|
| 11 | `11-tampilan-register.png` | Tampilan halaman registrasi pengguna KebunRuang. |
| 12 | `12-tampilan-login.png` | Tampilan halaman login pengguna KebunRuang. |
| 13 | `13-tampilan-dashboard.png` | Tampilan dashboard utama setelah pengguna berhasil login. |
| 14 | `14-koleksi-tanaman.png` | Tampilan koleksi atau daftar tanaman yang dikelola pengguna. |
| 15 | `15-edit-tanaman.png` | Tampilan proses pengubahan data tanaman. |
| 16 | `16-hapus-tanaman.png` | Tampilan proses penghapusan data tanaman. |


## Catatan

1. Screenshot dikelompokkan berdasarkan tahapan tugas agar dokumentasi lebih mudah diperiksa.
2. Nama file pada daftar disesuaikan dengan file screenshot yang tersedia di folder proyek.
3. Screenshot digunakan sebagai bukti visual implementasi dan pengujian fitur.
4. Seluruh dokumentasi screenshot merupakan bagian dari proyek KebunRuang.
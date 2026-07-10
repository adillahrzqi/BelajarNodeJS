# BAB 19 — Latihan Praktikum: Node.js & HTTP Server Dasar

Latihan ini berisi dua program:

| File | Soal | Deskripsi |
|---|---|---|
| `biodata.js` | 1 | Menampilkan biodata mahasiswa di terminal |
| `server.js` | 2, 3, 4, 5 | HTTP Server dengan routing `/`, `/profil`, `/mata-kuliah`, `/kontak`, dan penanganan 404 |

## Cara Menjalankan

### 1. Program Biodata (di terminal)
```bash
node biodata.js
```
Output akan menampilkan biodata mahasiswa dengan format rapi di terminal, lengkap dengan versi Node.js yang digunakan dan waktu eksekusi.

### 2. HTTP Server
```bash
node server.js
```
Setelah server berjalan, buka browser dan akses:

- `http://localhost:3000/` → Halaman **Selamat Datang di Praktikum Pemrograman Dasar**
- `http://localhost:3000/profil` → Halaman profil mahasiswa
- `http://localhost:3000/mata-kuliah` → Daftar mata kuliah (tabel)
- `http://localhost:3000/kontak` → Informasi kontak
- `http://localhost:3000/halaman-acak` → Akan menampilkan **404 Not Found**

## Status Code yang Digunakan

| Kode | Kondisi |
|---|---|
| `200 OK` | Route ditemukan dan berhasil diproses |
| `404 Not Found` | Route/alamat tidak terdaftar |
| `405 Method Not Allowed` | Request menggunakan method selain GET |

## Pengujian dengan Postman

1. Buka Postman, buat request baru dengan method **GET**.
2. Masukkan URL, misalnya `http://localhost:3000/profil`.
3. Klik **Send**, lalu perhatikan:
   - **Status** di bagian atas response (harus `200 OK`).
   - **Body** response berupa HTML halaman profil.
4. Ulangi untuk endpoint lain (`/mata-kuliah`, `/kontak`).
5. Uji juga endpoint yang tidak ada, misal `http://localhost:3000/asdf`, dan pastikan status yang muncul adalah `404 Not Found`.
6. (Opsional) Coba method **POST** ke `/` untuk melihat response `405 Method Not Allowed`.

## Konsep yang Dipelajari

- **Request** — objek `req` berisi informasi permintaan dari client (method, url, header).
- **Response** — objek `res` digunakan server untuk mengirim balasan (`writeHead`, `end`).
- **Routing** — pengelompokan logika berdasarkan `pathname` menggunakan `switch`.
- **Status Code** — kode angka yang menandakan hasil dari sebuah request HTTP.
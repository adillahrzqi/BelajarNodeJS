# 🎓 Server Informasi Kampus — Mini Project BAB 20

Server informasi kampus sederhana yang dibangun **100% menggunakan Node.js
murni** (modul `http` bawaan), tanpa framework seperti Express. Proyek ini
dibuat sebagai tugas Mini Project pada praktikum Pemrograman Dasar.

## ✅ Ketentuan yang Dipenuhi

| Ketentuan | Status |
|---|---|
| Port 3000 | ✅ |
| Minimal 5 routing | ✅ (6 halaman + 1 endpoint JSON) |
| Menampilkan halaman HTML sederhana | ✅ (dengan styling menarik) |
| Status code yang sesuai | ✅ (200, 404, 405) |
| File `package.json` | ✅ |
| Didokumentasikan pada README | ✅ (file ini) |

## 📁 Struktur Folder

```
bab20-mini-project/
├── server.js         # Seluruh logika server & routing
├── package.json       # Metadata & script npm
└── README.md           # Dokumentasi (file ini)
```

## 🚀 Cara Menjalankan

```bash
# 1. Masuk ke folder project
cd bab20-mini-project

# 2. (Opsional) inisialisasi — tidak ada dependency eksternal
npm install

# 3. Jalankan server
npm start
# atau
node server.js
```

Setelah server berjalan, buka browser ke: **http://localhost:3000**

## 🗺️ Daftar Routing

| Method | Endpoint | Deskripsi | Status Code |
|---|---|---|---|
| GET | `/` | Halaman beranda kampus | 200 |
| GET | `/tentang` | Profil & sejarah kampus | 200 |
| GET | `/jurusan` | Daftar jurusan (tabel) | 200 |
| GET | `/fasilitas` | Daftar fasilitas kampus | 200 |
| GET | `/pendaftaran` | Informasi jalur pendaftaran | 200 |
| GET | `/kontak` | Informasi kontak kampus | 200 |
| GET | `/api/jurusan` | Data jurusan dalam format **JSON** | 200 |
| GET | *(selain di atas)* | Halaman tidak ditemukan | 404 |
| selain GET | * | Method tidak diizinkan | 405 |

## 🧪 Pengujian

### Menggunakan Browser
Buka masing-masing URL di atas satu per satu, contoh:
```
http://localhost:3000/
http://localhost:3000/jurusan
http://localhost:3000/api/jurusan
```

### Menggunakan Postman
1. Buat request baru dengan method **GET**.
2. Masukkan salah satu URL endpoint di atas.
3. Klik **Send** dan periksa:
   - Status code pada bagian atas response.
   - Body response (HTML untuk halaman, JSON untuk `/api/jurusan`).
4. Uji juga endpoint acak (misal `/tidak-ada`) — harus mengembalikan **404**.
5. Coba method **POST** ke endpoint mana pun — harus mengembalikan **405 Method Not Allowed**.

## 🛠️ Teknologi

- **Node.js** — runtime JavaScript di sisi server
- Modul bawaan: `http`, `url`
- Tanpa dependency eksternal (tidak menggunakan Express, agar konsep dasar
  HTTP server benar-benar dipahami)

## 💡 Pengembangan Lanjutan (Opsional)

- Menambahkan penyimpanan data ke file JSON/database.
- Menambahkan form pendaftaran dengan method `POST`.
- Migrasi ke Express.js untuk routing yang lebih ringkas.
/**
 * server.js
 * ---------------------------------------------------
 * Latihan Praktikum BAB 19 - Soal 2, 3, 4, 5
 * HTTP Server sederhana menggunakan modul 'http' bawaan Node.js
 * (tanpa Express) untuk memahami konsep request, response, dan routing.
 *
 * Routing yang tersedia:
 *   GET /            -> Halaman selamat datang
 *   GET /profil      -> Halaman profil mahasiswa
 *   GET /mata-kuliah -> Halaman daftar mata kuliah
 *   GET /kontak      -> Halaman kontak
 *   selain itu       -> 404 Not Found
 *
 * Cara menjalankan:
 *   node server.js
 * Lalu buka: http://localhost:3000
 * ---------------------------------------------------
 */

const http = require("http");
const url = require("url");

const PORT = 3000;

// ---------- Layout HTML bersama agar tampilan konsisten & menarik ----------
function layout(judul, konten, aktif = "") {
  const menu = [
    { path: "/", label: "Beranda" },
    { path: "/profil", label: "Profil" },
    { path: "/mata-kuliah", label: "Mata Kuliah" },
    { path: "/kontak", label: "Kontak" },
  ];

  const navHtml = menu
    .map((m) => {
      const kelas = m.path === aktif ? "active" : "";
      return `<a class="${kelas}" href="${m.path}">${m.label}</a>`;
    })
    .join("");

  return `<!DOCTYPE html>
<html lang="id">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>${judul}</title>
<style>
  * { box-sizing: border-box; }
  body {
    margin: 0;
    font-family: 'Segoe UI', Roboto, Arial, sans-serif;
    background: linear-gradient(135deg,#1e3c72,#2a5298);
    min-height: 100vh;
    color: #222;
  }
  nav {
    display: flex;
    justify-content: center;
    gap: 8px;
    padding: 18px;
    background: rgba(0,0,0,0.25);
    flex-wrap: wrap;
  }
  nav a {
    color: #fff;
    text-decoration: none;
    padding: 8px 16px;
    border-radius: 20px;
    font-size: 14px;
    transition: 0.2s;
  }
  nav a:hover { background: rgba(255,255,255,0.2); }
  nav a.active { background: #ffb703; color: #1e3c72; font-weight: bold; }
  .card {
    max-width: 720px;
    margin: 40px auto;
    background: #fff;
    border-radius: 14px;
    padding: 32px 36px;
    box-shadow: 0 10px 30px rgba(0,0,0,0.25);
  }
  h1 { margin-top: 0; color: #1e3c72; }
  table { width: 100%; border-collapse: collapse; margin-top: 14px; }
  td, th { padding: 10px 8px; border-bottom: 1px solid #eee; text-align: left; }
  th { color: #1e3c72; }
  .badge {
    display: inline-block;
    background: #ffb703;
    color: #1e3c72;
    padding: 3px 10px;
    border-radius: 12px;
    font-size: 12px;
    font-weight: bold;
  }
  footer {
    text-align: center;
    color: #eee;
    font-size: 13px;
    padding: 20px;
  }
  code {
    background: #f1f1f1;
    padding: 2px 6px;
    border-radius: 4px;
  }
</style>
</head>
<body>
  <nav>${navHtml}</nav>
  <div class="card">${konten}</div>
  <footer>Praktikum Pemrograman Dasar &middot; Node.js HTTP Server &middot; BAB 19</footer>
</body>
</html>`;
}

function halaman404(pathname) {
  const konten = `
    <span class="badge">404 NOT FOUND</span>
    <h1>Halaman Tidak Ditemukan</h1>
    <p>Maaf, alamat <code>${pathname}</code> tidak tersedia pada server ini.</p>
    <p>Silakan kembali ke <a href="/">Beranda</a>.</p>
  `;
  return layout("404 - Tidak Ditemukan", konten);
}

// ---------- Membuat HTTP Server ----------
const server = http.createServer((req, res) => {
  const parsedUrl = url.parse(req.url, true);
  const pathname = parsedUrl.pathname;

  // Log setiap request masuk ke terminal (memahami konsep request)
  console.log(`[${new Date().toLocaleTimeString("id-ID")}] ${req.method} ${pathname}`);

  // Hanya menerima method GET untuk latihan ini
  if (req.method !== "GET") {
    res.writeHead(405, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ status: 405, message: "Method Not Allowed" }));
    return;
  }

  res.setHeader("Content-Type", "text/html; charset=utf-8");

  switch (pathname) {
    case "/": {
      const konten = `
        <span class="badge">200 OK</span>
        <h1>Selamat Datang di Praktikum Pemrograman Dasar</h1>
        <p>Server ini dibuat menggunakan modul <code>http</code> bawaan Node.js
        untuk mempelajari konsep <b>request</b>, <b>response</b>, dan <b>routing</b>.</p>
        <p>Gunakan menu di atas untuk menjelajahi halaman lain, atau uji setiap
        endpoint menggunakan Postman.</p>
      `;
      res.writeHead(200);
      res.end(layout("Beranda", konten, "/"));
      break;
    }

    case "/profil": {
      const konten = `
        <span class="badge">200 OK</span>
        <h1>Profil Mahasiswa</h1>
        <table>
          <tr><th>Nama</th><td>Adillah Rizqi Nuramalia Balqis</td></tr>
          <tr><th>Nim</th><td>2025806028</td></tr>
          <tr><th>Kelas</th><td>TI-Pagi</td></tr>
          <tr><th>Jurusan</th><td>Teknologi Informasi</td></tr>
        </table>
      `;
      res.writeHead(200);
      res.end(layout("Profil", konten, "/profil"));
      break;
    }

    case "/mata-kuliah": {
      const daftarMK = [
        { kode: "IF101", nama: "Algoritma & Pemrograman", sks: 3 },
        { kode: "IF102", nama: "Pemrograman Dasar", sks: 3 },
        { kode: "IF201", nama: "Struktur Data", sks: 3 },
        { kode: "IF305", nama: "Pemrograman Web", sks: 3 },
        { kode: "IF310", nama: "Basis Data", sks: 3 },
      ];
      const rows = daftarMK
        .map((mk) => `<tr><td>${mk.kode}</td><td>${mk.nama}</td><td>${mk.sks}</td></tr>`)
        .join("");
      const konten = `
        <span class="badge">200 OK</span>
        <h1>Daftar Mata Kuliah</h1>
        <table>
          <tr><th>Kode</th><th>Nama</th><th>SKS</th></tr>
          ${rows}
        </table>
      `;
      res.writeHead(200);
      res.end(layout("Mata Kuliah", konten, "/mata-kuliah"));
      break;
    }

    case "/kontak": {
      const konten = `
        <span class="badge">200 OK</span>
        <h1>Kontak</h1>
        <p>Silakan hubungi kami melalui:</p>
        <table>
          <tr><th>Email</th><td>@unipem.ac.id</td></tr>
          <tr><th>Telepon</th><td>(+62)-8811-005-452</td></tr>
          <tr><th>Alamat</th><td>Jl. Raya Serang No.Km. 10, Bitung, Tangerang, Banten</td></tr>
        </table>
      `;
      res.writeHead(200);
      res.end(layout("Kontak", konten, "/kontak"));
      break;
    }

    default: {
      res.writeHead(404);
      res.end(halaman404(pathname));
      break;
    }
  }
});

server.listen(PORT, () => {
  console.log("=======================================================");
  console.log(`  Server berjalan di: http://localhost:${PORT}`);
  console.log("  Endpoint tersedia:");
  console.log(`   - GET /`);
  console.log(`   - GET /profil`);
  console.log(`   - GET /mata-kuliah`);
  console.log(`   - GET /kontak`);
  console.log("  Tekan CTRL + C untuk menghentikan server.");
  console.log("=======================================================");
});
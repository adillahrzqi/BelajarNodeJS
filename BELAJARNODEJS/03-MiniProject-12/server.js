/**
 * server.js
 * ---------------------------------------------------
 * MINI PROJECT - BAB 20
 * Server Informasi Kampus menggunakan Node.js murni (modul 'http')
 *
 * Ketentuan yang dipenuhi:
 *  - Port 3000
 *  - Minimal 5 routing (di bawah ini terdapat 6 routing halaman + 1 API JSON)
 *  - Menampilkan halaman HTML sederhana namun menarik
 *  - Menggunakan status code yang sesuai (200, 404, 405)
 *  - Memiliki file package.json
 *  - Didokumentasikan pada README.md
 *
 * Cara menjalankan:
 *   npm install   (tidak ada dependency eksternal, hanya inisialisasi)
 *   npm start
 * Lalu buka: http://localhost:3000
 * ---------------------------------------------------
 */

const http = require("http");
const url = require("url");

const PORT = 3000;
const NAMA_KAMPUS = "Universitas Insan Pembangunan Indonesia";

// =====================================================
// DATA DUMMY KAMPUS
// =====================================================
const jurusanList = [
  { kode: "TI", nama: "Teknologi Informasi", akreditasi: "A", mahasiswa: 1240 },
  { kode: "SI", nama: "Sistem Informasi", akreditasi: "A", mahasiswa: 980 },
  { kode: "SE", nama: "Software Engineering", akreditasi: "B", mahasiswa: 610 },
  { kode: "MJ", nama: "Manajemen", akreditasi: "A", mahasiswa: 1500 },
  { kode: "AK", nama: "Akuntansi", akreditasi: "B", mahasiswa: 870 },
];

const fasilitasList = [
  { nama: "Perpustakaan Digital", icon: "📚", ket: "Akses 24 jam, 50.000+ e-book & jurnal" },
  { nama: "Laboratorium Komputer", icon: "💻", ket: "10 lab dengan spesifikasi tinggi" },
  { nama: "Wi-Fi Kampus", icon: "📶", ket: "Jaringan kecepatan tinggi di seluruh area" },
  { nama: "Lapangan Olahraga", icon: "🏟️", ket: "Futsal, basket, dan atletik" },
  { nama: "Klinik Kesehatan", icon: "🏥", ket: "Layanan kesehatan gratis bagi mahasiswa" },
];

// =====================================================
// LAYOUT HTML (bertema kampus, konsisten di semua halaman)
// =====================================================
function layout(judul, konten, aktif = "") {
  const menu = [
    { path: "/", label: "Beranda" },
    { path: "/tentang", label: "Tentang" },
    { path: "/jurusan", label: "Jurusan" },
    { path: "/fasilitas", label: "Fasilitas" },
    { path: "/pendaftaran", label: "Pendaftaran" },
    { path: "/kontak", label: "Kontak" },
  ];

  const navHtml = menu
    .map((m) => `<a class="${m.path === aktif ? "active" : ""}" href="${m.path}">${m.label}</a>`)
    .join("");

  return `<!DOCTYPE html>
<html lang="id">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>${judul} | ${NAMA_KAMPUS}</title>
<style>
  * { box-sizing: border-box; }
  body {
    margin: 0;
    font-family: 'Segoe UI', Roboto, Arial, sans-serif;
    background: #f4f6f4;
    color: #222;
  }
  header.hero {
    background: linear-gradient(120deg,#0b4d3a,#146b4f 60%,#1f8a5f);
    color: #fff;
    padding: 18px 24px;
  }
  .brand { display:flex; align-items:center; gap:10px; font-size:20px; font-weight:bold; }
  .brand .logo {
    width:36px; height:36px; border-radius:50%;
    background:#ffd166; color:#0b4d3a; display:flex;
    align-items:center; justify-content:center; font-weight:bold;
  }
  nav { display:flex; gap:6px; margin-top:14px; flex-wrap:wrap; }
  nav a {
    color:#fff; text-decoration:none; padding:8px 14px;
    border-radius:20px; font-size:14px; background:rgba(255,255,255,0.08);
    transition:0.2s;
  }
  nav a:hover { background: rgba(255,255,255,0.22); }
  nav a.active { background:#ffd166; color:#0b4d3a; font-weight:bold; }
  main { max-width: 900px; margin: 32px auto; padding: 0 20px 60px; }
  .card {
    background:#fff; border-radius:14px; padding:30px 34px;
    box-shadow: 0 8px 24px rgba(0,0,0,0.08);
  }
  h1 { color:#0b4d3a; margin-top:0; }
  .badge {
    display:inline-block; background:#ffd166; color:#0b4d3a;
    padding:3px 12px; border-radius:12px; font-size:12px; font-weight:bold;
    margin-bottom:12px;
  }
  .grid {
    display:grid; grid-template-columns: repeat(auto-fit,minmax(220px,1fr));
    gap:16px; margin-top:18px;
  }
  .item {
    border:1px solid #e4e7e4; border-radius:10px; padding:16px;
    background:#fafcfa;
  }
  .item h3 { margin:0 0 6px 0; color:#146b4f; font-size:16px; }
  table { width:100%; border-collapse:collapse; margin-top:14px; }
  th,td { padding:10px 8px; border-bottom:1px solid #eee; text-align:left; font-size:14px; }
  th { color:#0b4d3a; }
  .cta {
    display:inline-block; margin-top:16px; background:#146b4f; color:#fff;
    padding:10px 20px; border-radius:8px; text-decoration:none; font-weight:bold;
  }
  code { background:#eef2ee; padding:2px 6px; border-radius:4px; }
  footer { text-align:center; color:#666; font-size:13px; padding:22px; }
</style>
</head>
<body>
  <header class="hero">
    <div class="brand"><span class="logo">UC</span> ${NAMA_KAMPUS}</div>
    <nav>${navHtml}</nav>
  </header>
  <main><div class="card">${konten}</div></main>
  <footer>&copy; ${new Date().getFullYear()} ${NAMA_KAMPUS} &middot; Server Informasi Kampus (Node.js) &middot; Mini Project BAB 20</footer>
</body>
</html>`;
}

function halaman404(pathname) {
  const konten = `
    <span class="badge">404 NOT FOUND</span>
    <h1>Halaman Tidak Ditemukan</h1>
    <p>Alamat <code>${pathname}</code> tidak tersedia di Server Informasi Kampus ini.</p>
    <a class="cta" href="/">Kembali ke Beranda</a>
  `;
  return layout("404", konten);
}

// =====================================================
// HTTP SERVER + ROUTING
// =====================================================
const server = http.createServer((req, res) => {
  const parsedUrl = url.parse(req.url, true);
  const pathname = parsedUrl.pathname;

  console.log(`[${new Date().toLocaleTimeString("id-ID")}] ${req.method} ${pathname}`);

  if (req.method !== "GET") {
    res.writeHead(405, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ status: 405, message: "Method Not Allowed" }));
    return;
  }

  // ---- Route 1: Beranda ----
  if (pathname === "/") {
    const konten = `
      <span class="badge">200 OK</span>
      <h1>Selamat Datang di ${NAMA_KAMPUS}</h1>
      <p>Ini adalah <b>Server Informasi Kampus</b> yang dibangun sepenuhnya
      menggunakan modul <code>http</code> bawaan Node.js, tanpa framework
      tambahan, sebagai proyek akhir praktikum Pemrograman Dasar.</p>
      <div class="grid">
        <div class="item"><h3>🎓 5 Jurusan</h3>Program studi unggulan terakreditasi</div>
        <div class="item"><h3>🏫 5 Fasilitas</h3>Fasilitas modern penunjang belajar</div>
        <div class="item"><h3>🌐 Port 3000</h3>Server aktif dan siap diakses</div>
      </div>
      <a class="cta" href="/pendaftaran">Daftar Sekarang</a>
    `;
    res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
    res.end(layout("Beranda", konten, "/"));
    return;
  }

  // ---- Route 2: Tentang ----
  if (pathname === "/tentang") {
    const konten = `
      <span class="badge">200 OK</span>
      <h1>Tentang Kampus</h1>
      <p>${NAMA_KAMPUS} berdiri dengan visi menjadi perguruan tinggi unggul
      dalam bidang teknologi dan bisnis di Indonesia. Kami berkomitmen
      mencetak lulusan yang kompeten, adaptif, dan berdaya saing global.</p>
      <table>
        <tr><th>Didirikan</th><td>1990</td></tr>
        <tr><th>Akreditasi Institusi</th><td>B (Baik)</td></tr>
        <tr><th>Jumlah Mahasiswa Aktif</th><td>±3.500</td></tr>
        <tr><th>Kampus</th><td>Tangerang</td></tr>
      </table>
    `;
    res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
    res.end(layout("Tentang", konten, "/tentang"));
    return;
  }

  // ---- Route 3: Jurusan ----
  if (pathname === "/jurusan") {
    const rows = jurusanList
      .map(
        (j) =>
          `<tr><td>${j.kode}</td><td>${j.nama}</td><td>${j.akreditasi}</td><td>${j.mahasiswa.toLocaleString("id-ID")}</td></tr>`
      )
      .join("");
    const konten = `
      <span class="badge">200 OK</span>
      <h1>Daftar Jurusan</h1>
      <table>
        <tr><th>Kode</th><th>Nama Jurusan</th><th>Akreditasi</th><th>Jumlah Mahasiswa</th></tr>
        ${rows}
      </table>
      <p style="margin-top:14px;">Data mentah juga tersedia dalam format JSON di
      <a href="/api/jurusan"><code>/api/jurusan</code></a>.</p>
    `;
    res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
    res.end(layout("Jurusan", konten, "/jurusan"));
    return;
  }

  // ---- Route 4: Fasilitas ----
  if (pathname === "/fasilitas") {
    const items = fasilitasList
      .map((f) => `<div class="item"><h3>${f.icon} ${f.nama}</h3>${f.ket}</div>`)
      .join("");
    const konten = `
      <span class="badge">200 OK</span>
      <h1>Fasilitas Kampus</h1>
      <div class="grid">${items}</div>
    `;
    res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
    res.end(layout("Fasilitas", konten, "/fasilitas"));
    return;
  }

  // ---- Route 5: Pendaftaran ----
  if (pathname === "/pendaftaran") {
    const konten = `
      <span class="badge">200 OK</span>
      <h1>Informasi Pendaftaran</h1>
      <p>Pendaftaran mahasiswa baru dibuka setiap tahun melalui jalur berikut:</p>
      <table>
        <tr><th>Jalur</th><th>Periode</th><th>Biaya Formulir</th></tr>
        <tr><td>Reguler</td><td>Jan &ndash; Jul</td><td>Rp150.000</td></tr>
        <tr><td>Beasiswa Prestasi</td><td>Feb &ndash; Apr</td><td>Gratis</td></tr>
        <tr><td>Kelas Karyawan</td><td>Sepanjang tahun</td><td>Rp150.000</td></tr>
      </table>
      <a class="cta" href="/kontak">Hubungi Kami untuk Info Lengkap</a>
    `;
    res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
    res.end(layout("Pendaftaran", konten, "/pendaftaran"));
    return;
  }

  // ---- Route 6: Kontak ----
  if (pathname === "/kontak") {
    const konten = `
      <span class="badge">200 OK</span>
      <h1>Kontak Kampus</h1>
      <table>
        <tr><th>Email</th><td>info@unipem.ac.id</td></tr>
        <tr><th>Telepon</th><td>(+62) 8811-005-452</td></tr>
        <tr><th>Alamat</th><td>Jl. Raya Serang No.Km. 10, Bitung, Tangerang, Banten</td></tr>
        <tr><th>Jam Layanan</th><td>Senin &ndash; Jumat, 08.00 &ndash; 21.00 WIB</td></tr>
      </table>
    `;
    res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
    res.end(layout("Kontak", konten, "/kontak"));
    return;
  }

  // ---- Route tambahan: API JSON daftar jurusan ----
  if (pathname === "/api/jurusan") {
    res.writeHead(200, { "Content-Type": "application/json; charset=utf-8" });
    res.end(JSON.stringify({ status: 200, total: jurusanList.length, data: jurusanList }, null, 2));
    return;
  }

  // ---- Default: 404 ----
  res.writeHead(404, { "Content-Type": "text/html; charset=utf-8" });
  res.end(halaman404(pathname));
});

server.listen(PORT, () => {
  console.log("=======================================================");
  console.log(` ${NAMA_KAMPUS} - Server Informasi Kampus`);
  console.log(` Berjalan di: http://localhost:${PORT}`);
  console.log(" Endpoint tersedia:");
  console.log("   GET /");
  console.log("   GET /tentang");
  console.log("   GET /jurusan");
  console.log("   GET /fasilitas");
  console.log("   GET /pendaftaran");
  console.log("   GET /kontak");
  console.log("   GET /api/jurusan   (JSON)");
  console.log(" Tekan CTRL + C untuk menghentikan server.");
  console.log("=======================================================");
});
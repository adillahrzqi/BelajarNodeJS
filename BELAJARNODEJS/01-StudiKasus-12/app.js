// server.js
// Praktikum Node.js - HTTP Server & Routing dengan Tampilan Web
// Sistem Informasi Kampus

const http = require('http');
const PORT = 3000;

// ===============================
// LAYOUT / TEMPLATE HTML BERSAMA
// ===============================
// Fungsi ini menerima judul halaman & konten,
// lalu membungkusnya dengan navbar, footer, dan CSS yang sama
// supaya semua halaman punya tampilan seragam.
function layout(title, activePage, content) {
  return `
  <!DOCTYPE html>
  <html lang="id">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${title} | Sistem Informasi Kampus</title>
    <style>
      * { margin: 0; padding: 0; box-sizing: border-box; }
      body {
        font-family: 'Segoe UI', Arial, sans-serif;
        background: #f4f6f9;
        color: #2b2b2b;
        line-height: 1.6;
      }

      /* NAVBAR */
      nav {
        background: #0b3d91;
        padding: 18px 40px;
        display: flex;
        justify-content: space-between;
        align-items: center;
        flex-wrap: wrap;
      }
      nav .logo {
        color: #fff;
        font-size: 22px;
        font-weight: 700;
        letter-spacing: 0.5px;
      }
      nav ul {
        list-style: none;
        display: flex;
        gap: 10px;
      }
      nav ul li a {
        color: #dce6f7;
        text-decoration: none;
        padding: 8px 16px;
        border-radius: 6px;
        transition: 0.2s;
        font-weight: 500;
      }
      nav ul li a:hover {
        background: rgba(255,255,255,0.15);
        color: #fff;
      }
      nav ul li a.active {
        background: #ffb703;
        color: #0b3d91;
      }

      /* HERO SECTION */
      .hero {
        background: linear-gradient(135deg, #0b3d91, #1e5fd9);
        color: #fff;
        padding: 70px 40px;
        text-align: center;
      }
      .hero h1 {
        font-size: 36px;
        margin-bottom: 12px;
      }
      .hero p {
        font-size: 17px;
        color: #dce6f7;
        max-width: 600px;
        margin: 0 auto;
      }

      /* CONTENT */
      main {
        max-width: 900px;
        margin: -30px auto 60px auto;
        background: #fff;
        border-radius: 12px;
        box-shadow: 0 8px 24px rgba(0,0,0,0.08);
        padding: 40px;
      }
      main h2 {
        color: #0b3d91;
        margin-bottom: 16px;
        border-bottom: 3px solid #ffb703;
        display: inline-block;
        padding-bottom: 6px;
      }
      main p {
        margin-top: 14px;
        color: #444;
      }

      .card-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
        gap: 20px;
        margin-top: 24px;
      }
      .card {
        background: #f9fafc;
        border: 1px solid #e3e7ee;
        border-radius: 10px;
        padding: 20px;
        text-align: center;
      }
      .card h3 {
        color: #0b3d91;
        margin-bottom: 8px;
      }

      .contact-item {
        display: flex;
        align-items: center;
        gap: 12px;
        margin-top: 16px;
        padding: 14px 18px;
        background: #f9fafc;
        border-radius: 8px;
        border: 1px solid #e3e7ee;
      }
      .contact-item span.icon {
        font-size: 20px;
      }

      /* FOOTER */
      footer {
        text-align: center;
        padding: 20px;
        color: #888;
        font-size: 14px;
      }

      /* 404 */
      .not-found {
        text-align: center;
        padding: 60px 20px;
      }
      .not-found h1 {
        font-size: 64px;
        color: #0b3d91;
      }
    </style>
  </head>
  <body>

    <nav>
      <div class="logo">🎓 Kampus Digital</div>
      <ul>
        <li><a href="/" class="${activePage === 'home' ? 'active' : ''}">Beranda</a></li>
        <li><a href="/profil" class="${activePage === 'profil' ? 'active' : ''}">Profil</a></li>
        <li><a href="/kontak" class="${activePage === 'kontak' ? 'active' : ''}">Kontak</a></li>
      </ul>
    </nav>

    ${content}

    <footer>
      &copy; 2026 Kampus Digital &mdash; Dibuat dengan Node.js (http module)
    </footer>

  </body>
  </html>
  `;
}

// ===============================
// SERVER & ROUTING
// ===============================
const server = http.createServer((req, res) => {
  const url = req.url;
  res.setHeader('Content-Type', 'text/html; charset=utf-8');

  if (url === '/') {
    res.writeHead(200);
    res.end(layout('Beranda', 'home', `
      <section class="hero">
        <h1>Selamat Datang di Kampus Digital</h1>
        <p>Membentuk generasi unggul melalui pendidikan berkualitas dan teknologi masa kini.</p>
      </section>
      <main>
        <h2>Tentang Kami</h2>
        <p>Kampus Digital adalah institusi pendidikan yang berkomitmen mencetak lulusan siap kerja di bidang teknologi informasi.</p>
        <div class="card-grid">
          <div class="card">
            <h3>📚 Akademik</h3>
            <p>Kurikulum terkini sesuai kebutuhan industri.</p>
          </div>
          <div class="card">
            <h3>💻 Praktik Langsung</h3>
            <p>Praktikum berbasis proyek nyata setiap semester.</p>
          </div>
          <div class="card">
            <h3>🤝 Kemitraan Industri</h3>
            <p>Kerja sama dengan berbagai perusahaan teknologi.</p>
          </div>
        </div>
      </main>
    `));

  } else if (url === '/profil') {
    res.writeHead(200);
    res.end(layout('Profil Kampus', 'profil', `
      <section class="hero">
        <h1>Profil Kampus</h1>
        <p>Mengenal lebih dekat visi, misi, dan sejarah kampus kami.</p>
      </section>
      <main>
        <h2>Visi & Misi</h2>
        <p><strong>Visi:</strong> Menjadi kampus unggulan berbasis teknologi di tingkat nasional pada tahun 2030.</p>
        <p><strong>Misi:</strong> Menyelenggarakan pendidikan berkualitas, penelitian inovatif, dan pengabdian masyarakat yang berdampak.</p>
        <div class="card-grid">
          <div class="card">
            <h3>Berdiri Sejak</h3>
            <p>1990</p>
          </div>
          <div class="card">
            <h3>Program Studi</h3>
            <p>5 Program Studi Aktif</p>
          </div>
          <div class="card">
            <h3>Mahasiswa Aktif</h3>
            <p>±3.400 Mahasiswa</p>
          </div>
        </div>
      </main>
    `));

  } else if (url === '/kontak') {
    res.writeHead(200);
    res.end(layout('Kontak Kami', 'kontak', `
      <section class="hero">
        <h1>Hubungi Kami</h1>
        <p>Ada pertanyaan? Silakan hubungi kami melalui informasi berikut.</p>
      </section>
      <main>
        <h2>Informasi Kontak</h2>
        <div class="contact-item">
          <span class="icon">📍</span>
          <p>Jl. Raya Serang No.Km 10, Bitung, Tangerang, Indonesia</p>
        </div>
        <div class="contact-item">
          <span class="icon">📧</span>
          <p>info@unipem.ac.id</p>
        </div>
        <div class="contact-item">
          <span class="icon">📞</span>
          <p>(+62) 8811-0054-52</p>
        </div>
        <div class="contact-item">
          <span class="icon">🕒</span>
          <p>Senin - Jumat, 08.00 - 16.00 WIB</p>
        </div>
      </main>
    `));

  } else {
    res.writeHead(404);
    res.end(layout('404 Not Found', '', `
      <main class="not-found">
        <h1>404</h1>
        <h2>Halaman Tidak Ditemukan</h2>
        <p>Maaf, alamat "${url}" tidak tersedia di server ini.</p>
        <p><a href="/">← Kembali ke Beranda</a></p>
      </main>
    `));
  }
});

server.listen(PORT, () => {
  console.log(`Server berjalan di http://localhost:${PORT}`);
});
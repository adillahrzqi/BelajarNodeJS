/**
 * biodata.js
 * ---------------------------------------------------
 * Latihan Praktikum BAB 19 - Soal 1
 * Menampilkan biodata mahasiswa di terminal menggunakan Node.js murni
 * (tanpa framework/library tambahan).
 *
 * Cara menjalankan:
 *   node biodata.js
 * ---------------------------------------------------
 */

// 1. Data biodata mahasiswa disimpan dalam sebuah object
const mahasiswa = {
  nama: "Adillah Rizqi Nuramalia Balqis",
  nim: "2025806028",
  kelas: "TI-Pagi",
  jurusan: "Teknologi Informasi",
  fakultas: "Fakultas Ilmu Komputer",
  angkatan: 2025,
  hobi: ["Coding", "Membaca", "Musik"],
  motto: "Konsisten lebih penting daripada sempurna.",
};

// 2. Fungsi bantu untuk membuat garis pembatas otomatis
function buatGaris(panjang, karakter = "=") {
  return karakter.repeat(panjang);
}

// 3. Fungsi bantu untuk merapikan tampilan "label: isi"
function baris(label, isi) {
  const labelRapi = label.padEnd(12, " ");
  return ` ${labelRapi}: ${isi}`;
}

// 4. Fungsi utama untuk menampilkan biodata ke terminal
function tampilkanBiodata(data) {
  const lebar = 50;

  console.log("\n" + buatGaris(lebar));
  console.log(" BIODATA MAHASISWA".padEnd(lebar));
  console.log(buatGaris(lebar));
  console.log(baris("Nama", data.nama));
  console.log(baris("NIM", data.nim));
  console.log(baris("Kelas", data.kelas));
  console.log(baris("Jurusan", data.jurusan));
  console.log(baris("Fakultas", data.fakultas));
  console.log(baris("Angkatan", data.angkatan));
  console.log(baris("Hobi", data.hobi.join(", ")));
  console.log(buatGaris(lebar, "-"));
  console.log(` "${data.motto}"`);
  console.log(buatGaris(lebar) + "\n");
}

// 5. Menjalankan fungsi
tampilkanBiodata(mahasiswa);

// 6. Sedikit info tambahan memanfaatkan objek global Node.js (process)
console.log(`Dijalankan dengan Node.js versi: ${process.version}`);
console.log(`Waktu eksekusi: ${new Date().toLocaleString("id-ID")}\n`);
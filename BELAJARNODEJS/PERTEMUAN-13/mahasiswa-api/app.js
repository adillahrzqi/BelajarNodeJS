const express = require("express");

const app = express();

const PORT = 3000;

app.use(express.json());

app.use(express.static("public"));

let mahasiswa = [
  {
    id: 1,
    nama: "Salsabila Suci Ramadhani",
    nim: "2025806048",
    prodi: "Teknologi Informasi"
  },

  { 
    id: 2,
    nama: "Aprillia Nur Hasni",
    nim: "2025806071",
    prodi: "Teknologi Informasi"
  },

  {
    id: 3,
    nama: "Adillah Rizqi Nuramalia  Balqis",
    nim: "2025806028",
    prodi: "Teknologi Informasi"
  }
];

// ======================
// READ ALL
// ======================

app.get("/api/mahasiswa", (req, res) => {
  res.json(mahasiswa);
});

// ======================
// READ BY ID
// ======================

app.get("/api/mahasiswa/:id", (req, res) => {
  const id = parseInt(req.params.id);

  const data = mahasiswa.find(m=>m.id===id);

  if (data) {
    res.json(data);
  } else {
    res.status(404).json({
      message: "Data tidak ditemukan",
    });
  }
});

// ======================
// CREATE
// ======================

app.post("/api/mahasiswa", (req, res) => {
  const data = {
    id: Date.now(),
    nama: req.body.nama,
    nim: req.body.nim,
    prodi: req.body.prodi,
  };

  mahasiswa.push(data);

  res.status(201).json(data);
});

// ======================
// UPDATE
// ======================

app.put("/api/mahasiswa/:id", (req, res) => {
  const id = parseInt(req.params.id);

  const index = mahasiswa.findIndex(m=>m.id===id);

  if (index==-1) {
    return res.status(404).json({
      message: "Data tidak ditemukan",
    });
  }

  mahasiswa[index] = {
    id:id,

    nama: req.body.nama,
    nim: req.body.nim,
    prodi: req.body.prodi
  };

  res.json(mahasiswa[index]);
});

// ======================
// DELETE
// ======================

app.delete("/api/mahasiswa/:id", (req, res) => {
  const id = parseInt(req.params.id);

  mahasiswa = mahasiswa.filter(m=>m.id!==id);

  res.json({
    message: "Data berhasil dihapus",
  });
});

app.listen(PORT, () => {
  console.log("Server berjalan di http://localhost:3000");
});
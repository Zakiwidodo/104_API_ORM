const express = require('express');
const sequelize = require('./db');
const Komik = require('./models/komik');

const app = express();
app.use(express.json());

// 1. TAMPILKAN SEMUA KOMIK (Read All)
app.get('/komik', async (req, res) => {
  try {
    const komik = await Komik.findAll();
    res.json(komik);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 2. TAMBAH KOMIK BARU (Create)
app.post('/komik', async (req, res) => {
  try {
    const komikBaru = await Komik.create(req.body);
    res.status(201).json(komikBaru);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// 3. EDIT KOMIK (Update)
app.put('/komik/:id', async (req, res) => {
  try {
    await Komik.update(req.body, { where: { id: req.params.id } });
    res.json({ message: "Data komik berhasil diperbarui" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 4. HAPUS KOMIK (Delete)
app.delete('/komik/:id', async (req, res) => {
  try {
    await Komik.destroy({ where: { id: req.params.id } });
    res.json({ message: "Komik berhasil dihapus" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Sync database dan jalankan server
sequelize.sync()
  .then(() => {
    console.log('Database synced & connected!');
    app.listen(3000, () => console.log('Server running on http://localhost:3000'));
  })
  .catch(err => console.error('Database connection error:', err));
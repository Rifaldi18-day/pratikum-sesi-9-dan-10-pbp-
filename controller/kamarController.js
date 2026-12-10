const db = require('../config/db');

// 1. GET Semua Kamar (Menampilkan data kamar + nama tipe & harganya)
const getAllKamar = (req, res) => {
  const sql = `
    SELECT kamar.id_kamar, kamar.nomor_kamar, tipe_kamar.nama_tipe, tipe_kamar.harga_bulanan, kamar.status 
    FROM kamar 
    JOIN tipe_kamar ON kamar.id_tipe = tipe_kamar.id_tipe
  `;
  db.query(sql, (error, results) => {
    if (error) {
      console.error('Error fetching kamar:', error);
      return res.status(500).json({ message: 'Internal Server Error' });
    }
    res.json(results);
  });
};

// 2. GET Detail Kamar berdasarkan ID
const getKamarById = (req, res) => {
  const idKamar = req.params.id;
  db.query('SELECT * FROM kamar WHERE id_kamar = ?', [idKamar], (error, results) => {
    if (error) {
      console.error('Error fetching kamar:', error);
      return res.status(500).json({ message: 'Internal Server Error' });
    }
    if (results.length === 0) {
      return res.status(404).json({ message: 'Kamar tidak ditemukan' });
    }
    res.json(results[0]);
  });
};

// 3. POST Tambah Kamar Baru
const createKamar = (req, res) => {
  const { nomor_kamar, id_tipe, status } = req.body;
  const sql = 'INSERT INTO kamar (nomor_kamar, id_tipe, status) VALUES (?, ?, ?)';
  db.query(sql, [nomor_kamar, id_tipe, status || 'tersedia'], (error, results) => {
    if (error) {
      console.error('Error adding kamar:', error);
      return res.status(500).json({ message: 'Gagal menambahkan kamar', error: error.message });
    }
    res.status(201).json({ message: 'Kamar berhasil ditambahkan!', id_kamar: results.insertId });
  });
};

// 4. PUT Update Data Kamar
const updateKamar = (req, res) => {
  const idKamar = req.params.id;
  const { nomor_kamar, id_tipe, status } = req.body;
  const sql = 'UPDATE kamar SET nomor_kamar = ?, id_tipe = ?, status = ? WHERE id_kamar = ?';
  db.query(sql, [nomor_kamar, id_tipe, status, idKamar], (error, results) => {
    if (error) {
      console.error('Error updating kamar:', error);
      return res.status(500).json({ message: 'Internal Server Error' });
    }
    if (results.affectedRows === 0) {
      return res.status(404).json({ message: 'Kamar tidak ditemukan' });
    }
    res.json({ message: 'Data kamar berhasil diupdate!' });
  });
};

// 5. DELETE Hapus Kamar
const deleteKamar = (req, res) => {
  const idKamar = req.params.id;
  db.query('DELETE FROM kamar WHERE id_kamar = ?', [idKamar], (error, results) => {
    if (error) {
      console.error('Error deleting kamar:', error);
      return res.status(500).json({ message: 'Internal Server Error' });
    }
    if (results.affectedRows === 0) {
      return res.status(404).json({ message: 'Kamar tidak ditemukan' });
    }
    res.json({ message: 'Data kamar berhasil dihapus!' });
  });
};

module.exports = {
  getAllKamar,
  getKamarById,
  createKamar,
  updateKamar,
  deleteKamar
};
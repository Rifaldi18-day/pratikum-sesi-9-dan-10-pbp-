const db = require('../config/db');

// 1. GET Semua Users
const getAllUsers = (req, res) => {
  db.query('SELECT id_user, nama_lengkap, email, no_hp, role FROM users', (error, results) => {
    if (error) {
      console.error('Error fetching users:', error);
      return res.status(500).json({ message: 'Internal Server Error' });
    }
    res.json(results);
  });
};

// 2. GET User berdasarkan ID
const getUserById = (req, res) => {
  const idUser = req.params.id;
  db.query('SELECT id_user, nama_lengkap, email, no_hp, role FROM users WHERE id_user = ?', [idUser], (error, results) => {
    if (error) {
      console.error('Error fetching user:', error);
      return res.status(500).json({ message: 'Internal Server Error' });
    }
    if (results.length === 0) {
      return res.status(404).json({ message: 'User tidak ditemukan' });
    }
    res.json(results[0]);
  });
};

// 3. POST Tambah User Baru
const createUser = (req, res) => {
  const { nama_lengkap, email, no_hp, password, role } = req.body;
  const sql = 'INSERT INTO users (nama_lengkap, email, no_hp, password, role) VALUES (?, ?, ?, ?, ?)';
  db.query(sql, [nama_lengkap, email, no_hp, password, role || 'penyewa'], (error, results) => {
    if (error) {
      console.error('Error adding user:', error);
      return res.status(500).json({ message: 'Gagal menambahkan user', error: error.message });
    }
    res.status(201).json({ message: 'User berhasil ditambahkan!', id_user: results.insertId });
  });
};

// 4. PUT Update Data User
const updateUser = (req, res) => {
  const idUser = req.params.id;
  const { nama_lengkap, email, no_hp, role } = req.body;
  const sql = 'UPDATE users SET nama_lengkap = ?, email = ?, no_hp = ?, role = ? WHERE id_user = ?';
  db.query(sql, [nama_lengkap, email, no_hp, role, idUser], (error, results) => {
    if (error) {
      console.error('Error updating user:', error);
      return res.status(500).json({ message: 'Internal Server Error' });
    }
    if (results.affectedRows === 0) {
      return res.status(404).json({ message: 'User tidak ditemukan' });
    }
    res.json({ message: 'Data user berhasil diupdate!' });
  });
};

// 5. DELETE Hapus User
const deleteUser = (req, res) => {
  const idUser = req.params.id;
  db.query('DELETE FROM users WHERE id_user = ?', [idUser], (error, results) => {
    if (error) {
      console.error('Error deleting user:', error);
      return res.status(500).json({ message: 'Internal Server Error' });
    }
    if (results.affectedRows === 0) {
      return res.status(404).json({ message: 'User tidak ditemukan' });
    }
    res.json({ message: 'User berhasil dihapus!' });
  });
};

module.exports = {
  getAllUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser
};
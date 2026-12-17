module.exports = (req, res, next) => {
  const { nomor_kamar, id_tipe } = req.body;

  if (!nomor_kamar || !id_tipe) {
    return res.status(400).json({
      message: "Nomor kamar dan id_tipe wajib diisi"
    });
  }

  next();
};
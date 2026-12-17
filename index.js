const express = require('express');
const kamarRouter = require('./router/kamarRouter');
const userRouter = require('./router/userRouter');

const app = express();
const PORT = 3000;

app.use(express.json());

// Endpoint Utama
app.get('/', (req, res) => {
  res.json({
    project: 'REST API Kostan Sekar',
    kelompok: 'Kelompok 1',
    endpoints: ['/kamar', '/users']
  });
});

// Daftarkan Router
app.use('/kamar', kamarRouter);
app.use('/users', userRouter);

app.listen(PORT, () => {
  console.log(`Server Kostan Sekar berjalan di http://localhost:${PORT}`);
});
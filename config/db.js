const mysql = require('mysql2');

const connection = mysql.createConnection({
  host: 'localhost',
  port: 3307, // Port khusus MySQL XAMPP di laptopmu
  user: 'root',
  password: '',
  database: 'db_kostan_sekar'
});

connection.connect((err) => {
  if (err) {
    console.error('Error connecting to MySQL database:', err.message);
  } else {
    console.log('Connected to MySQL database: db_kostan_sekar (Port 3307)');
  }
});

module.exports = connection;
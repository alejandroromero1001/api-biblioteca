const mysql = require('mysql2');

// Crear la conexión con la base de datos
const pool = mysql.createPool({
  host: 'localhost',
  user: 'root',      // Tu usuario de MySQL
  password: 'Ucem2026*',      // Coloca aquí tu contraseña de MySQL (si no le pusiste clave, déjalo vacío '')
  database: 'biblioteca_db',
  port: 3306,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

module.exports = pool.promise();
// db.js
const postgres = require('postgres');
require('dotenv').config();

const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
  throw new Error('DATABASE_URL no está definida en el archivo .env');
}

const sql = postgres(connectionString, {
  // Opciones recomendadas para Supabase (Transaction Mode - Puerto 6543)
  ssl: 'require',
  max: 10, // Máximo de conexiones
  idle_timeout: 20, // Cerrar conexiones inactivas (segundos)
  connect_timeout: 10,
});

module.exports = sql;

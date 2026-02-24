// index.js
require('dotenv').config();
const express = require('express');
const cors = require('cors');
const sql = require('./db'); // Importamos nuestra conexión directa

const app = express();

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.send('Backend con Postgres.js y Vercel funcionando 🚀');
});

app.post('/usuarios', async (req, res) => {
  const { nombre, email, telefono } = req.body;

  if (!nombre || !email) {
    return res.status(400).json({ error: 'Faltan datos obligatorios' });
  }

  try {
    // ESTA ES LA MAGIA DE POSTGRES.JS
    // Inserta y devuelve las columnas insertadas en una sola línea
    const result = await sql`
      INSERT INTO usuarios (nombre, email, telefono)
      VALUES (${nombre}, ${email}, ${telefono})
      RETURNING *
    `;

    // result es un array, tomamos el primer elemento
    const nuevoUsuario = result[0];

    res.status(201).json({ 
      message: 'Usuario creado exitosamente', 
      data: nuevoUsuario 
    });

  } catch (error) {
    console.error('Error SQL:', error);
    res.status(500).json({ error: 'Error al guardar en base de datos' });
  }
});

module.exports = app;

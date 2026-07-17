const express = require('express');
const app = express();

// Middleware
app.use(express.json());

// Importar rutas modulares
const librosRoutes = require('./src/routes/libros.routes');
const usuariosRoutes = require('./src/routes/usuarios.routes');

// Definir los prefijos de las rutas
app.use('/api/libros', librosRoutes);
app.use('/api/usuarios', usuariosRoutes);

// Ruta raíz de verificación
app.get('/', (req, res) => {
  res.json({
    ok: true,
    message: 'API de Biblioteca activa y modularizada'
  });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Servidor modular corriendo en http://localhost:${PORT}`);
});
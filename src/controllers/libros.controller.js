const db = require('../config/db');

// GET: Obtener todos los libros
const obtenerLibros = async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM libros');
    return res.status(200).json({
      status: 'success',
      code: 200,
      message: 'Lista de libros obtenida correctamente desde MySQL',
      data: rows
    });
  } catch (error) {
    return res.status(500).json({
      status: 'error',
      code: 500,
      message: 'Error al obtener libros',
      error: error.message
    });
  }
};

// POST: Crear un nuevo libro
const crearLibro = async (req, res) => {
  try {
    const { titulo, id_autor, id_categoria } = req.body;
    const [result] = await db.query(
      'INSERT INTO libros (titulo, id_autor, id_categoria, disponible) VALUES (?, ?, ?, true)',
      [titulo, id_autor, id_categoria]
    );

    return res.status(201).json({
      status: 'success',
      code: 201,
      message: 'Libro creado correctamente',
      data: { id: result.insertId, titulo, id_autor, id_categoria, disponible: true }
    });
  } catch (error) {
    return res.status(500).json({
      status: 'error',
      code: 500,
      message: 'Error al crear libro',
      error: error.message
    });
  }
};

// PUT: Actualizar un libro
const actualizarLibro = async (req, res) => {
  try {
    const { id } = req.params;
    const { titulo, id_autor, id_categoria, disponible } = req.body;

    const [result] = await db.query(
      'UPDATE libros SET titulo = ?, id_autor = ?, id_categoria = ?, disponible = ? WHERE id = ?',
      [titulo, id_autor, id_categoria, disponible, id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ status: 'error', code: 404, message: 'Libro no encontrado' });
    }

    return res.status(200).json({
      status: 'success',
      code: 200,
      message: 'Libro actualizado correctamente'
    });
  } catch (error) {
    return res.status(500).json({ status: 'error', code: 500, message: 'Error al actualizar libro', error: error.message });
  }
};

// DELETE: Eliminar un libro
const eliminarLibro = async (req, res) => {
  try {
    const { id } = req.params;
    const [result] = await db.query('DELETE FROM libros WHERE id = ?', [id]);

    if (result.affectedRows === 0) {
      return res.status(404).json({ status: 'error', code: 404, message: 'Libro no encontrado' });
    }

    return res.status(200).json({
      status: 'success',
      code: 200,
      message: 'Libro eliminado correctamente'
    });
  } catch (error) {
    return res.status(500).json({ status: 'error', code: 500, message: 'Error al eliminar libro', error: error.message });
  }
};

module.exports = {
  obtenerLibros,
  crearLibro,
  actualizarLibro,
  eliminarLibro
};
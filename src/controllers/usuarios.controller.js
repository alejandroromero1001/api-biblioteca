const db = require('../config/db');

// GET: Obtener todos los usuarios
const obtenerUsuarios = async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM usuarios');
    return res.status(200).json({
      status: 'success',
      code: 200,
      message: 'Lista de usuarios obtenida correctamente desde MySQL',
      data: rows
    });
  } catch (error) {
    return res.status(500).json({ status: 'error', code: 500, message: 'Error al obtener usuarios', error: error.message });
  }
};

// POST: Crear un nuevo usuario
const crearUsuario = async (req, res) => {
  try {
    const { nombre, email, telefono } = req.body;
    const [result] = await db.query(
      'INSERT INTO usuarios (nombre, email, telefono) VALUES (?, ?, ?)',
      [nombre, email, telefono]
    );

    return res.status(201).json({
      status: 'success',
      code: 201,
      message: 'Usuario creado correctamente',
      data: { id: result.insertId, nombre, email, telefono }
    });
  } catch (error) {
    return res.status(500).json({ status: 'error', code: 500, message: 'Error al crear usuario', error: error.message });
  }
};

// PUT: Actualizar usuario
const actualizarUsuario = async (req, res) => {
  try {
    const { id } = req.params;
    const { nombre, email, telefono } = req.body;

    const [result] = await db.query(
      'UPDATE usuarios SET nombre = ?, email = ?, telefono = ? WHERE id = ?',
      [nombre, email, telefono, id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ status: 'error', code: 404, message: 'Usuario no encontrado' });
    }

    return res.status(200).json({ status: 'success', code: 200, message: 'Usuario actualizado correctamente' });
  } catch (error) {
    return res.status(500).json({ status: 'error', code: 500, message: 'Error al actualizar usuario', error: error.message });
  }
};

// DELETE: Eliminar usuario
const eliminarUsuario = async (req, res) => {
  try {
    const { id } = req.params;
    const [result] = await db.query('DELETE FROM usuarios WHERE id = ?', [id]);

    if (result.affectedRows === 0) {
      return res.status(404).json({ status: 'error', code: 404, message: 'Usuario no encontrado' });
    }

    return res.status(200).json({ status: 'success', code: 200, message: 'Usuario eliminado correctamente' });
  } catch (error) {
    return res.status(500).json({ status: 'error', code: 500, message: 'Error al eliminar usuario', error: error.message });
  }
};

module.exports = {
  obtenerUsuarios,
  crearUsuario,
  actualizarUsuario,
  eliminarUsuario
};
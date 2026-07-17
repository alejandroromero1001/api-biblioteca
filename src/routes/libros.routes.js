const { Router } = require('express');
const router = Router();
const { obtenerLibros, crearLibro, actualizarLibro, eliminarLibro } = require('../controllers/libros.controller');

router.get('/', obtenerLibros);
router.post('/', crearLibro);
router.put('/:id', actualizarLibro);
router.delete('/:id', eliminarLibro);

module.exports = router;
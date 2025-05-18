const express = require('express');
const router = express.Router();
const personajeController = require('../controllers/personajeController');
const { verificarToken, permitirRoles } = require('../middlewares/auth');

router.get('/', verificarToken, permitirRoles('Admin'), personajeController.getAllPersonajes);
router.get('/:id', verificarToken, permitirRoles('Admin'), personajeController.getPersonajeById);

router.post('/', verificarToken, permitirRoles('Admin'), personajeController.crearPersonaje)
router.patch('/:id', verificarToken, permitirRoles('Admin'), personajeController.updatePersonajeById);

router.delete('/:id', verificarToken, permitirRoles('Admin'), personajeController.eliminarPersonajeById);

module.exports = router;
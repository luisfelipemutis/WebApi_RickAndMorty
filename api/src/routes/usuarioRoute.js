const express = require('express');
const router = express.Router();
const usuarioController = require('../controllers/usuarioController');
const { verificarToken, permitirRoles } = require('../middlewares/auth');

router.get('/', verificarToken, permitirRoles('Admin'), usuarioController.getAllUsuarios);
router.get('/:id', verificarToken, permitirRoles('Admin'), usuarioController.getUsuarioPorId);

router.post('/', verificarToken, permitirRoles('Admin'), usuarioController.crearUsuario)
router.patch('/:id', verificarToken, permitirRoles('Admin'), usuarioController.updateUsuarioById);

module.exports = router;
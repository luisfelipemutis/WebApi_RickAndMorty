const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');

router.post('/login', authController.login);
//router.get('/cerrarSesion', authController.login); // No es necesario porque al cerrar sesion el cliente debería eliminar el token y ya no enviarlo.

module.exports = router;
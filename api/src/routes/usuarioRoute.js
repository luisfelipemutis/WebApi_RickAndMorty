const express = require('express');
const router = express.Router();
const usuarioController = require('../controllers/usuarioController');

router.get('/', usuarioController.getAllUsuarios);
//router.get('/:id', characterController.getCharacterById);

module.exports = router;
const express = require('express');
const router = express.Router();
const personajeController = require('../controllers/personajeController');

router.get('/', personajeController.getAllPersonajes);
//router.get('/:id', characterController.getCharacterById);

module.exports = router;
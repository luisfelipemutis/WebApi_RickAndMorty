const express = require('express');
const router = express.Router();
const personajeFavController = require('../controllers/personajeFavoritoController');
const { verificarToken, permitirRoles } = require('../middlewares/auth');

router.get('/', verificarToken, permitirRoles('Aplicacion'), personajeFavController.getAllPersonajesFavoritos);
router.post('/', verificarToken, permitirRoles('Aplicacion'), personajeFavController.agregarFavorito);
router.delete('/', verificarToken, permitirRoles('Aplicacion'), personajeFavController.eliminarFavorito);

module.exports = router;
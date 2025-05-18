const personajeFavService = require('../services/personajeFavoritoService');

const getAllPersonajesFavoritos = async (req, res, next) => {
    try {
        const { idUsuario } = req.body;
        const personajesFav = await personajeFavService.getAllPersonajesFavoritos(idUsuario);
        res.json(personajesFav);
    } catch (error) {
        next(error);
    }
};

const agregarFavorito = async (req, res, next) => {
    try {
        const { idUsuario, idPersonaje } = req.body;
        const result = await personajeFavService.agregarFavorito(idUsuario, idPersonaje);
        res.status(result.success ? 200 : 400).json(result);
    } catch (error) {
        next(error);
    }
};

const eliminarFavorito = async (req, res, next) => {
    try {
        const { idUsuario, idPersonaje } = req.body;
        const result = await personajeFavService.eliminarFavorito(idUsuario, idPersonaje);
        res.status(result.success ? 200 : 404).json(result);
    } catch (error) {
        next(error);
    }
};

module.exports = { getAllPersonajesFavoritos, agregarFavorito, eliminarFavorito };
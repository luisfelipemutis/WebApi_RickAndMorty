const personajeService = require('../services/personajeService');

const getAllPersonajes = async (req, res, next) => {
    try {
        const personajes = await personajeService.getAllPersonajes();
        res.json(personajes);
    } catch (error) {
        next(error);
    }
};

const getPersonajeById = async (req, res, next) => {
    try {
        const { id } = req.params;
        const personaje = await personajeService.getPersonajeById(id);
        if (!personaje) {
            return res.status(404).json({ error: 'Personaje no encontrado' });
        }
        res.status(200).json(personaje);
    } catch (error) {
        next(error);
    }
};

module.exports = {
    getAllPersonajes,
    getPersonajeById
};
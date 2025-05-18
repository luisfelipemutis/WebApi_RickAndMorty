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

const crearPersonaje = async (req, res, next) => {
    try {
        const resultado = await personajeService.crearPersonaje(req.body);
        if (resultado.success) {
            res.status(201).json(resultado);
        } else {
            res.status(400).json(resultado);
        }
    } catch (error) {
        next(error);
    }
};

const updatePersonajeById = async (req, res, next) => {
    try {
        const { id } = req.params;
        const data = req.body;

        const result = await personajeService.updatePersonajeById(id, data);
        res.status(result.status).json(result);
    } catch (error) {
        next(error);
    }
};

const eliminarPersonajeById = async (req, res, next) => {
    try {
        const { id } = req.params;
        const result = await personajeService.eliminarPersonajeById(id);
        if (result.success) {
            res.status(200).json({ success: true, message: result.message });
        } else {
            res.status(404).json({ success: false, message: result.message });
        }
    } catch (error) {
        next(error);
    }
};

module.exports = {
    getAllPersonajes,
    getPersonajeById,
    crearPersonaje,
    updatePersonajeById,
    eliminarPersonajeById
};
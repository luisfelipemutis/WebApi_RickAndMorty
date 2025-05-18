const personajeModel = require('../models/personajeModel');

const getAllPersonajes = async () => {
    const personajes = await personajeModel.getAllPersonajes();
    return personajes;
};

const getPersonajeById = async (id) => {
    const personaje = await personajeModel.getPersonajeById(id);
    return personaje;
};

module.exports = { getAllPersonajes, getPersonajeById };
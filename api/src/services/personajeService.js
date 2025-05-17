const personajeModel = require('../models/personajeModel');

const getAllPersonajes = async () => {
    const personajes = await personajeModel.getAllPersonajes();
    return personajes;
};

module.exports = { getAllPersonajes };
const usuarioModel = require('../models/usuarioModel');

const getAllUsuarios = async () => {
    const personajes = await usuarioModel.getAllUsuarios();
    return personajes;
};

module.exports = { getAllUsuarios };
const usuarioService = require('../services/usuarioService')

const getAllUsuarios = async (req, res, next) => {
    try {
        const personajes = await usuarioService.getAllUsuarios();
        res.json(personajes);
    } catch (error) {
        next(error);
    }
};

module.exports = {
    getAllUsuarios
};
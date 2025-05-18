const usuarioService = require('../services/usuarioService')

const getAllUsuarios = async (req, res, next) => {
    try {
        const personajes = await usuarioService.getAllUsuarios();
        res.json(personajes);
    } catch (error) {
        next(error);
    }
};

const getUsuarioPorId = async (req, res, next) => {
    try {
        const { id } = req.params;
        const usuario = await usuarioService.getUsuarioPorId(id);
        if (!usuario) {
            return res.status(404).json({ error: 'Usuario no encontrado' });
        }
        res.status(200).json(usuario);
    } catch (error) {
        next(error);
    }
};

const updateUsuarioById = async (req, res, next) => {
    try {
        const { id } = req.params;
        const data = req.body;

        const result = await usuarioService.updateUsuarioById(id, data);
        res.status(result.status).json(result);
    } catch (error) {
        next(error);
    }
};

const crearUsuario = async (req, res, next) => {
    try {
        const resultado = await usuarioService.crearUsuario(req.body);
        if (resultado.success) {
            res.status(201).json(resultado);
        } else {
            res.status(400).json(resultado);
        }
    } catch (error) {
        next(error);
    }
};

module.exports = {
    getAllUsuarios,
    getUsuarioPorId,
    updateUsuarioById,
    crearUsuario
};
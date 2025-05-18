const usuarioModel = require('../models/usuarioModel');
const { comparePassword } = require('../utils/passwordUtils');
const jwt = require('jsonwebtoken');

const login = async (username, password) => {
    const usuario = await usuarioModel.getUsuarioByUserName(username);
    if (!usuario) {
        return { success: false, message: 'Usuario no encontrado' };
    }

    const passwordValido = await comparePassword(password, usuario.password);
    if (!passwordValido) {
        return { success: false, message: 'Contraseña incorrecta' };
    }

    const token = jwt.sign(
        { id: usuario.idusuario , rol: usuario.nombre_rol }, // Se guarda el id usuario y nombre rol en el toke JWT
        process.env.JWT_SECRET,
        { expiresIn: '1h' }
    );

    return { success: true, token };
};

module.exports = { login };
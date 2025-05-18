const usuarioModel = require('../models/usuarioModel');
const { correoIsValido, esNumerico, validarLongitud, isNullOrEmpty } = require('../utils/validaciones');
const { mapearUsuarioAUpdateDB } = require('../utils/mappers/usuarioMapper');
const { hashPassword } = require('../utils/passwordUtils');

const getAllUsuarios = async () => {
    const usuarios = await usuarioModel.getAllUsuarios();
    return usuarios;
};

const getUsuarioPorId = async (id) => {
    const usuario = await usuarioModel.getUsuarioPorId(id);
    return usuario;
};

const updateUsuarioById = async (id, data) => {
    const usuario = await usuarioModel.getUsuarioPorId(id);
    if (!usuario) {
        return { status: 404, message: "El usuario no existe" };
    }

    const errores = [];

    if (!isNullOrEmpty(data.nombre) && !validarLongitud(data.nombre, 5, 100)) {
        errores.push("El nombre debe tener entre 5 y 100 caracteres.");
    }

    if (!isNullOrEmpty(data.apellido) && !validarLongitud(data.apellido, 5, 100)) {
        errores.push("El apellido debe tener entre 5 y 100 caracteres.");
    }

    if (!isNullOrEmpty(data.correo) && !correoIsValido(data.correo)) {
        errores.push("El correo no tiene un formato válido.");
    }

    if (!isNullOrEmpty(data.telefono)) {
        if (!esNumerico(data.telefono)) {
            errores.push("El teléfono solo puede contener números.");
        } else if (!validarLongitud(data.telefono, 7, 12)) {
            errores.push("El teléfono debe tener entre 7 y 12 caracteres.");
        }
    }

    if (errores.length > 0) {
        return { status: 400, message: "Errores de validación", errores };
    }

    const dataBD = mapearUsuarioAUpdateDB(data);
    await usuarioModel.updateUsuarioById(id, dataBD);

    return {
        success: true,
        message: "Usuario actualizado correctamente",
        status: 200
    };
};

const crearUsuario = async (data) => {
    const { nombre, apellido, correo, telefono, password, username, rol } = data;

    if (isNullOrEmpty(username) || !validarLongitud(username, 5, 50)) {
        return { success: false, message: "Username inválido" };
    }

    const usuarioExistente = await usuarioModel.getUsuarioByUserName(username);
    if (usuarioExistente) {
        return { success: false, message: "El username ya está en uso" };
    }

    if (isNullOrEmpty(nombre) || !validarLongitud(nombre, 5, 100)) {
        return { success: false, message: "Nombre inválido" };
    }

    if (isNullOrEmpty(apellido) || !validarLongitud(apellido, 5, 100)) {
        return { success: false, message: "Apellido inválido" };
    }

    if (!correoIsValido(correo)) {
        return { success: false, message: "Correo inválido" };
    }

    if (!validarLongitud(telefono, 7, 12)) {
        return { success: false, message: "Teléfono inválido" };
    }

    if (isNullOrEmpty(rol)) {
        return { success: false, message: "El rol no puede ser vació" }
    }

    if (isNullOrEmpty(password) || !validarLongitud(password, 6, 50)) {
        return { success: false, message: "Contraseña inválida (mínimo 6 caracteres)" };
    }

    const passwordHash = await hashPassword(password);

    const result = await usuarioModel.crearUsuario({
        nombre_usu: nombre,
        apellido_usu: apellido,
        correo_usu: correo,
        telefono,
        username,
        password: passwordHash,
        rol
    });

    return { success: true, message: "Usuario creado exitosamente", usuarioId: result.insertId };
};

module.exports = { getAllUsuarios, getUsuarioPorId, updateUsuarioById, crearUsuario };
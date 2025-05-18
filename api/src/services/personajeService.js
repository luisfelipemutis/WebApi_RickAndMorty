const personajeModel = require('../models/personajeModel');
const { validarLongitud, isNullOrEmpty } = require('../utils/validaciones');
const { mapearPersonajeToUpdateDB } = require('../utils/mappers/personajeMapper');

const getAllPersonajes = async () => {
    const personajes = await personajeModel.getAllPersonajes();
    return personajes;
};

const getPersonajeById = async (id) => {
    const personaje = await personajeModel.getPersonajeById(id);
    return personaje;
};

const crearPersonaje = async (data) => {
    const { nombre, especie, url_imagen, estado, genero } = data;

    if (isNullOrEmpty(nombre) || !validarLongitud(nombre, 5, 100)) {
        return { success: false, message: "Nombre inválido" };
    }

    if (isNullOrEmpty(especie) || !validarLongitud(especie, 5, 100)) {
        return { success: false, message: "Especie personaje inválido" };
    }

    if (isNullOrEmpty(url_imagen) || !validarLongitud(url_imagen, 5, 100)) {
        return { success: false, message: "imagen invalida" };
    }

    if (isNullOrEmpty(estado)) {
        return { success: false, message: "El estado personaje no puede vació" };
    }

    if (isNullOrEmpty(genero)) {
        return { success: false, message: "genero personaje inválido" };
    }

    const result = await personajeModel.crearPersonaje({
        nombre_per: nombre,
        especie_per: especie,
        imagen_per: url_imagen,
        id_estado_personaje: estado,
        id_genero_personaje: genero
    });

    return { success: true, message: "Personaje creado exitosamente", personajeID: result.insertId };
};

const updatePersonajeById = async (id, data) => {
    const { nombre, especie, url_imagen, estado, genero } = data;

    const personaje = await personajeModel.getPersonajeById(id);
    if (!personaje) {
        return { status: 404, message: "El personaje no existe" };
    }

    const errores = [];

    if (!isNullOrEmpty(nombre) && !validarLongitud(nombre, 5, 100)) {
        errores.push("El nombre debe tener entre 5 y 100 caracteres.");
    }

    if (!isNullOrEmpty(especie) && !validarLongitud(especie, 5, 100)) {
        errores.push("La especie debe tener entre 5 y 100 caracteres.");
    }

    if (!isNullOrEmpty(url_imagen) && !validarLongitud(url_imagen, 5, 100)) {
        errores.push("La url_imagen debe tener entre 5 y 100 caracteres.");
    }

    if (errores.length > 0) {
        return { status: 400, message: "Errores de validación", errores };
    }

    const dataBD = mapearPersonajeToUpdateDB(data);
    await personajeModel.updatePersonajeById(id, dataBD);

    return {
        success: true,
        message: "Personaje actualizado correctamente",
        status: 200
    };
};

const eliminarPersonajeById = async (id) => {
    const personaje = await personajeModel.getPersonajeById(id);
    if (!personaje) {
        return { success: false, message: 'Personaje no encontrado' };
    }

    await personajeModel.deletePersonajeById(id);
    return { success: true, message: 'Personaje eliminado correctamente' };
};

module.exports = { getAllPersonajes, getPersonajeById, crearPersonaje, updatePersonajeById, eliminarPersonajeById };
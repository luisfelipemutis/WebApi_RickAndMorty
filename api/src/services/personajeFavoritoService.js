const personajeFavoritoModel = require('../models/personajeFavoritoModel');

const getAllPersonajesFavoritos = async (idUsuario) => {
    const personajesFav = await personajeFavoritoModel.getAllPersonajesFavoritos(idUsuario);
    return personajesFav;
};

const agregarFavorito = async (idUsuario, idPersonaje) => {
    const existe = await personajeFavoritoModel.existeFavorito(idUsuario, idPersonaje);
    if (existe) {
        return { success: false, message: 'El personaje ya está en favoritos del usuario' };
    }

    await personajeFavoritoModel.insertFavorito(idUsuario, idPersonaje);
    return { success: true, message: 'Personaje agregado a favoritos' };
};

const eliminarFavorito = async (idUsuario, idPersonaje) => {
    const existe = await personajeFavoritoModel.existeFavorito(idUsuario, idPersonaje);
    if (!existe) {
        return { success: false, message: 'No existe relación de favorito' };
    }

    await personajeFavoritoModel.deleteFavorito(idUsuario, idPersonaje);
    return { success: true, message: 'Personaje eliminado de favoritos' };
};

module.exports = { getAllPersonajesFavoritos, agregarFavorito, eliminarFavorito };
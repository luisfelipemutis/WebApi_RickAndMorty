const db = require('../config/db'); // conexión a MySQL (pool o cliente mysql2)

const getAllPersonajesFavoritos = async (id) => {
    const [rows] = await db.execute(
        'SELECT * FROM personaje_favorito WHERE id_usuario = ?',
        [id]
    );
    return rows[0];
};

const existeFavorito = async (idUsuario, idPersonaje) => {
    const [rows] = await db.query(
        'SELECT 1 FROM personaje_favorito WHERE id_usuario = ? AND id_personaje = ?',
        [idUsuario, idPersonaje]
    );
    return rows.length > 0;
};

const insertFavorito = async (idUsuario, idPersonaje) => {
    await db.query(
        'INSERT INTO personaje_favorito (id_usuario, id_personaje) VALUES (?, ?)',
        [idUsuario, idPersonaje]
    );
};

const deleteFavorito = async (idUsuario, idPersonaje) => {
    await db.query(
        'DELETE FROM personaje_favorito WHERE id_usuario = ? AND id_personaje = ?',
        [idUsuario, idPersonaje]
    );
};

module.exports = {
    getAllPersonajesFavoritos,
    existeFavorito,
    insertFavorito,
    deleteFavorito
};
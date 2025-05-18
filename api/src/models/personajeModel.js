const db = require('../config/db'); // conexión a MySQL (pool o cliente mysql2)

const getAllPersonajes = async () => {
    const [rows] = await db.query('SELECT * FROM personaje');
    return rows;
};

const getPersonajeById = async (id) => {
    const [rows] = await db.execute(
        'SELECT * FROM personaje WHERE id_per = ?',
        [id]
    );
    return rows[0];
};

const crearPersonaje = async ({ nombre_per, especie_per, imagen_per, id_estado_personaje, id_genero_personaje }) => {
    const query = `
        INSERT INTO personaje (nombre_per, especie_per, imagen_per, id_estado_personaje, id_genero_personaje)
        VALUES (?, ?, ?, ?, ?)
    `;
    const [result] = await db.query(query, [nombre_per, especie_per, imagen_per, id_estado_personaje, id_genero_personaje]);
    return result;
};

const updatePersonajeById = async (id, dataBD) => {
    const campos = Object.keys(dataBD);
    const valores = Object.values(dataBD);
    const setQuery = campos.map(campo => `${campo} = ?`).join(', ');
    const query = `UPDATE personaje SET ${setQuery} WHERE id_per = ?`;
    const [resultado] = await db.query(query, [...valores, id]);
    return resultado;
};

const deletePersonajeById = async (id) => {
    await db.query('DELETE FROM personaje WHERE id_per = ?', [id]);
};

module.exports = { getAllPersonajes, getPersonajeById, crearPersonaje, updatePersonajeById, deletePersonajeById };
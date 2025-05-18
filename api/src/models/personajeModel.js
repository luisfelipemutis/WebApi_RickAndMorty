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

module.exports = { getAllPersonajes, getPersonajeById };
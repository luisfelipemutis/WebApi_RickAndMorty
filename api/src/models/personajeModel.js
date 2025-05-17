const db = require('../config/db'); // conexión a MySQL (pool o cliente mysql2)

const getAllPersonajes = async () => {
    const [rows] = await db.query('SELECT * FROM personaje');
    return rows;
};

module.exports = { getAllPersonajes };
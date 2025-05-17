const db = require('../config/db'); // conexión a MySQL

const getAllUsuarios = async () => {
    const [rows] = await db.query('SELECT * FROM usuario');
    return rows;
};

module.exports = { getAllUsuarios };
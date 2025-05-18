const db = require('../config/db'); // conexión a MySQL

const getAllUsuarios = async () => {
    const [rows] = await db.query(`SELECT * FROM usuario`);
    return rows;
};

const getUsuarioPorId = async (id) => {
    const [rows] = await db.execute(
        'SELECT * FROM usuario WHERE idUsuario = ?',
        [id]
    );
    return rows[0];
};

const updateUsuarioById = async (id, dataBD) => {
    const campos = Object.keys(dataBD);
    const valores = Object.values(dataBD);
    const setQuery = campos.map(campo => `${campo} = ?`).join(', ');
    const query = `UPDATE usuario SET ${setQuery} WHERE idUsuario = ?`;
    const [resultado] = await db.query(query, [...valores, id]);
    return resultado;
};

const getUsuarioByUserName = async (username) => {
    const [rows] = await db.query('SELECT u.*, ru.nombre_rol FROM usuario u JOIN rol_usuario ru ON ru.id_rol_usuario = u.rol_usuario WHERE u.username = ?', [username]);
    return rows[0];
};

const crearUsuario = async ({ nombre_usu, apellido_usu, correo_usu, telefono, username, password, rol }) => {
    const query = `
        INSERT INTO usuario (nombre_usu, apellido_usu, correo_usu, telefono, username, password, rol_usuario)
        VALUES (?, ?, ?, ?, ?, ?, ?)
    `;
    const [result] = await db.query(query, [nombre_usu, apellido_usu, correo_usu, telefono, username, password, rol]);
    return result;
};

module.exports = { getAllUsuarios, getUsuarioPorId, updateUsuarioById, getUsuarioByUserName, crearUsuario };
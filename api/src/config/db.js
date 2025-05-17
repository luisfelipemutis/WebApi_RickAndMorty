const mysql = require('mysql2/promise'); // soporta promesas async/await

const db = mysql.createPool({
    host: 'localhost',
    user: 'root',
    password: 'root',
    database: 'db_rickandmorty'
});

module.exports = db;
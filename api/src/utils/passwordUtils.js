const bcrypt = require('bcrypt');

// Hashea una contraseña antes de guardarla en la base de datos
const hashPassword = async (plainPassword) => {
    const saltRounds = 10;
    const hash = await bcrypt.hash(plainPassword, saltRounds);
    return hash;
};

// Compara una contraseña ingresada con el hash guardado en la base de datos
const comparePassword = async (plainPassword, hashedPassword) => {
    return await bcrypt.compare(plainPassword, hashedPassword);
};

module.exports = {
    hashPassword,
    comparePassword
};
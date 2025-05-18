const jwt = require('jsonwebtoken');

const verificarToken = (req, res, next) => {
    const header = req.headers['authorization'];
    if (!header) return res.status(401).json({ message: 'Token requerido' });

    const token = header.split(' ')[1];

    jwt.verify(token, process.env.JWT_SECRET, (err, usuario) => {
        if (err) return res.status(403).json({ message: 'Token inválido' });

        req.usuario = usuario;
        next();
    });
};

const permitirRoles = (...rolesPermitidos) => {
    return (req, res, next) => {
        if (!rolesPermitidos.includes(req.usuario.rol)) {
            return res.status(403).json({ message: 'Acceso denegado: rol no autorizado' });
        }
        next();
    };
};

module.exports = {
    verificarToken,
    permitirRoles
};
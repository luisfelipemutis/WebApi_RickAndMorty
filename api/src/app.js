const express = require('express');
const logger = require('./middlewares/logger');
const errorHandler = require('./middlewares/errorHandler');
const app = express();
app.use(express.json());
app.use(logger); // Registrar todas las solicitudes


// end points
const personajeRoutes = require('./routes/personajeRoutes');
const usuarioRoutes = require('./routes/usuarioRoute');
const authRoutes = require('./routes/authRoute');
const personajeFavoritoRoutes = require('./routes/personajeFavoritoRoute');

// Rutas de end point para peticiones de personaje
app.use('/api/personaje', personajeRoutes);
// Rutas de end point para peticiones de usuario
app.use('/api/usuario', usuarioRoutes);
// Rutas para inicio/cierre de sesión.
app.use('/api/auth', authRoutes)
// Rutas para personajes favoritos
app.use('/api/personajeFavorito', personajeFavoritoRoutes)

app.use(errorHandler); // Middleware de errores, debe ir ubicado aquí porque si se coloca encima retorna un error de pagina no un error json.
module.exports = app;
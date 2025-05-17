const express = require('express');
// Middlewares personalizados
const logger = require('./middlewares/logger');
const errorHandler = require('./middlewares/errorHandler');
const app = express();

app.use(express.json());
app.use(logger); // Registrar todas las solicitudes


const personajeRoutes = require('./routes/personajeRoutes');

// rutas de end point para peticiones de personaje
app.use('/api/personajes', personajeRoutes);

app.use(errorHandler); // Middleware de errores, debe ir ubicado aquí porque si se coloca encima retorna un error de pagina no un error json.S
module.exports = app;
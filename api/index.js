require('dotenv').config(); // variables de entorno
const app = require('./src/app');

const PORT = process.env.PORT || 3001;

// Se inicia el servicio en el puerto 3001
app.listen(PORT, () => {
    console.log(`Servidor API corriendo en http://localhost:${PORT}`);
});
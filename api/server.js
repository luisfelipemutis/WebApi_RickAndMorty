const express = require('express'); // Permite correr el servidor para acceder desde la web.
const mysql = require('mysql2/promise'); // soporta promesas async/await
const cors = require('cors'); // Permite que el api sea consumida de diferentes dominios al servidor.


// constante app.
const app = express();
app.use(cors());
app.use(express.json()) // pasea el req.body a peticiones json.

// Puerto servidor
const PORT = 3000;

const pool = mysql.createPool({
  host: 'localhost',
  user: 'root',
  password: 'root',
  database: 'db_rickandmorty',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});


// endpoints
app.get('/status', async (req, res) => {
  res.status(200).json({
    message: 'Status: El api de favoritos de rick and morty se encuentra en ejecución...'
  });
});

app.get('/getIdsFavoritos', async (req, res) => {
  console.log("Consultando personajes favoritos...");
  try {
    const [ids] = await pool.query('SELECT id_personaje FROM favoritos')
    res.status(200).json(ids)
  } catch (error) {
    console.error(`/getIdsFavoritos Fallo: ${error}`)
    res.status(500).json({
      error: "Error al obtener favoritos"
    })
  }
})

app.post('/addFavorito', async (req, res) => {
  try {
    const { id_usuario, id_personaje } = req.body
    await pool.query(`INSERT INTO favoritos (id_usuario, id_personaje) VALUES (${id_usuario}, ${id_personaje})`)

    res.status(201).json({
      id_usuario: id_usuario,
      id_personaje: id_personaje
    })
  } catch (error) {
    console.error(`/addFavorito Fallo - ${error}`)

    if (error.code === 'ER_DUP_ENTRY') {
      return res.status(409).json({
        error: "Este personaje ya existe en favoritos"
      })
    }

    res.status(500).json({
      error: "Error al guardar personaje favorito"
    })
  }
})

app.delete('/deleteFavorito', async (req, res) => {
  try {
    const { id_personaje, id_usuario } = req.body
    await pool.query(`DELETE FROM favoritos WHERE id_personaje = ${id_personaje} and id_usuario = ${id_usuario}`)

    res.status(200).json({
      message: 'Personaje eliminado'
    })
  } catch (error) {
    console.error(`/deleteFavorito Fallo: ${error}`)
    res.status(500).json({
      error: "Error al eliminar personaje favorito"
    })
  }
})

// Se inicia el servicio en el puerto 3000.
app.listen(PORT, () => {
  console.log(`Servidor API corriendo en http://localhost:${PORT}`);
});
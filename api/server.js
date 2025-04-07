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

app.get('/getComentariosByIdPersonaje/:id_personaje', async (req, res) => {
  try {
    const { id_personaje } = req.params;

    // Versión segura con parámetros preparados
    const result = await pool.query(
      `SELECT c.id, c.id_personaje, c.id_usuario, c.comentario, c.fecha_creacion FROM comentarios c WHERE id_personaje = ${id_personaje}`,
    );

    // Respuesta limpia al cliente
    res.status(200).json(result[0]);
  } catch (error) {
    console.error(`/getComentariosByIdPersonaje Fallo: ${error}`);
    res.status(500).json({
      error: "Error al obtener comentarios por id personaje.."
    });
  }
});

app.put('/actualizarComentario/:id_comentario', async (req, res) => {
  try {
    const { id_comentario } = req.params;
    const { nuevo_comentario } = req.body;

    // Validación básica
    if (!nuevo_comentario || nuevo_comentario.trim() === '') {
      return res.status(400).json({ error: "El comentario no puede estar vacío." });
    }

    // Actualización en la base de datos (con parámetros preparados para evitar SQL injection)
    const result = await pool.query(
      `UPDATE comentarios SET comentario = ? WHERE id = ?`,
      [nuevo_comentario, id_comentario]
    );

    // Verificar si se actualizó correctamente
    if (result.affectedRows === 0) {
      return res.status(404).json({ error: "Comentario no encontrado." });
    }

    // Respuesta exitosa
    res.status(200).json({ mensaje: "Comentario actualizado correctamente." });

  } catch (error) {
    console.error(`/actualizarComentario Fallo: ${error}`);
    res.status(500).json({ error: "Error al actualizar el comentario." });
  }
});

app.delete('/deleteComentarioById', async (req, res) => {
  try {
    const { id_comentario } = req.body
    await pool.query(`DELETE FROM comentarios WHERE id = ${id_comentario}`)

    res.status(200).json({
      message: 'Comentario eliminado'
    })
  } catch (error) {
    console.error(`/deleteComentarioById Fallo: ${error}`)
    res.status(500).json({
      error: "Error al eliminar el comentario"
    })
  }
})

// Se inicia el servicio en el puerto 3000.
app.listen(PORT, () => {
  console.log(`Servidor API corriendo en http://localhost:${PORT}`);
});
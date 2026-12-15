require('dotenv').config();
const express = require('express'); // Permite correr el servidor para acceder desde la web.
const mysql = require('mysql2/promise'); // soporta promesas async/await
const cors = require('cors'); // Permite que el api sea consumida de diferentes dominios al servidor.
const jwt = require('jsonwebtoken');
const { hashPassword, comparePassword } = require('./src/utils/passwordUtils');

const JWT_SECRET = process.env.JWT_SECRET || 'rick-and-morty-development-secret-change-before-deploy';


// constante app.
const app = express();
app.use(cors());
app.use(express.json()) // pasea el req.body a peticiones json.

// Puerto servidor
const PORT = 3001;

const pool = mysql.createPool({
  host: 'localhost',
  user: 'root',
  password: 'root',
  database: 'db_rickandmorty',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

const crearToken = (usuario) => jwt.sign(
  { id: usuario.idusuario, username: usuario.username, rol: usuario.nombre_rol },
  JWT_SECRET,
  { expiresIn: '8h' }
);

const autenticarToken = (req, res, next) => {
  const [tipo, token] = (req.headers.authorization || '').split(' ');
  if (tipo !== 'Bearer' || !token) {
    return res.status(401).json({ error: 'Debes iniciar sesión para realizar esta acción.' });
  }

  try {
    req.usuarioActual = jwt.verify(token, JWT_SECRET);
    next();
  } catch {
    return res.status(401).json({ error: 'La sesión expiró o el token no es válido. Inicia sesión nuevamente.' });
  }
};

const construirDatosUsuario = (usuario) => ({
  id: usuario.idusuario,
  username: usuario.username,
  nombre: `${usuario.nombre_usu} ${usuario.apellido_usu}`.trim(),
  rol: usuario.nombre_rol
});

const validarPermisoComentario = async (idComentario, usuario, accion) => {
  const [comentarios] = await pool.execute(
    'SELECT id_usuario FROM comentarios WHERE id = ?',
    [idComentario]
  );
  if (!comentarios.length) return { encontrado: false, permitido: false };

  const comentarioPropio = Number(comentarios[0].id_usuario) === Number(usuario.id);
  const esAdminEliminando = usuario.rol === 'Admin' && accion === 'eliminar';
  const esUsuarioAplicacionPropietario = usuario.rol === 'Aplicacion' && comentarioPropio;
  return { encontrado: true, permitido: esAdminEliminando || esUsuarioAplicacionPropietario };
};

// endpoints
app.get('/status', async (req, res) => {
  res.status(200).json({
    message: 'Status: El api de favoritos de rick and morty se encuentra en ejecución...'
  });
});

app.post('/register', async (req, res) => {
  const nombre = typeof req.body.nombre === 'string' ? req.body.nombre.trim() : '';
  const apellido = typeof req.body.apellido === 'string' ? req.body.apellido.trim() : '';
  const correo = typeof req.body.correo === 'string' ? req.body.correo.trim().toLowerCase() : '';
  const telefono = typeof req.body.telefono === 'string' ? req.body.telefono.trim() : '';
  const username = typeof req.body.username === 'string' ? req.body.username.trim() : '';
  const password = typeof req.body.password === 'string' ? req.body.password : '';

  if (!nombre || nombre.length > 100 || !apellido || apellido.length > 100) {
    return res.status(400).json({ error: 'Nombre y apellido son obligatorios (máximo 100 caracteres).' });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo) || correo.length > 120) {
    return res.status(400).json({ error: 'Ingresa un correo válido.' });
  }
  if (!/^\d{7,15}$/.test(telefono)) {
    return res.status(400).json({ error: 'El teléfono debe contener entre 7 y 15 dígitos.' });
  }
  if (username.length < 3 || username.length > 120) {
    return res.status(400).json({ error: 'El usuario debe tener entre 3 y 120 caracteres.' });
  }
  if (username.toLowerCase() === 'admin') {
    return res.status(409).json({ error: 'Ese nombre de usuario está reservado.' });
  }
  if (password.length < 6 || password.length > 72) {
    return res.status(400).json({ error: 'La contraseña debe tener entre 6 y 72 caracteres.' });
  }

  try {
    const [existentes] = await pool.execute(
      'SELECT idusuario FROM usuario WHERE username = ? OR correo_usu = ? LIMIT 1',
      [username, correo]
    );
    if (existentes.length) {
      return res.status(409).json({ error: 'El nombre de usuario o el correo ya están registrados.' });
    }

    const [roles] = await pool.execute(
      'SELECT id_rol_usuario FROM rol_usuario WHERE nombre_rol = ? LIMIT 1',
      ['Aplicacion']
    );
    if (!roles.length) {
      return res.status(500).json({ error: 'No existe el rol Aplicacion. Ejecuta primero el script de carga inicial.' });
    }

    const passwordEncriptada = await hashPassword(password);
    const [resultado] = await pool.execute(
      `INSERT INTO usuario (nombre_usu, apellido_usu, correo_usu, telefono, username, password, rol_usuario)
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [nombre, apellido, correo, telefono, username, passwordEncriptada, roles[0].id_rol_usuario]
    );

    const usuario = {
      idusuario: resultado.insertId,
      nombre_usu: nombre,
      apellido_usu: apellido,
      username,
      nombre_rol: 'Aplicacion'
    };
    res.status(201).json({ token: crearToken(usuario), usuario: construirDatosUsuario(usuario) });
  } catch (error) {
    console.error(`/register Fallo: ${error}`);
    res.status(500).json({ error: 'No se pudo crear la cuenta.' });
  }
});

app.post('/login', async (req, res) => {
  const username = typeof req.body.username === 'string' ? req.body.username.trim() : '';
  const password = typeof req.body.password === 'string' ? req.body.password : '';
  if (!username || !password) {
    return res.status(400).json({ error: 'Ingresa el usuario y la contraseña.' });
  }

  try {
    const [usuarios] = await pool.execute(
      `SELECT u.*, r.nombre_rol FROM usuario u
       INNER JOIN rol_usuario r ON r.id_rol_usuario = u.rol_usuario
       WHERE u.username = ? LIMIT 1`,
      [username]
    );
    if (!usuarios.length || !(await comparePassword(password, usuarios[0].password))) {
      return res.status(401).json({ error: 'Usuario o contraseña incorrectos.' });
    }

    const usuario = usuarios[0];
    res.status(200).json({ token: crearToken(usuario), usuario: construirDatosUsuario(usuario) });
  } catch (error) {
    console.error(`/login Fallo: ${error}`);
    res.status(500).json({ error: 'No se pudo iniciar sesión.' });
  }
});

app.get('/getIdsFavoritos', async (req, res) => {
  console.log("Consultando personajes favoritos...");
  try {
    const [ids] = await pool.query('SELECT id_personaje FROM personaje_favorito')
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
    await pool.execute(
      'INSERT INTO personaje_favorito (id_usuario, id_personaje) VALUES (?, ?)',
      [id_usuario, id_personaje]
    )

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
    await pool.execute(
      'DELETE FROM personaje_favorito WHERE id_personaje = ? AND id_usuario = ?',
      [id_personaje, id_usuario]
    )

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

    const [comentarios] = await pool.execute(
      'SELECT c.id, c.id_personaje, c.id_usuario, u.username, c.comentario, c.fecha_creacion FROM comentarios c LEFT JOIN usuario u ON u.idusuario = c.id_usuario WHERE c.id_personaje = ?',
      [id_personaje]
    );

    res.status(200).json(comentarios);
  } catch (error) {
    console.error(`/getComentariosByIdPersonaje Fallo: ${error}`);
    res.status(500).json({
      error: "Error al obtener comentarios por id personaje.."
    });
  }
});

app.post('/addComentario', autenticarToken, async (req, res) => {
  const id_personaje = Number(req.body.id_personaje);
  const id_usuario = Number(req.usuarioActual.id);
  const comentario = typeof req.body.comentario === 'string' ? req.body.comentario.trim() : '';

  if (!Number.isInteger(id_personaje) || id_personaje < 1) {
    return res.status(400).json({ error: 'El ID del personaje no es válido.' });
  }
  if (!Number.isInteger(id_usuario) || id_usuario < 1) {
    return res.status(400).json({ error: 'El ID del usuario no es válido.' });
  }
  if (!comentario || comentario.length > 500) {
    return res.status(400).json({ error: 'El comentario debe tener entre 1 y 500 caracteres.' });
  }

  try {
    const [result] = await pool.execute(
      'INSERT INTO comentarios (id_personaje, id_usuario, comentario) VALUES (?, ?, ?)',
      [id_personaje, id_usuario, comentario]
    );

    res.status(201).json({
      id: result.insertId,
      id_personaje,
      id_usuario,
      comentario
    });
  } catch (error) {
    console.error(`/addComentario Fallo: ${error}`);
    res.status(500).json({ error: 'Error al guardar el comentario.' });
  }
});

app.put('/actualizarComentario/:id_comentario', autenticarToken, async (req, res) => {
  try {
    const { id_comentario } = req.params;
    const nuevo_comentario = typeof req.body.nuevo_comentario === 'string'
      ? req.body.nuevo_comentario.trim()
      : '';

    if (!nuevo_comentario || nuevo_comentario.length > 500) {
      return res.status(400).json({ error: 'El comentario debe tener entre 1 y 500 caracteres.' });
    }

    const permiso = await validarPermisoComentario(id_comentario, req.usuarioActual, 'editar');
    if (!permiso.encontrado) {
      return res.status(404).json({ error: 'Comentario no encontrado.' });
    }
    if (!permiso.permitido) {
      return res.status(403).json({ error: 'Solo puedes editar tus propios comentarios.' });
    }

    await pool.execute(
      'UPDATE comentarios SET comentario = ? WHERE id = ?',
      [nuevo_comentario, id_comentario]
    );

    res.status(200).json({ mensaje: 'Comentario actualizado correctamente.' });
  } catch (error) {
    console.error(`/actualizarComentario Fallo: ${error}`);
    res.status(500).json({ error: 'Error al actualizar el comentario.' });
  }
});

app.delete('/deleteComentarioById', autenticarToken, async (req, res) => {
  try {
    const { id_comentario } = req.body;
    const permiso = await validarPermisoComentario(id_comentario, req.usuarioActual, 'eliminar');
    if (!permiso.encontrado) {
      return res.status(404).json({ error: 'Comentario no encontrado.' });
    }
    if (!permiso.permitido) {
      return res.status(403).json({ error: 'Solo puedes eliminar tus propios comentarios.' });
    }

    await pool.execute('DELETE FROM comentarios WHERE id = ?', [id_comentario]);
    res.status(200).json({ message: 'Comentario eliminado.' });
  } catch (error) {
    console.error(`/deleteComentarioById Fallo: ${error}`);
    res.status(500).json({ error: 'Error al eliminar el comentario.' });
  }
});

// Se inicia el servicio en el puerto 3001.
app.listen(PORT, () => {
  console.log(`Servidor API corriendo en http://localhost:${PORT}`);
});
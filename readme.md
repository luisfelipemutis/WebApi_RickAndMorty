# Rick and Morty App

Aplicacion web con frontend en HTML, CSS y JavaScript que consume la API publica de Rick and Morty y una API local en Node.js + Express + MySQL para persistir favoritos y comentarios.

## Que tipo de proyecto es

Es un proyecto full stack dividido en dos partes:

- Frontend estatico en la raiz del repositorio.
- Backend/API en la carpeta `api`.

Adicionalmente, integra un tercer servicio externo:

- API publica de Rick and Morty para obtener personajes.

## Que hace el proyecto

La app permite:

- Listar personajes de Rick and Morty por paginas.
- Buscar personajes por nombre.
- Ver detalle de un personaje.
- Crear una cuenta con rol `Aplicacion` e iniciar/cerrar sesión.
- Agregar y eliminar personajes favoritos.
- Agregar comentarios y gestionar los propios; el administrador puede eliminar cualquiera.

## Como funciona (flujo general)

1. El frontend consulta personajes y detalle directamente desde:
	 - `https://rickandmortyapi.com/api/character`
2. Para autenticación, favoritos y comentarios, el frontend llama la API local en:
	 - `http://localhost:3001`
3. La API local guarda y consulta datos en MySQL (base `db_rickandmorty`).

## Estructura principal

- `index.html`: estructura de la interfaz.
- `main.js`: logica de UI, consumo de API publica y API local.
- `style.css`: estilos.
- `api/server.js`: API local simple usada actualmente por el frontend.
- `api/index.js` + `api/src/*`: API modular adicional (rutas, controladores, servicios y modelos).
- `api/src/db/init.sql`: esquema base de BD de la API modular.
- `api/src/db/cargaInicial.sql`: datos iniciales de la aplicación (roles, personajes, usuario administrador y ejemplos).

## Importante sobre el backend

En este repositorio existen dos entradas de backend:

- `api/server.js` (legacy/simple):
	- Expone endpoints como `/addFavorito`, `/getIdsFavoritos`, `/getComentariosByIdPersonaje/:id` y `/addComentario`.
	- Es la que consume el frontend actual (`main.js`).

- `api/index.js` (modular):
	- Expone endpoints bajo `/api/*` con JWT y roles.
	- No es la que consume el frontend actual sin ajustes adicionales.

Si quieres ejecutar la web tal como esta hoy, debes levantar `api/server.js`.

## Requisitos

- Node.js 18+ recomendado.
- MySQL 8+.
- npm.

## Configuracion local paso a paso

### 1) Configurar base de datos

1. Ejecutar `api/src/db/init.sql` para crear el esquema `db_rickAndMorty` y sus tablas.
2. Ejecutar una sola vez `api/src/db/cargaInicial.sql` para cargar los roles, los datos iniciales y el usuario administrador.
3. Ajustar las credenciales de MySQL en `api/server.js` (host, usuario, contraseña y base de datos).

`cargaInicial.sql` es el único script de datos iniciales; no lo ejecutes de nuevo sobre una base ya cargada porque incluye inserciones de ejemplo.

`api/server.js` usa las tablas `personaje_favorito`, `comentarios`, `usuario` y `rol_usuario` definidas en `init.sql`. El administrador inicial es `admin` con contraseña `1234`; la contraseña se guarda como hash bcrypt. Los registros nuevos siempre reciben el rol `Aplicacion`. Configura `JWT_SECRET` en `api/.env` antes de desplegar; el valor de desarrollo del código no debe usarse en producción.

### 2) Instalar dependencias del backend

Desde la carpeta `api`:

```bash
npm install
```

### 3) Levantar API local

Opcion recomendada para la web actual (usa endpoints legacy):

```bash
node server.js
```

Debe quedar disponible en:

- `http://localhost:3001/status`

### 4) Levantar frontend

Como es un frontend estatico, puedes abrir `index.html` directamente en el navegador.

Recomendado: usar un servidor estatico local (Live Server, http-server, etc.) para evitar problemas de CORS/rutas en algunos navegadores.

## Endpoints que usa el frontend actual

- `GET /status`
- `GET /getIdsFavoritos`
- `POST /addFavorito`
- `DELETE /deleteFavorito`
- `POST /register` (crea un usuario con rol `Aplicacion`)
- `POST /login` (devuelve token JWT y datos del usuario)
- `GET /getComentariosByIdPersonaje/:id_personaje`
- `POST /addComentario` (requiere token; el usuario se toma de la sesión)
- `PUT /actualizarComentario/:id_comentario` (requiere token; usuario `Aplicacion` solo edita el propio)
- `DELETE /deleteComentarioById` (requiere token; usuario `Aplicacion` elimina el propio y `Admin` cualquiera)

## Tecnologias

- Frontend: HTML, CSS, JavaScript, Bootstrap, SweetAlert2.
- Backend: Node.js, Express, MySQL (`mysql2`).

## Referencias

- Rick and Morty API: https://rickandmortyapi.com/documentation
- Bootstrap: https://getbootstrap.com/
- SweetAlert2: https://sweetalert2.github.io/
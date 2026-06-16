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
- Agregar y eliminar personajes favoritos.
- Ver, editar y eliminar comentarios asociados a un personaje.

## Como funciona (flujo general)

1. El frontend consulta personajes y detalle directamente desde:
	 - `https://rickandmortyapi.com/api/character`
2. Para favoritos y comentarios, el frontend llama la API local en:
	 - `http://localhost:3000`
3. La API local guarda y consulta datos en MySQL (base `db_rickandmorty`).

## Estructura principal

- `index.html`: estructura de la interfaz.
- `main.js`: logica de UI, consumo de API publica y API local.
- `style.css`: estilos.
- `api/server.js`: API local simple usada actualmente por el frontend.
- `api/index.js` + `api/src/*`: API modular (rutas, controladores, servicios, modelos) orientada a autenticacion y roles.
- `api/src/db/init.sql`: esquema base de BD de la API modular.
- `api/src/db/scriptTest.sql`: inserts y consultas de prueba.

## Importante sobre el backend

En este repositorio existen dos entradas de backend:

- `api/server.js` (legacy/simple):
	- Expone endpoints como `/addFavorito`, `/getIdsFavoritos`, `/getComentariosByIdPersonaje/:id`.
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

1. Crear la base de datos `db_rickandmorty` en MySQL.
2. Ajustar credenciales de MySQL segun tu entorno en:
	 - `api/server.js` (host, user, password, database).
3. Crear tablas necesarias para la API que usa el frontend (`server.js`):

```sql
USE db_rickandmorty;

CREATE TABLE IF NOT EXISTS favoritos (
	id_usuario INT NOT NULL,
	id_personaje INT NOT NULL,
	fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
	UNIQUE KEY uk_favorito (id_usuario, id_personaje)
);

CREATE TABLE IF NOT EXISTS comentarios (
	id INT NOT NULL AUTO_INCREMENT,
	id_personaje INT NOT NULL,
	id_usuario INT NOT NULL,
	comentario VARCHAR(500) NOT NULL,
	fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
	PRIMARY KEY (id)
);
```

Nota: `api/src/db/init.sql` crea tablas de la API modular (por ejemplo `personaje_favorito`), que no coincide 1:1 con los nombres usados en `api/server.js` (`favoritos`, `comentarios`).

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

- `http://localhost:3000/status`

### 4) Levantar frontend

Como es un frontend estatico, puedes abrir `index.html` directamente en el navegador.

Recomendado: usar un servidor estatico local (Live Server, http-server, etc.) para evitar problemas de CORS/rutas en algunos navegadores.

## Endpoints que usa el frontend actual

- `GET /status`
- `GET /getIdsFavoritos`
- `POST /addFavorito`
- `DELETE /deleteFavorito`
- `GET /getComentariosByIdPersonaje/:id_personaje`
- `PUT /actualizarComentario/:id_comentario`
- `DELETE /deleteComentarioById`

## Tecnologias

- Frontend: HTML, CSS, JavaScript, Bootstrap, SweetAlert2.
- Backend: Node.js, Express, MySQL (`mysql2`).

## Referencias

- Rick and Morty API: https://rickandmortyapi.com/documentation
- Bootstrap: https://getbootstrap.com/
- SweetAlert2: https://sweetalert2.github.io/
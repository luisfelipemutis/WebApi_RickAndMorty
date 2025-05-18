## 📌 Funciones disponibles en la API

### 👤 Usuario (requiere rol admin)
- `GET /api/usuarios`  
  Obtener todos los usuarios registrados.
  
- `GET /api/usuarios/:id`  
  Obtener un usuario específico por su ID.

- `PUT /api/usuarios/:id`  
  Actualizar los datos de un usuario específico.

- `POST /api/usuarios`  
  Crear un nuevo usuario (puede incluir el rol).

### 🔐 Login (no requiere rol)
- `POST /api/auth/login`  
  Inicia sesión con correo y contraseña. Retorna un token JWT si las credenciales son correctas.

### 🧙 Personaje (requiere rol admin)
- `GET /api/personajes`  
  Listar todos los personajes registrados.

- `GET /api/personajes/:id`  
  Obtener los detalles de un personaje por su ID.

- `POST /api/personajes`  
  Crear un nuevo personaje.

- `PUT /api/personajes/:id`  
  Actualizar los datos de un personaje.

- `DELETE /api/personajes/:id`  
  Eliminar un personaje por su ID.

### ⭐ Personajes favoritos (requiere autenticación, rol usuario)
- `GET /api/favoritos/:idUsuario`  
  Obtener todos los personajes favoritos del usuario.

- `POST /api/favoritos`  
  Agregar un personaje favorito (requiere `idUsuario` e `idPersonaje` en el cuerpo de la petición).

- `DELETE /api/favoritos`  
  Eliminar un personaje favorito según `idUsuario` e `idPersonaje` enviados en el cuerpo de la petición.

---

## 🧩 Middlewares en la API

### ¿Qué es un middleware en Express?

Un middleware en Express es una función que tiene acceso al objeto `request`, `response` y a la función `next`. Se ejecuta entre que se recibe una petición del cliente y antes de enviar una respuesta, lo que permite interceptar, modificar o manejar las solicitudes y respuestas.

(req, res, next) => {
  // lógica aquí
  next(); // pasa al siguiente middleware o ruta
}

---

## 🔐 Autenticación - Inicio de sesión

### Endpoint
POST /login

### Descripción
Permite iniciar sesión a un usuario registrado. Devuelve un token JWT si las credenciales son correctas.

### Cuerpo de la solicitud
{
  "correo": "usuario@ejemplo.com",
  "password": "clave123"
}

### Respuesta exitosa
{
  "token": "eyJhbGciOiJI..."
}

### Respuesta de error (401 - credenciales incorrectas)
{
  "message": "Credenciales inválidas"
}

### Autenticación en otros endpoints
Enviar el token JWT en el encabezado:
Authorization: Bearer <token>

### Roles
Algunos endpoints solo están permitidos para usuarios con rol `admin`. Se valida el campo `rol` que viene en el token.

---

## 🛠️ Estructura del proyecto

El proyecto está organizado en carpetas siguiendo buenas prácticas para una API REST con Express:

- **/routes**: Define las rutas disponibles en la API. Se conectan con los controladores.
- **/controllers**: Contienen la lógica que responde a las rutas. Procesan los datos y llaman a los servicios.
- **/services**: Realizan la lógica de negocio, validaciones y comunicación con los modelos.
- **/models**: Encapsulan el acceso a la base de datos. Cada modelo representa una tabla o entidad.
- **/middlewares**: Contiene funciones que se ejecutan antes de llegar a las rutas, como verificación de JWT o validación de roles.
- **/utils**: Funciones utilitarias, como cifrado de contraseñas, validaciones comunes, etc.
- **/config**: Configuración general como conexión a la base de datos o variables de entorno.

---

## 📦 Instalación de librerías necesarias

Ejecutar los siguientes comandos para instalar las dependencias necesarias:

npm install express
npm install jsonwebtoken bcryptjs
npm install dotenv

---

## ✅ Buenas prácticas aplicadas

- Uso de `dotenv` para variables sensibles como claves JWT.
- Encriptación de contraseñas con `bcrypt`.
- Validación de roles mediante middlewares.
- Separación clara por capas (rutas, lógica, servicios, acceso a datos).
- Uso de JWT para sesiones sin estado (stateless authentication).
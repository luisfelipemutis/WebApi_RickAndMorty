# Proyecto backend

# Inicialización del proyecto node
npm init -y

# Instalación de dependecias 
# express - mysql - cors
npm install express mysql2 cors

# Iniciar servidor
node server.js

# Correr el proyecto en modo dev - configurando el perfil.
npm run dev



## Funciones para usuario.

## Usuario
# Obtener usuarios
# Obtener usuario por id
# Actualizar usuario por id

# Inicio de sesion.
# Cerrar sesión



## Personaje
# Agregar personaje favorito.
# Eliminar personaje favorito.

# Agregar personaje
# Editar personaje (PATCH)
# Eliminar personaje





## Registro de usuario.
# Registro de usuario por rol.

## Sesión.
# Iniciar sesión
# Cerrar sesión



### Funciones para el usuario - Admin
# Crear personaje
# Eliminar personaje
# Editar perosonaje (PATCH)

### Funciones para el usuario - Aplicacion
# Agregar personaje favorito.
# Eliminar personaje favorito.



res.status(200).json(data);           // OK
res.status(201).json(newItem);        // Created
res.status(204).end();                // No Content
res.status(400).json({ error: 'Bad Request' });
res.status(404).json({ error: 'Not Found' });



npm install jsonwebtoken bcryptjs
npm install bcrypt




### Documentación....



# 🧩 Middlewares en la API

## ¿Qué es un middleware en Express?

Un middleware en Express es una función que tiene acceso al objeto `request`, `response` y a la función `next`. Se ejecuta entre que se recibe una petición del cliente y antes de enviar una respuesta, lo que permite interceptar, modificar o manejar las solicitudes y respuestas.

```js
(req, res, next) => {
  // lógica aquí
  next(); // pasa al siguiente middleware o ruta
}
```



## Autenticación - Inicio de sesión

### Endpoint
```
POST /login
```

### Descripción
Permite iniciar sesión a un usuario registrado. Devuelve un token JWT si las credenciales son correctas.

### Cuerpo de la solicitud
```json
{
  "correo": "usuario@ejemplo.com",
  "password": "clave123"
}
```

### Respuesta exitosa
```json
{
  "token": "eyJhbGciOiJI..."
}
```

### Respuesta de error (401 - credenciales incorrectas)
```json
{
  "message": "Credenciales inválidas"
}
```

### Autenticación en otros endpoints
Enviar el token JWT en el encabezado:
```
Authorization: Bearer <token>
```

### Roles
Algunos endpoints solo están permitidos para usuarios con rol `admin`. Se valida el campo `rol` que viene en el token.



### POST /usuarios

**Descripción:** Crea un nuevo usuario y guarda la contraseña de forma segura (hash).

**Body JSON requerido:**
```json
{
  "nombre": "Juan",
  "apellido": "Pérez",
  "correo": "juan@example.com",
  "telefono": "3001234567",
  "password": "miContraseñaSegura"
}
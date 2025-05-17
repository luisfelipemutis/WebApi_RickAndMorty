# Proyecto backend

# Inicialización del proyecto node
npm init -y

# Instalación de dependecias 
# express - mysql - cors
npm install express mysql2 cors

# Iniciar servidor
node server.js






🧩 Uso de Middlewares
¿Qué es un Middleware?
Un middleware en Node.js con Express es una función que intercepta las solicitudes HTTP antes de que lleguen al controlador. Permiten aplicar lógica reutilizable como autenticación, validación, logging o manejo de errores, de forma ordenada y modular.


📦 ¿Por qué se utilizan middlewares en este proyecto?
En este proyecto se utilizan dos middlewares principales:

Middleware	Archivo	Propósito
logger	
src/middlewares/logger.js	
Registrar cada solicitud entrante (método, ruta y fecha).

errorHandler	
src/middlewares/errorHandler.js	
Centralizar el manejo de errores y devolver una respuesta consistente.
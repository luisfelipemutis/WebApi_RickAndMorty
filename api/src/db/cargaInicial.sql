USE `db_rickandmorty`;

/*
Inserts genero
*/

INSERT INTO `genero_personaje` (`nombre_genero_per`) VALUES ('Masculino');
INSERT INTO `genero_personaje` (`nombre_genero_per`) VALUES ('Femenino');
INSERT INTO `genero_personaje` (`nombre_genero_per`) VALUES ('Alien');
INSERT INTO `genero_personaje` (`nombre_genero_per`) VALUES ('Desconocido');

/*
Inserts estado_personaje
*/

INSERT INTO `estado_personaje` (`nombre_estado_per`) VALUES ('Vivo');
INSERT INTO `estado_personaje` (`nombre_estado_per`) VALUES ('Muerto');
INSERT INTO `estado_personaje` (`nombre_estado_per`) VALUES ('Desconocido');

/*
inserts personajes
*/

INSERT INTO `personaje` (`nombre_per`, `especie_per`, `imagen_per`, `id_estado_personaje`, `id_genero_personaje`) 
	VALUES ('Rick Sanchez', 'Humano', 'https://rickandmortyapi.com/api/character/avatar/1.jpeg', 1, 1);
INSERT INTO `personaje` (`nombre_per`, `especie_per`, `imagen_per`, `id_estado_personaje`, `id_genero_personaje`) 
	VALUES ('Morty Smith', 'Humano', 'https://rickandmortyapi.com/api/character/avatar/2.jpeg', 1, 1);
INSERT INTO `personaje` (`nombre_per`, `especie_per`, `imagen_per`, `id_estado_personaje`, `id_genero_personaje`) 
	VALUES ('Numbericon', 'Alien', 'https://rickandmortyapi.com/api/character/avatar/253.jpeg', 3, 3);
INSERT INTO `personaje` (`nombre_per`, `especie_per`, `imagen_per`, `id_estado_personaje`, `id_genero_personaje`) 
	VALUES ('Greebybobe', 'Alien', 'https://rickandmortyapi.com/api/character/avatar/395.jpeg', 1, 4);
INSERT INTO `personaje` (`nombre_per`, `especie_per`, `imagen_per`, `id_estado_personaje`, `id_genero_personaje`) 
	VALUES ('Snuffles (Snowball)', 'Animal', 'https://rickandmortyapi.com/api/character/avatar/329.jpeg', 1, 1);

/*
inserts tipo_usuario
*/

INSERT INTO `rol_usuario` (`nombre_rol`, `descripcion_rol`) VALUES ('Admin', 'Usuario con permisos para crear, eliminar, actualizar información');
INSERT INTO `rol_usuario` (`nombre_rol`, `descripcion_rol`) VALUES ('Aplicacion', 'Usuario con permisos gestionar lista de personajes favoritos');

/*
Inserta un único administrador: usuario admin, contraseña 1234 (hash bcrypt).
*/

INSERT INTO `usuario` (`nombre_usu`, `apellido_usu`, `correo_usu`, `telefono`, `username`, `password`, `rol_usuario`)
SELECT 'Administrador', 'Sistema', 'admin@rickandmorty.local', '0000000000', 'admin',
       '$2b$10$TpBatl/fjwAldkd.BRi2Ju8MEyQVFocJH5uLjGSCZodsgy7XXXIoC', r.`id_rol_usuario`
FROM `rol_usuario` r
WHERE r.`nombre_rol` = 'Admin'
  AND NOT EXISTS (SELECT 1 FROM `usuario` WHERE `username` = 'admin')
ORDER BY r.`id_rol_usuario`
LIMIT 1;

/*
Inserta un comentario para el primer personaje (Rick Sanchez, id 1).
*/
INSERT INTO `comentarios` (`id_personaje`, `id_usuario`, `comentario`)
	VALUES (1, 1, 'Rick Sanchez es el mejor personaje.');

/*
Inserts personajes favoritos.
*/

INSERT INTO `personaje_favorito` (`id_personaje`, `id_usuario`) VALUES ('2', '1');



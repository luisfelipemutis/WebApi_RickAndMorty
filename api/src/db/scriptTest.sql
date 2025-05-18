use db_rickandmorty;

/*
SET SQL_SAFE_UPDATES = 0;
-- Your update/delete statement here
SET SQL_SAFE_UPDATES = 1;
*/

select * from genero_personaje;
select * from estado_personaje;
select * from personaje;

select * from rol_usuario;
select * from usuario;

select * from personaje_favorito;
desc personaje;
/*
drops
delete from personaje_favorito;
*/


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
Inserts usuario
*/

INSERT INTO `usuario` (`nombre_usu`, `apellido_usu`, `correo_usu`, `telefono`, `username`, `password`, `rol_usuario`) 
	VALUES ('Admin', '', 'Admin@gmail.com', '', 'admin123', 'root123', 1);
INSERT INTO `usuario` (`nombre_usu`, `apellido_usu`, `correo_usu`, `telefono`, `username`, `password`, `rol_usuario`) 
	VALUES ('User1', 'Sanchez', 'User1Sanchez@gmail.com', '123456789', 'userApp123', 'root123', 2);

/*
Inserts personajes favoritos.
*/

INSERT INTO `personaje_favorito` (`id_personaje`, `id_usuario`) VALUES ('2', '3');





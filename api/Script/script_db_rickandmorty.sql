-- SET SQL_SAFE_UPDATES = 0;
/*
CREATE DATABASE db_rickandmorty;

CREATE TABLE favoritos (
    id_usuario INT NOT NULL,
    id_personaje INT NOT NULL,
    fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (id_usuario , id_personaje)
);

CREATE TABLE `db_rickandmorty`.`comentarios` (
  `id` INT NOT NULL AUTO_INCREMENT,
  `id_personaje` INT NOT NULL,
  `id_usuario` INT NOT NULL,
  `comentario` VARCHAR(250) NULL,
  `fecha_creacion` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`));

*/

-- DROP TABLE favoritos;
-- DELETE FROM favoritos;

USE db_rickandmorty;
desc favoritos;

select * from favoritos;
select * from comentarios;


INSERT INTO `db_rickandmorty`.`comentarios` (`id_personaje`, `id_usuario`, `comentario`) VALUES ('1', '1', 'Este es un comentario de prueba ... 1');
INSERT INTO `db_rickandmorty`.`comentarios` (`id_personaje`, `id_usuario`, `comentario`) VALUES ('1', '1', 'Este es un comentario de prueba ... 2');
INSERT INTO `db_rickandmorty`.`comentarios` (`id_personaje`, `id_usuario`, `comentario`) VALUES ('1', '1', 'Este es un comentario de prueba ... 3');
INSERT INTO `db_rickandmorty`.`comentarios` (`id_personaje`, `id_usuario`, `comentario`) VALUES ('1', '1', 'Este es un comentario de prueba ... 4');
INSERT INTO `db_rickandmorty`.`comentarios` (`id_personaje`, `id_usuario`, `comentario`) VALUES ('1', '1', 'Este es un comentario de prueba ... 5');

INSERT INTO `db_rickandmorty`.`comentarios` (`id_personaje`, `id_usuario`, `comentario`) VALUES ('2', '1', 'Este es un comentario de prueba ... 1');
INSERT INTO `db_rickandmorty`.`comentarios` (`id_personaje`, `id_usuario`, `comentario`) VALUES ('2', '1', 'Este es un comentario de prueba ... 2');
INSERT INTO `db_rickandmorty`.`comentarios` (`id_personaje`, `id_usuario`, `comentario`) VALUES ('2', '1', 'Este es un comentario de prueba ... 3');
INSERT INTO `db_rickandmorty`.`comentarios` (`id_personaje`, `id_usuario`, `comentario`) VALUES ('2', '1', 'Este es un comentario de prueba ... 4');
INSERT INTO `db_rickandmorty`.`comentarios` (`id_personaje`, `id_usuario`, `comentario`) VALUES ('2', '1', 'Este es un comentario de prueba ... 5');



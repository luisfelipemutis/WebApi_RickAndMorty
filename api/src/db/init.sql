-- MySQL Workbench Forward Engineering

-- -----------------------------------------------------
-- Schema db_rickAndMorty
-- -----------------------------------------------------

-- -----------------------------------------------------
-- Schema db_rickAndMorty
-- -----------------------------------------------------
CREATE SCHEMA IF NOT EXISTS `db_rickAndMorty` DEFAULT CHARACTER SET utf8 ;
USE `db_rickAndMorty` ;

-- -----------------------------------------------------
-- Table `db_rickAndMorty`.`estado_personaje`
-- -----------------------------------------------------
CREATE TABLE IF NOT EXISTS `db_rickAndMorty`.`estado_personaje` (
  `idestado_personaje` INT NOT NULL AUTO_INCREMENT,
  `nombre_estado_per` VARCHAR(50) NULL,
  `desc_estado_per` VARCHAR(120) NULL,
  PRIMARY KEY (`idestado_personaje`))
ENGINE = InnoDB;


-- -----------------------------------------------------
-- Table `db_rickAndMorty`.`genero_personaje`
-- -----------------------------------------------------
CREATE TABLE IF NOT EXISTS `db_rickAndMorty`.`genero_personaje` (
  `idgenero_personaje` INT NOT NULL AUTO_INCREMENT,
  `nombre_genero_per` VARCHAR(50) NULL,
  PRIMARY KEY (`idgenero_personaje`))
ENGINE = InnoDB;


-- -----------------------------------------------------
-- Table `db_rickAndMorty`.`personaje`
-- -----------------------------------------------------
CREATE TABLE IF NOT EXISTS `db_rickAndMorty`.`personaje` (
  `id_per` INT NOT NULL AUTO_INCREMENT,
  `nombre_per` VARCHAR(100) NULL,
  `especie_per` VARCHAR(100) NULL,
  `imagen_per` VARCHAR(100) NULL,
  `id_estado_personaje` INT NOT NULL,
  `id_genero_personaje` INT NOT NULL,
  `fecha_creacion` TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
  `fecha_modificacion` TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id_per`),
  INDEX `fk_personaje_estado_personaje_idx` (`id_estado_personaje` ASC) VISIBLE,
  INDEX `fk_personaje_genero_personaje1_idx` (`id_genero_personaje` ASC) VISIBLE,
  CONSTRAINT `fk_personaje_estado_personaje`
    FOREIGN KEY (`id_estado_personaje`)
    REFERENCES `db_rickAndMorty`.`estado_personaje` (`idestado_personaje`)
    ON DELETE NO ACTION
    ON UPDATE NO ACTION,
  CONSTRAINT `fk_personaje_genero_personaje1`
    FOREIGN KEY (`id_genero_personaje`)
    REFERENCES `db_rickAndMorty`.`genero_personaje` (`idgenero_personaje`)
    ON DELETE NO ACTION
    ON UPDATE NO ACTION)
ENGINE = InnoDB;


-- -----------------------------------------------------
-- Table `db_rickAndMorty`.`rol_usuario`
-- -----------------------------------------------------
CREATE TABLE IF NOT EXISTS `db_rickAndMorty`.`rol_usuario` (
  `id_rol_usuario` INT NOT NULL AUTO_INCREMENT,
  `nombre_rol` VARCHAR(50) NULL,
  `descripcion_rol` VARCHAR(120) NULL,
  PRIMARY KEY (`id_rol_usuario`))
ENGINE = InnoDB;


-- -----------------------------------------------------
-- Table `db_rickAndMorty`.`usuario`
-- -----------------------------------------------------
CREATE TABLE IF NOT EXISTS `db_rickAndMorty`.`usuario` (
  `idusuario` INT NOT NULL AUTO_INCREMENT,
  `nombre_usu` VARCHAR(100) NULL,
  `apellido_usu` VARCHAR(100) NULL,
  `correo_usu` VARCHAR(120) NULL,
  `telefono` VARCHAR(15) NULL,
  `username` VARCHAR(120) NOT NULL,
  `password` VARCHAR(200) NOT NULL,
  `fecha_creacion` TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
  `fecha_modificacion` TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  `rol_usuario` INT NOT NULL,
  PRIMARY KEY (`idusuario`),
  INDEX `fk_usuario_rol_usuario1_idx` (`rol_usuario` ASC) VISIBLE,
  CONSTRAINT `fk_usuario_rol_usuario1`
    FOREIGN KEY (`rol_usuario`)
    REFERENCES `db_rickAndMorty`.`rol_usuario` (`id_rol_usuario`)
    ON DELETE NO ACTION
    ON UPDATE NO ACTION)
ENGINE = InnoDB;


-- -----------------------------------------------------
-- Table `db_rickAndMorty`.`personaje_favorito`
-- -----------------------------------------------------
CREATE TABLE IF NOT EXISTS `db_rickAndMorty`.`personaje_favorito` (
  `id_personaje` INT NOT NULL,
  `id_usuario` INT NOT NULL,
  `fecha_creacion` TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
  INDEX `fk_personaje_favorito_personaje1_idx` (`id_personaje` ASC) VISIBLE,
  INDEX `fk_personaje_favorito_usuario1_idx` (`id_usuario` ASC) VISIBLE,
  CONSTRAINT `fk_personaje_favorito_personaje1`
    FOREIGN KEY (`id_personaje`)
    REFERENCES `db_rickAndMorty`.`personaje` (`id_per`)
    ON DELETE NO ACTION
    ON UPDATE NO ACTION,
  CONSTRAINT `fk_personaje_favorito_usuario1`
    FOREIGN KEY (`id_usuario`)
    REFERENCES `db_rickAndMorty`.`usuario` (`idusuario`)
    ON DELETE NO ACTION
    ON UPDATE NO ACTION)
ENGINE = InnoDB;


-- -----------------------------------------------------
-- Table `db_rickAndMorty`.`comentarios`
-- -----------------------------------------------------
CREATE TABLE IF NOT EXISTS `db_rickAndMorty`.`comentarios` (
  `id` INT NOT NULL AUTO_INCREMENT,
  `id_personaje` INT NOT NULL,
  `id_usuario` INT NOT NULL,
  `comentario` VARCHAR(500) NOT NULL,
  `fecha_creacion` TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`))
ENGINE = InnoDB;

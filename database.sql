CREATE DATABASE if not exists api_evaluacion;
USE api_evaluacion;


CREATE TABLE podcasts_episodios (
    id INT AUTO_INCREMENT PRIMARY KEY,
    titulo VARCHAR(160),
    descripcion TEXT,
    duracion_segundos MEDIUMINT UNSIGNED,
    fecha_publicacion DATE,
    presentador VARCHAR(120),
    publicado BOOLEAN
);


CREATE TABLE talleres_mecanica (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre_taller VARCHAR(150),
    direccion VARCHAR(200),
    telefono VARCHAR(20),
    especialidad VARCHAR(100),
    horario VARCHAR(60),
    calificacion DECIMAL(3,2) CHECK (calificacion >= 0 AND calificacion <= 5),
    activo BOOLEAN
);

const conexion = require("../config/db");

// Consulta
function obtenerAlumnos(callback) {
    const sql = "SELECT * FROM alumno";
    conexion.query(sql, callback);
}

// Insertar
function agregarAlumno(nombre, callback) {
    const sql = "INSERT INTO alumno (nombre) VALUES (?)";
    conexion.query(sql, nombre, callback); 
}

module.exports = {
    obtenerAlumnos,
    agregarAlumno
};
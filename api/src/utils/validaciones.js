// Validar formato de correo electrónico
function correoIsValido(correo) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(correo);
}

// Validar longitud mínima y máxima de un campo
function validarLongitud(campo, min = 1, max = 255) {
    return campo.length >= min && campo.length <= max;
}

// Verificar si un valor contiene solo números
function esNumerico(valor) {
    return /^[0-9]+$/.test(valor);
}

// Verificar si un campo es null o vacio.
function isNullOrEmpty(valor) {
    return !valor || valor === null || valor === ""
}

module.exports = {
    correoIsValido,
    validarLongitud,
    esNumerico,
    isNullOrEmpty
};
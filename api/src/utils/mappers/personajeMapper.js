function mapearPersonajeToUpdateDB(data) {
    const mapping = {
        nombre: 'nombre_per',
        especie: 'especie_per',
        url_imagen: 'imagen_per',
        estado: 'id_estado_personaje',
        genero: 'id_genero_personaje'
    };

    const resultado = {};
    for (const key in data) {
        if (mapping[key]) {
            resultado[mapping[key]] = data[key];
        }
    }
    return resultado;
}

module.exports = { mapearPersonajeToUpdateDB };
function mapearUsuarioAUpdateDB(data) {
    const mapping = {
        nombre: 'nombre_usu',
        apellido: 'apellido_usu',
        correo: 'correo_usu',
        telefono: 'telefono'
    };

    const resultado = {};
    for (const key in data) {
        if (mapping[key]) {
            resultado[mapping[key]] = data[key];
        }
    }
    return resultado;
}

module.exports = { mapearUsuarioAUpdateDB };
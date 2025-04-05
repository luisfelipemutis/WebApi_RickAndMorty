console.log("Welcome to web Rick and Morty");

// Api´s
const api_key_character = "https://rickandmortyapi.com/api/character/"
const api_favorite_character = "http://localhost:3000"

// Constantes
const id_usuario = 1;
var paginaActual = 1;

var pagMainActual;
var isEventSearch = false;

const traducciones = {
    "Alive": "Vivo",
    "Dead": "Muerto",
    "Male": "Masculino",
    "Female": "Femenino",
    "Human": "Humano",
    "Humanoid": "Humanoide",
    "unknown": "Desconocido",
    // Agrega más términos aquí
};

// Petición inicial
showContenedorMain("ctn_personajes_main");

// Funciones
function showContenedorMain(ctn) {
    const ctn_personajes_main = document.getElementById('ctn_personajes_main');
    const ctn_personajes_search_main = document.getElementById('ctn_personajes_search_main');
    const ctn_personajes_favoritos_main = document.getElementById('ctn_personajes_favoritos_main');

    const btn_show_personajes = document.getElementById('btn_show_personajes')
    const btn_show_personajes_favoritos = document.getElementById('btn_show_personajes_favoritos')

    if (ctn == 'ctn_personajes_main') {
        ctn_personajes_main.style.display = 'block';
        ctn_personajes_favoritos_main.style.display = 'none';
        ctn_personajes_search_main.style.display = 'none'

        btn_show_personajes.classList.add('active')
        btn_show_personajes_favoritos.classList.remove('active')
        pagMainActual = 1;
        getPersonajesByPaginador(1);
    } else if (ctn == 'ctn_favoritos_main') {
        ctn_personajes_main.style.display = 'none';
        ctn_personajes_favoritos_main.style.display = 'block'
        ctn_personajes_search_main.style.display = 'none'

        btn_show_personajes.classList.remove('active')
        btn_show_personajes_favoritos.classList.add('active')
        pagMainActual = 2;
        showPersonajesFavoritos()
    } else if (ctn == 'ctn_personajes_search_main') {
        ctn_personajes_main.style.display = 'none';
        ctn_personajes_search_main.style.display = 'block';

        btn_show_personajes.classList.remove('active')
    }
}

function getPersonajesByPaginador(pagina) {
    if (pagina === 'pagAnterior') {
        paginaActual = Math.max(1, paginaActual - 1)
    } else if (pagina === 'pagSiguiente') {
        paginaActual = paginaActual + 1
    } else {
        paginaActual = pagina
    }

    actualizarPaginador()
    obtenerPersonajes()
    //console.log(`paginaActual - ${paginaActual} + pagina - ${pagina}`)
}

function actualizarPaginador() {
    const pagAnterior = document.getElementById('pagAnterior');
    const pagUno = document.getElementById('pagUno');
    const pagDos = document.getElementById('pagDos');
    const pagTres = document.getElementById('pagTres');

    [pagUno, pagDos, pagTres].forEach(pag => {
        pag.classList.remove('active');
    });

    switch (paginaActual) {
        case 1:
            pagUno.classList.add('active');
            break;
        case 2:
            pagDos.classList.add('active');
            break;
        case 3:
            pagTres.classList.add('active');
            break;
    }

    pagAnterior.classList.toggle('disabled', paginaActual === 1);
}

async function obtenerPersonajes() {
    const res = await fetch(`${api_key_character}?page=${paginaActual}`)
    const data = await res.json()

    if (res.status != 200) {
        showAlertError("Ocurrio un error..", "error")
    } else {
        //console.log("Personajes: ", data.results)

        const container = document.getElementById('ctn_personajes');
        container.innerHTML = '';

        data.results.forEach(personaje => {
            container.innerHTML += showTarjetaPersonaje(personaje);
        });
    }
}

function showTarjetaPersonaje(personaje) {
    const { id, image, name, species, status, gender } = personaje

    return `
    <div class="col">
        <div class="card" >
            <img src="${image}" class="card-img-top" alt="">

            <div class="card-body" style="margin-top: 3000 px">
                <h5 class="card-title">${name}</h5>
            </div>

            <ul class="list-group list-group-flush">
                <li class="list-group-item">Genero: ${traducciones[gender] || gender}</li>
                <li class="list-group-item">Estado: ${traducciones[status] || status}</li>
                <li class="list-group-item">Especie: ${traducciones[species] || species}</li>
            </ul>
            <div class="card-body text-end">
                <a class="btn btn-primary" onclick="agregarFavorito(${id})">Agregar a favoritos</a>
            </div>
        </div>
    </div>
    `;
}

async function agregarFavorito(id) {
    try {
        const res = await fetch(`${api_favorite_character}/addFavorito`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                id_personaje: id,
                id_usuario: id_usuario
            })
        })

        const data = await res.json()
        //console.log(data)
        if (res.status == 201) {
            showAlertError('Se ha agregado el personaje a favoritos', "success");
        } else if (res.status === 409) {
            showAlertError(data.error, "warning");
        } else {
            showAlertError(data.error, "warning");
        }
    } catch (error) {
        showAlertError("Ocurrio un error..")
    }
}

async function showPersonajesFavoritos() {
    const resF = await fetch(`${api_favorite_character}/getIdsFavoritos`)
    const container = document.getElementById('ctn_personajes_favoritos');
    container.innerHTML = '';

    if (resF.status != 200) {
        showAlertError("Ocurrio un error consultando personajes favoritos..", "error")
    } else {
        const dataF = await resF.json()

        if (dataF && dataF.length !== 0) {
            var listIds = "";
            dataF.forEach(item => {
                listIds += ((listIds) ? `,${item.id_personaje}` : item.id_personaje)
            })

            const res = await fetch(`${api_key_character}${listIds}`)

            if (res.status != 200) {
                showAlertError("Ocurrio un error consultando personajes favoritos en el api Rick and Morty..", "error")
            } else {
                const data = await res.json()

                if (Array.isArray(data)) {
                    data.forEach(personaje => {
                        container.innerHTML += showTarjetaPersonajeFavorito(personaje);
                    });
                } else {
                    container.innerHTML += showTarjetaPersonajeFavorito(data);
                }
            }
        } else {
            console.log('No se encontraron personajes favoritos..')
        }
    }
}

function showTarjetaPersonajeFavorito(personaje) {
    const { id, image, name, species, status, gender } = personaje

    return `
    <div class="col">
        <div class="card" >
            <img src="${image}" class="card-img-top" alt="">

            <div class="card-body" style="margin-top: 3000 px">
                <h5 class="card-title">${name}</h5>
            </div>

            <ul class="list-group list-group-flush">
                <li class="list-group-item">Genero: ${traducciones[gender] || gender}</li>
                <li class="list-group-item">Estado: ${traducciones[status] || status}</li>
                <li class="list-group-item">Especie: ${traducciones[species] || species}</li>
            </ul>
            <div class="card-body text-end">
                <a class="btn btn-danger" onclick="eliminarPersonajeFavorito(${id})">Eliminar de favoritos</a>
            </div>
        </div>
    </div>
    `;
}

async function eliminarPersonajeFavorito(id) {
    try {
        console.log(`Eliminando el id: ${id} de personajes favoritos..`)

        const res = await fetch(`${api_favorite_character}/deleteFavorito`, {
            method: 'DELETE',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                id_personaje: id,
                id_usuario: id_usuario
            })
        })
        const data = await res.json()

        if (res.status === 200) {
            showAlertError('Se ha eliminado el persojane de favoritos con exito', "success");
            showPersonajesFavoritos()
        } else {
            showAlertError(data.error, "warning");
        }

    } catch (error) {
        showAlertError("Ocurrio un error eliminando personaje de favoritos..")
    }
}

function search() {
    if (pagMainActual === 1) {
        if (!isEventSearch) { // Controlar los clic del botón por el usuario..
            isEventSearch = true;
            const value = document.getElementById('searchInput').value;

            if (value && value.length >= 4) {
                searchCharactersByValue(value);
            } else {
                showAlertError("Por favor ingrese un criterio de busqueda mayor o igual a 4 caracteres", "info")
                setTimeout(() => {
                    isEventSearch = false;
                }, 2000);
            }
        }
    }
    return false;
}

async function searchCharactersByValue(value) {
    try {
        const res = await fetch(`${api_key_character}?name=${value}`)
        const data = await res.json()

        if (res.status == 200) {
            document.getElementById('searchInput').value = "";
            showContenedorMain("ctn_personajes_search_main");
            const container = document.getElementById('ctn_personajes_search');
            container.innerHTML = '';

            data.results.forEach(personaje => {
                container.innerHTML += showTarjetaPersonaje(personaje);
            });
        } else {
            showAlertError(`No se encontraron resultados con el criterio de busqueda: ${value}`, "info");
        }

        setTimeout(() => {
            isEventSearch = false;
        }, 2000);
    } catch {
        setTimeout(() => {
            isEventSearch = false;
        }, 2000);
    }
}

function showAlertError(message, icon) {
    Swal.fire({
        position: "top-center",
        icon: icon,
        title: message,
        showConfirmButton: false,
        timer: 1500
    });
}
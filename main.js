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
    // Sections characters..    
    const section_main_personaje = document.getElementById('section_main');
    const section_main_detail_character = document.getElementById('section_main_detail_character');

    const ctn_personajes_main = document.getElementById('ctn_personajes_main');
    const ctn_personajes_search_main = document.getElementById('ctn_personajes_search_main');
    const ctn_personajes_favoritos_main = document.getElementById('ctn_personajes_favoritos_main');

    // buttons sections..
    const btn_show_personajes = document.getElementById('btn_show_personajes')
    const btn_show_personajes_favoritos = document.getElementById('btn_show_personajes_favoritos')

    if (ctn == 'ctn_personajes_main') {
        showSectionMain(1, section_main_personaje, section_main_detail_character);
        ctn_personajes_main.style.display = 'block';
        ctn_personajes_favoritos_main.style.display = 'none';
        ctn_personajes_search_main.style.display = 'none';

        btn_show_personajes.classList.add('btn-selected')
        btn_show_personajes_favoritos.classList.remove('btn-selected')

        pagMainActual = 1;
        getPersonajesByPaginador(1);
    } else if (ctn == 'ctn_favoritos_main') {
        showSectionMain(1, section_main_personaje, section_main_detail_character);
        ctn_personajes_main.style.display = 'none';
        ctn_personajes_favoritos_main.style.display = 'block'
        ctn_personajes_search_main.style.display = 'none';

        btn_show_personajes_favoritos.classList.add('btn-selected')
        btn_show_personajes.classList.remove('btn-selected')

        pagMainActual = 2;
        showPersonajesFavoritos()
    } else if (ctn == 'ctn_personajes_search_main') {
        showSectionMain(1, section_main_personaje, section_main_detail_character);
        ctn_personajes_main.style.display = 'none';
        ctn_personajes_favoritos_main.style.display = 'none'
        ctn_personajes_search_main.style.display = 'block';

        pagMainActual = 3;
    } else if ('section_main_detail_character') {
        showSectionMain(2, section_main_personaje, section_main_detail_character);
    }
}

function showSectionMain(id_section, section_main_personaje, section_main_detail_character) {
    if (id_section == 1) {
        console.log("1")
        section_main_personaje.style.display = 'block';
        section_main_detail_character.style.display = 'none';
    } else {
        section_main_personaje.style.display = 'none';
        section_main_detail_character.style.display = 'block';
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
        <div class="card h-100 custom-character-card">
            <img src="${image}" class="card-img-top custom-character-img" alt="${name}">
            
            <div class="card-body">
                <h5 class="card-title text-center custom-character-name mb-3">${name}</h5>
                
                <div class="character-details">
                    <div class="mb-2">
                        <div class="custom-detail-label mb-1">Género</div>
                        <div class="custom-detail-value">${traducciones[gender] || gender}</div>
                    </div>
                    
                    <div class="mb-2">
                        <div class="custom-detail-label mb-1">Estado</div>
                        <div class="custom-detail-value custom-status-${status.toLowerCase()}">${traducciones[status] || status}</div>
                    </div>
                    
                    <div class="mb-2">
                        <div class="custom-detail-label mb-1">Especie</div>
                        <div class="custom-detail-value">${traducciones[species] || species}</div>
                    </div>
                </div>
            </div>
            
            <div class="card-footer bg-transparent border-top-0 text-center pt-0">
                <button class="btn custom-favorite-btn" onclick="agregarFavorito(${id})">
                    <i class="bi bi-heart me-1"></i>Favorito
                </button>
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
        <div class="card h-100 custom-character-card">
            <img src="${image}" class="card-img-top custom-character-img" alt="${name}">

            <div class="card-body">
                <h5 class="card-title text-center custom-character-name">${name}</h5>
            </div>

            <div class="character-details px-3 pb-2">
                <div class="mb-2">
                    <div class="custom-detail-label">Género</div>
                    <div class="custom-detail-value">${traducciones[gender] || gender}</div>
                </div>

                <div class="mb-2">
                    <div class="custom-detail-label">Estado</div>
                    <div class="custom-detail-value custom-status-${status.toLowerCase()}">
                        ${traducciones[status] || status}</div>
                </div>

                <div class="mb-2">
                    <div class="custom-detail-label">Especie</div>
                    <div class="custom-detail-value">${traducciones[species] || species}</div>
                </div>
            </div>

            <div class="card-footer bg-transparent border-top-0 text-center pt-0">
                <button class="btn custom-delete-btn" onclick="eliminarPersonajeFavorito(${id})">
                    <i class="bi bi-trash me-1"></i> Eliminar
                </button>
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
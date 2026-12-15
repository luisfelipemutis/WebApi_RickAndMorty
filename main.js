console.log("Welcome to web Rick and Morty");

// Api´s
const api_key_character = "https://rickandmortyapi.com/api/character/"
const api_favorite_character = "http://localhost:3001"

// Sesión y estado de navegación.
const AUTH_STORAGE_KEY = 'rickAndMortySesion';
let usuarioActual = null;
let tokenSesion = null;
let personajeDetalleActual = null;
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
        pagMainActual = 4;
    }
}

function showSectionMain(id_section, section_main_personaje, section_main_detail_character) {
    if (id_section == 1) {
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
            <!-- Imagen con efecto click y hover -->
            <div class="custom-img-container" onclick="mostrarSectionDetallePersonaje(${id})">
                <img src="${image}" class="card-img-top custom-character-img" alt="${name}">
                <div class="img-hover-effect">
                    <i class="bi bi-eye-fill"></i>
                    <span>Ver Detalles</span>
                </div>
            </div>
            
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
                id_usuario: usuarioActual?.id || 1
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
            <!-- Imagen con efecto click y hover -->
            <div class="custom-img-container" onclick="mostrarSectionDetallePersonaje(${id})">
                <img src="${image}" class="card-img-top custom-character-img" alt="${name}">
                <div class="img-hover-effect">
                    <i class="bi bi-eye-fill"></i>
                    <span>Ver Detalles</span>
                </div>
            </div>
            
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
                id_usuario: usuarioActual?.id || 1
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
    if (pagMainActual === 1 || pagMainActual == 3) {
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

function mostrarSectionDetallePersonaje(idPersonaje) {
    personajeDetalleActual = Number(idPersonaje);
    document.getElementById('nuevo-comentario').value = '';
    showContenedorMain('section_main_detail_character');
    showDetalleInformacionPersonaje(idPersonaje);
    showComentariosDetallePersonaje(idPersonaje);
}

async function showDetalleInformacionPersonaje(idPersonaje) {
    var personaje = await obtenerPersonajeById(idPersonaje);
    if (personaje != null) {
        const container = document.getElementById('character_info_container');
        container.innerHTML = '';

        const { id, image, name, species, status, gender, origin, location } = personaje

        container.innerHTML += `
        <!-- Columna de la imagen -->
        <div class="col-lg-5 col-md-5 col-sm-6">
            <div class="white-box text-center h-100">
                <img src="${image}" 
                        class="img-fluid detail-img" 
                        alt="Rick Sanchez">
            </div>
        </div>
        
        <!-- Columna de información -->
        <div class="col-lg-7 col-md-7 col-sm-6">
            <h4 class="box-title mt-3 mt-md-5 title_info_personaje">${name}</h4>
            <span class="per_estado d-flex align-items-center mb-3">
                <span class="icon_estado_dead_alive icon_estado_color_${status.toLowerCase()} me-2"></span>
                ${traducciones[status] || status} - ${traducciones[species] || species}
            </span>

            <h3 class="box-title mt-3 mt-md-5 title_info_personaje">Información</h3>
    
            <div class="section_detail_info mb-2">
                <span class="text-gray">Género:</span>
                <span class="detail-value">${traducciones[gender]}</span>
            </div>
    
            <div class="section_detail_info mb-2">
                <span class="text-gray">Lugar de origen:</span>
                <span class="detail-value">${origin.name}</span>
            </div>
    
            <div class="section_detail_info mb-2">
                <span class="text-gray">Ubicación actual:</span>
                <span class="detail-value">${location.name}</span>
            </div>
        </div>
        `;
    }

}

async function obtenerPersonajeById(idPersonaje) {
    const res = await fetch(`${api_key_character}${idPersonaje}`)
    const data = await res.json()

    if (res.status != 200) {
        showAlertError("Ocurrio un error..", "error")
        return null;
    } else {
        return data;
    }
}

async function showComentariosDetallePersonaje(idPersonaje) {
    const container = document.getElementById('comments-list');
    const countComentarios = document.getElementById('comment-count');
    const comentarios = await obtenerComentariosByIdPersonaje(idPersonaje);

    container.replaceChildren();
    countComentarios.textContent = comentarios.length;

    if (comentarios.length === 0) {
        const emptyMessage = document.createElement('li');
        emptyMessage.className = 'comment-empty';
        emptyMessage.textContent = 'Todavía no hay comentarios. ¡Sé el primero en comentar!';
        container.appendChild(emptyMessage);
        return;
    }

    comentarios.forEach(item => {
        const { id, id_personaje, comentario, fecha_creacion } = item;
        const listItem = document.createElement('li');
        listItem.className = 'comment-item';

        const row = document.createElement('div');
        row.className = 'row g-3';
        const avatarColumn = document.createElement('div');
        avatarColumn.className = 'col-auto';
        const avatar = document.createElement('img');
        avatar.src = 'https://bootdey.com/img/Content/avatar/avatar7.png';
        avatar.className = 'comment-avatar rounded-circle border border-success';
        avatar.alt = 'Avatar de usuario';
        avatarColumn.appendChild(avatar);

        const contentColumn = document.createElement('div');
        contentColumn.className = 'col';
        const heading = document.createElement('div');
        heading.className = 'd-flex flex-wrap align-items-center gap-2 mb-2';
        const author = document.createElement('h5');
        author.className = 'comment-author m-0';
        author.textContent = item.username || `Usuario ${item.id_usuario}`;
        const date = document.createElement('span');
        date.className = 'comment-date text-muted small';
        date.textContent = formatearFechaAmigable(fecha_creacion);
        heading.append(author, date);

        const text = document.createElement('p');
        text.className = 'comment-text mb-2';
        text.textContent = comentario;

        const actions = document.createElement('div');
        actions.className = 'comment-actions d-flex gap-2';
        const esPropietarioAplicacion = usuarioActual?.rol === 'Aplicacion'
            && Number(usuarioActual.id) === Number(item.id_usuario);
        const esAdmin = usuarioActual?.rol === 'Admin';

        if (esPropietarioAplicacion) {
            const editButton = document.createElement('button');
            editButton.type = 'button';
            editButton.className = 'btn btn-sm btn-outline-warning btn-editar';
            editButton.textContent = 'Editar';
            editButton.addEventListener('click', () => showModalEdicionComentario(id, comentario, id_personaje));
            actions.appendChild(editButton);
        }
        if (esPropietarioAplicacion || esAdmin) {
            const deleteButton = document.createElement('button');
            deleteButton.type = 'button';
            deleteButton.className = 'btn btn-sm btn-outline-danger';
            deleteButton.textContent = 'Eliminar';
            deleteButton.addEventListener('click', () => eliminarComentarioById(id, id_personaje));
            actions.appendChild(deleteButton);
        }

        contentColumn.append(heading, text);
        if (actions.childElementCount > 0) contentColumn.appendChild(actions);
        row.append(avatarColumn, contentColumn);
        listItem.appendChild(row);
        container.appendChild(listItem);
    });
}

async function obtenerComentariosByIdPersonaje(idPersonaje) {
    try {
        const res = await fetch(`${api_favorite_character}/getComentariosByIdPersonaje/${idPersonaje}`);
        const data = await res.json();
        if (!res.ok) {
            throw new Error(data.error || 'No se pudieron cargar los comentarios.');
        }
        return data;
    } catch (error) {
        showAlertError(error.message || 'Ocurrió un error cargando los comentarios.', 'error');
        return [];
    }
}

async function agregarComentarioPersonaje(event) {
    event.preventDefault();
    const textarea = document.getElementById('nuevo-comentario');
    const button = document.getElementById('btn-agregar-comentario');
    const comentario = textarea.value.trim();

    if (!personajeDetalleActual || !comentario) {
        showAlertError('Escribe un comentario antes de enviarlo.', 'warning');
        return;
    }

    button.disabled = true;
    try {
        const res = await fetch(`${api_favorite_character}/addComentario`, {
            method: 'POST',
            headers: headersAutenticados(),
            body: JSON.stringify({
                id_personaje: personajeDetalleActual,
                comentario
            })
        });
        const data = await res.json();
        if (!res.ok) {
            throw new Error(data.error || 'No se pudo guardar el comentario.');
        }

        textarea.value = '';
        await showComentariosDetallePersonaje(personajeDetalleActual);
        showAlertError('Comentario agregado correctamente.', 'success');
    } catch (error) {
        showAlertError(error.message || 'Ocurrió un error guardando el comentario.', 'error');
    } finally {
        button.disabled = false;
    }
}

// Función GLOBAL para mostrar el modal
function showModalEdicionComentario(id, comentario, id_personaje) {
    // Llenar los campos del modal
    document.getElementById('comentarioId').value = id;
    document.getElementById('textoComentario').value = comentario;
    document.getElementById('idPersonaje').value = id_personaje;

    // Mostrar el modal usando Bootstrap
    const modal = new bootstrap.Modal(document.getElementById('modalEditarComentario'));
    modal.show();
}

async function cancelarEdicionComentarioPersonaje() {
    // 2. Cierra el modal
    const modal = bootstrap.Modal.getInstance(document.getElementById('modalEditarComentario'));
    modal.hide();
}

async function guardarEdicionComentarioPersonaje() {
    try {
        const idPersonaje = document.getElementById("idPersonaje").value;
        const idComentario = document.getElementById("comentarioId").value;
        const nuevoComentario = document.getElementById("textoComentario").value;

        const res = await fetch(`${api_favorite_character}/actualizarComentario/${idComentario}`, {
            method: 'PUT',
            headers: headersAutenticados(),
            body: JSON.stringify({
                nuevo_comentario: nuevoComentario,
            })
        })

        if (res.status == 200) {
            showComentariosDetallePersonaje(idPersonaje);
            showAlertError('Se editado el comentario con exito', "success");
            const modal = bootstrap.Modal.getInstance(document.getElementById('modalEditarComentario'));
            modal.hide();
        } else {
            showAlertError("No se logro editar el comentario..", "warning")
            const modal = bootstrap.Modal.getInstance(document.getElementById('modalEditarComentario'));
            modal.hide();
        }
    } catch (error) {
        showAlertError("Ocurrio un error..", "error")
        const modal = bootstrap.Modal.getInstance(document.getElementById('modalEditarComentario'));
        modal.hide();
    }
}

async function eliminarComentarioById(idComentario, idPersonaje) {
    try {
        const res = await fetch(`${api_favorite_character}/deleteComentarioById`, {
            method: 'DELETE',
            headers: headersAutenticados(),
            body: JSON.stringify({
                id_comentario: idComentario,
            })
        })
        const data = await res.json()

        if (res.status === 200) {
            showAlertError('Se ha eliminado comentario con exito', "success");
            showComentariosDetallePersonaje(idPersonaje);
        } else {
            showAlertError(data.error, "warning");
        }

    } catch (error) {
        showAlertError("Ocurrio un error..", "error")
    }
}

/* Función para formatear la fecha */
function formatearFechaAmigable(fechaISO) {
    const fecha = new Date(fechaISO);
    const dias = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];
    const meses = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'];

    const diaSemana = dias[fecha.getDay()];
    const dia = fecha.getDate();
    const mes = meses[fecha.getMonth()];
    const año = fecha.getFullYear();
    const horas = fecha.getHours().toString().padStart(2, '0');
    const minutos = fecha.getMinutes().toString().padStart(2, '0');

    return `${diaSemana}, ${dia} de ${mes} de ${año}`;
}

/* Función para mostrar una alerta */
function showAlertError(message, icon) {
    Swal.fire({
        position: "top-center",
        icon: icon,
        title: message,
        showConfirmButton: false,
        timer: 1500
    });
}

function inicializarAutenticacion() {
    try {
        const sesionGuardada = JSON.parse(localStorage.getItem(AUTH_STORAGE_KEY) || 'null');
        if (sesionGuardada?.token && sesionGuardada?.usuario) {
            tokenSesion = sesionGuardada.token;
            usuarioActual = sesionGuardada.usuario;
        }
    } catch {
        localStorage.removeItem(AUTH_STORAGE_KEY);
    }
    actualizarEstadoAutenticacion();
}

function actualizarEstadoAutenticacion() {
    const estaAutenticado = Boolean(usuarioActual && tokenSesion);
    document.getElementById('auth-guest-actions').hidden = estaAutenticado;
    document.getElementById('auth-user-actions').hidden = !estaAutenticado;
    document.getElementById('auth-user-label').textContent = estaAutenticado
        ? usuarioActual.nombre
        : '';
    document.getElementById('comment-form').hidden = !estaAutenticado;
    document.getElementById('comment-login-required').hidden = estaAutenticado;
}

function headersAutenticados() {
    const headers = { 'Content-Type': 'application/json' };
    if (tokenSesion) headers.Authorization = `Bearer ${tokenSesion}`;
    return headers;
}

async function guardarSesion(respuesta) {
    if (!respuesta.token || !respuesta.usuario) {
        throw new Error('El servidor no devolvió una sesión válida.');
    }
    tokenSesion = respuesta.token;
    usuarioActual = respuesta.usuario;
    localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify({ token: tokenSesion, usuario: usuarioActual }));
    actualizarEstadoAutenticacion();
    if (personajeDetalleActual) {
        await showComentariosDetallePersonaje(personajeDetalleActual);
    }
}

async function iniciarSesion(event) {
    event.preventDefault();
    const form = event.currentTarget;
    try {
        const res = await fetch(`${api_favorite_character}/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                username: document.getElementById('login-username').value.trim(),
                password: document.getElementById('login-password').value
            })
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || 'No se pudo iniciar sesión.');

        await guardarSesion(data);
        form.reset();
        bootstrap.Modal.getOrCreateInstance(document.getElementById('modalLogin')).hide();
        showAlertError(`Bienvenido, ${usuarioActual.nombre}.`, 'success');
    } catch (error) {
        showAlertError(error.message || 'No se pudo iniciar sesión.', 'error');
    }
}

function abrirRegistroDesdeLogin() {
    const modalLogin = document.getElementById('modalLogin');
    const modalRegistro = document.getElementById('modalRegistro');

    modalLogin.addEventListener('hidden.bs.modal', () => {
        bootstrap.Modal.getOrCreateInstance(modalRegistro).show();
    }, { once: true });
    bootstrap.Modal.getOrCreateInstance(modalLogin).hide();
}

async function registrarUsuario(event) {
    event.preventDefault();
    const form = event.currentTarget;
    try {
        const res = await fetch(`${api_favorite_character}/register`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                nombre: document.getElementById('registro-nombre').value.trim(),
                apellido: document.getElementById('registro-apellido').value.trim(),
                correo: document.getElementById('registro-correo').value.trim(),
                telefono: document.getElementById('registro-telefono').value.trim(),
                username: document.getElementById('registro-username').value.trim(),
                password: document.getElementById('registro-password').value
            })
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || 'No se pudo crear la cuenta.');

        await guardarSesion(data);
        form.reset();
        bootstrap.Modal.getOrCreateInstance(document.getElementById('modalRegistro')).hide();
        showAlertError('Tu cuenta está lista. ¡Bienvenido!', 'success');
    } catch (error) {
        showAlertError(error.message || 'No se pudo crear la cuenta.', 'error');
    }
}

function cerrarSesion() {
    localStorage.removeItem(AUTH_STORAGE_KEY);
    usuarioActual = null;
    tokenSesion = null;
    actualizarEstadoAutenticacion();
    if (personajeDetalleActual) {
        showComentariosDetallePersonaje(personajeDetalleActual);
    }
    showAlertError('Sesión cerrada.', 'success');
}

inicializarAutenticacion();
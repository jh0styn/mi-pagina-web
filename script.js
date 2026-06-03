// 1. SELECCIÓN DE ELEMENTOS DEL HTML
const btnSubir = document.getElementById('btn-subir');
const modalSubir = document.getElementById('modal-subir');
const btnCancelar = document.getElementById('btn-cancelar');
const btnPublicar = document.getElementById('btn-publicar');
const muroFotos = document.getElementById('muro-fotos');

const inputArchivo = document.getElementById('foto-archivo');
const inputTitulo = document.getElementById('foto-titulo');
const vistaPreviaContenedor = document.getElementById('vista-previa-contenedor');
const vistaPreviaImg = document.getElementById('vista-previa-img');

let urlImagenCargada = ""; // Aquí guardaremos la foto que elijas
let fotosData = []; // Empezamos con el muro vacío para tus fotos

// 2. MOSTRAR Y OCULTAR MODAL
btnSubir.addEventListener('click', () => {
    modalSubir.classList.remove('oculto');
});

btnCancelar.addEventListener('click', () => {
    modalSubir.classList.add('oculto');
    limpiarFormulario();
});

function limpiarFormulario() {
    inputArchivo.value = '';
    inputTitulo.value = '';
    urlImagenCargada = '';
    vistaPreviaContenedor.classList.add('oculto');
    vistaPreviaImg.src = '';
}

// Escuchar cuando el usuario selecciona un archivo de su PC
inputArchivo.addEventListener('change', (e) => {
    const archivo = e.target.files[0];
    
    if (archivo) {
        const lector = new FileReader();
        
        // Cuando termine de leer el archivo, lo muestra en la vista previa
        lector.onload = function(evento) {
            urlImagenCargada = evento.target.result;
            vistaPreviaImg.src = urlImagenCargada;
            vistaPreviaContenedor.classList.remove('oculto');
        }
        
        lector.readAsDataURL(archivo);
    }
});

// 3. DIBUJAR LAS FOTOS EN EL MURO
function mostrarFotos() {
    muroFotos.innerHTML = '';

    if (fotosData.length === 0) {
        muroFotos.innerHTML = '<p style="grid-column: 1/-1; text-align: center; color: #8b949e;">No hay fotos publicadas aún. ¡Sé el primero!</p>';
        return;
    }

    fotosData.forEach(foto => {
        const tarjeta = document.createElement('article');
        tarjeta.classList.add('tarjeta-foto');

        tarjeta.innerHTML = `
            <img src="${foto.url}" alt="${foto.titulo}">
            <div class="info-foto">
                <h4>${foto.titulo}</h4>
                
                <div class="sistema-calificacion" data-id="${foto.id}">
                    <span data-valor="1">★</span>
                    <span data-valor="2">★</span>
                    <span data-valor="3">★</span>
                    <span data-valor="4">★</span>
                    <span data-valor="5">★</span>
                    <p class="txt-votos">Calificación: ${foto.estrellas > 0 ? foto.estrellas + ' ⭐' : 'Sin calificar'}</p>
                </div>

                <div class="seccion-comentarios">
                    <div class="lista-comentarios" id="lista-${foto.id}">
                        ${foto.comentarios.map(c => `<p>💬 ${c}</p>`).join('')}
                    </div>
                    <div class="input-grupo">
                        <input type="text" placeholder="Escribe un comentario..." class="input-comentario" id="input-${foto.id}">
                        <button class="btn-comentar" data-id="${foto.id}">Enviar</button>
                    </div>
                </div>
            </div>
        `;

        muroFotos.appendChild(tarjeta);
        actualizarEstrellasVisuales(tarjeta, foto.estrellas);
    });

    asignarEventosInteractivos();
}

function asignarEventosInteractivos() {
    // Evento Estrellas
    const estrellas = document.querySelectorAll('.sistema-calificacion span');
    estrellas.forEach(estrella => {
        estrella.addEventListener('click', (e) => {
            const valor = parseInt(e.target.getAttribute('data-valor'));
            const fotoId = parseInt(e.target.parentElement.getAttribute('data-id'));
            
            const foto = fotosData.find(f => f.id === fotoId);
            if (foto) {
                foto.estrellas = valor;
                mostrarFotos();
            }
        });
    });

    // Evento Comentarios
    const botonesComentar = document.querySelectorAll('.btn-comentar');
    botonesComentar.forEach(boton => {
        boton.addEventListener('click', (e) => {
            const fotoId = parseInt(e.target.getAttribute('data-id'));
            const inputElement = document.getElementById(`input-${fotoId}`);
            const textoComentario = inputElement.value.trim();

            if (textoComentario !== '') {
                const foto = fotosData.find(f => f.id === fotoId);
                if (foto) {
                    foto.comentarios.push(textoComentario);
                    mostrarFotos();
                }
            }
        });
    });
}

function actualizarEstrellasVisuales(tarjeta, calificacion) {
    const estrellas = tarjeta.querySelectorAll('.sistema-calificacion span');
    stars = estrellas.forEach(est => {
        if (parseInt(est.getAttribute('data-valor')) <= calificacion) {
            est.classList.add('activa');
        }
    });
}

// 4. PUBLICAR FOTO LOCAL
btnPublicar.addEventListener('click', () => {
    const titulo = inputTitulo.value.trim();

    if (!urlImagenCargada || titulo === '') {
        alert('Por favor, selecciona una foto y escribe un título.');
        return;
    }

    const nuevaFoto = {
        id: Date.now(),
        titulo: titulo,
        url: urlImagenCargada, // Aquí va el código de tu archivo local
        estrellas: 0,
        comentarios: []
    };

    fotosData.unshift(nuevaFoto);
    
    modalSubir.classList.add('oculto');
    limpiarFormulario();
    mostrarFotos();
});

// Mostrar muro inicial vacío
mostrarFotos();
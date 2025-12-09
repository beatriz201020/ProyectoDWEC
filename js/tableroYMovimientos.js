'use strict';

/* --------------------------------------------------
   iniciarJuego()
   - Bloquea el formulario de nombre.
   - Oculta el botón "Jugar".
   - Muestra la sección del juego.
   - Reinicia contadores y genera el tablero 10x10.
   -------------------------------------------------- */
function iniciarJuego() {

    // Bloqueamos el nombre para que no cambie a mitad de partida
    inputNombre.disabled = true;
    botonIntroducir.disabled = true;

    // Ocultar botón Jugar y mostrar zona de juego
    botonJugar.style.display = "none";
    seccionJuego.style.display = "block";

    // Reiniciar datos de la partida
    numeroTiradas = 0;
    parrafoTiradas.textContent = "Tiradas: 0";
    parrafoResultado.textContent = "Número: -";
    imgDado.src = "img/dado1.png";

    // Posición inicial del héroe
    posXHeroe = 0;
    posYHeroe = 0;

    juegoActivo = true;

    // Generamos el tablero 10x10
    generarTablero();
}

/* --------------------------------------------------
   generarTablero()
   Crea una tabla HTML de 10x10 con:
   - Suelo en todas las celdas
   - Héroe en [0,0]
   - Cofre en [TAM-1, TAM-1]
   -------------------------------------------------- */
function generarTablero() {

    // Limpiamos el contenido anterior (por si se reinicia)
    tablaJuego.innerHTML = "";

    for (let i = 0; i < TAM; i++) {
        const fila = document.createElement("tr");

        for (let j = 0; j < TAM; j++) {
            const celda = document.createElement("td");
            celda.classList.add("celda-suelo");
            fila.appendChild(celda);
        }

        tablaJuego.appendChild(fila);
    }

    // Héroe en esquina superior izquierda
    tablaJuego.rows[0].cells[0].classList.add("celda-heroe");

    // Cofre en esquina inferior derecha
    tablaJuego.rows[posXCofre].cells[posYCofre].classList.add("celda-cofre");
}

/* --------------------------------------------------
   tirarDado()
   - Comprueba si el juego está activo.
   - Lanza número aleatorio 1-6.
   - Actualiza imagen del dado y contador de tiradas.
   - Marca celdas movibles.
   -------------------------------------------------- */
function tirarDado() {

    if (!juegoActivo) {
        return;
    }

    // Limpiar posibles casillas movibles del turno anterior
    limpiarMovibles();

    // Pequeña animación de "rodar" el dado
    imgDado.classList.add("dado-rodando");

    const numero = Math.floor(Math.random() * 6) + 1;

    // Tras unas décimas de segundo, mostramos el resultado real
    setTimeout(function () {

        imgDado.classList.remove("dado-rodando");

        parrafoResultado.textContent = "Número: " + numero;
        imgDado.src = "img/dado" + numero + ".png";

        numeroTiradas++;
        parrafoTiradas.textContent = "Tiradas: " + numeroTiradas;

        // Marcar casillas posibles de movimiento
        marcarMovimientos(numero);

    }, 400);
}

/* --------------------------------------------------
   limpiarMovibles()
   Quita la clase .movible y los eventos de clic
   de todas las celdas marcadas en el turno anterior.
   -------------------------------------------------- */
function limpiarMovibles() {

    const movibles = tablaJuego.querySelectorAll(".movible");

    movibles.forEach(function (celda) {
        celda.classList.remove("movible");
        celda.onclick = null;
    });
}

/* --------------------------------------------------
   marcarMovimientos(num)
   Marca en rojo las celdas a las que el héroe se
   puede mover (arriba, abajo, izquierda, derecha),
   a una distancia EXACTA igual al número del dado.
   -------------------------------------------------- */
function marcarMovimientos(num) {

    // ARRIBA
    if (posXHeroe - num >= 0) {
        marcarCelda(posXHeroe - num, posYHeroe);
    }
    // ABAJO
    if (posXHeroe + num < TAM) {
        marcarCelda(posXHeroe + num, posYHeroe);
    }
    // IZQUIERDA
    if (posYHeroe - num >= 0) {
        marcarCelda(posXHeroe, posYHeroe - num);
    }
    // DERECHA
    if (posYHeroe + num < TAM) {
        marcarCelda(posXHeroe, posYHeroe + num);
    }
}

/* --------------------------------------------------
   marcarCelda(x, y)
   Marca una celda concreta como movible y asocia
   el evento de clic para mover al héroe allí.
   -------------------------------------------------- */
function marcarCelda(x, y) {

    const celda = tablaJuego.rows[x].cells[y];
    celda.classList.add("movible");

    celda.onclick = function () {
        moverHeroe(x, y);
    };
}

/* --------------------------------------------------
   moverHeroe(nuevoX, nuevoY)
   - Mueve al héroe a la celda seleccionada.
   - Actualiza la posición.
   - Comprueba si ha llegado al cofre.
   -------------------------------------------------- */
function moverHeroe(nuevoX, nuevoY) {

    if (!juegoActivo) {
        return;
    }

    // Quitar el héroe de su posición anterior
    const celdaActual = tablaJuego.rows[posXHeroe].cells[posYHeroe];
    celdaActual.classList.remove("celda-heroe");
    celdaActual.classList.add("celda-suelo");

    // Actualizar posición
    posXHeroe = nuevoX;
    posYHeroe = nuevoY;

    // Colocar héroe en la nueva celda
    const celdaNueva = tablaJuego.rows[nuevoX].cells[nuevoY];
    celdaNueva.classList.add("celda-heroe");

    // Limpiar casillas movibles del turno actual
    limpiarMovibles();

    // Comprobar si ha llegado al cofre
    if (nuevoX === posXCofre && nuevoY === posYCofre) {
        victoria();
    }
}

/* --------------------------------------------------
   victoria()
   - Detiene el juego.
   - Muestra el mensaje según la rúbrica.
   - Actualiza récord y ranking en localStorage.
   - Abre el modal de victoria.
   -------------------------------------------------- */
function victoria() {

    juegoActivo = false;

    // Mensaje principal: número de tiradas
    const mensajeBase = "¡Has llegado al cofre en " +
        numeroTiradas + " tiradas!";

    // Comprobar récord
    let textoRecord;
    if (recordTiradas === null || numeroTiradas < recordTiradas) {

        // Nuevo récord
        recordTiradas = numeroTiradas;
        recordNombre = nombreJugador;

        localStorage.setItem("recordTiradas", recordTiradas.toString());
        localStorage.setItem("recordNombre", recordNombre);

        textoRecord = "Héroe, has establecido un récord de tiradas.";

    } else {
        // No se supera el récord anterior
        textoRecord = "Récord no superado, el actual récord es " + recordTiradas;
    }

    // Actualizar texto de récord actual en la interfaz
    if (recordTiradas !== null) {
        parrafoRecordActual.textContent =
            "Récord actual: " + recordTiradas + " (héroe: " + recordNombre + ")";
    }

    // Actualizar ranking en localStorage (mejora opcional)
    actualizarRanking();

    // Mostrar textos en el modal de victoria
    textoVictoria.textContent = mensajeBase;
    textoRecordExtra.textContent = textoRecord;

    // Abrir modal
    abrirModalVictoria();
}

/* --------------------------------------------------
   Funciones relacionadas con RANKING
   -------------------------------------------------- */

/**
 * Devuelve el ranking almacenado en localStorage
 * como array de objetos { nombre, tiradas }.
 */
function cargarRanking() {
    const texto = localStorage.getItem(CLAVE_RANKING);
    if (!texto) {
        return [];
    }
    try {
        const lista = JSON.parse(texto);
        if (Array.isArray(lista)) {
            return lista;
        }
        return [];
    } catch (e) {
        return [];
    }
}

/**
 * Guarda el ranking en localStorage (JSON).
 */
function guardarRanking(lista) {
    localStorage.setItem(CLAVE_RANKING, JSON.stringify(lista));
}

/**
 * Añade la partida actual al ranking, ordena por
 * menor número de tiradas y mantiene solo el TOP 10.
 */
function actualizarRanking() {

    const ranking = cargarRanking();

    // Añadimos la partida actual
    ranking.push({
        nombre: nombreJugador,
        tiradas: numeroTiradas
    });

    // Orden ascendente por tiradas
    ranking.sort(function (a, b) {
        return a.tiradas - b.tiradas;
    });

    // Nos quedamos solo con los 10 mejores
    const top10 = ranking.slice(0, 10);

    guardarRanking(top10);
}

/**
 * Rellena la tabla del modal de ranking y lo muestra.
 */
function mostrarRanking() {

    const ranking = cargarRanking();
    cuerpoRanking.innerHTML = "";

    if (ranking.length === 0) {
        const fila = document.createElement("tr");
        const celda = document.createElement("td");
        celda.colSpan = 3;
        celda.textContent = "Todavía no hay partidas registradas.";
        fila.appendChild(celda);
        cuerpoRanking.appendChild(fila);
    } else {
        ranking.forEach(function (entrada, indice) {
            const fila = document.createElement("tr");

            const celdaPos = document.createElement("td");
            celdaPos.textContent = (indice + 1).toString();

            const celdaNombre = document.createElement("td");
            celdaNombre.textContent = entrada.nombre;

            const celdaTiradas = document.createElement("td");
            celdaTiradas.textContent = entrada.tiradas.toString();

            fila.appendChild(celdaPos);
            fila.appendChild(celdaNombre);
            fila.appendChild(celdaTiradas);

            cuerpoRanking.appendChild(fila);
        });
    }

    abrirModalRanking();
}

/* --------------------------------------------------
   Funciones de MODALES y REINICIO
   -------------------------------------------------- */

function abrirModalVictoria() {
    modalVictoria.classList.remove("oculto");
}

function cerrarModalVictoria() {
    modalVictoria.classList.add("oculto");
}

function abrirModalRanking() {
    modalRanking.classList.remove("oculto");
}

function cerrarModalRanking() {
    modalRanking.classList.add("oculto");
}

/**
 * Reinicia la partida recargando la página.
 * Es la forma más simple de dejar todo limpio.
 */
function reiniciarPartida() {
    location.reload();
}

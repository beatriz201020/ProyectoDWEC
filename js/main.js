'use strict';

/* --------------------------------------------------
   VARIABLES GLOBALES COMPARTIDAS ENTRE MÓDULOS
   -------------------------------------------------- */

// Referencias principales a elementos del DOM
let inputNombre;
let botonIntroducir;
let botonJugar;
let mensajeNombre;
let fraseHeroe;

let seccionNombre;
let seccionJuego;

let tablaJuego;
let parrafoResultado;
let parrafoTiradas;
let parrafoRecordActual;

let botonTirar;
let imgDado;

// Modales y ranking
let modalVictoria;
let textoVictoria;
let textoRecordExtra;
let btnReiniciar;
let btnVerRanking;
let btnCerrarVictoria;

let modalRanking;
let cuerpoRanking;
let btnCerrarRanking;

// Constantes / estado del juego
const TAM = 10;               // Tamaño del tablero 10x10
let nombreJugador = "";       // Nombre del héroe
let posXHeroe = 0;
let posYHeroe = 0;
const posXCofre = TAM - 1;
const posYCofre = TAM - 1;

let numeroTiradas = 0;
let juegoActivo = false;

// Récord y ranking
let recordTiradas = null;     // Mejor número de tiradas (localStorage)
let recordNombre = "";        // Nombre del héroe que tiene el récord

// Clave para guardar el ranking en localStorage
const CLAVE_RANKING = 'rankingCazaTesoro';

/* --------------------------------------------------
   INICIO: se ejecuta cuando la página ha cargado
   -------------------------------------------------- */

window.onload = function inicio() {

    // 1) Obtenemos referencias a todos los elementos necesarios
    inputNombre = document.getElementById("nombreJugador");
    botonIntroducir = document.getElementById("botonIntroducir");
    botonJugar = document.getElementById("botonJugar");
    mensajeNombre = document.getElementById("mensajeNombre");
    fraseHeroe = document.getElementById("fraseHeroe");

    seccionNombre = document.getElementById("seccionNombre");
    seccionJuego = document.getElementById("seccionJuego");

    tablaJuego = document.getElementById("tablaJuego");
    parrafoResultado = document.getElementById("resultado");
    parrafoTiradas = document.getElementById("tiradas");
    parrafoRecordActual = document.getElementById("recordActual");

    botonTirar = document.getElementById("botonTirar");
    imgDado = document.getElementById("imgDado");

    modalVictoria = document.getElementById("modalVictoria");
    textoVictoria = document.getElementById("textoVictoria");
    textoRecordExtra = document.getElementById("textoRecordExtra");
    btnReiniciar = document.getElementById("btnReiniciar");
    btnVerRanking = document.getElementById("btnVerRanking");
    btnCerrarVictoria = document.getElementById("btnCerrarVictoria");

    modalRanking = document.getElementById("modalRanking");
    cuerpoRanking = document.getElementById("cuerpoRanking");
    btnCerrarRanking = document.getElementById("btnCerrarRanking");

    // 2) Cargar récord almacenado en localStorage (si existe)
    const textoRecord = localStorage.getItem("recordTiradas");
    const textoNombreRecord = localStorage.getItem("recordNombre");

    if (textoRecord !== null) {
        recordTiradas = parseInt(textoRecord);
        recordNombre = textoNombreRecord || "";
        parrafoRecordActual.textContent =
            "Récord actual: " + recordTiradas + " (héroe: " + recordNombre + ")";
    }

    // 3) Asociar eventos a botones principales
    botonIntroducir.onclick = validarNombre;   // Función definida en validarNombre.js
    botonJugar.onclick = iniciarJuego;         // Función definida en tableroYMovimientos.js
    botonTirar.onclick = tirarDado;            // Función definida en tableroYMovimientos.js

    // Botones del modal de victoria
    btnReiniciar.onclick = reiniciarPartida;   // tableroYMovimientos.js
    btnCerrarVictoria.onclick = cerrarModalVictoria;
    btnVerRanking.onclick = mostrarRanking;

    // Botón de cierre del modal de ranking
    btnCerrarRanking.onclick = cerrarModalRanking;
};

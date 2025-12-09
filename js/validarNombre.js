'use strict';

/* --------------------------------------------------
   validarNombre()
   Valida el nombre del héroe según la rúbrica:
   - Mínimo 4 letras
   - No se permiten números
   - Solo letras (incluye tildes/ñ) y espacios
   Si es correcto, habilita el botón "Jugar".
   -------------------------------------------------- */
function validarNombre() {

    // Quitamos espacios al principio y final
    const valor = inputNombre.value.trim();

    // Expresión regular: solo letras (mayúsculas/minúsculas, tildes y espacios)
    const soloLetras = /^[A-Za-zÁÉÍÓÚÜÑáéíóúüñ\s]+$/;

    // Mensaje por defecto en rojo (se cambiará a verde si todo está bien)
    mensajeNombre.style.color = "red";

    // 1) Comprobar longitud mínima
    if (valor.length < 4) {
        mensajeNombre.textContent = "El nombre debe tener 4 o más letras";
        botonJugar.disabled = true;
        return;
    }

    // 2) Comprobar que no haya números ni caracteres no permitidos
    if (!soloLetras.test(valor)) {
        mensajeNombre.textContent = "Números no permitidos";
        botonJugar.disabled = true;
        return;
    }

    // 3) Si hemos llegado hasta aquí, el nombre es válido
    nombreJugador = valor;
    mensajeNombre.textContent = "Nombre correcto.";
    mensajeNombre.style.color = "lightgreen";

    fraseHeroe.textContent = "A luchar héroe: " + nombreJugador;

    // Activamos el botón "Jugar" como indica el enunciado
    botonJugar.disabled = false;
}

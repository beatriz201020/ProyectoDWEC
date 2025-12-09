# 🗺️ Caza del Tesoro – Proyecto DWEC (1ª Evaluación)

Este proyecto consiste en una aventura interactiva donde el jugador controla a un héroe que debe desplazarse por un tablero de **10 × 10** hasta alcanzar un cofre. El movimiento depende del resultado de un dado virtual, y el objetivo es llegar al cofre con el menor número de tiradas posible.

---

## 🎯 Objetivo del Proyecto

Aplicar conocimientos de **JavaScript**, **DOM**, **eventos**, **validaciones**, **localStorage** y manipulación de estructuras HTML.  
Este proyecto evalúa los criterios de los **RA5 y RA6**.

---

## 📌 Funcionalidades Principales

### ✔️ Validación del nombre
- Longitud mínima: **4 letras**
- No se permiten **números**
- Si es válido → aparece el mensaje  
  **“A luchar héroe: [nombre]”**  
  y se activa el botón **Jugar**

---

### ✔️ Generación del tablero
Al pulsar **Jugar**:
- Se crea un tablero **10×10**
- Cada celda muestra una imagen de **suelo**
- Posiciones iniciales:
  - Héroe → **(0,0)** (esquina superior izquierda)
  - Cofre → **(9,9)** (esquina inferior derecha)
- Aparece el botón **Tirar dado** junto a la imagen del dado

---

### ✔️ Tirada del dado
- Se genera un número aleatorio entre **1 y 6**
- Cambia la imagen del dado
- Se resaltan en **rojo** las casillas a las que el héroe se puede mover

---

### ✔️ Movimiento del héroe
- El jugador hace clic en una casilla roja
- El héroe se desplaza a esa casilla
- La posición anterior vuelve a mostrar suelo
- Se incrementa el contador de tiradas

---

### ✔️ Victoria y récord
Cuando el héroe alcanza el cofre:
- Aparece un mensaje de victoria
- Se muestra el número de tiradas empleadas
- Se compara con el récord guardado en **localStorage**

Resultados posibles:
- 🎉 **Nuevo récord** → Se actualiza en localStorage  
- ❌ **Récord no superado** → Se muestra el récord actual

---

## 📂 Estructura del Proyecto

/img
suelo.png
heroe.png
cofre.png
dado1.png
dado2.png
dado3.png
dado4.png
dado5.png
dado6.png

/js
validarNombre.js
tableroYMovimientos.js
main.js

estilos.css
index.html
README.md
informe.txt
casos_de_uso.png


---

## 🛠️ Tecnologías utilizadas
- **HTML5**
- **CSS3**
- **JavaScript ES6**
- **localStorage**
- Manipulación del DOM
- Eventos del usuario (input, click…)

---

## 🧠 Diseño del Código

El proyecto usa **arquitectura modular**, separando cada parte para mayor claridad:

### 📌 `validarNombre.js`
- Valida el nombre del usuario
- Muestra mensajes de error
- Habilita/deshabilita el botón **Jugar**

### 📌 `tableroYMovimientos.js`
- Genera el tablero 10×10
- Coloca al héroe y al cofre
- Calcula celdas válidas según el dado
- Resalta casillas movibles
- Mueve al héroe y detecta victoria

### 📌 `main.js`
- Gestiona:
  - Eventos principales
  - Tiradas del dado
  - Control del récord
  - Estado general del juego

---

## 📝 Casos de uso incluidos

En el archivo **casos_de_uso.png** se representan:
- Introducir nombre
- Jugar
- Tirar dado
- Lograr récord

---

## ▶️ Cómo ejecutar el proyecto

1. Descarga la carpeta completa del proyecto  
2. Ábrela en **Visual Studio Code**  
3. Ejecuta con la extensión **Live Server**  
   o abre `index.html` en el navegador  
4. ¡A jugar! 🎉

---

## 💡 Posibles mejoras futuras
- Animar el movimiento del héroe
- Ranking visual en una tabla HTML
- Pantalla de inicio más decorada
- Sonidos de movimiento y victoria
- Modo difícil (menos direcciones permitidas)
- Temporizador o puntuación adicional

---

## ✨ Autora
Proyecto desarrollado por **Beatriz de Souza Monteiro**  
IES Ataúlfo Argenta – DAW2  
Año académico 2025–2026  
Asignatura: **DWEC – Desarrollo Web en Entorno Cliente**


# 🚀 Refuerzo de JavaScript - 10 Ejercicios Prácticos

Este proyecto contiene una colección de **10 ejercicios prácticos** diseñados para reforzar los conceptos fundamentales de JavaScript, manipulación del DOM, manejo de eventos, arrays y almacenamiento local (`localStorage`). 

Cada ejercicio está desarrollado siguiendo las **mejores prácticas de desarrollo web**, con una clara separación de responsabilidades: estructura (HTML), presentación (CSS) y lógica (JavaScript).

---

## 📋 Tabla de Contenidos
1. [Características Principales](#-características-principales)
2. [Estructura del Proyecto](#-estructura-del-proyecto)
3. [Cómo Ejecutar el Proyecto](#-cómo-ejecutar-el-proyecto)
4. [Detalle de los Ejercicios](#-detalle-de-los-ejercicios)
5. [Tecnologías Utilizadas](#-tecnologías-utilizadas)
6. [Buenas Prácticas Aplicadas](#-buenas-prácticas-aplicadas)

---

## ✨ Características Principales
- ✅ **100% Vanilla JavaScript**: Sin dependencias ni frameworks externos.
- 🎨 **Diseño Responsivo**: Interfaz adaptable a móviles, tablets y escritorio.
- 🌙 **Soporte para Modo Oscuro**: Estilos preparados para alternar temas.
- 📦 **Separación de Código**: Archivos `.html`, `.css` y `.js` independientes para cada ejercicio.
- 💾 **Persistencia de Datos**: Uso de `localStorage` para guardar preferencias y favoritos.

---

## 📂 Estructura del Proyecto

```text
📂 refuerzo/
 ├── 📄 README.md             # Este archivo de documentación
 ├── 📄 index.html            # Página principal con menú de tarjetas
 ├── 🎨 styles.css            # Estilos globales compartidos
 │
 ├── 📄 ejercicio1.html       🎨 ejercicio1.css       ⚙️ ejercicio1.js
 ├── 📄 ejercicio2.html       🎨 ejercicio2.css       ⚙️ ejercicio2.js
 ├── 📄 ejercicio3.html       🎨 ejercicio3.css       ⚙️ ejercicio3.js
 ├── 📄 ejercicio4.html       🎨 ejercicio4.css       ⚙️ ejercicio4.js
 ├── 📄 ejercicio5.html       🎨 ejercicio5.css       ⚙️ ejercicio5.js
 ├── 📄 ejercicio6.html       🎨 ejercicio6.css       ⚙️ ejercicio6.js
 ├── 📄 ejercicio7.html       🎨 ejercicio7.css       ⚙️ ejercicio7.js
 ├── 📄 ejercicio8.html       🎨 ejercicio8.css       ⚙️ ejercicio8.js
 ├── 📄 ejercicio9.html       🎨 ejercicio9.css       ⚙️ ejercicio9.js
 └── 📄 ejercicio10.html      🎨 ejercicio10.css      ⚙️ ejercicio10.js
```

---

## 💻 Cómo Ejecutar el Proyecto

1. **Método Directo**: 
   - Navega hasta la carpeta `refuerzo`.
   - Haz doble clic en el archivo `index.html` para abrirlo en tu navegador web predeterminado.
2. **Método Recomendado (VS Code)**:
   - Abre la carpeta `refuerzo` en Visual Studio Code.
   - Instala la extensión **"Live Server"**.
   - Haz clic derecho en `index.html` y selecciona *"Open with Live Server"*.

---

## 📚 Detalle de los Ejercicios

| # | Ejercicio | Temas Clave | Descripción Breve |
|---|-----------|-------------|-------------------|
| **01** | **Cambiador de Fondo Dinámico** | Eventos, Estilos CSS, Aleatorios | Cambia el color de fondo del `body` a un color hexadecimal aleatorio con cada clic. |
| **02** | **Contador Incremental/Decremental** | `querySelector`, `textContent` | Interfaz con un número y botones para incrementar, decrementar y resetear a cero. |
| **03** | **Validación de Formulario en Tiempo Real** | Evento `input`, `classList` | Valida que una contraseña tenga al menos 8 caracteres, cambiando el borde a verde o rojo en tiempo real. |
| **04** | **Filtrado de una Lista de Elementos** | Arrays (`filter`/`forEach`), `style.display` | Buscador que oculta dinámicamente los elementos de una lista que no coinciden con el texto escrito. |
| **05** | **Galería de Imágenes con Delegación** | Delegación de eventos, atributos `data-*` | Un solo *event listener* en el contenedor padre cambia la imagen principal al hacer clic en las miniaturas. |
| **06** | **Generador de Tarjetas desde Array** | Arrays de objetos, `createElement`, Template Literals | Recorre un array de usuarios y genera dinámicamente tarjetas HTML en el DOM. |
| **07** | **Modo Oscuro (Dark Mode) Persistente** | `classList.toggle`, `localStorage` | Botón para alternar temas. La preferencia se guarda y se mantiene al recargar la página. |
| **08** | **LocalStorage - Lista de Favoritos** | `JSON.parse/stringify`, DOM | Añade productos a favoritos, guardándolos en `localStorage` y aplicando un estilo visual distinto al recargar. |
| **09** | **Temporizador / Cronómetro Regresivo** | `setInterval`, `clearInterval`, `Date` | Cuenta regresiva personalizada que se detiene al llegar a cero, mostrando una alerta visual. |
| **10** | **Buscador con Autocompletado** | Filtrado de arrays, creación dinámica de elementos | Despliega una lista flotante de sugerencias mientras el usuario escribe. Al hacer clic, rellena el input. |

---

## 🛠️ Tecnologías Utilizadas
- **HTML5**: Estructura semántica y accesible.
- **CSS3**: Diseño moderno con Flexbox, CSS Grid, variables CSS y transiciones suaves.
- **JavaScript (ES6+)**: Sintaxis moderna (`const`/`let`, arrow functions, template literals, métodos de arrays).

---

## 🌟 Buenas Prácticas Aplicadas
1. **Separación de Responsabilidades**: Ningún estilo (`<style>`) o script (`<script>`) está embebido directamente en el HTML.
2. **Nombres Descriptivos**: Variables, funciones y clases con nombres claros y en inglés/español consistente.
3. **Delegación de Eventos**: Uso eficiente de escuchadores de eventos en elementos padres (Ejercicio 5) para mejorar el rendimiento.
4. **Manejo Seguro de Datos**: Uso de `JSON.stringify` y `JSON.parse` para interactuar con `localStorage` sin errores.
5. **Accesibilidad (a11y)**: Uso de etiquetas semánticas, atributos `aria` donde aplica y contrastes de color adecuados.

---
## 👨‍💻 Autor

**Ing. Cristian Díaz**

<p align="center">
  <img width="300" src="https://i.imgur.com/a7YBcsp.png">
</p> 

*¡Si te fue útil, no olvides practicar modificando los ejercicios y agregando tus propias funcionalidades!* 🚀
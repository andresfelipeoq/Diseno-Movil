# Diseño Móvil

https://andresfelipeoq.github.io/Diseno-Movil/

Página web educativa, dinámica y responsive sobre diseño de experiencia e interfaces para aplicaciones móviles. Cada módulo es un botón desplegable con temas explicados (qué es, por qué es importante y futuro), ejemplos y un laboratorio interactivo.

Docente: Ingeniero de Software Andrés Felipe Osorio Quintero
Canal: https://www.youtube.com/@TecnicosUdeCaldas

## Tecnologías

La página fue creada con HTML5, CSS3 y JavaScript puro, sin librerías ni frameworks externos.

## Estructura

```
index.html   Estructura de la página
styles.css   Estilos, tema claro y oscuro, animaciones
script.js    Contenido, laboratorios y lógica
README.md    Documentación
```

## Módulos

1. Introducción al Diseño Centrado en el Usuario para Aplicaciones Móviles
2. Diseño de Interfaces Móviles Intuitivas y Atractivas
3. Adaptabilidad Multiplataforma en el Diseño Móvil
4. Prototipado e Iteración en el Diseño de Interfaces Móviles
5. Investigación de Experiencia de Usuario en Aplicaciones Móviles
6. Proyecto Final de Diseño de Experiencia de Usuario en Aplicaciones Móviles

## HTML: etiquetas principales

- Estructura: `<!DOCTYPE html>`, `<html lang>`, `<head>`, `<body>`
- Metadatos: `<meta charset>`, `<meta name="viewport">`, `<meta name="description">`, `<title>`, `<link>`
- Semánticas: `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`
- Contenido: `<h1>`, `<h2>`, `<h3>`, `<h4>`, `<p>`, `<a>`, `<span>`, `<strong>`, `<pre>`, `<b>`
- Formularios: `<input>` (search, color, range, checkbox), `<select>`, `<label>`, `<button>`
- Atributos de datos y accesibilidad: `data-theme`, `data-n`, `data-go`, `aria-expanded`, `aria-label`, `aria-hidden`

## CSS: técnicas y selectores

- Variables personalizadas en `:root` (`--cy`, `--bg`, `--card`, `--text`) y redefinición para el tema oscuro con el selector de atributo `[data-theme=dark]`
- Selectores de elemento, clase, id, descendiente (`.topic h3`), combinados (`.module.open .panel`), hermano adyacente (`.tl+.tl`), pseudoclase (`:hover`, `:focus`), pseudoelemento (`::after`) y de atributo
- Flexbox para barras, botones, chips y marcos de dispositivos
- CSS Grid para el héroe, las tarjetas adaptables y el despliegue animado con `grid-template-rows: 0fr` a `1fr`
- Variables CSS modificadas desde JavaScript (`--cols`) para cambiar columnas
- Animaciones con `@keyframes`, `transition`, `transform`, `filter: blur`, `backdrop-filter`
- Funciones: `var()`, `clamp()`, `color-mix()`, `repeat()`, `minmax()`
- Diseño responsive con media queries y `prefers-reduced-motion`
- Posicionamiento: `sticky`, `fixed`, `absolute`

## JavaScript: conceptos utilizados

- Modo estricto (`"use strict"`)
- Variables y constantes: `const`, `let`
- Arreglos de objetos con el contenido de los módulos y objetos con los laboratorios
- Funciones, funciones flecha y funciones autoejecutadas
- Métodos de arreglos: `forEach`, `map`, `join`, `Array.from`
- Estructuras: `Set`, `Object.keys`
- Cálculo matemático: luminancia relativa y relación de contraste WCAG con `Math.pow`, `Math.max`, `Math.min`
- DOM: `querySelector`, `querySelectorAll`, `createElement`, `appendChild`, `classList.toggle`, `setAttribute`, `style.setProperty`, `dataset`
- Eventos: `click`, `input`, `change` y delegación de eventos
- Temporizadores: `setTimeout` y `setInterval`
- API `IntersectionObserver` para animar la aparición de módulos
- Plantillas de contenido generadas dinámicamente desde datos

## Funcionalidades

- Módulos desplegables con animación y aparición al hacer scroll
- Modo claro y modo oscuro
- Texto animado tipo máquina de escribir, contadores animados y teléfono con toque animado
- Barra de progreso, buscador de temas y botones para abrir o cerrar todos
- Seis laboratorios: recorrido del ciclo de diseño centrado en el usuario, verificador de contraste WCAG, simulador de dispositivos responsive, prototipo navegable con conteo de toques, calculadora de usabilidad SUS y lista de entrega del proyecto
- Botón de enlace a los cursos completos en YouTube

## Autor

Andrés Felipe Osorio Quintero, Ingeniero de Software.

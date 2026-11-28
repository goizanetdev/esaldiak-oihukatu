# 🎨 Esaldiak Oihukatu

**Proyecto para impulsar el euskera en las redes sociales.** Una galería web donde las frases en euskera se convierten en ilustraciones para descargar y compartir. Sitio estático en HTML, CSS y JavaScript Vanilla, sin frameworks ni build step, alimentado desde una hoja de cálculo de Google.

🌐 **[Ver la web](https://goizanetdev.github.io/esaldiak-oihukatu/)** · 📸 **[@esaldiak_oihukatu](https://www.instagram.com/esaldiak_oihukatu/)**

## ✨ El proyecto

Todo empezó buscando fondos de pantalla en Pinterest: me encantaba lo que veía, pero echaba de menos verlo en nuestro idioma. Así que dejé de buscar y empecé a crear.

- **Galería** con filtro por categoría, ordenada por fecha.
- **Descarga de cada pieza** en versión **cuadrada** y **vertical** (1080×1920).
- **Tres idiomas**: castellano, euskera e inglés.
- **Tres páginas**: Inicio, Galería y Proyecto.
- Piezas publicadas bajo **Creative Commons BY-NC-ND 4.0**.

## 🧩 Qué enseña este código

Es un proyecto pequeño, pero cada parte responde a una decisión concreta:

| Decisión | Cómo está resuelto |
|---|---|
| **Publicar sin tocar el repositorio** | La hoja de Google Sheets funciona como CMS: se publica como CSV y la web la lee en el navegador. Añadir una pieza es añadir una fila y subir la imagen a Drive; no hace falta un commit. |
| **Datos externos, con cuidado** | Parser de CSV propio (comillas, saltos de línea dentro de campos, BOM). Las filas sin imagen se ignoran. Todo el DOM se construye con `createElement` y `textContent`, nunca con `innerHTML`, así que lo que llegue de la hoja no puede inyectar HTML. |
| **Imágenes desde Drive** | El ID se extrae de cualquier forma de enlace (`/d/ID`, `?id=ID` o el ID a secas). Las miniaturas usan un origen principal y uno de reserva si falla. |
| **Versión vertical generada en el cliente** | Con Canvas 2D: fondo desenfocado y pieza centrada a 1080×1920, exportada como PNG. Si el navegador no soporta `ctx.filter`, desenfoca reduciendo y ampliando. |
| **Internacionalización sin librerías** | Un módulo pequeño con atributos `data-i18n`, detección del idioma del navegador, parámetro `?lang=`, preferencia guardada y un evento `langchange` que vuelve a pintar la galería. |
| **Hover y táctil, cada uno a su manera** | Con ratón, el corte se abre con hover o foco de teclado (`@media (hover: hover)`). Al tacto, la pieza es un botón que se abre con un toque. El marcado cambia según el dispositivo. |
| **Logo vectorizado sin alterarlo** | El SVG se trazó a partir del PNG original, ajustando rectas por lado y calculando sus intersecciones. Frente al original difieren 140 de unos 44.000 píxeles, todos de suavizado de bordes. |

## 🏗️ Arquitectura

```
Google Sheets (publicada como CSV)
      │  ID · Título · Fecha · Image_ID · Categoria
      ▼
  js/app.js ──► filtra · ordena · pinta la galería
      │
      ▼
Google Drive (imágenes)
      ├─► miniaturas de la galería
      ├─► descarga cuadrada (enlace directo)
      └─► descarga vertical (Canvas en el navegador)
```

```
index.html · galeria.html · proyecto.html
css/styles.css        sistema de diseño (variables al principio)
js/i18n.js            textos ES / EU / EN
js/app.js             carga del CSV, galería, descargas
assets/logo.svg       logo vectorizado
```

## 🛠️ Tecnologías

- HTML5 semántico
- CSS3 (custom properties, Grid/Flexbox, `clip-path`, `aspect-ratio`)
- JavaScript Vanilla ES6+, sin dependencias
- Web APIs: `fetch`, Canvas 2D, `matchMedia`, `localStorage`
- Google Sheets (CSV publicado) y Google Drive como origen de datos
- Google Fonts: Archivo Black y Lora
- Alojamiento: GitHub Pages

## 📄 Licencia

- **Piezas y contenido:** Creative Commons BY-NC-ND 4.0. Se pueden descargar y compartir sin modificarlas, con atribución y sin uso comercial. [Texto completo](https://creativecommons.org/licenses/by-nc-nd/4.0/).
- **Código:** [COMPLETAR]

Autoría de **Goizane** ([@goizanetdev](https://github.com/goizanetdev)).

# Portafolio de Juan Andrés Mendieta

Sitio estático en HTML, CSS y JavaScript puro, sin dependencias ni paso de compilación. Funciona tal cual en GitHub Pages.

## Estructura

```
portafolio/
  index.html          estructura y contenido base
  css/
    base.css          colores, tipografía y reset
    layout.css        estructura de página y secciones
    components.css    botones, chat, línea de tiempo, proyectos
  js/
    i18n.js           todos los textos en español e inglés
    main.js           cambio de idioma y conversación animada
  assets/
    favicon.svg
    cv/               PDFs descargables (ES y EN)
```

## Publicar en GitHub Pages

Crea un repositorio nuevo en GitHub. Si lo llamas `tu-usuario.github.io`, el link será `https://tu-usuario.github.io/`. Con cualquier otro nombre, por ejemplo `portafolio`, será `https://tu-usuario.github.io/portafolio/`.

Sube el contenido de esta carpeta a la raíz del repositorio (que `index.html` quede en la raíz, no dentro de otra carpeta). Luego entra a Settings, Pages, elige la rama `main` y la carpeta `/ (root)`, y guarda. En uno o dos minutos el sitio queda publicado.

## Cómo editar

Los textos viven en `js/i18n.js`: cambia el valor y se actualiza en ambos idiomas por separado. Para actualizar la hoja de vida, reemplaza los PDFs de `assets/cv/` conservando los mismos nombres. Los colores y tamaños de letra están como variables al inicio de `css/base.css`.

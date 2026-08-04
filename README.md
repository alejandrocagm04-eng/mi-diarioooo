# Tu diario

## Estructura del sitio
- `index.html` — el diario (entradas)
- `fotos.html` — galería de fotos
- `acerca.html` — sobre ti
- `post.html` — plantilla que muestra una entrada del diario

## Cómo agregar una nueva entrada al diario
1. Abre el archivo `js/posts.js`
2. Copia uno de los bloques `{ ... }` de ejemplo
3. Pégalo al PRINCIPIO del arreglo `POSTS` (así queda primero, arriba de todo)
4. Cambia el `id`, `title`, `date`, `mood`, `excerpt` y `content`
5. Guarda el archivo

## Cómo agregar una foto nueva
1. Copia tu imagen dentro de la carpeta `img/fotos/` (nombres simples, sin espacios)
2. Abre `js/photos.js`
3. Copia uno de los bloques `{ src: ..., caption: ..., orientation: ... }` y pégalo
   al PRINCIPIO del arreglo `PHOTOS`
4. Cambia `src` para que apunte a tu archivo nuevo
5. Cambia `orientation` según la forma de la foto: `"portrait"` (vertical),
   `"landscape"` (horizontal) o `"square"` (cuadrada)
6. Guarda — toca cualquier foto de la galería para que crezca al doble de tamaño

## Cómo editar la página "acerca"
Abre `acerca.html` y cambia el texto dentro de `<div class="acerca-body">`.

## Cómo verlo en tu computadora
Abre `index.html` haciendo doble clic (algunas funciones podrían pedir que lo veas
publicado en internet en vez de localmente, pero para leer y probar el diseño
esto funciona bien).

## Cómo publicarlo gratis (GitHub Pages)
1. Sube TODO el contenido de esta carpeta (index.html, fotos.html, acerca.html,
   post.html, css/, js/, img/, README.md) a un repositorio nuevo en GitHub —
   asegúrate de arrastrar las carpetas completas (`css`, `js`, `img`), no solo
   lo que hay adentro
2. Ve a Settings → Pages
3. En "Source" elige la rama `main` y la carpeta `/ (root)`
4. Guarda y espera 1-2 minutos — GitHub te dará un link público

Cada vez que quieras agregar una entrada o foto nueva, solo edita `js/posts.js`
o `js/photos.js` en GitHub directamente (botón del lápiz ✏️ al ver el archivo)
y confirma el cambio.

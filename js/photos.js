/*
  ================================
  CÓMO AGREGAR UNA FOTO NUEVA
  ================================
  1. Copia tu archivo de imagen (jpg/png) dentro de la carpeta img/fotos/
     usa nombres simples, sin espacios: ph_002.jpg, ph_003.jpg, etc.
  2. Copia el bloque de abajo y pégalo al PRINCIPIO del arreglo PHOTOS
     (así tu foto más nueva aparece primero)
  3. Cambia "src" para que apunte al nombre exacto de tu archivo
  4. Cambia "orientation" según la forma de la foto: "portrait" (vertical),
     "landscape" (horizontal) o "square" (cuadrada) — así se ve bien en la
     cuadrícula, con el tamaño y recorte correctos

  {
    src: "img/fotos/ph_002.jpg",
    caption: "ph_002.jpg",
    orientation: "portrait"
  },

  No olvides una coma "," después de cada bloque, excepto el último.
  Toca cualquier foto de la cuadrícula para que crezca al doble de tamaño
  (y toca de nuevo para que vuelva a su tamaño normal).
*/

const PHOTOS = [
  { src: "img/fotos/ph_001.jpg", caption: "ph_001.jpg", orientation: "portrait" }
];

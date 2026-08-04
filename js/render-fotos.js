function renderFotos() {
  const grid = document.getElementById("fotosGrid");

  if (!PHOTOS || PHOTOS.length === 0) {
    grid.outerHTML = `<p class="fotos-empty">todavía no hay fotos. abre js/photos.js y agrega la primera.</p>`;
    return;
  }

  grid.innerHTML = PHOTOS.map((photo, i) => {
    const delay = Math.min(i % 8, 7) * 0.06;
    const orientation = photo.orientation || "square";
    return `
    <figure class="reveal" style="transition-delay: ${delay}s">
      <div class="photo-frame" data-orientation="${orientation}">
        <img src="${photo.src}" alt="${photo.caption}" loading="lazy" />
      </div>
      <figcaption>${photo.caption}</figcaption>
    </figure>
  `;
  }).join("");

  initFotosExpand(grid);
}

// Al tocar una foto, esta crece ocupando el doble de espacio en la
// cuadrícula (como en la galería de referencia), y el resto de las fotos
// se reacomoda a su alrededor con un movimiento suave, en vez de abrir
// un visor aparte. Se usa la técnica FLIP: medimos la posición/tamaño
// "antes" de cada foto, aplicamos el cambio real, medimos "después", y
// animamos desde antes hacia después con transform (que sí se puede
// animar de forma fluida).
function initFotosExpand(grid) {
  const figures = Array.from(grid.querySelectorAll("figure"));
  if (!figures.length) return;

  figures.forEach((figure) => {
    figure.addEventListener("click", () => {
      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      if (reduceMotion) {
        figure.classList.toggle("is-active");
        return;
      }

      flipToggle(figures, figure);
    });
  });
}

function flipToggle(figures, target) {
  // 1. estado "antes": posición y tamaño real de cada foto en pantalla
  const before = figures.map((f) => f.getBoundingClientRect());

  // 2. aplica el cambio real (la clase que duplica el ancho de la foto)
  target.classList.toggle("is-active");

  // 3. estado "después" del cambio, y animación desde antes hacia después
  figures.forEach((f, i) => {
    const b = before[i];
    const a = f.getBoundingClientRect();
    const dx = b.left - a.left;
    const dy = b.top - a.top;
    const sx = b.width / a.width;
    const sy = b.height / a.height;

    const sinCambio =
      Math.abs(dx) < 0.5 && Math.abs(dy) < 0.5 &&
      Math.abs(sx - 1) < 0.01 && Math.abs(sy - 1) < 0.01;

    if (sinCambio) return;

    f.style.transformOrigin = "top left";
    f.style.transition = "none";
    f.style.transform = `translate(${dx}px, ${dy}px) scale(${sx}, ${sy})`;

    // fuerza el reflow para que el navegador registre ese estado inicial
    // antes de animar hacia el estado final (si no, no habría animación)
    f.getBoundingClientRect();

    requestAnimationFrame(() => {
      f.style.transition = "transform 0.5s cubic-bezier(0.16, 1, 0.3, 1)";
      f.style.transform = "";
    });
  });
}

renderFotos();

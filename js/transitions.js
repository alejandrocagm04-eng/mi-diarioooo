// Transición de "cortinas" negras entre páginas del sitio.
// La pantalla se divide en 4 franjas (delimitadas por las líneas del nav).
// Cada franja se anima con scaleX, no con un simple translateX: así se ve
// el recorrido real de la cortina "dibujándose" o "recogiéndose" dentro de
// su propio carril, en vez de un rectángulo que solo aparece/desaparece.
//
// - Al SALIR de la página (cerrar): cada franja crece desde su borde
//   izquierdo hacia la derecha (como si se corriera la cortina), en orden,
//   de izquierda a derecha, hasta cubrir toda la pantalla.
// - Al ENTRAR a la nueva página (abrir): cada franja se encoge hacia su
//   borde derecho (se recoge), también en orden de izquierda a derecha,
//   revelando el contenido con el mismo recorrido.
(function () {
  var STEP = 90;      // ms entre el inicio de cada franja
  var DURATION = 520;  // ms que dura la animación de cada franja (debe igualar el CSS)

  var curtain = document.getElementById("pageCurtain");
  if (!curtain) return;
  var panels = Array.prototype.slice.call(curtain.querySelectorAll(".curtain-panel"));

  function openCurtain() {
    // estado inicial: cortina cerrada (scaleX 1), ancla a la derecha,
    // sin transición todavía
    curtain.classList.remove("curtain-anim");
    panels.forEach(function (panel) {
      panel.style.transitionDelay = "0ms";
      panel.style.transformOrigin = "right";
      panel.style.transform = "scaleX(1)";
    });
    void curtain.offsetWidth; // fuerza reflow

    curtain.classList.add("curtain-anim");
    panels.forEach(function (panel, i) {
      panel.style.transitionDelay = (i * STEP) + "ms";
      panel.style.transform = "scaleX(0)";
    });
  }

  function closeCurtain(onDone) {
    // se reubican al instante en ancho 0, ancladas a la izquierda,
    // listas para "correrse" hacia la derecha
    curtain.classList.remove("curtain-anim");
    panels.forEach(function (panel) {
      panel.style.transitionDelay = "0ms";
      panel.style.transformOrigin = "left";
      panel.style.transform = "scaleX(0)";
    });
    void curtain.offsetWidth; // fuerza reflow

    curtain.classList.add("curtain-anim");
    panels.forEach(function (panel, i) {
      panel.style.transitionDelay = (i * STEP) + "ms";
      panel.style.transform = "scaleX(1)";
    });
    var total = (panels.length - 1) * STEP + DURATION;
    setTimeout(onDone, total);
  }

  window.addEventListener("DOMContentLoaded", function () {
    requestAnimationFrame(function () {
      requestAnimationFrame(openCurtain);
    });
  });

  // si volvés con "atrás/adelante" del navegador, la página puede
  // restaurarse desde su caché (bfcache) justo en el instante en que se
  // fue: con la cortina cerrada (pantalla tapada). DOMContentLoaded no
  // vuelve a dispararse en ese caso, así que sin esto la cortina se queda
  // cerrada para siempre y parece que "desapareció" todo lo de la página
  // (incluida la animación ascii). "pageshow" con persisted=true cubre
  // justo ese caso y la vuelve a abrir.
  window.addEventListener("pageshow", function (e) {
    if (e.persisted) {
      requestAnimationFrame(function () {
        requestAnimationFrame(openCurtain);
      });
    }
  });

  document.addEventListener("click", function (e) {
    var link = e.target.closest("a");
    if (!link) return;
    if (link.target === "_blank" || link.hasAttribute("download")) return;

    var href = link.getAttribute("href");
    if (!href || href.startsWith("#") || href.startsWith("http") || href.startsWith("mailto:")) return;

    e.preventDefault();
    closeCurtain(function () {
      window.location.href = href;
    });
  });
})();

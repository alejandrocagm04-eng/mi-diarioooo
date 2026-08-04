// Posiciona las 4 líneas divisorias verticales EXACTAMENTE en los mismos
// puntos donde se dividen las 4 franjas de la cortina (0%, 25%, 50%, 75%
// del ancho de la ventana), a la misma altura (top:0) en las 4 páginas.
//
// El nav (.topnav3) usa "50% 25% 25%" como columnas, así que:
// - línea 1 (0%)  -> queda detrás del cuadrado del nombre
// - línea 2 (25%) -> pasa por la mitad de la sección del nombre
// - línea 3 (50%) -> coincide con el inicio de "fotos"
// - línea 4 (75%) -> coincide con el inicio de "aham"
(function () {
  var wrap = document.querySelector(".grid-lines");
  if (!wrap) return;

  var lines = wrap.querySelectorAll("span");
  if (lines.length < 4) return;

  var nameLink = document.querySelector(".topnav3 a");
  var nameDot = nameLink ? nameLink.querySelector(".nav-dot") : null;

  function place() {
    var w = window.innerWidth;

    // la línea 1 sigue centrada en el cuadrado del nombre (que vive
    // dentro del primer 25% de la pantalla, cerca del borde izquierdo)
    var behindFirst = nameDot
      ? (nameDot.getBoundingClientRect().left + nameDot.getBoundingClientRect().right) / 2
      : 0;

    var positions = [
      behindFirst, // detrás del cuadrado del nombre
      w * 0.25,    // divide la franja 1 / franja 2 de la cortina
      w * 0.50,    // divide la franja 2 / franja 3 de la cortina (inicio de "fotos")
      w * 0.75     // divide la franja 3 / franja 4 de la cortina (inicio de "aham")
    ];

    positions.forEach(function (x, i) {
      lines[i].style.left = x + "px";
    });
  }

  place();
  window.addEventListener("resize", place);
  window.addEventListener("load", place);
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(place);
  }
})();

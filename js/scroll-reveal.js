// Revela elementos con la clase "reveal" (fade + deslizamiento suave)
// a medida que entran en la pantalla al hacer scroll.
// Si además tienen la clase "reveal-stagger", se les puede aplicar un
// pequeño retraso escalonado usando la variable CSS --reveal-delay
// (útil para grids, como en fotos.html).
(function () {
  var items = document.querySelectorAll(".reveal");
  if (!items.length) return;

  if (!("IntersectionObserver" in window)) {
    items.forEach(function (el) { el.classList.add("is-visible"); });
    return;
  }

  var observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15, rootMargin: "0px 0px -8% 0px" }
  );

  items.forEach(function (el) { observer.observe(el); });
})();

// Texto "scroll down" que sigue al cursor con un pequeño retraso (más natural)
// mientras está sobre el hero, y desaparece al hacer scroll.
(function () {
  var hero = document.querySelector(".hero");
  if (!hero) return;

  var label = document.createElement("div");
  label.className = "cursor-follow";
  label.textContent = "scroll down";
  document.body.appendChild(label);

  var targetX = 0, targetY = 0;
  var currentX = 0, currentY = 0;
  var visible = false;
  var initialized = false;
  var lastTime = null;

  function loop(time) {
    if (lastTime === null) lastTime = time;
    var dt = Math.min(time - lastTime, 48); // evita saltos si la pestaña estuvo en segundo plano
    lastTime = time;

    // easing dependiente del tiempo (no del framerate): recorrido suave
    // y natural sin importar la velocidad del dispositivo
    var smoothing = 1 - Math.pow(0.0025, dt / 1000);
    currentX += (targetX - currentX) * smoothing;
    currentY += (targetY - currentY) * smoothing;
    label.style.left = currentX + "px";
    label.style.top = currentY + "px";
    requestAnimationFrame(loop);
  }
  requestAnimationFrame(loop);

  function show() {
    if (visible) return;
    visible = true;
    label.classList.add("is-visible");
  }

  function hide() {
    if (!visible) return;
    visible = false;
    label.classList.remove("is-visible");
  }

  hero.addEventListener("mouseenter", show);
  hero.addEventListener("mouseleave", hide);

  hero.addEventListener("mousemove", function (e) {
    targetX = e.clientX;
    targetY = e.clientY;
    if (!initialized) {
      initialized = true;
      currentX = targetX;
      currentY = targetY;
    }
  });

  window.addEventListener("scroll", hide, { passive: true });
})();

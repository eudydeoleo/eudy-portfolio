// Desliza el indicador hacia la sección que se está viendo.
export function iniciarMenu() {
  const enlaces = [...document.querySelectorAll(".capsula a")];
  const marca = document.querySelector(".indicador");
  function actualizar() {
    let activo = null;
    for (const a of enlaces) {
      const s = document.querySelector(a.getAttribute("href"));
      if (s.getBoundingClientRect().top <= innerHeight * 0.45) activo = a;
    }
    if (scrollY > 0 && innerHeight + scrollY >= document.documentElement.scrollHeight - 2) activo = enlaces[enlaces.length - 1];
    enlaces.forEach((a) => (a === activo ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current")));
    marca.style.opacity = activo ? 1 : 0;
    if (activo) {
      marca.style.width = activo.offsetWidth + "px";
      marca.style.transform = `translateX(${activo.offsetLeft}px)`;
    }
  }
  addEventListener("scroll", actualizar, { passive: true });
  addEventListener("resize", actualizar);
  actualizar();
  return () => { removeEventListener("scroll", actualizar); removeEventListener("resize", actualizar); };
}

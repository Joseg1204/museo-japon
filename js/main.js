function iniciarContadorVisitas() {
  const claveContador = "museoJapon_visitas";
  let visitas = localStorage.getItem(claveContador);
  visitas = visitas ? parseInt(visitas) : 0;
  visitas++;
  localStorage.setItem(claveContador, visitas);
  const contenedorContador = document.getElementById("contador-visitas");
  if (contenedorContador) {
    contenedorContador.textContent = "Visitas al museo: " + visitas;
  }
}
function marcarEnlaceActivo() {
  const enlacesMenu = document.querySelectorAll(".menu-nav a");
  const paginaActual = window.location.pathname.split("/").pop() || "index.html";
  enlacesMenu.forEach(function (enlace) {
    const hrefEnlace = enlace.getAttribute("href");
    if (hrefEnlace === paginaActual) {
      enlace.classList.add("activo");
    }
  });
}
document.addEventListener("DOMContentLoaded", function () {
  iniciarContadorVisitas();
  marcarEnlaceActivo();
});
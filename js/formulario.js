document.addEventListener("DOMContentLoaded", function () {
  const formulario = document.getElementById("form-contacto");
  const mensaje = document.getElementById("mensaje-formulario");
  if (!formulario) return;
  formulario.addEventListener("submit", function (evento) {
    evento.preventDefault();
    const nombre = document.getElementById("nombre").value.trim();
    mensaje.textContent =
      "¡Gracias, " + nombre + "! Tu mensaje fue registrado en el libro de visitas del museo.";
    mensaje.style.color = "#2e7d32";
    formulario.reset();
  });
});
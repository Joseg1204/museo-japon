const ordenCorrecto = ["tarjeta-jomon", "tarjeta-heian", "tarjeta-feudal", "tarjeta-moderno"];
function coger(evento) {
  evento.dataTransfer.setData("text/plain", evento.target.id);
  evento.dataTransfer.effectAllowed = "move";
}
function permitirSoltar(evento) {
  evento.preventDefault();
  evento.currentTarget.classList.add("sobre-zona");
}
function quitarResaltado(evento) {
  evento.currentTarget.classList.remove("sobre-zona");
}
function soltar(evento) {
  evento.preventDefault();
  const zona = evento.currentTarget;
  zona.classList.remove("sobre-zona");
  if (zona.classList.contains("ocupada")) {
    return;
  }
  const idElemento = evento.dataTransfer.getData("text/plain");
  const elementoArrastrado = document.getElementById(idElemento);
  if (elementoArrastrado) {
    zona.appendChild(elementoArrastrado);
    zona.classList.add("ocupada");
  }
}
function verificarOrden() {
  const zonas = document.querySelectorAll(".zona-soltar");
  const mensaje = document.getElementById("mensaje-dd");
  let ordenActual = [];
  zonas.forEach(function (zona) {
    const tarjeta = zona.querySelector(".tarjeta-arrastrable");
    ordenActual.push(tarjeta ? tarjeta.id : null);
  });
  if (ordenActual.includes(null)) {
    mensaje.textContent = "⚠ Debes colocar las 4 épocas en la línea de tiempo.";
    mensaje.className = "incorrecto";
    return;
  }
  const esCorrecto = ordenActual.every(function (id, indice) {
    return id === ordenCorrecto[indice];
  });
  if (esCorrecto) {
    mensaje.textContent = "✅ ¡Correcto! Ese es el orden cronológico de la historia de Japón.";
    mensaje.className = "correcto";
  } else {
    mensaje.textContent = "❌ El orden no es correcto. ¡Inténtalo de nuevo!";
    mensaje.className = "incorrecto";
  }
}
function reiniciarActividad() {
  const banco = document.getElementById("banco-tarjetas");
  const tarjetas = document.querySelectorAll(".tarjeta-arrastrable");
  const zonas = document.querySelectorAll(".zona-soltar");
  const mensaje = document.getElementById("mensaje-dd");
  tarjetas.forEach(function (tarjeta) {
    banco.appendChild(tarjeta);
  });
  zonas.forEach(function (zona) {
    zona.classList.remove("ocupada");
  });
  mensaje.textContent = "";
  mensaje.className = "";
}
document.addEventListener("DOMContentLoaded", function () {
  const tarjetas = document.querySelectorAll(".tarjeta-arrastrable");
  const zonas = document.querySelectorAll(".zona-soltar");
  const botonVerificar = document.getElementById("btn-verificar");
  const botonReiniciar = document.getElementById("btn-reiniciar");
  tarjetas.forEach(function (tarjeta) {
    tarjeta.setAttribute("draggable", "true");
    tarjeta.addEventListener("dragstart", coger);
  });
  zonas.forEach(function (zona) {
    zona.addEventListener("dragover", permitirSoltar);
    zona.addEventListener("dragleave", quitarResaltado);
    zona.addEventListener("drop", soltar);
  });
  if (botonVerificar) {
    botonVerificar.addEventListener("click", verificarOrden);
  }
  if (botonReiniciar) {
    botonReiniciar.addEventListener("click", reiniciarActividad);
  }
});
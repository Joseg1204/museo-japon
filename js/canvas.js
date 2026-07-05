document.addEventListener("DOMContentLoaded", function () {
  const lienzo = document.getElementById("lienzoJapon");
  if (!lienzo) return;
  const contexto = lienzo.getContext("2d");
  const centroX = lienzo.width / 2;
  const centroY = lienzo.height / 2;
  const radioCirculo = 60;
  const selectorColor = document.getElementById("colorRayo");
  const botonLimpiar = document.getElementById("btn-limpiar-canvas");
  const botonCirculo = document.getElementById("btn-dibujar-circulo");
  function dibujarCirculoCentral() {
    contexto.beginPath();
    contexto.arc(centroX, centroY, radioCirculo, 0, Math.PI * 2);
    contexto.fillStyle = "#BC002D";
    contexto.fill();
    contexto.closePath();
  }
  function dibujarRayo(x, y) {
    const angulo = Math.atan2(y - centroY, x - centroX);
    const inicioX = centroX + Math.cos(angulo) * radioCirculo;
    const inicioY = centroY + Math.sin(angulo) * radioCirculo;
    contexto.beginPath();
    contexto.moveTo(inicioX, inicioY);
    contexto.lineTo(x, y);
    contexto.strokeStyle = selectorColor ? selectorColor.value : "#8B1E2B";
    contexto.lineWidth = 4;
    contexto.lineCap = "round";
    contexto.stroke();
    contexto.closePath();
  }
  function limpiarLienzo() {
    contexto.clearRect(0, 0, lienzo.width, lienzo.height);
    contexto.fillStyle = "#FFFFFF";
    contexto.fillRect(0, 0, lienzo.width, lienzo.height);
    dibujarCirculoCentral();
  }
  lienzo.addEventListener("click", function (evento) {
    const rect = lienzo.getBoundingClientRect();
    const x = evento.clientX - rect.left;
    const y = evento.clientY - rect.top;
    dibujarRayo(x, y);
  });
  if (botonLimpiar) {
    botonLimpiar.addEventListener("click", limpiarLienzo);
  }
  if (botonCirculo) {
    botonCirculo.addEventListener("click", dibujarCirculoCentral);
  }
  limpiarLienzo();
});
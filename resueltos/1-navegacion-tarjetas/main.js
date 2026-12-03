/* Ejercicio 01 — inicialización y lectura de la rejilla en vivo */

document.addEventListener("DOMContentLoaded", function () {
  M.AutoInit();

  var fab = document.querySelector("[data-fab]");
  if (fab) {
    fab.addEventListener("click", function () {
      M.toast({
        html: "Anotado. Escríbenos a hola@altura.cafe y te confirmamos la fecha.",
        displayLength: 4200
      });
    });
  }

  var etiqueta = document.querySelector("[data-pantalla]");
  var nota = document.querySelector("[data-columnas]");
  var bloques = document.querySelectorAll("[data-bloque]");

  function medirRejilla() {
    var ancho = window.innerWidth;
    var pantalla;
    var columnas;
    var span;

    if (ancho <= 600) {
      pantalla = "s";
      columnas = "1 columna";
      span = 12;
    } else if (ancho <= 992) {
      pantalla = "m";
      columnas = "2 columnas";
      span = 6;
    } else if (ancho <= 1200) {
      pantalla = "l";
      columnas = "3 columnas";
      span = 4;
    } else {
      pantalla = "xl";
      columnas = "3 columnas";
      span = 4;
    }

    if (etiqueta) etiqueta.textContent = pantalla;
    if (nota) nota.textContent = columnas;
    bloques.forEach(function (bloque) {
      bloque.style.gridColumn = "span " + span;

      if (span === 12) {
        bloque.style.height = "22px";
      } else {
        bloque.style.height = "46px";
      }
    });
  }

  medirRejilla();
  window.addEventListener("resize", medirRejilla);
});

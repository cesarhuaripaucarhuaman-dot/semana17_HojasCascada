/* Ejercicio 03 — componentes del tema compilado */

document.addEventListener("DOMContentLoaded", function () {
  M.AutoInit();

  document.querySelectorAll("[data-aviso]").forEach(function (control) {
    control.addEventListener("click", function () {
      M.toast({
        html: "Tema propio: #0e7c70 y #b45309 compilados con Sass.",
        displayLength: 3200
      });
    });
  });
});

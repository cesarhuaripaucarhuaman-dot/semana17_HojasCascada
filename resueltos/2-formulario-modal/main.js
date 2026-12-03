/* Ejercicio 02 — validación, modal de términos y aviso */

document.addEventListener("DOMContentLoaded", function () {
  M.AutoInit();

  var formulario = document.getElementById("registro");
  var sede = document.getElementById("sede");
  var acepto = document.getElementById("acepto");
  var botonAceptar = document.querySelector("[data-aceptar]");

  function limpiarSede() {
    sede.selectedIndex = 0;
    M.FormSelect.init(sede);
  }

  formulario.addEventListener("submit", function (evento) {
    evento.preventDefault();

    var valido = formulario.checkValidity() && acepto.checked;

    if (!valido) {
      M.toast({
        html: "Revisa los campos marcados y acepta los términos.",
        displayLength: 3600
      });
      return;
    }

    var nombres = document.getElementById("nombres").value.trim();
    var primerNombre = nombres.split(" ")[0];

    M.toast({
      html: "Listo, " + primerNombre + ". Tu cupo quedó anotado para el sábado 13.",
      displayLength: 4200
    });

    formulario.reset();
    M.updateTextFields();
    limpiarSede();
  });

  formulario.addEventListener("reset", function () {
    window.setTimeout(function () {
      M.updateTextFields();
      limpiarSede();
    }, 0);
  });

  if (botonAceptar) {
    botonAceptar.addEventListener("click", function () {
      acepto.checked = true;
    });
  }
});

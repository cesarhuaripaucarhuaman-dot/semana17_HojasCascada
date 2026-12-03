/* Propuesto 02 — validación y aviso del formulario de contacto */

document.addEventListener("DOMContentLoaded", function () {
  M.AutoInit();

  var formulario = document.getElementById("contacto");
  var asunto = document.getElementById("asunto");
  var politica = document.getElementById("politica");
  var nombre = document.getElementById("nombre");
  var mensaje = document.getElementById("mensaje");

  function limpiarSelect() {
    asunto.selectedIndex = 0;
    M.FormSelect.init(asunto);
  }

  formulario.addEventListener("submit", function (evento) {
    evento.preventDefault();

    var asuntoElegido = asunto.value !== "";
    var datosAceptados = politica.checked;
    var camposValidos = formulario.checkValidity();
    var valido = camposValidos && asuntoElegido && datosAceptados;

    if (!valido) {
      var texto = "Revisa los campos marcados.";

      if (!asuntoElegido) {
        texto = "Elige un asunto para dirigir tu mensaje.";
      } else if (!datosAceptados) {
        texto = "Falta aceptar el uso de tus datos.";
      }

      M.toast({ html: texto, displayLength: 3600 });
      return;
    }

    var primerNombre = nombre.value.trim().split(" ")[0];

    M.toast({
      html: "Gracias, " + primerNombre + ". Respondemos en menos de un día hábil.",
      displayLength: 4200
    });

    formulario.reset();
    M.updateTextFields();
    limpiarSelect();
  });

  formulario.addEventListener("reset", function () {
    window.setTimeout(function () {
      M.updateTextFields();
      limpiarSelect();
    }, 0);
  });

  [nombre, mensaje].forEach(function (campo) {
    campo.addEventListener("input", function () {
      if (campo.value.trim().length > 0) {
        campo.classList.remove("invalid");
      }
    });
  });
});

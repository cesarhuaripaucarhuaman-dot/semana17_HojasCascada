/* Propuesto 03 — M.AutoInit() y los componentes del manual */

document.addEventListener("DOMContentLoaded", function () {
  M.AutoInit();

  var modal = document.getElementById("reserva");
  var fab = document.querySelector("[data-fab]");

  if (fab && modal) {
    fab.addEventListener("click", function () {
      M.Modal.getInstance(modal).open();
    });
  }
});

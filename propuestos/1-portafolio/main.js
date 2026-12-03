/* Propuesto 01 — portafolio */

document.addEventListener("DOMContentLoaded", function () {
  M.AutoInit();

  document.querySelectorAll("[data-lote]").forEach(function (enlace) {
    enlace.addEventListener("click", function () {
      M.toast({
        html: "<strong>" + enviarSeguro(enlace.getAttribute("data-lote")) +
          "</strong>: ficha disponible en barra. Escríbenos y te contamos la cosecha.",
        displayLength: 3800
      });
    });
  });

  var enlaces = document.querySelectorAll(".sidenav a");
  enlaces.forEach(function (enlace) {
    enlace.addEventListener("click", function () {
      var instancia = M.Sidenav.getInstance(document.getElementById("menu-portafolio"));
      if (instancia) instancia.close();
    });
  });
});

/* Evita inyectar HTML desde atributos en el aviso */
function enviarSeguro(texto) {
  var nodo = document.createElement("span");
  nodo.textContent = texto || "";
  return nodo.innerHTML;
}

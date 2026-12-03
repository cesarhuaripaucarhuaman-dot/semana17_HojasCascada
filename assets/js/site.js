/* ALTURA · cuaderno de barra — utilidades compartidas (Sesión 17) */
(function () {
  "use strict";

  document.querySelectorAll("[data-anio]").forEach(function (nodo) {
    nodo.textContent = String(new Date().getFullYear());
  });

  var pendientes = document.querySelectorAll("[data-revelar]");
  if ("IntersectionObserver" in window && pendientes.length) {
    var observador = new IntersectionObserver(
      function (entradas) {
        entradas.forEach(function (entrada) {
          if (entrada.isIntersecting) {
            entrada.target.classList.add("revelado");
            observador.unobserve(entrada.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    pendientes.forEach(function (nodo, i) {
      nodo.style.transitionDelay = (i % 4) * 60 + "ms";
      observador.observe(nodo);
    });
  } else {
    pendientes.forEach(function (nodo) {
      nodo.classList.add("revelado");
    });
  }

  var botonMenu = document.querySelector("[data-menu-boton]");
  var panelMenu = document.querySelector("[data-menu-panel]");
  if (botonMenu && panelMenu) {
    botonMenu.addEventListener("click", function () {
      var abierto = botonMenu.getAttribute("aria-expanded") === "true";
      botonMenu.setAttribute("aria-expanded", String(!abierto));
      panelMenu.hidden = abierto;
    });
    panelMenu.querySelectorAll("a").forEach(function (enlace) {
      enlace.addEventListener("click", function () {
        botonMenu.setAttribute("aria-expanded", "false");
        panelMenu.hidden = true;
      });
    });
  }

  document.querySelectorAll("[data-copiar]").forEach(function (boton) {
    boton.addEventListener("click", function () {
      var texto = boton.getAttribute("data-copiar");
      var original = boton.textContent;
      var confirmar = function () {
        boton.textContent = "Copiado";
        window.setTimeout(function () {
          boton.textContent = original;
        }, 1600);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(texto).then(confirmar).catch(function () {
          boton.textContent = "Selecciona y copia";
        });
      } else {
        boton.textContent = "Selecciona y copia";
      }
    });
  });
})();

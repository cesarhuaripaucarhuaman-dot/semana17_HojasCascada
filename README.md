# Sesión 17 — Materialize · ALTURA

Entrega de la **Sesión 17 — Materialize** del curso *Hojas de Estilo en Cascada
Avanzado (100000SI58)* de la UTP.

Los tres ejercicios resueltos y los cuatro propuestos están construidos sobre
una misma marca ficticia de café de especialidad (**ALTURA**, Barranco). No es
un requisito de la guía: es una decisión para que las siete páginas se lean como
un proyecto y no como siete demos sueltas.

- **Docente:** Antonio Arroyo Paz
- **Alumno:** César Huaripaucar
- **Año:** 2026 · Ciclo 2 de agosto
- **Framework:** Materialize 1.0.0 (CDN) + un tema compilado con Sass

---

## Cómo abrirlo

Los ejercicios 1, 2 y los cuatro propuestos cargan Materialize por CDN, así que
**necesitan internet**. Las fotos son locales (no dependen de terceros).

Desde la carpeta `altura-sesion17`:

```bash
# opción 1
python -m http.server 8080

# opción 2
npx http-server -p 8080
```

Luego abre <http://localhost:8080>.

También se puede abrir `index.html` con doble clic, pero un servidor local
evita restricciones del navegador y es la forma recomendada para revisar.

Comprobación rápida: F12 → **Network** → recargar. `materialize.min.css` y
`materialize.min.js` deben responder **200**.

---

## Qué incluye

| Parte | Ejercicio | Página |
| --- | --- | --- |
| Resuelto 1 | Barra de navegación, rejilla de tarjetas, botón flotante y pie | [`resueltos/1-navegacion-tarjetas/`](resueltos/1-navegacion-tarjetas/index.html) |
| Resuelto 2 | Formulario con validación, modal de términos y aviso (toast) | [`resueltos/2-formulario-modal/`](resueltos/2-formulario-modal/index.html) |
| Resuelto 3 | Materialize compilado con Sass y tema propio | [`resueltos/3-sass/`](resueltos/3-sass/index.html) |
| Propuesto 1 | Portafolio con menú móvil y cuatro tarjetas `card-image` | [`propuestos/1-portafolio/`](propuestos/1-portafolio/index.html) |
| Propuesto 2 | Formulario de contacto con asunto, validación y toast | [`propuestos/2-contacto/`](propuestos/2-contacto/index.html) |
| Propuesto 3 | Pestañas, acordeón, modal y botón flotante con `M.AutoInit()` | [`propuestos/3-componentes/`](propuestos/3-componentes/index.html) |
| Propuesto 4 | La misma tarjeta en Materialize, Bootstrap 5 y CSS propio | [`propuestos/4-tres-enfoques/`](propuestos/4-tres-enfoques/index.html) |

Además: menú principal (`index.html`), este README, `CUESTIONARIO.md` y el
código fuente del tema Sass en `resueltos/3-sass/`.

---

## Estructura

```
altura-sesion17/
├── index.html                     menú de la entrega
├── README.md
├── CUESTIONARIO.md
├── assets/
│   ├── css/
│   │   ├── base.css               identidad + piel de Materialize
│   │   └── menu.css               solo el índice
│   ├── js/site.js                 año, aparición, copiar, menú móvil
│   └── img/                       15 fotos locales + favicon
├── resueltos/
│   ├── 1-navegacion-tarjetas/     index.html · estilo.css · main.js
│   ├── 2-formulario-modal/        index.html · estilo.css · main.js
│   └── 3-sass/
│       ├── index.html
│       ├── estilo.css · main.js
│       ├── package.json
│       ├── LEEME.md               pasos de Windows
│       ├── src/custom.scss        dos variables + @import
│       └── dist/custom.css        CSS compilado incluido
└── propuestos/
    ├── 1-portafolio/              index.html · estilo.css · main.js
    ├── 2-contacto/                index.html · estilo.css · main.js
    ├── 3-componentes/             index.html · estilo.css · main.js
    └── 4-tres-enfoques/           index.html · estilo.css
```

Cada página tiene su **HTML, su CSS y su JavaScript en archivos separados**.
Solo el propuesto 4 no lleva JS propio porque no usa componentes interactivos.

---

## Los ejercicios, uno por uno

### Resuelto 1 — Barra, rejilla y flotante

- Barra `nav` con `brand-logo`, enlaces `hide-on-med-and-down` y menú lateral
  (`sidenav` + `sidenav-trigger` con `data-target`).
- Tres tarjetas `col s12 m6 l4` con imagen, contenido y acción.
- Botón flotante con `waves-effect` y tooltip; al pulsarlo muestra un `toast`.
- **Extra didáctico:** un panel "rejilla en vivo" que indica el breakpoint
  actual (`s`, `m`, `l`, `xl`) y dibuja cuántas columnas ocupa cada tarjeta.
- Pie de página y enlaces de vuelta al índice.

### Resuelto 2 — Reserva con modal

- Formulario con `input-field`, etiquetas flotantes, `select` y `textarea` con
  contador de caracteres.
- Validación con `required`, `type="email"`, `minlength`, mensajes `data-error`
  y `data-success`.
- Modal de términos (`modal-trigger` + `modal-close`) y aviso final con
  `M.toast()`.
- Al enviar: se valida también la casilla y la sede; el formulario se limpia y
  `M.updateTextFields()` reposiciona las etiquetas.

### Resuelto 3 — Tema compilado con Sass

- `src/custom.scss` redefine **antes** del `@import`:

  ```scss
  $primary-color: #0e7c70;
  $secondary-color: #b45309;
  @import "materialize";
  ```

- `dist/custom.css` está incluido y se generó de verdad con Sass 1.108.2 sobre
  Materialize 1.0.0: **8 052 líneas, ~157 KB**.
- La página usa ese CSS (no el CDN para estilos) y muestra botones, flotante,
  campo, interruptor, casilla y barra de progreso con el tema aplicado.
- Los pasos completos para Windows están en
  [`resueltos/3-sass/LEEME.md`](resueltos/3-sass/LEEME.md). El punto clave es
  que las variables de Materialize usan `!default`: si se definen después del
  `@import`, se ignoran.

### Propuesto 1 — Portafolio

- Portada de presentación con imagen y texto, barra con menú móvil y pie.
- Cuatro tarjetas `col s12 m6 l3` con `card-image`, etiqueta de origen y acción.
- **1 columna en móvil, 2 en tableta y 4 en laptop**, tal como pide el
  enunciado.
- Colores pedidos con clases de la paleta de Materialize (`blue-grey darken-4`
  para barra y pie, `cyan darken-4` para el panel y el botón).

### Propuesto 2 — Contacto

- Campos: nombre, correo, asunto (`select`), mensaje (`materialize-textarea`)
  y casilla de aceptación.
- Validación visual con `validate` y mensajes propios con `data-error`.
- Se comprueban además el asunto y la casilla con JS; el toast indica qué falta.
- Panel lateral oscuro con datos de contacto; probado en móvil y escritorio.

### Propuesto 3 — Manual de la barra

- Pestañas (`tabs`) para métodos, equipos y agenda.
- Acordeón (`collapsible`) con preguntas frecuentes.
- Modal de reserva abierto por un botón y por el botón flotante.
- Panel lateral que explica qué activa `M.AutoInit()` y qué ocurre si se omite:
  el CSS se ve, pero pestañas, acordeón, modal y tooltip dejan de responder.

### Propuesto 4 — Una tarjeta, tres enfoques

- La misma tarjeta (Geisha N.º 05 · 250 g · S/ 68) con la misma foto:
  - **A. Materialize:** `card`, `card-image`, `card-action`.
  - **B. Bootstrap 5:** `card`, `card-img-top`, `card-body`, `btn`.
  - **C. CSS propio:** roles Material 3, esquinas y elevación propias.
- Tabla comparativa con **líneas contadas en estos archivos**:

  | Criterio | Materialize | Bootstrap 5 | CSS propio |
  | --- | --- | --- | --- |
  | HTML de la tarjeta | 15 líneas | 12 líneas | 15 líneas |
  | CSS específico | 0 (piel en base.css) | 0 (lo trae Bootstrap) | 93 líneas |
  | Aspecto | Material 1, plano y con sombra | Neutro, azul de marca | Material 3 editorial |
  | Personalización | 2 variables Sass + recompilar | variables `--bs-*` y utilidades | control total |
  | Mantenimiento | 1.0.0 sin releases recientes | activo | según el equipo |

- **Decisión:** para un proyecto nuevo y mantenible, **Bootstrap 5**; si se
  exige Material 3, **Material Web** (sesión 16); para una pieza de marca
  pequeña, **CSS propio**. Materialize queda para aprender, prototipar o
  mantener proyectos existentes.

---

## Diseño y decisiones

La guía pide "personalizar diseño y contenido". En vez de usar la apariencia de
fábrica, cada página comparte una identidad de laboratorio de café:

- **Paleta:** fondo casi negro (`#080c11`), superficie (`#0f1620`), texto claro
  (`#e8f1f8`) y acentos eléctricos: menta (`#3fe0c5`) y lima (`#c8f26a`). Los
  ejercicios además usan clases de la paleta de Materialize (`blue-grey
  darken-4`, `cyan darken-4`) donde la consigna lo pide.
- **Tipografía:** *Space Grotesk* para títulos (geométrica, técnica), *Inter*
  para texto e *IBM Plex Mono* para etiquetas, cifras y código.
- **Textura:** retícula de 44 px y halo de luz de laboratorio, filetes finos,
  sombras duras desplazadas y sellos; las tarjetas se elevan con un brillo
  menta al pasar el cursor.
- **`assets/css/base.css`** se carga **después** de `materialize.min.css`:
  ordena la tipografía, ajusta la piel de los componentes (nav, tarjetas,
  modal, toast, pestañas, acordeón) sin tocar la rejilla ni el JavaScript.
- **Imágenes locales** en `assets/img` (ninguna se descarga en tiempo de
  ejecución) y fuentes/iconos por Google Fonts.
- **Accesibilidad:** textos alternativos, `aria-label` en menús y botones,
  foco visible, contraste alto y respeto a `prefers-reduced-motion`.

---

## Rúbrica (según la guía)

| Criterio | Dónde se ve |
| --- | --- |
| Rejilla, componentes y efectos (40 %) | Rejilla `s/m/l` en resuelto 1 y propuesto 1; tarjetas, modal, tabs, collapsible, FAB, toast y un tema compilado |
| Diseño responsivo (25 %) | 1/2/3 y 1/2/4 columnas, menús laterales, apilado de formularios y paneles; probado de 390 a 1440 px |
| Orden y legibilidad (15 %) | HTML semántico, CSS comentado por bloques, JS con funciones cortas y nombres claros |
| Creatividad y presentación (20 %) | Marca ALTURA, sistema visual de laboratorio propio, panel de rejilla en vivo y comparativa medida |

---

## Pruebas realizadas

- Navegación entre el índice y las siete páginas (ida y vuelta).
- Menús laterales en móvil; cierre al elegir un enlace.
- Rejilla de 1, 2, 3 y 4 columnas en varios anchos.
- Validación de ambos formularios (válido, inválido, limpieza y etiquetas).
- Modal de términos y modal de reserva (apertura y cierre).
- Toast del formulario, del FAB y del ejercicio 3.
- Pestañas y acordeón del propuesto 3.
- Tema Sass: colores `#0e7c70` y `#b45309`, foco del campo y barra de progreso.
- Consola sin errores y sin enlaces locales roto.

---

## Notas

- Los datos (cafés, fechas, precios, correo) son ficticios y solo tienen fines
  académicos.
- El proyecto se escribió para esta práctica; la marca y los textos son propios.
- Materialize 1.0.0 se usa por CDN porque así lo pide la guía; su estado de
  mantenimiento se explica en el cuestionario y en el propuesto 4.

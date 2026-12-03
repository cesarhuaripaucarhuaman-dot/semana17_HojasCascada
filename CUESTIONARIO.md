# Cuestionario — Sesión 17: Materialize

**Curso:** Hojas de Estilo en Cascada Avanzado (100000SI58) — UTP
**Alumno:** César Huaripaucar
**Docente:** Antonio Arroyo Paz

---

## 1. ¿Qué es Materialize, en qué se basa y quién lo creó? ¿Cuál es su versión estable?

Materialize es un **framework de CSS y JavaScript de código abierto** que aplica
las guías de **Material Design** de Google mediante clases sobre HTML corriente.
No usa componentes web: se escribe `<nav class="teal">` o
`<div class="card">` y el framework aporta el estilo, parecido a Bootstrap pero
con la estética Material.

Se basa en la **primera generación de Material Design** (2014), no en Material 3.
Fue creado en **2014 por estudiantes de la Universidad Carnegie Mellon** y su
**versión estable es la 1.0.0**, que no recibe actualizaciones frecuentes. Por
eso sirve para aprender, prototipar o mantener proyectos existentes, pero un
proyecto nuevo de larga duración debería evaluar alternativas mantenidas.

---

## 2. ¿Cómo funciona la rejilla? Interpreta `col s12 m6 l4`.

La rejilla tiene **12 columnas** y se arma con tres piezas:

- `container`: centra el contenido y limita el ancho.
- `row`: agrupa las columnas y reparte el espacio.
- `col`: indica cuántas de las 12 columnas ocupa cada elemento en cada tamaño.

Los prefijos corresponden a los anchos de pantalla:

| Prefijo | Pantalla | Ancho |
| --- | --- | --- |
| `s` | móvil | hasta 600 px |
| `m` | tableta | más de 600 px |
| `l` | laptop | más de 992 px |
| `xl` | pantalla grande | más de 1200 px |

`col s12 m6 l4` significa:

- **Móvil (`s12`):** ocupa las 12 columnas → **1 columna**.
- **Tableta (`m6`):** ocupa 6 de 12 → **2 columnas** por fila.
- **Laptop (`l4`):** ocupa 4 de 12 → **3 columnas** por fila.

En el resuelto 1 la tercera tarjeta usa `m12` para bajar sola en tableta y en el
propuesto 1 las cuatro tarjetas usan `s12 m6 l3` para pasar de 1 a 2 y a 4
columnas. Las columnas que no caben en la fila bajan automáticamente.

---

## 3. ¿Para qué sirve `M.AutoInit()`? Ejemplo de un componente que deja de funcionar.

`M.AutoInit()` **inicializa todos los componentes interactivos** de la página:
menú lateral (`sidenav`), modales, pestañas, acordeón (`collapsible`),
`select`, tooltips, botones flotantes con tooltip, etc. Se llama normalmente
cuando el DOM está listo:

```js
document.addEventListener("DOMContentLoaded", function () {
  M.AutoInit();
});
```

**Ejemplo:** el menú lateral del resuelto 1. El HTML y el CSS se ven bien sin
la llamada, porque el `sidenav` está oculto por CSS, pero al pulsar el ícono de
hamburguesa **no pasa nada**: no hay instancia de JavaScript que lo abra. Lo
mismo ocurre con el modal del resuelto 2 o con las pestañas del propuesto 3.

También se puede inicializar por componente:
`M.Modal.init(document.querySelectorAll(".modal"))`.

---

## 4. Tres ventajas y dos limitaciones. ¿Por qué evaluar su mantenimiento?

**Ventajas**

1. **Estilo Material inmediato:** con pocas clases se obtiene una interfaz
   coherente (barra, tarjetas, formularios, botones).
2. **Rejilla simple y responsiva:** el sistema de 12 columnas con prefijos
   `s/m/l/xl` se entiende rápido y resuelve la adaptación sin media queries
   propias.
3. **Componentes con animación y documentación clara:** ondas
   (`waves-effect`), sombras (`z-depth-*`), modales, pestañas y ejemplos
   oficiales; además, el tema se puede cambiar con Sass.

**Limitaciones**

1. **Poco mantenimiento reciente:** la versión estable es 1.0.0 y no hay
   releases periódicos.
2. **Material Design original:** no incorpora Material 3 (roles dinámicos,
   nuevas formas y tipografía). Además, si no se personaliza, el aspecto es
   reconocible y depende de Material Icons.

**Por qué evaluar el mantenimiento:** un framework sin releases puede acumular
problemas de compatibilidad con navegadores, errores sin corregir y
documentación desactualizada. En un proyecto nuevo eso se traduce en deuda
técnica y en tener que migrar más adelante. Para aprender o para un prototipo de
90 minutos no importa; para un producto de años, sí.

---

## 5. Diferencias con Bootstrap y Material Web. ¿Qué controlan `$primary-color` y `$secondary-color`?

**Materialize vs. Bootstrap**

- Materialize aplica **Material Design** con clases y trae su propio JS sin
  jQuery. Bootstrap es un sistema **utility-first** (clases de espaciado, color,
  flex) con una estética neutra y un ecosistema y mantenimiento muy activos.
- En Bootstrap la personalización se hace sobre todo con variables CSS
  (`--bs-primary`, etc.) y utilidades; en Materialize se recompila con **Sass**.

**Materialize vs. Material Web**

- Material Web (sesión 16) usa **componentes web** (`md-filled-button`,
  `md-outlined-text-field`), con estilos encapsulados en Shadow DOM y
  Material 3. Se importa como módulos ES (importmap) y se tematiza con tokens
  `--md-sys-color-*`.
- Materialize no usa componentes web: son etiquetas HTML normales con clases y
  estilos globales. Es más simple de empezar, pero menos encapsulado y con
  Material 1.

**Variables Sass**

- `$primary-color` controla el **fondo de la barra de navegación y del pie**, y
  el color de texto de las pestañas.
- `$secondary-color` controla **botones, botón flotante, línea y etiqueta de los
  campos al enfocar, interruptores, casillas y barras de progreso**.

En el resuelto 3 se compilan `#0e7c70` y `#b45309`; por eso la barra y el pie se
ven verde azulado, y botones, FAB, foco e interruptor en ámbar oscuro. El orden
importa: Materialize declara sus variables con `!default`, así que deben
definirse **antes** del `@import`.

---

## Referencias

- Materialize — Documentación oficial: <https://materializecss.github.io/materialize>
- Material Design — Guías: <https://m3.material.io>
- Google Fonts — Material Icons: <https://fonts.google.com/icons>
- Recio García, T. *HTML5, CSS3 y jQuery*. RA-MA.
- Orós Cabello, J. C. *Diseño de páginas Web con XHTML, JavaScript y CSS*. RA-MA.

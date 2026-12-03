# Ejercicio 03 — Materialize con Sass

Esta carpeta ya trae el resultado compilado (`dist/custom.css`), así que
`index.html` se puede abrir sin instalar nada. Para rehacer la compilación
desde cero, sigue estos pasos en Windows.

## 1. Instalar Node.js LTS

1. Entra a <https://nodejs.org> y descarga el instalador `.msi` para Windows.
2. Ejecuta el instalador y mantén marcada la opción **Add to PATH**.
3. Cierra y vuelve a abrir CMD o VS Code para que Windows reconozca los comandos.
4. Verifica:

```bat
node -v
npm -v
```

> Si PowerShell bloquea los scripts, usa el Símbolo del sistema (CMD).

## 2. Preparar el proyecto

Desde la raíz de la entrega:

```bat
cd altura-sesion17\resueltos\3-sass
npm install
```

Esto instala `materialize-css@1.0.0` y `sass` (ver `package.json`).

## 3. Compilar el tema

```bat
npx sass --quiet --load-path=node_modules/materialize-css/sass src/custom.scss dist/custom.css
```

También puedes usar el atajo del proyecto:

```bat
npm run compilar
```

`--quiet` oculta las advertencias de funciones antiguas de Sass que usa
Materialize; sin esa opción la compilación también termina bien.

## 4. Abrir la página

Abre `index.html` (mejor con un servidor local desde la raíz de la entrega):

```bat
cd ..\..\..
python -m http.server 8080
```

Luego visita <http://localhost:8080/resueltos/3-sass/>.

## Qué editar

`src/custom.scss`:

```scss
// 1. Colores propios (antes del import)
$primary-color: #0e7c70;
$secondary-color: #b45309;

// 2. Importar Materialize completo
@import "materialize";
```

- `$primary-color` → fondo de la barra de navegación, pie de página y texto de pestañas.
- `$secondary-color` → botones, botón flotante, línea de campos activos,
  interruptores, casillas y barras de progreso.

## Por qué el orden importa

Materialize declara sus variables con `!default`. Sass usa el valor que ya
existe antes del `@import`; si defines tus colores después, se ignoran y
vuelven los valores de fábrica.

## Comprobación

1. Barra y pie en `#0e7c70`.
2. Botón, flotante e interruptor en `#b45309`.
3. Al enfocar el campo de correo, la línea y la etiqueta toman el secundario.
4. `dist/custom.css` pesa alrededor de 157 KB y tiene ~8 000 líneas: es el
   framework completo teñido con dos variables.
5. Cambia un color, recompila y recarga: la página entera cambia sin tocar
   `node_modules`.

## Notas de esta entrega

- `dist/custom.css` se generó con Sass 1.108.2 sobre Materialize 1.0.0 y se
  incluye sin `node_modules`, para que la carpeta no pese cientos de MB.
- El JavaScript de Materialize se carga por CDN en `index.html`; en el
  laboratorio se puede apuntar a `node_modules/materialize-css/dist/js/materialize.min.js`
  como indica la guía.

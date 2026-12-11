# Iconografía

Los clientes del POS (escritorio, móvil, web y la consola de operaciones) dibujan sus iconos con Font Awesome Pro 7.3.1, familia Sharp, el estándar de la empresa ([ADR-35](decisions/component-library.md) y [TASK-989](https://github.com/developer-implementos/pos-platform/issues/989)). Los estilos disponibles son tres: sólido, regular y duotono sólido. Las reglas del producto están en el `AGENTS.md` de POS Platform y la implementación compartida en `libs/shared/frontend/ui`, con el alias `@pos-platform/ui`.

## De dónde salen los iconos

- **Un paquete privado de la empresa, `@developer-implementos/icons`.** Trae solo la hoja base de Font Awesome, los tres estilos Sharp y sus webfonts, sin cambios respecto del fabricante, más su licencia. Se instala desde el registro privado de la organización, igual que el resto de `@developer-implementos/*` ([acceso a los paquetes privados](monorepo.md#paquetes-privados-de-la-empresa)), con versión exacta.
- **Alojado con la aplicación.** La hoja global de cada cliente importa `@developer-implementos/icons/sharp.css` y el build copia los webfonts junto al bundle. Los iconos se sirven desde el mismo origen: no hay Kit, CDN ni token de Font Awesome, funcionan sin conexión en Tauri y Capacitor, y la CSP no cambia (`font-src 'self' data:`).
- **Configuración única.** `providePosUi()` configura la capa de diseño con `icons: { family: 'sharp', style: 'solid' }`.

## Cómo se dibuja un icono

- **`<ui-icon name="…">`** de `@developer-implementos/ui/icon` es la forma normal de dibujar un icono.
  - Los nombres son de tipo `PosIconName`. `POS_ICON_NAMES` es la lista cerrada y revisada de nombres que usa el producto; un nombre fuera de ella no compila.
  - Una prueba del producto comprueba que el paquete instalado define cada nombre de la lista.
- **`posIconClass(nombre)`** solo donde el motor recibe una cadena de clases en lugar de un componente: el input `icon` de `p-button` o de un `MenuItem`. Emite las mismas clases que `<ui-icon>`.
- **Accesibilidad.** Un icono es decorativo por defecto y queda oculto con `aria-hidden`. Lleva `label` solo cuando su significado no está en el texto vecino. Los botones de solo icono conservan su nombre accesible y su tooltip, según las reglas de diseño del producto.
- **Colores forzados.** Los glifos son texto: en alto contraste de Windows toman el color del sistema sin reglas propias.

## Tamaños

- **Iconos decorativos grandes.** Usan Sharp Duotone Solid (`family="duotone"`, capa secundaria al 40 %) en la caja `pos-icon-confirm`, de 48 px, en las confirmaciones.
- **Métricas.** Las dibuja `ui-metric-card` con su propio icono; el producto solo elige el nombre ([TASK-978](https://github.com/developer-implementos/pos-platform/issues/978)).
- **Estados vacíos.** Los dibuja `ui-empty-state` con su propio disco de icono; el producto solo elige el nombre del icono, siempre explícito ([decisión del 04-12-2026](decisions/component-library.md#decisión-del-04-12-2026-cabeceras-y-estados-vacíos)).
- **Encabezado.** Iconos de acción de 24 px en botones de 44 × 44 px; la lupa del buscador a 20 px y el indicador del perfil a 16 px.
- **El glifo mide 13/16 de su caja.** Font Awesome dibuja en todo el em; la iconografía anterior dejaba 3/32 de margen por lado. Con esa proporción se conserva el área pintada y el diseño de cada pantalla: en el encabezado, los glifos miden unos 20, 16 y 13 px.
- **Comparar el área pintada, no el tamaño nominal.** El tamaño de una fuente no equivale al dibujo visible. El grosor tampoco se simula con sombras, contornos CSS ni `font-weight`.

La caja vive en la capa `components` de la hoja global, para que las utilidades responsivas puedan ajustarla.

## Control animado del menú

`MenuToggleIconComponent` es la única excepción a Font Awesome. Es un SVG propio de 24 px con tres barras y un chevron izquierdo, con trazo de 2,25 en una cuadrícula de 24 y extremos redondos. Un glifo de fuente cambia de una vez y no puede llevar las barras al chevron con una transición reversible.

- Al expandir la navegación, las barras se acortan y aparece el chevron. `vector-effect="non-scaling-stroke"` conserva el grosor y los extremos durante el cambio de longitud.
- La transición de 180 ms afecta solo transformaciones y opacidad, se invierte sin colas ni temporizadores y se desactiva con `prefers-reduced-motion: reduce`.
- El SVG usa `currentColor` y es decorativo; el botón conserva su etiqueta, tooltip, `aria-expanded` y área de 44 × 44 px.
- El componente recibe el estado real del menú (`expanded`, que deriva de `SideNavState`) y no administra navegación ni persistencia.
- Lo usa el botón «Menú» del encabezado, que va después del logo en la sucursal y en la consola de operaciones y muestra el texto a la derecha del icono; bajo 375 px queda solo el icono ([TASK-965](https://github.com/developer-implementos/pos-platform/issues/965), [TASK-1003](https://github.com/developer-implementos/pos-platform/issues/1003)). El mismo botón oculta el menú en escritorio y lo abre sobre la pantalla hasta 800 px.

## Licencia

- **Licencia comercial.** Font Awesome Pro se usa con la licencia comercial que la empresa ya tiene para sus productos. Permite incrustar los iconos en aplicaciones; no permite distribuir copias sueltas a quien no tiene un puesto de la licencia.
- **Ningún archivo Pro en los repositorios.** Ni POS Platform ni POS Docs contienen hojas, webfonts ni SVG de Font Awesome Pro. Llegan solo dentro del paquete privado, cuyo acceso se limita a las personas con un puesto de la licencia. Una prueba de la cadena de suministro del producto falla si alguno se versiona.
- **Aviso en cada cliente.** Cada cliente publica el `LICENSE.txt` del paquete en `third-party-licenses/font-awesome-pro/` de su artefacto.
- **Política de licencias.** Admite la licencia `LicenseRef-FontAwesome-Pro` como una excepción comercial acotada al nombre exacto `@developer-implementos/icons`, con su evidencia.

## Agregar un icono

1. Elegir el nombre de Font Awesome en la familia Sharp.
2. Agregarlo a `POS_ICON_NAMES`.
3. Usarlo con `<ui-icon>` o, donde el motor pida clases, con `posIconClass`.

No hay generador ni catálogo que regenerar: el paquete trae todos los iconos de la familia Sharp en los tres estilos. Agregar otro estilo, como `light` o `thin`, cambia la decisión de la biblioteca de la empresa y suma su webfont a cada build.

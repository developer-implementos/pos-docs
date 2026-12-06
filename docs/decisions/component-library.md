# ADR-35 · implementos-ui como biblioteca de componentes de los clientes

**Estado:** propuesta (RFC) del 02-12-2026 de [TASK-968](https://github.com/developer-implementos/pos-platform/issues/968), aceptada por el responsable del producto el mismo día: «acepto todo lo que necesites. usaremos font-awesome pro.», con lo que se resuelve también la iconografía de [TASK-973](https://github.com/developer-implementos/pos-platform/issues/973). Su pedido fue: «yo lo instalaría y migraría a angular 22», después «pero nosotros no usamos primeng22, usamos implementos-ui» y finalmente «si. has todo eso de forma enterprise-grade, sin parches y como lo harian las bigtechs». La propuesta continúa a [TASK-963](https://github.com/developer-implementos/pos-platform/issues/963), que adoptó el preset de la empresa como fuente copiada. Se implementa con las unidades del [plan de trabajo](#plan-de-trabajo). Este ADR no acredita implementación, despliegue en QA ni homologación. Enmendado el 03-12-2026 en el origen de los iconos: ver la [enmienda](#enmienda-del-03-12-2026-origen-de-los-iconos).

**Decisión:**

- **Los clientes del POS usan la biblioteca de la empresa, `@developer-implementos/ui`, y no PrimeNG.** Aplica a escritorio, móvil, web y la consola de operaciones.
  - Los componentes de la capa de diseño (`ui-*`) son la primera opción.
  - El motor (`@developer-implementos/ui-engine`) cubre solo lo que esa capa todavía no ofrece, mediante una lista de excepciones explícita.
- **El salto a Angular 22 se hace sobre el motor de la empresa, no sobre PrimeNG 22.**
  - El motor es una bifurcación MIT de PrimeNG 21 que conserva los selectores `p-*` y su API.
  - Por eso el cambio de versión no cambia pantallas ni requiere una licencia comercial.
- **La migración avanza en dos capas y por familias, nunca de golpe.**
  - Primero un bloque atómico: Angular 22, TypeScript 6 y el motor, sin cambio visual intencional.
  - Después, la capa de diseño por familias de componentes, en PR chicas que se revierten por separado.
- **Ningún parche local.** Lo que la capa de diseño no ofrece se pide a implementos-ui con el caso del POS. Mientras tanto, se resuelve con el motor dentro de la lista de excepciones, no con estilos, sobrescrituras ni copias.
- **Una guarda impide retroceder y mide el avance.**
  - Una regla de lint con trinquete prohíbe nuevos usos directos del motor donde exista un equivalente `ui-*`.
  - El conteo solo baja.
- **La iconografía es Font Awesome Pro, familia Sharp, el estándar de la empresa.** Reemplaza a Phosphor en todos los clientes. Los archivos llegan con el paquete privado de la empresa `@developer-implementos/icons` y se empaquetan con el artefacto; no se usa el Kit por CDN ni el registro de Font Awesome, porque los clientes deben funcionar sin conexión y la CSP no se amplía ([enmienda del 03-12-2026](#enmienda-del-03-12-2026-origen-de-los-iconos)).
- **La dependencia es una prerelease fijada con exactitud mientras no exista la 1.0.**
  - Se actualiza de forma deliberada, nunca por rango.
  - Pasa al canal estable cuando implementos-ui publique su 1.0.

## Qué resuelve

- **El preset copiado.** [TASK-963](https://github.com/developer-implementos/pos-platform/issues/963) solo incorporó como fuente el preset de la empresa, sobre PrimeNG 21. Las pantallas siguen en PrimeNG: 83 archivos y unos 280 imports en la revisión `2f606788` del producto. El POS se parece a los demás productos de la empresa, pero no comparte sus componentes, su accesibilidad ni sus correcciones.
- **El bloqueo de Angular 22.**
  - PrimeNG 21 solo acepta Angular 21.
  - PrimeNG 22 dejó de publicarse con licencia MIT: usa la PrimeUI License, con clave de licencia y pago por desarrollador sobre ciertos umbrales.
  - La política de licencias del producto solo admite licencias permisivas.
  - Quedarse en Angular 21 solo pospone el problema: su soporte termina según la política de 18 meses de Angular.
- **Los parches propios de la UI.** El POS mantiene directivas y pass-through propios para corregir comportamientos de PrimeNG:
  - el foco inicial de los diálogos;
  - el botón para mostrar la contraseña;
  - los tooltips de controles internos;
  - el estado ocupado de los botones.

  El motor de la empresa ya corrige varios de ellos, y la capa de diseño resuelve el resto como contrato propio.

## Lo que se encontró

Evidencia leída en el repositorio de implementos-ui, en la revisión `a89c871495`, y en el producto, en `2f606788`.

- **Dos capas con costos distintos.**
  - El motor conserva `p-*`, las variables `--p-*` y la API de PrimeNG 21, y trae el schematic `migrate-from-primeng`, que reescribe imports y providers.
  - La capa de diseño ofrece componentes `ui-*` con API propia: `uiButton`, `ui-input`, `ui-select`, `ui-dialog`, `ui-data-table`, `ui-banner`, `ui-badge`, `ui-page-header`, `ui-metric-card`, `ui-empty-state` y otros.
- **Ambas capas exigen Angular 22 y se publican como `1.0.0-next.1`, sin canal `latest`, en GitHub Packages.** El registro es privado y requiere un token de lectura. Ningún otro producto de la empresa los consume todavía.
- **Equivalencias.**
  - Cada módulo de PrimeNG que usa el POS tiene equivalente directo en el motor.
  - En la capa de diseño, la mayoría tiene un equivalente directo o parcial.
  - Sin equivalente: el interruptor, la barra de progreso, el menú emergente y el rango de fechas.
- **Brechas parciales**, verificadas contra el uso real del POS:
  - Un diálogo más ancho que 800 px, para el contenido tabular.
  - El detalle libre de la tarjeta de métricas.
- **Lo que parecía una brecha y no lo es.** El filtro del selector ya tiene etiqueta, el selector usa su propia etiqueta (que puede ocultarse visualmente) y el diálogo asocia Escape a su botón de cierre por diseño. En esos casos el POS adopta el contrato de la biblioteca.
- **Pedidos upstream.** Las seis brechas se pidieron a implementos-ui en [TASK-979](https://github.com/developer-implementos/pos-platform/issues/979).
- **Iconografía.**
  - Los componentes compuestos de la empresa reciben nombres de Font Awesome.
  - El POS usa Phosphor Bold y Duotone, con su generador y su guía de [iconografía](../iconography.md).
- **Comportamientos del motor que cambian contratos del POS.**
  - El pass-through del diálogo de confirmación sale de su propia sección.
  - La raíz del pass-through de la tabla cambia de nombre.
  - La contraseña ya trae un botón accesible para mostrarla.
  - Escape cierra solo la capa superior.
  - El foco inicial y su retorno ocurren al renderizar.

## Estrategia

1. **Acceso al registro.**
   - El repositorio asocia el scope de la empresa al registro privado.
   - El token se lee de una variable de entorno, nunca de un archivo versionado.
   - La CI del fleet y Renovate reciben un token de solo lectura con el mínimo privilegio.
   - El diagnóstico del equipo informa cuando falta el acceso.
2. **Preparación en Angular 21.**
   - Se retiran dependencias sin uso.
   - Renovate agrupa los cambios que no se instalan por separado.
   - Se revisan las expresiones de plantilla que la migración de Angular 22 cambiaría.
3. **Bloque atómico: Angular 22, TypeScript 6 y el motor.**
   - Es una sola PR porque ninguna mitad compila sin la otra.
   - El schematic de la empresa reemplaza PrimeNG.
   - El preset publicado reemplaza la copia de TASK-963.
   - Se ajustan los comportamientos del motor que cambian contratos.
   - Se compara con capturas antes y después, todos los recorridos de navegador y la compilación nativa.
4. **Fundaciones de la capa de diseño.**
   - Un solo provider, con las opciones propias del POS aplicadas mediante la configuración pública del motor.
   - Estilos globales, con las colisiones con Tailwind auditadas.
   - Textos en español de la empresa.
   - La guarda de lint con su lista de excepciones.
5. **Migración por familias**, cada una con sus pruebas, capturas y recorridos:
   - acciones y formularios;
   - mensajes y estados;
   - diálogos;
   - tablas;
   - cabeceras, métricas y estados vacíos.
6. **Cierre.**
   - Se retiran PrimeNG y los parches que quedaron sin uso.
   - Se reescriben las reglas de diseño y la documentación.
   - Se pasa a la versión estable.

## Seguridad y operación

- **Registro y credenciales.**
  - El registro privado es una dependencia de la instalación.
  - El token es de solo lectura, vive como secreto de la organización y no se versiona.
  - Sin el token, la instalación falla con un diagnóstico, no con un error genérico.
- **Licencias y suministro.**
  - La licencia de la biblioteca es MIT y se registra en la política de licencias y en el inventario de la cadena de suministro.
  - La integridad del lockfile mantiene su verificación.
- **Font Awesome Pro.**
  - Se usa con la licencia comercial que la empresa ya tiene para sus productos, no con una licencia nueva por desarrollador. Es la diferencia con PrimeNG 22, que habría sumado un costo y una clave propios del POS y lo habría alejado de la biblioteca de la empresa.
  - La política de licencias la registra como una excepción comercial acotada al paquete `@developer-implementos/icons` (`LicenseRef-FontAwesome-Pro`), con su evidencia.
  - Ningún archivo Pro se versiona en POS Platform ni en POS Docs, que es público y no los publica; llegan solo con el paquete privado ([enmienda](#enmienda-del-03-12-2026-origen-de-los-iconos)).
- **Prerelease.**
  - Una versión `next` puede romper.
  - La versión se fija exacta y cada actualización es una PR deliberada con sus recorridos.
- **Reversión.**
  - Cada unidad se revierte con un squash.
  - El bloque atómico revierte también el lockfile.
  - No hay datos ni contratos HTTP involucrados.

## Alternativas descartadas

- **Quedarse en Angular 21 con PrimeNG 21.** Posterga el problema hasta que termine el soporte de Angular 21 y mantiene los parches propios.
- **PrimeNG 22 con licencia comercial.**
  - Introduce un costo por desarrollador y una clave de licencia en el producto.
  - Aleja al POS de la biblioteca de la empresa.
  - No cumple la política de licencias vigente.
- **Migrar todo de una vez.** Mezcla el cambio de compilador con el rediseño de pantallas: un fallo no se puede atribuir y la reversión no tiene granularidad.
- **Componentes propios del POS como capa sobre la biblioteca.**
  - Duplica la capa de diseño de la empresa, que ya es esa abstracción.
  - Lo que falta se pide upstream, no se reimplementa.
- **Seguir con el preset copiado.** Era una solución temporal de TASK-963 mientras el paquete exigía Angular 22. Pierde las correcciones de la biblioteca y obliga a copiar a mano.

## Plan de trabajo

Las unidades son issues independientes de POS Platform (`Phase: maintenance`), coordinadas por la ficha `odd/tasks/implementos-ui-migration.md` del producto.

| Unidad | Resultado | Depende de |
|---|---|---|
| [TASK-968](https://github.com/developer-implementos/pos-platform/issues/968) | Este RFC y la ficha del plan | — |
| [TASK-969](https://github.com/developer-implementos/pos-platform/issues/969) | Instalación desde el registro privado en local, CI y Renovate | — |
| [TASK-970](https://github.com/developer-implementos/pos-platform/issues/970) | Preparación en Angular 21 | — |
| [TASK-971](https://github.com/developer-implementos/pos-platform/issues/971) | Angular 22, TypeScript 6 y el motor en lugar de PrimeNG 21 | TASK-969, TASK-970 |
| [TASK-972](https://github.com/developer-implementos/pos-platform/issues/972) | Provider, estilos, textos y guarda de migración | TASK-971 |
| [TASK-973](https://github.com/developer-implementos/pos-platform/issues/973) | Decisión de iconografía: Font Awesome Pro | — |
| [TASK-989](https://github.com/developer-implementos/pos-platform/issues/989) | Font Awesome Pro en lugar de Phosphor | TASK-969, TASK-972 |
| [TASK-974](https://github.com/developer-implementos/pos-platform/issues/974) | Acciones y campos de formulario | TASK-972, TASK-979 |
| [TASK-975](https://github.com/developer-implementos/pos-platform/issues/975) | Mensajes, etiquetas, avisos y esqueletos | TASK-972 |
| [TASK-976](https://github.com/developer-implementos/pos-platform/issues/976) | Diálogos y retiro de los parches de foco | TASK-972, TASK-979 |
| [TASK-977](https://github.com/developer-implementos/pos-platform/issues/977) | Tabla de datos | TASK-972 |
| [TASK-978](https://github.com/developer-implementos/pos-platform/issues/978) | Cabeceras, métricas y estados vacíos | TASK-972, TASK-989 |
| [TASK-979](https://github.com/developer-implementos/pos-platform/issues/979) | Capacidades que faltan, pedidas a implementos-ui | — |
| [TASK-980](https://github.com/developer-implementos/pos-platform/issues/980) | Retiro de PrimeNG, reglas, documentación y versión estable | Todas, y la 1.0 de implementos-ui |

## Lo que queda abierto

- **El token de lectura de GitHub Packages.** Lo crea el administrador como secreto con el mínimo privilegio. Font Awesome Pro ya no necesita un token propio ([enmienda](#enmienda-del-03-12-2026-origen-de-los-iconos)).
- **La fecha de la 1.0 de implementos-ui.** Hoy no tiene fecha. El cierre del plan depende de ella.

## Enmienda del 03-12-2026: origen de los iconos

**Motivo.** El texto original preveía instalar Font Awesome Pro desde el registro de Font Awesome, con un token de lectura propio, y descartaba el Kit por CDN. implementos-ui decidió alojar el subconjunto Sharp en un paquete privado de la empresa (su ADR 0012, aceptado el 03-12-2026), y el producto lo adoptó en [TASK-989](https://github.com/developer-implementos/pos-platform/issues/989), integrada en la revisión `fba02884`.

**Lo que cambia:**

- **El origen.** Los iconos llegan con `@developer-implementos/icons`, publicado en el mismo registro privado de la organización que el resto de `@developer-implementos/*`. Trae Font Awesome Pro 7.3.1 Sharp en los estilos sólido, regular y duotono sólido, sus webfonts y la licencia del fabricante, sin cambios. Reemplaza al registro de Font Awesome y a su token; el Kit sigue descartado.
- **El token.** Font Awesome Pro deja de necesitar un token propio: la instalación usa solo el de GitHub Packages.
- **La excepción de licencias.** Se acota al nombre exacto `@developer-implementos/icons` con `LicenseRef-FontAwesome-Pro`, en lugar de `@fortawesome/*-pro`.
- **«Ningún archivo Pro se versiona».** Significa ahora que ningún archivo de Font Awesome Pro se versiona en POS Platform ni en POS Docs. Esos archivos existen solo dentro del paquete privado, cuyo acceso al registro se limita a las personas con un puesto de la licencia. Cada cliente publica el `LICENSE.txt` del paquete en `third-party-licenses/font-awesome-pro/` de su artefacto.

**Lo que no cambia:** la familia Sharp, el reemplazo de Phosphor, el funcionamiento sin conexión y la CSP sin ampliar. La [guía de iconografía](../iconography.md) describe el uso vigente.

## Decisión del 04-12-2026: cabeceras y estados vacíos

**Motivo.** La regla de diseño del producto exigía un acento vertical de marca en la cabecera de página, y `ui-page-header` lo omite a propósito. El responsable decidió adoptar la cabecera de la empresa sin acento, en lugar de pedir a implementos-ui una variante y esperar esa versión ([TASK-978](https://github.com/developer-implementos/pos-platform/issues/978)).

**Lo que cambia:**

- **Cabeceras.** Las cabeceras de página usan `ui-page-header`, con la tipografía de la empresa: 24 px en teléfono, 28 px desde 768 px, en negrita y sin acento. Entraron con la revisión `11358bff`.
- **Estados vacíos.** Usan `ui-empty-state`, con el disco de icono de la empresa en lugar del glifo duotono de 40 px. Su `variant` indica qué significan: `search` sin resultados por filtros, `error` ante un fallo o la falta de permiso, `default` en el resto. Como el host es una región viva, una consulta en curso ya no se presenta como estado vacío, sino con un texto de estado y esqueletos. Entraron con la revisión `0a32a375`.

**Lo que no cambia:** las tarjetas de métricas esperan que `ui-metric-card` pueda mostrar su detalle ([implementos-ui#27](https://github.com/developer-implementos/implementos-ui/issues/27)), y los importes siguen con el formato propio del producto: `ui-money` recibe un número y perdería la precisión decimal y la escala de cada moneda.

## Decisión del 05-12-2026: métricas

**Motivo.** implementos-ui `1.0.0-next.7` agrega a `ui-metric-card` un `detail` libre ([implementos-ui#27](https://github.com/developer-implementos/implementos-ui/issues/27)). Era la brecha parcial que dejaba las métricas fuera de la decisión anterior.

**Lo que cambia:** las cuatro métricas del tablero de la consola usan `ui-metric-card`, con su icono y su línea de contexto en `detail`. El producto retira su tarjeta propia y la caja `pos-icon-card` de 32 px. Entran con [developer-implementos/pos-platform#1106](https://github.com/developer-implementos/pos-platform/pull/1106), que también fija la prerelease `1.0.0-next.7`.

**Lo que no cambia:** los importes siguen con el formato propio del producto, por el motivo de la decisión anterior.

## Relación con otras decisiones

- [ADR-30](workstation-session.md): su identidad visual cambia de PrimeNG con el preset de la empresa a la biblioteca de la empresa. Se actualiza al cerrar el plan.
- [ADR-33](operations-console.md): la consola comparte el tema y los componentes del POS, y migra junto con los clientes.
- [ADR-25](single-operational-mode.md): un solo modo de ejecución; la biblioteca no introduce perfiles ni variantes por ambiente.

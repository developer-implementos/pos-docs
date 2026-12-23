# ADR-33 · Consola de operaciones central

**Estado:** propuesta del 24-11-2026 de [TASK-782](https://github.com/developer-implementos/pos-platform/issues/782), aceptada por el responsable del producto el mismo día. Es la decisión de arquitectura que exige [F04-06](/guide/roadmap/phase-04/#work-f04-06) antes de crear otra aplicación desplegable. Se implementa por tareas registradas en la ficha de la issue; este ADR no acredita implementación, despliegue en QA, homologación ni aceptación.

**Decisión:** soporte y administración tienen una aplicación web propia, la consola de operaciones (`ops-console`). Se sirve centralmente y lee de `country-api` la vista de todas las sucursales, sus cajas y sus equipos. Vive en el mismo monorepo que el POS y comparte su tema, sus componentes y sus contratos. El POS conserva la administración de la propia tienda, porque debe funcionar sin conexión con el país.

## Qué resuelve

Hoy cada sucursal solo se ve a sí misma, y `country-api` recibe ventas pero no muestra nada. Soporte necesita ver el estado de todas las cajas del país, los errores de cada equipo y los pendientes de integración sin conectarse a la base de ninguna sucursal, como pide [LS-051](/guide/roadmap/phase-04/#work-f04-10).

## Por qué una aplicación aparte

| | POS (`pos-web`, `pos-desktop`, `pos-mobile`) | Consola de operaciones |
| --- | --- | --- |
| Dónde corre | En la tienda, contra el `branch-api` de su sucursal | Central, contra `country-api` |
| Qué ve | Su sucursal | Las sucursales de su ámbito |
| Identidad | Equipo activado y persona ([ADR-23](device-activation.md)) | Cuenta corporativa con segundo factor ([F03-07](/guide/roadmap/phase-03/#work-f03-07)), sin equipo de caja |
| Sin conexión con el país | Sigue operando | No aplica |
| Publicación | Con los equipos de tienda | Independiente |

Meter la vista del país en el POS obligaría a cada equipo de tienda a hablar con el centro y a cargar permisos de país. Una aplicación aparte mantiene cada superficie chica y con su propia frontera de seguridad.

## Qué comparte con el POS

- **Tema y componentes:** `@pos-platform/ui` sobre implementos-ui (la biblioteca de componentes de la empresa, el encabezado de marca con el perfil y su menú, como en el POS, encabezados de página, métricas, etiquetas de estado, estados vacíos, selectores de fecha y formato de dinero).
- **Menú lateral:** el mismo componente de navegación lateral que la app de la sucursal, con el enlace «Ir al contenido», el estado activo, la navegación por teclado y el comportamiento responsive de la sucursal. Cada aplicación declara sus secciones como datos y el menú oculta las entradas que los permisos de la sesión no abren; las rutas las rechazan igual. Sin sesión iniciada no hay menú. La consola tiene dos secciones. «País» reúne «Sucursales y cajas», los maestros de cajas, personas, sucursales y medios de pago, y «Publicación comercial» (permiso `board.read`). «Soporte» reúne «Accesos de soporte» (permiso `grant.request`), «Sincronización» y «Alertas» (permiso `board.read`), y «Recorrido de una venta», «Equipos y errores» y «Diagnósticos» (permiso `diagnostics.read`).
- **Contratos:** las librerías de contratos del backend, con los esquemas que validan cada respuesta.
- **Estructura:** una aplicación delgada como `pos-web`, con su propio arranque y sus rutas. Las reglas de límites de módulos le impiden depender de las pantallas o del acceso a datos de la sucursal.

## Qué muestra

- **Sucursales y cajas:** cada caja con su estado ([ADR-31](register-tenure.md)), quién la tiene y desde qué hora, en qué equipo, la última señal de ese equipo y la versión del cliente.
- **Equipos:** canal, capacidades, estado de la credencial y última señal.
- **Errores y diagnósticos:** por sucursal, caja, equipo y persona, con el identificador de la solicitud ([ADR-32](support-access.md)).
- **Sincronización:** por sucursal, lo que le falta entregar al país, el trabajo pendiente o fallido del país, el atraso de sus maestros y la última señal de sus puestos, con un filtro de las que requieren atención ([TASK-1074](https://github.com/developer-implementos/pos-platform/pull/1095), revisión [`3a99975`](https://github.com/developer-implementos/pos-platform/commit/3a9997514839c829dcfd9d62db2fc3eb0cd1960b)). Un reporte que falta o que tiene más de cinco minutos se marca así y nunca se lee como «cero pendientes». Que un proceso responda no indica que la sincronización esté al día. La [guía de sincronización](https://github.com/developer-implementos/pos-platform/blob/0ef04251868d03c865e8bc5d4733784f28b4c959/libs/backend/sync/README.md#salud-de-la-sincronización-en-la-consola) explica cada dato.
- **Recorrido de una venta:** con la referencia del comprobante, qué hizo el país con esa venta: cuándo la recibió, si la aplicó, la reintenta o la dejó en cuarentena, y su último código de falla ([TASK-1496](https://github.com/developer-implementos/pos-platform/pull/1510), revisión [`5ba1c93`](https://github.com/developer-implementos/pos-platform/commit/5ba1c93e83ec213c193d1645f83c395c6bfe39a6)). Si el país no la tiene en el ámbito de la persona, la consola lo dice sin afirmar que la venta no existe: su sucursal puede no haberla entregado. No informa el estado en el ERP ni permite reintentar. El detalle está en la [guía del recorrido](https://github.com/developer-implementos/pos-platform/blob/0ef04251868d03c865e8bc5d4733784f28b4c959/libs/backend/sync/README.md#recorrido-de-una-venta-en-la-consola).
- **Maestros de cajas y de personas:** revisiones retenidas, su aprobación o descarte con motivo, y la distribución a cada sucursal con su última revisión aplicada y sus errores ([sincronización de maestros](master-data-sync.md)).
- **Pendientes de integración con el ERP:** con antigüedad e intentos ([F04-10](/guide/roadmap/phase-04/#work-f04-10)).
- **Soporte:** búsqueda de diagnósticos por código y solicitud de un acceso temporal ([ADR-32](support-access.md)).

Cada dato muestra la hora de su última actualización. Hasta que la sucursal envíe una señal periódica, la consola muestra la hora del último evento y no afirma que una sucursal esté sin conexión: una tienda sin movimiento no es una tienda caída. Las sucursales configuradas que nunca publicaron también aparecen.

## Cómo llegan los datos

- La sucursal publica al país, por el canal de sincronización durable de [F03-01](/guide/roadmap/phase-03/#work-f03-01), eventos de estado: tenencia y turnos de sus cajas, señales de sus equipos, errores y diagnósticos.
- `country-api` los recibe con la identidad de la sucursal y los proyecta en una vista de lectura. La proyección es eventualmente consistente.
- La consola nunca consulta la base de una sucursal y, en esta etapa, no le envía comandos: no existe un canal del país hacia la sucursal. Lo que cambia algo en la tienda se aprueba en la tienda.

## Ámbitos y permisos

- La consola exige una asignación con ámbito de sucursal o de país.
- Soporte de una sucursal ve solo la suya; soporte del país ve todas.
- Cada consulta y cada acción quedan en la auditoría del país.

## Relación con otras decisiones

- **[ADR-31](register-tenure.md).** La consola muestra el tablero de cajas que publica cada sucursal.
- **[ADR-32](support-access.md).** Aloja la búsqueda de diagnósticos y la solicitud de accesos temporales.
- **[ADR-21](web-client.md).** El cliente web del POS sigue sirviéndose desde cada sucursal; la consola es la única aplicación web central.
- **[F04-06](/guide/roadmap/phase-04/#work-f04-06) y [F04-10](/guide/roadmap/phase-04/#work-f04-10).** Este ADR es su decisión de arquitectura para la administración central y la consola de pendientes.

## Identidad de la consola

- Mientras no exista la identidad corporativa con segundo factor ([F03-07](/guide/roadmap/phase-03/#work-f03-07)), QA usa cuentas locales de `country-api`, deshabilitadas por defecto y con vencimiento. Es una protección menor que la del POS, que además exige un equipo activado, y no se usa en producción.
- La sesión vive en una cookie que el código de la página no puede leer, con 15 minutos de inactividad y 8 horas de tope.
- El ámbito sale de la sesión: una persona de una sucursal no puede pedir otra, y ese intento queda en la auditoría.
- Los permisos de la consola son un vocabulario aparte: ningún rol de tienda los puede contener.

## Límites

- La consola necesita desplegar `country-api`, su proceso de aplicación y el de sincronización de la sucursal, que hoy no corren en QA.
- La consola no reemplaza la administración de la tienda: usuarios, equipos y cierres con supervisor siguen en el POS.

## Verificación

Cada tarea prueba que la consola solo lee de `country-api`, que una persona con ámbito de sucursal no ve otras sucursales y que cada sucursal se muestra con la hora de su último evento.

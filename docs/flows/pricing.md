# Publicar y aplicar precios

[Explorar una versión comercial](/explore/commercial-version/) sigue el diseño desde su origen autorizado hasta la activación en sucursal. El [contrato de publicación](/guide/architecture/master-data-publication/) es la fuente de responsabilidades, manifiesto, porciones, validación y activación; los campos no se mantienen de nuevo en este recorrido.

## Preparación y vigencia

`erp-worker` prepara los datos desde su red autorizada; `country-api` valida y publica la versión; `branch-sync-worker` prepara y activa el espejo local completo. `branch-api` cotiza sobre la versión válida para la operación. Una carga parcial o rechazada no reemplaza la versión activa.

La [evaluación de precios y ofertas](/guide/proposal/pricing-promotions/) distingue actualización de datos, vigencia de la cotización y comienzo del pago. Un evento perdido o un reinicio durante la descarga deben poder recuperarse sin mezclar versiones.

## Consultar las ofertas vigentes

La pantalla «Ofertas vigentes» de la caja muestra las promociones de la versión comercial activa, con su beneficio, alcance, condiciones y vigencia ([TASK-1096](https://github.com/developer-implementos/pos-platform/pull/1102), revisión [`bd62e2d`](https://github.com/developer-implementos/pos-platform/commit/bd62e2d9e140b4b63ea99b8bcc14ff4fe7d9f6c0)). Permite ver las que rigen ahora o las próximas, y desde una regla evaluada en la cesta se abre su oferta ([TASK-1141](https://github.com/developer-implementos/pos-platform/pull/1146), revisión [`3345ff7`](https://github.com/developer-implementos/pos-platform/commit/3345ff70bc176994289a9b0ff7b25a078d21eeae)).

- **Qué garantiza.** Sólo aparece una versión activada completa. Si hay otra descargándose, o si no se pudo aplicar, la pantalla lo avisa y sigue mostrando la activa ([TASK-1279](https://github.com/developer-implementos/pos-platform/pull/1293), revisión [`73c19d6`](https://github.com/developer-implementos/pos-platform/commit/73c19d6c52c931e31679b0e755f6324c9899156e)). Sin versión activa lo dice, en vez de suponer ofertas.
- **Límites.** Es sólo consulta y exige `catalog.read`: ninguna oferta se crea ni se cambia desde la caja. Dice si una oferta exige cupón, pero nunca muestra su código. También avisa cuando la caja no aplica promociones, porque entonces las ofertas listadas no se descuentan.

## Dónde trabajar y comprobar

| Fuente | Qué revisar |
| --- | --- |
| [Publicación: fallos y límites](/guide/architecture/master-data-publication/#fallos-y-límites-que-deben-probarse) | Paquete incompleto, ámbito incorrecto, hashes y activación |
| [Motor local de precios](https://github.com/developer-implementos/pos-platform/blob/98f8987bfa8764ab77f6a55a7686f2ed7884d541/libs/backend/pricing/test/pricing-engine.test.ts) | Reglas de cálculo implementadas en la revisión indicada |
| [Guía de precios y ofertas](https://github.com/developer-implementos/pos-platform/blob/0ef04251868d03c865e8bc5d4733784f28b4c959/libs/backend/pricing/README.md) | Reglas del motor y consulta `listActiveOffersV1` |
| [F03-02](https://github.com/developer-implementos/pos-platform/issues/38) | Publicación comercial y calendario durable |
| [Transición del calendario de país](/guide/architecture/job-processing/#transición-del-calendario-de-país) | Qué se recupera al perder Redis y por qué dos disparos no duplican la solicitud |
| [Carga desde archivo en la sucursal](/guide/architecture/master-data-publication/#carga-desde-archivo-en-la-sucursal) | Contrato `commercial-publication-v1`, staging, validación y activación con versión base, integrado en `main` con TASK-404 |
| [BullMQ por ámbito](/explore/optional-jobs/) | Programación y ejecución propuestas con Redis dedicado |

Probar el motor local no acredita el circuito de distribución. Los trabajos con BullMQ tienen una [implementación parcial](/guide/architecture/job-processing/), y la carga desde archivo no reemplaza la publicación completa; su progreso se consulta en [F03](/guide/roadmap/phase-03/) y en el [registro del producto](/guide/implementation/progress/).

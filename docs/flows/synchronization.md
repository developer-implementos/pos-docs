# Entregar operaciones a país y ERP

[Explorar entrega y resultado](/explore/country-erp/) diferencia tres hitos: commit de sucursal, recepción durable de país y efecto confirmado en ERP. El [contrato de sincronización](/guide/proposal/synchronization/) gobierna la identidad de los eventos, los acuses y la propiedad de los datos.

## Qué confirma cada frontera

La outbox registra lo pendiente en la misma transacción local acordada. El receptor confirma después de persistir la recepción y los efectos pactados. El resultado de ERP llega mediante otro contrato. Repetir una entrega con la misma identidad no autoriza repetir su efecto de negocio.

La [decisión de trabajos](/guide/architecture/job-processing/) explica qué conserva PostgreSQL y qué organiza BullMQ. [Explorar su recuperación](/explore/optional-jobs/) muestra Redis dedicado por entorno y trabajo reconstruible; no hay Redis ni SQL entre redes WAN. La [fachada y ACL](/guide/proposal/contracts/) conservan el contrato POS y traducen la interfaz del destino homologado.

## Qué está implementado

La sucursal entrega su outbox al país, que lo recibe y después lo aplica a sus proyecciones. La integración con el ERP no está implementada. `branch-sync-worker` envía las ventas confirmadas, el estado de las cajas y los cierres de turno en lotes `DeliverEvents` v1, en orden por agregado y con reintentos ([TASK-621](https://github.com/developer-implementos/pos-platform/pull/629), revisión [`6a082cb`](https://github.com/developer-implementos/pos-platform/commit/6a082cbe3c9d7b7c547e3211d082a7b96d476cdd)). `country-api` los recibe en `POST /api/v1/sync/deliveries` (`deliverEventsV1`) desde [TASK-636](https://github.com/developer-implementos/pos-platform/pull/645), revisión [`2f0cc55`](https://github.com/developer-implementos/pos-platform/commit/2f0cc556bdb8e9f7998151a06e07127b31e360f9).

- **Recepción durable.** Cada lote es una transacción. Cada evento nuevo se guarda en `sync.country_inbox`, por ámbito de país, sucursal de origen, consumidor y `eventId`, con el hash de su contenido y un trabajo pendiente en `sync.country_work`. El resultado de cada evento se responde sólo después del COMMIT.
- **Deduplicación estricta.** Mismo `eventId` y mismo hash es `duplicate`, sin fila nueva; un reenvío tras un acuse perdido también. Mismo `eventId` con otro hash, u otro `eventId` en una posición del agregado ya ocupada o anterior a la última recibida, es `conflict` (`EVENT_ID_REUSED`): nunca se deduplica por parecido. La anterior se rechaza desde [TASK-1750](https://github.com/developer-implementos/pos-platform/pull/1752), revisión [`86b47f4`](https://github.com/developer-implementos/pos-platform/commit/86b47f41165bffd348b2a1953686a324a28356fc), porque sólo la envía otra base de la misma sucursal: una restaurada, o la original después de su copia. Falta la secuencia anterior del agregado, o la base falla, es `retryable`; un evento mal formado es `invalid` con su código fijo, sin rechazar a los demás del lote.
- **Lotes concurrentes.** Dos lotes idénticos a la vez dejan una sola fila. Desde [TASK-696](https://github.com/developer-implementos/pos-platform/pull/700), revisión [`ab44071`](https://github.com/developer-implementos/pos-platform/commit/ab44071f1befd3d6cd9d9663835e99066abf65ce), el segundo recibe `duplicate` y no un `conflict` falso: la clasificación lee identidad y posición en una sola consulta.
- **Admisión.** Un lote tiene de 1 a 100 eventos con `eventId` únicos y hasta 512 KiB; si no, 422 `VALIDATION_ERROR` y no se recibe nada.
- **Autenticación cerrada por defecto.** Sin configuración, la ruta responde 401. El país reconoce a cada sucursal por su credencial, de una de dos formas: una lista que se lee al arrancar o el registro de su base (TASK-1511), que permite [rotarla y revocarla sin reiniciar](../contracts/identity-and-trust.md#credencial-de-cada-sucursal-ante-el-país). El origen declarado debe ser el autenticado, o la respuesta es 403 `SCOPE_MISMATCH`. No hay mTLS.
- **Cada evento, a nombre de su sucursal.** Un evento de otro país, de otra sucursal o a nombre de una empresa distinta de la que su sucursal declaró (TASK-1550) vuelve `invalid` con `EVENT_SCOPE_MISMATCH`. Una sucursal que todavía no declaró su empresa entrega sin esa última comprobación.

**Límites.** Recibir no aplica el evento: lo hace después un proceso aparte del país, que tampoco llama al ERP. Un evento rechazado de forma permanente queda en [cuarentena](#liberar-una-venta-en-cuarentena) en la sucursal. Las pruebas usan PostgreSQL aislado y datos sintéticos; no hay entrega HTTPS probada contra un país desplegado. Cerrar estas tareas no verifica F03-01.

### Conciliar con el país y recuperar eventos

El país puede perder eventos que ya había confirmado, por ejemplo si se restaura desde un respaldo anterior al acuse. `branch-sync-worker` lo detecta al comparar, por rango de fechas, las ventas que entregó con las que el país conserva ([TASK-1075](https://github.com/developer-implementos/pos-platform/pull/1090), revisión [`4def77c`](https://github.com/developer-implementos/pos-platform/commit/4def77cf94c2503e9acfb1649fcd82c680db96ab)).

- **Qué recupera.** Sólo las ventas que el país confirmó y ya no tiene. Las reenvía con su identidad y su contenido originales, así que el país no las duplica.
- **Qué sólo registra.** Un contenido distinto, una posición ocupada por otro evento, una aplicación fallida en el país o un evento que la sucursal no conoce. Cada hallazgo guarda quién debe revisarlo y su siguiente acción, y ninguno de estos se reenvía, con una excepción. La comparación lee al país por páginas: si el evento que ocupa la posición queda en otra página, la venta se registra como faltante y se reenvía, y el país la rechaza sin aplicarla.
- **Cuándo no concluye.** Un rango que no se pudo leer entero, o que empieza antes de lo que la sucursal conserva, termina incompleto y nunca conciliado.
- **Límites.** Está apagada por defecto y sus valores son provisionales. No cubre los estados de caja, los cierres de turno ni el ERP. No tiene pantalla: el resultado queda en la base de la sucursal y en el registro del worker, con el evento `sync.reconciliation.finished`. La [guía de conciliación](https://github.com/developer-implementos/pos-platform/blob/0ef04251868d03c865e8bc5d4733784f28b4c959/libs/backend/sync/README.md#conciliación-de-entrega) explica cada resultado.

### Liberar una venta en cuarentena

La cuarentena aparta un evento que el país rechazó de forma permanente o cuya versión declaró retirada. El worker no lo vuelve a enviar, y los eventos posteriores de la misma venta o del mismo turno esperan detrás. Cuando la causa está corregida, una persona con el permiso `sync.outbox.replay` libera una venta por vez, con un motivo ([TASK-1334](https://github.com/developer-implementos/pos-platform/pull/1359), revisión [`c153eb7`](https://github.com/developer-implementos/pos-platform/commit/c153eb7289e65cabe188321e76ea2976e6139aab)).

- **Qué garantiza.** La venta vuelve a la entrega pendiente con su misma identidad y contenido. La liberación queda en la auditoría y en un historial que no se puede editar ni borrar. Repetir el mismo comando devuelve la misma liberación.
- **Cuándo se rechaza.** Si la venta ya no está en cuarentena, si cambió desde que se consultó o si el país no acepta su versión. Si la sucursal todavía no conoce las versiones que acepta el país, no decide nada y el comando se puede repetir más tarde.
- **Límites.** Hoy se hace sólo por la API de la sucursal, con `getOutboxQuarantineV1` y `releaseOutboxQuarantineV1`; no hay pantalla ni liberación masiva. Liberar no asegura que el país acepte la venta: puede volver a cuarentena. Un estado de caja se recupera publicándolo otra vez. Un cierre de turno todavía no se puede liberar y se escala con su código de rechazo.

La [guía de eventos en cuarentena](https://github.com/developer-implementos/pos-platform/blob/0ef04251868d03c865e8bc5d4733784f28b4c959/tools/observability/runbooks/branch-sync-outbox-quarantined.md) indica cómo encontrar la causa.

### Cierres de turno y orden de despliegue

Cada cierre de turno, y la decisión posterior de un supervisor si la necesita, escribe un evento `ShiftClosed` en la misma transacción ([TASK-1358](https://github.com/developer-implementos/pos-platform/pull/1369), revisión [`907deb0`](https://github.com/developer-implementos/pos-platform/commit/907deb04d72b7fe2fe310805bdf9f0cb552449c3)). Si el cierre no se confirma, tampoco queda el evento. Lleva identificadores técnicos y totales de efectivo, sin personas ni motivos. El país lo guarda una sola vez y lo registra sin efecto de negocio: todavía no hay un proceso que use esos totales ni una integración con el ERP.

Se recomienda actualizar primero el país y después las sucursales. En el orden inverso no se pierde nada: mientras el país no declara ese evento, la sucursal lo deja pendiente, fuera de cuarentena, y sigue entregando ventas y estados de caja. Los cierres terminados antes de la migración no se publican. El [procedimiento de actualización](https://github.com/developer-implementos/pos-platform/blob/0ef04251868d03c865e8bc5d4733784f28b4c959/tools/database/README.operational.md#actualizar-una-base-existente) tiene los pasos.

### Ver lo pendiente por tipo de evento

La sucursal informa al país, a lo sumo una vez por minuto, cuánto le falta entregar. En la consola de operaciones, la tabla «Backlog por tipo de evento» de «Sincronización» separa ventas, estados de caja y cierres de turno: pendientes, reintentando, en cuarentena, el más antiguo y los entregados en 24 horas ([TASK-1362](https://github.com/developer-implementos/pos-platform/pull/1386), revisión [`f26d641`](https://github.com/developer-implementos/pos-platform/commit/f26d6414cffb6f250cc1a9ece42ff9ecc89a1902)). Sólo viajan conteos y antigüedades, sin identificadores ni contenido.

Ese detalle viaja en la versión 3 del reporte de los puestos, que la sucursal envía sólo a un país que la declara; a uno que declara hasta la versión 2 le informa sólo las ventas. `country-api` y `ops-console` se despliegan juntas y antes que las sucursales, porque la consola anterior a este cambio no puede leer la respuesta nueva. La consulta de la propia sucursal, `getSyncBacklogV1`, sigue contando sólo ventas. Las [reglas de alerta](../api.md#reglas-de-alerta) de `branch-api` cubren los atrasos y las cuarentenas de todos los tipos, pero están apagadas por defecto y, encendidas, sólo dejan registro: no envían avisos a nadie.

## Dónde trabajar y comprobar

| Fuente | Qué revisar |
| --- | --- |
| [Contratos del POS](/guide/api/pos-platform/) | API realmente exportada de país; su presencia no acredita un flujo ERP |
| [Pruebas del inbox de país](https://github.com/developer-implementos/pos-platform/blob/ab44071f1befd3d6cd9d9663835e99066abf65ce/libs/backend/sync/integration/country-inbox.test.ts) | Aceptado, duplicado, conflicto, lote parcial, predecesora, lotes concurrentes y aislamiento por sucursal |
| [Guía de sincronización](https://github.com/developer-implementos/pos-platform/blob/0ef04251868d03c865e8bc5d4733784f28b4c959/libs/backend/sync/README.md) | Reglas de entrega, conciliación, resumen de pendientes y configuración |
| [F03-01](https://github.com/developer-implementos/pos-platform/issues/37) | Entrega, recepción, duplicados y acuses perdidos |
| [F03-03](https://github.com/developer-implementos/pos-platform/issues/39) | Trabajo ERP, claims, destino y resultado verificable |
| [Restauración](recovery.md) | Huecos, retención y conciliación antes de reabrir |

Salvo lo descrito en [Qué está implementado](#qué-está-implementado), este circuito es arquitectura propuesta. Esas capacidades se comprobaron con datos sintéticos; no acreditan aceptación ni uso en producción. Los procesos y la infraestructura de pruebas existentes no demuestran integración operativa con AX, ICS o Gira. Su contrato concreto y evidencia de integración deben quedar vinculados al entregable correspondiente.

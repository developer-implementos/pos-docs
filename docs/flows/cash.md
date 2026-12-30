# Abrir y operar una caja

El operador necesita una identidad autorizada y un ámbito de país, sucursal, caja y puesto. La configuración efectiva y el permiso del backend determinan qué comandos puede ejecutar. Consultar [acceso y operación](/guide/proposal/access-operations/) y [fronteras de identidad](/guide/architecture/identity/) para el contrato completo.

## Apertura y jornada

La guía [F01](/guide/implementation/phase-1/) describe la apertura persistida y el perfil conectado. El [flujo de venta](sale.md) parte del turno habilitado; la interfaz no concede permisos por mostrar una caja seleccionada.

La [operación de caja](/guide/operations/cash-management/) conserva la separación entre venta, cobranza de deuda, devolución y movimientos de efectivo. Abrir un turno no acredita el cierre completo, custodia o conciliación de toda la jornada.

El [cierre del lote del terminal](/guide/implementation/phase-2/#cierre-del-lote-del-terminal) no cierra el turno ni registra movimientos de caja. Si el cierre de caja debe exigirlo, advertirlo o ignorarlo es la pregunta [Q-55](/project/questions/#q-55). El [redondeo legal del efectivo](/guide/architecture/cash-rounding/) tampoco se aplica todavía a los movimientos de caja.

## Cierre del turno

El cajero cierra su turno en «Cerrar Caja» («Mi caja»). La política de cierre de la sucursal decide si el cierre es ciego o guiado ([Q-104](/project/questions/#q-104)). Mientras falta una revisión o algún valor, el resumen queda ciego y el cierre se rechaza.

- **Cierre guiado de Chile** ([TASK-1467](https://github.com/developer-implementos/pos-platform/issues/1467), primer corte). Está implementado en [developer-implementos/pos-platform#1783](https://github.com/developer-implementos/pos-platform/pull/1783), sin integrar en `main`, sobre [#1780](https://github.com/developer-implementos/pos-platform/pull/1780) ([TASK-1464](https://github.com/developer-implementos/pos-platform/issues/1464)). Sigue el «Cierre Guiado» de la caja actual (ADR-36):
  - el resumen muestra el efectivo esperado y, por medio de pago, los montos y la cantidad de cobros;
  - el «Detalle de efectivo» cuenta de $10 a $20.000, del menor al mayor valor. Cada valor parte en 0, es obligatorio y muestra su total;
  - al lado del conteo, «Total efectivo sistema», «Efectivo ingresado» y «Diferencia efectivo». Si coinciden, la pantalla dice «Los montos coinciden perfectamente»; si no, pide el motivo antes de cerrar;
  - el servidor vuelve a calcular la diferencia al cerrar y registra el conteo antes de decir si cuadra. Toda diferencia exige motivo; sin la aprobación de [TASK-1464](https://github.com/developer-implementos/pos-platform/issues/1464), el cierre queda cerrado con ese motivo.
- **Voucher manual** ([TASK-1467](https://github.com/developer-implementos/pos-platform/issues/1467), segundo corte). Está implementado en [developer-implementos/pos-platform#1784](https://github.com/developer-implementos/pos-platform/pull/1784), sin integrar en `main`, sobre #1783. Como en la caja actual, el cierre declara el voucher manual con monto y cantidad de pagos; la tarjeta del terminal integrado no se declara:
  - «Otros medios de pago» aparece antes del motivo con los medios que pide la política. En el cierre guiado los campos parten con lo que registró el turno y la pantalla dice si coincide o cuánto difiere; en el cierre ciego y en el cierre de un turno ajeno parten en 0, sin el esperado;
  - una diferencia en monto o en cantidad pide el mismo motivo que una diferencia de efectivo, también exigido por la base de datos;
  - el servidor recalcula lo esperado con los pagos del turno y guarda, por conteo, lo esperado, lo declarado y la diferencia, sin poder modificarlos. Rechaza un medio que la política no pide, uno que falta o uno repetido.
- **Transferencias** ([TASK-1467](https://github.com/developer-implementos/pos-platform/issues/1467), tercer corte). Está implementado en [developer-implementos/pos-platform#1785](https://github.com/developer-implementos/pos-platform/pull/1785), sin integrar en `main`, sobre #1784. Como en la caja actual, el cierre confirma cada transferencia del turno, una por una:
  - «Transferencias del turno» lista las transferencias aceptadas de ventas finalizadas, con su número, monto y hora, y las opciones «Recibida» y «No recibida». Ninguna viene marcada y el cierre no se envía hasta marcarlas todas. En el cierre guiado, la pantalla compara el total del sistema con lo recibido;
  - una transferencia no recibida pide el mismo motivo que una diferencia de efectivo, también exigido por la base de datos, sin bloquear el cierre ni pedir aprobación;
  - el servidor exige una marca por cada transferencia del turno y ninguna otra, y guarda cada una con su marca, sin poder modificarlas. Si entra una transferencia después de abrir el cierre, lo rechaza y hay que volver a cargarlo;
  - la marca es de la política de la sucursal, no de cada caja, y el cierre de un turno ajeno no confirma transferencias.
- **Política de Chile.** La revisión de ejemplo de POS Platform declara cierre guiado, sin aprobación, tolerancia 0, las denominaciones de $10 a $20.000, el voucher manual como medio declarado (#1784) y la confirmación de cada transferencia (#1785). Las denominaciones son un parámetro por país ([Q-66](/project/questions/#q-66)). Una sucursal con la revisión anterior sigue ciega hasta que se publique la nueva, y volver atrás es publicar la revisión anterior.
- **Cierre ciego.** Sigue construido y apagado por la política: sin denominaciones, pide sólo el total y muestra el esperado después de registrar el conteo.
- **Recorrido de prueba.** Un recorrido de navegador contra la `branch-api` real y PostgreSQL publica la política guiada y cierra un turno en «Mi caja»: cuenta por valor, ve el voucher manual y las transferencias, y cierra una diferencia con su motivo, sin aprobación ([developer-implementos/pos-platform#1786](https://github.com/developer-implementos/pos-platform/pull/1786), sin integrar en `main`). El turno de prueba no tiene transferencias; la marca «Recibida» o «No recibida» la prueba la integración con PostgreSQL de #1785.
- **Redondeo del efectivo.** La caja nueva todavía no redondea el pago en efectivo a la decena ([Q-53](/project/questions/#q-53), con F02-05). Mientras tanto, un turno puede esperar un monto como $13.569, que no se reúne con billetes y monedas, y su cierre siempre muestra una diferencia.

**Pendiente de #1467** [PENDIENTE]: fijar en cada caja qué medios se confirman pago por pago, como pide N-25 del registro de decisiones del 17-12-2026, que este portal todavía no publica; hoy lo fija la política de la sucursal. Los cheques se confirmarán del mismo modo cuando existan en la caja nueva (F02-11).

## Custodia, turno ajeno y conciliación

- **Entregar el efectivo a custodia** ([TASK-1072](https://github.com/developer-implementos/pos-platform/pull/1084), revisión [`3a7a9dc`](https://github.com/developer-implementos/pos-platform/commit/3a7a9dc9e51c8e095bf29dd8478df6f4f6f0793a)). Al terminar un cierre que no necesitó aprobación, o al aprobarlo, «Mi caja» muestra el efectivo declarado, el entregado y el que falta entregar. Quien operó o cerró el turno lo entrega a otra persona de la sucursal, con monto, motivo y referencia. Quien entrega responde por ese efectivo hasta que quien recibe acusa recibo con su propia sesión. «Custodia de efectivo» lista las entregas de la caja que siguen abiertas y quién responde por cada una. Sólo una tercera persona las cierra: confirma el depósito con su referencia bancaria o, antes del acuse, anula la entrega con un motivo. Un depósito fallido o rechazado mantiene la obligación.
- **Cerrar el turno de otra persona** (la misma tarea). En «Turnos de la sucursal», un supervisor de esa caja cierra un turno abierto ajeno con sus credenciales, un motivo y un testigo que no es el titular ni él. El formulario pide contar el efectivo sin mostrar el esperado; si hay una diferencia, informa cuánto es y pide el motivo. La lista de turnos muestra el esperado de un turno abierto sólo si la política de cierre de la sucursal está definida y no exige cierre ciego. El turno sigue a nombre de su titular. El testigo queda registrado, pero no se autentica. Si el cierre queda pendiente de aprobación, la decide otro supervisor.
- **Conciliar las ventas de un turno** ([TASK-1073](https://github.com/developer-implementos/pos-platform/pull/1085), revisión [`02ea724`](https://github.com/developer-implementos/pos-platform/commit/02ea72402f3318337b0a1b1b6b529fcefeba7bb8)). «Conciliar» muestra cada venta confirmada hasta un corte, con sus estados comercial, de pago, fiscal y de entrega al país lado a lado. Cada estado es el que registró su responsable y ninguno se deduce de otro. «No visible» indica que falta el permiso para leerlo o que el dato no está disponible.

Si un cierre ajeno o una acción de custodia queda sin respuesta, se reintenta desde la misma pantalla: envía la misma operación, no otra.

**Límites.** La custodia está apagada hasta que la política de cierre de la sucursal la habilite, y cubre efectivo, no cheques. El panel para entregar aparece sólo mientras «Mi caja» sigue abierta después de ese cierre o de esa aprobación: al salir, recargar la página o abrir otro turno deja de mostrarse. Tampoco aparece para un turno ajeno cerrado desde «Turnos de la sucursal» sin necesitar aprobación. En esos casos la entrega sólo se puede registrar por la API. Las reglas de la custodia y las del cierre ajeno son provisionales mientras sigan abiertas [Q-115](/project/questions/#q-115) y [Q-116](/project/questions/#q-116). El testigo, la aprobación del cierre y la segunda persona de la custodia están implementados, pero dejarán de usarse: los reemplazan [TASK-1464](https://github.com/developer-implementos/pos-platform/issues/1464) y [TASK-1470](https://github.com/developer-implementos/pos-platform/issues/1470), que todavía no están integradas. La conciliación es una consulta de hasta 500 ventas por turno: no corrige diferencias ni decide cuáles impiden cerrar, y «Resuelto» en la entrega significa recibido por el país, no por el ERP. La evidencia son pruebas con datos sintéticos; no acredita aceptación ni uso en producción.

## Dónde trabajar y comprobar

| Fuente | Qué revisar |
| --- | --- |
| [Contratos del POS](/guide/api/pos-platform/) | Operaciones efectivamente exportadas del contexto de caja |
| [Controlador de caja](https://github.com/developer-implementos/pos-platform/blob/98f8987bfa8764ab77f6a55a7686f2ed7884d541/libs/backend/cash/src/api/cash.controller.ts) | Apertura y consulta del turno en la revisión inspeccionada |
| [Identidad y caja con PostgreSQL](https://github.com/developer-implementos/pos-platform/blob/98f8987bfa8764ab77f6a55a7686f2ed7884d541/apps/branch-api/integration/identity-cash.test.ts) | Persistencia, ámbito y autorización |
| [Reglas de la custodia](https://github.com/developer-implementos/pos-platform/blob/0ef04251868d03c865e8bc5d4733784f28b4c959/odd/tasks/cash-custody.md) | Estados de una entrega y quién puede avanzar cada uno |
| [Cierre de un turno ajeno](https://github.com/developer-implementos/pos-platform/blob/0ef04251868d03c865e8bc5d4733784f28b4c959/libs/backend/cash/README.md#cierre-de-un-turno-ajeno-traspaso-y-conteo-por-denominación-task-761) | Testigo, traspaso, conteo por denominación y rechazos |
| [Cierre guiado](https://github.com/developer-implementos/pos-platform/blob/2fddf633/odd/tasks/guided-close.md) | Criterios, decisiones y evidencia del primer corte de TASK-1467, en la rama de #1783 |
| [Voucher manual](https://github.com/developer-implementos/pos-platform/blob/2769888e/libs/backend/cash/README.md) | Medios declarados de la política y del conteo (segundo corte de TASK-1467), en la rama de #1784 |
| [Transferencias del cierre](https://github.com/developer-implementos/pos-platform/blob/e9f29c7f/libs/backend/cash/README.md) | Confirmación pago por pago de la política y del conteo (tercer corte de TASK-1467), en la rama de #1785 |
| [Conciliación de un turno](https://github.com/developer-implementos/pos-platform/blob/0ef04251868d03c865e8bc5d4733784f28b4c959/libs/backend/reporting/README.md#conciliación-de-un-turno-task-1073) | Permisos por columna, corte y límites |
| [Jornada de tienda](/guide/roadmap/phase-04/) | Entregables y criterios de movimientos, cierre y conciliación |

Ante pérdida de LAN o del servidor local, consultar [recuperación](recovery.md). La continuidad sin Internet presupone que la LAN y la autoridad de sucursal siguen disponibles.

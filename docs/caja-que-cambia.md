# Qué cambia respecto de la caja actual

La caja nueva funciona como la que hoy usan las tiendas de Chile ([ADR-36](decisions/business-approach.md)). Esta página reúne lo poco que cambia; todo lo demás sigue igual. Cada fila cita la decisión del registro «Decisiones de negocio de la caja» que la respalda. Las preguntas y sus respuestas están en [Preguntas y reglas](/project/questions/).

**Estado:** síntesis del registro al 17-12-2026: 194 preguntas, 179 decididas y 15 abiertas. Los ADR-36, ADR-37 y ADR-38 son propuestas pendientes de aceptación. Esta página describe decisiones de negocio; no acredita que el POS ya las implemente. El [resumen del proyecto](caja-resumen-proyecto.md) indica qué está construido.

## Lo que se mantiene

| Tema | Cómo queda | Decisión |
| --- | --- | --- |
| Perfiles | Cajero y Bodeguero en la tienda, y un Administrador externo de soporte. Sin supervisor | Q-57 <!-- termino-retirado: permitido --> |
| Excepciones | Las hace el cajero con motivo; no lo bloquean; Tesorería las revisa en el ERP | Q-57 |
| Cierre | Guiado; cheques y transferencias confirmados pago por pago; efectivo por denominación de $10 a $20.000; la diferencia va al ERP; la caja queda libre | Q-104, N-25, Q-14, Q-93 |
| Apertura | Se puede abrir en cero | Q-49 |
| Ingresos y retiros de efectivo durante el turno | No hay, como hoy | Q-23 |
| Continuidad | El cajero continúa su propio turno en otro equipo; nadie toma el turno de otro | N-26 |
| Número de comprobante | Propio de la sucursal, como hoy; es la referencia de los pagos en el ERP | Q-64 |
| IVA | Se suman los netos afectos, se aplica el 19 % al neto total y se redondea el IVA al peso; el total es neto más IVA | Q-61 |
| Descuento manual | No hay, como hoy | Q-12 |
| Venta en verde | Como hoy: es una OV cuya bodega es la configurada para venta en verde, un parámetro por sucursal. Al cargarla, la caja fija el cliente y no permite agregar productos ni editar o eliminar sus líneas. La caja no crea ventas en verde: siempre llegan con una OV | Q-112, N-37 |
| Transferencia | Queda aprobada al registrarla; Tesorería la confirma por su vía | Q-82 |
| Tarjeta registrada a mano | Es una contingencia. Como hoy, exige el código de autorización de 6 caracteres y los últimos 4 dígitos; el cajero la registra con motivo | Q-73 |
| Verificación de cheques | Se verifican todos los cheques, hoy con Orsan. Como hoy, un parámetro permite desactivarla; sólo lo cambia el Administrador y queda registrado | Q-20 |
| Devolución de dinero | Según el medio original del pago y sólo para NC del día; en efectivo nunca supera el efectivo de la caja (ambos límites son parámetros); en Mercado Libre o Marketplace, sólo un aviso | Q-98 |
| Devoluciones | En cantidades enteras | N-18 |
| Bloqueos del cliente | Ningún bloqueo impide pagar deudas | Q-68 |
| Inventario, crédito y deudas | Siguen en el ERP; la caja consulta y cobra lo informado | Q-36, N-09 |

## Lo que cambia

| Cambio | Por qué | Decisión |
| --- | --- | --- |
| Control uniforme de permisos: cada acción se autoriza en el servidor, además de mostrarse u ocultarse en el menú | El mismo permiso vale en cualquier puesto y pantalla | Q-05 |
| Cada excepción queda con quién, cuándo, en qué caja y por qué | Trazabilidad ante una auditoría | Q-57, N-36 |
| Un cobro en duda se consulta al terminal antes de pedir otro medio; si no se sabe, cuenta como no pagado | Nunca cobrar dos veces | Q-09, N-46 |
| Motivo obligatorio cuando la diferencia del cierre supera la tolerancia (por sucursal, inicial 0) | Tesorería recibe la explicación junto con la diferencia | Q-14 |
| Una NC sobre el tope ($1.000.000 en Chile, más un tope por motivo) queda pendiente de aprobación a distancia, sin trabar la caja | Es la única aprobación previa | Q-16 |
| Lo que depende del país es un parámetro, con Chile primero | Una sola caja para Chile, Perú y España | Q-66 |

## Lo que no se lleva

- **El rol de supervisor y las aprobaciones de otra persona** ([ADR-37](decisions/no-store-supervisor.md)). <!-- termino-retirado: permitido -->
- **La bandeja de pagos por conciliar** ([ADR-38](decisions/payment-in-doubt.md)). <!-- termino-retirado: permitido -->
- **El cierre ciego:** el cierre es guiado. <!-- termino-retirado: permitido -->
- **La caja retenida por un cierre.** <!-- termino-retirado: permitido -->
- **Las funciones de la caja actual que no funcionan o que nadie usa,** incluido el cobro de prueba de $50 (N-61).
- **Los generadores de folios:** sólo existe un simulador en los ambientes de prueba (N-63).

Lo que el POS ya construyó sobre estas ideas no se borra: se apaga con su configuración.

## Lo que sigue abierto

- **Q-44:** si la venta a cliente genérico registra los datos de contacto del comprador, para qué y cuánto tiempo se guardan. La deciden Comercial y Legal.
- **Q-63:** al cambiar el cliente de una venta con líneas de OV, si esas líneas conservan su precio o se recotizan. La propuesta registrada es no permitir el cambio de cliente en una venta con líneas de OV; falta confirmarla con Comercial.
- **Perú y España:** 13 preguntas de esos dos países (PE-01 a PE-07; ES-01, ES-02, ES-03, ES-05, ES-07 y ES-08). No afectan el piloto de Chile.

# Resumen del proyecto de la caja

Lectura de 10 minutos sobre el análisis del 17-12-2026: qué se revisó, cómo va a funcionar la caja nueva, dónde está el POS y qué falta para el piloto en Chile.

**Estado:** síntesis del análisis del 17-12-2026 y del registro «Decisiones de negocio de la caja» a esa fecha. El estado de cada área es una lectura del código de esa fecha, no una verificación técnica: el avance verificado está en el [panel del proyecto](/project/). Los ADR-36, ADR-37 y ADR-38 son propuestas pendientes de aceptación.

## En una frase

La caja nueva va a funcionar como la caja que hoy usan las tiendas de Chile, sobre una base preparada para Chile, Perú y España ([ADR-36](decisions/business-approach.md)). La mayor parte de lo que se necesita ya está construido o decidido; lo que falta para el piloto está identificado.

## Qué se revisó

Se compararon dos cosas: cómo guarda hoy la información la caja actual (su base de datos y su código) y cómo la guarda el POS nuevo. Con eso se cruzaron las decisiones del registro «Decisiones de negocio de la caja»: de 194 preguntas, 179 están decididas y 15 siguen abiertas. En Chile quedan dos abiertas, Q-44 y Q-63; las otras 13 son de Perú y España.

La caja actual tiene unas 180 tablas. El [análisis del esquema de datos](caja-analisis-esquema.md) las agrupa por dominio y las compara con el POS nuevo.

## El enfoque: igual que hoy para el cajero

- **Mismos roles.** En la tienda trabajan cajeros y bodegueros. Un Administrador externo, de soporte, administra el sistema a distancia ([ADR-37](decisions/no-store-supervisor.md)).
- **Las excepciones no detienen la venta.** Si el cajero tiene que salirse del camino normal, por ejemplo para anotar una tarjeta a mano o cerrar con diferencia, lo hace él mismo con un motivo. Tesorería lo revisa después, en el ERP, como hoy.
- **Mismo cierre de caja.** Guiado, con cheques y transferencias confirmados uno por uno y el efectivo contado por billete y moneda. La diferencia se informa y viaja al ERP; no traba la caja.
- **Mismos cálculos y documentos.** Se mantienen los precios, los impuestos, el redondeo del efectivo, el número de comprobante por sucursal y los reportes.
- **Misma relación con el ERP.** El inventario, el crédito, las deudas y los saldos a favor siguen en el ERP; la caja consulta y cobra lo que el ERP informa.

## Lo que cambia, y por qué

Los cambios son pocos. La página [Qué cambia respecto de la caja actual](caja-que-cambia.md) los detalla con la decisión que respalda cada uno:

- **Control uniforme de permisos:** cada acción se autoriza en el servidor, además del menú.
- **Trazabilidad:** cada excepción queda con quién, cuándo y por qué.
- **Nunca cobrar dos veces:** si no se sabe si un cobro con tarjeta pasó, la caja lo consulta antes de pedir otro medio de pago ([ADR-38](decisions/payment-in-doubt.md)).
- **NC sobre el tope:** una nota de crédito sobre $1.000.000 queda pendiente de aprobación a distancia, sin trabar la caja. Es la única aprobación previa.
- **Una sola caja para tres países:** lo que depende del país (impuestos, moneda, documento de identidad, redondeo) queda como parámetro, con Chile como primer valor.

También se retiraron dos ideas que habían aparecido en el diseño y que no existen en la operación de la tienda: un rol que aprueba las excepciones de otros y una bandeja de pagos pendientes de revisión.

## Dónde está el POS nuevo

Lectura del código al 17-12-2026. No reemplaza la verificación técnica de cada entregable.

| Área | Estado | Comentario |
| --- | --- | --- |
| Sucursal, cajas, usuarios y sesiones | Listo | Falta dejar sólo los perfiles Cajero, Bodeguero y Administrador |
| Venta y precios | Avanzado | Faltan referencias a OV y OC, impuestos por línea y el redondeo |
| Pagos en efectivo, tarjeta y transferencia | Avanzado | Faltan crédito, cheque y pago con nota de crédito |
| Cierre de caja | Avanzado | Ajustarlo a como funciona hoy y apagar las aprobaciones que no se usan |
| Documento tributario | Parcial | Faltan el emisor, los tipos de documento y la unicidad del folio |
| Datos tributarios del cliente | Parcial | Faltan giro, contactos para el envío del documento y direcciones |
| Devoluciones y notas de crédito | Sin empezar | Con los topes y límites de hoy |
| Cobranza y crédito | Sin empezar | La caja cobra lo que informa el ERP |
| Cheques | Sin empezar | Verificación con Orsan, con opción de desactivarla |

## Qué falta para el piloto en Chile

Para emitir la primera boleta o factura real hacen falta dos bloques: los datos del emisor y del documento fiscal, con los datos de la empresa que entrega Contabilidad, y los datos tributarios del cliente. Para operar la sucursal completa faltan, además, las devoluciones y notas de crédito, la cobranza con crédito, los cheques y el registro de excepciones.

Algunas funciones ya construidas no se usan en la operación: retiros de efectivo con aprobación, descuentos autorizados por otra persona y verificación de transferencias por un segundo operador. No se borran: se apagan con su configuración.

## Perú y España

El esquema está pensado para los tres países, pero el detalle de Perú y España depende de 13 preguntas que deben responder las áreas de cada país: cómo se numeran y anulan los documentos ante la autoridad, sus impuestos, el documento de identidad del cliente, los límites de efectivo y la protección de datos. Nada de esto afecta el piloto de Chile.

## Riesgos y próximos pasos

- **Datos del emisor y del proveedor de facturación:** sin ellos no sale el primer documento real.
- **Validaciones en el servidor:** unas 78 reglas de la caja actual deben quedar validadas en el servidor del POS nuevo.
- **Documentación y código alineados con el registro:** el repositorio y la documentación se corrigen para seguir al registro de decisiones.
- **Q-44:** decidir con Comercial y Legal si se guardan los datos del comprador ocasional, para qué y por cuánto tiempo.
- **Q-63:** confirmar con Comercial si se puede cambiar el cliente de una venta con líneas de OV.

Con las decisiones cerradas, el desarrollo puede avanzar por bloques, empezando por el documento fiscal y el cierre de caja.

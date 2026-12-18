# Análisis del esquema de datos: caja actual frente al POS nuevo

Comparación del esquema de la caja actual con el del POS nuevo, ajustada a las decisiones del registro «Decisiones de negocio de la caja» al 17-12-2026. Parte del análisis del 14-12-2026 y le aplica las revisiones de coherencia del 7, 16 y 17 de diciembre.

**Estado:** análisis del 17-12-2026. El estado del POS nuevo es una lectura de sus migraciones en `main` al 8-12-2026 (`96b00da`), no una verificación técnica. Las tablas nuevas son **[PROPUESTA]**: orientan el diseño y no existen hasta que una migración las cree. Las decisiones están resumidas en [Qué cambia respecto de la caja actual](caja-que-cambia.md) y en el [resumen del proyecto](caja-resumen-proyecto.md).

## Resumen

El esquema del POS nuevo ya cubre la operación de la sucursal, los pagos en efectivo y transferencia, la sincronización y la caja. Lo que falta para el piloto en Chile se concentra en cuatro bloques: el emisor y el documento fiscal, los datos tributarios del cliente, las devoluciones y notas de crédito, y la cobranza con crédito. Los cheques también están sin empezar.

El criterio de las decisiones es que la caja nueva funcione como la actual ([ADR-36](decisions/business-approach.md)). Respecto del análisis del 14-12, cambia lo siguiente:

- **Tres perfiles.** Cajero y Bodeguero en la tienda, y un Administrador externo de soporte. Las excepciones las hace el propio cajero con motivo y quedan en un registro de excepciones (Q-57; [ADR-37](decisions/no-store-supervisor.md)).
- **Un cobro en duda se consulta.** Se consulta al terminal y, si no se sabe, cuenta como no pagado. No se crea `payments.reconciliation_item` y no se migran los pagos en curso del legacy (Q-09, Q-37; [ADR-38](decisions/payment-in-doubt.md)).
- **El cierre funciona como hoy.** Guiado, con cheques y transferencias confirmados pago por pago y efectivo por denominación. La diferencia va al ERP con motivo; no hay aprobación y la caja queda libre (Q-14, Q-104, N-25).
- **Se mantiene el número de comprobante por sucursal** (Q-64), que hoy es la referencia de cada pago en el ERP.
- **Devoluciones con los límites de hoy:** tope de $1.000.000 y por motivo, sólo NC del día, sin superar el efectivo de la caja y en cantidades enteras (Q-16, Q-98, N-18).
- **Se apagan, sin borrarse,** las aprobaciones ya construidas que no existen en la operación: la aprobación y vigencia del cierre, la segunda persona en el cierre, los retiros con aprobación, el descuento autorizado por otra persona y la verificación de transferencias por un segundo operador.

## Qué falta construir

Estado de cada bloque en el código del POS nuevo y lo que falta para el piloto, con las decisiones que lo fijan.

| Bloque | Decisiones | Estado en el código | Qué falta construir |
| --- | --- | --- | --- |
| Emisor y documento fiscal | Q-84, Q-85, N-68 | `legal_entity` sólo tiene id; `fiscal.document` sin emisor ni unicidad por tipo | `fiscal.issuer`, `issuer_branch`, `document_type` y UNIQUE (emisor, tipo, folio). Faltan los datos del emisor (FOLLOWUP-006) y el adaptador de Acepta (FOLLOWUP-003) |
| Clientes | N-41, Q-03, Q-41, Q-21 | `catalog.customer` es sólo proyección | Clave única por RUT normalizado. Como hoy, el cajero crea clientes y edita sus datos de contacto; la caja los envía al maestro y recibe lo que el ERP devuelva. El maestro manda en los datos fiscales y comerciales |
| Montos e impuestos | Q-60, Q-61, Q-53 | Cálculo dentro de JSON; desde el 9-12 rechaza impuestos que no caben en el comprobante | Columnas por línea y `sales.sale_tax` con el método de Q-61: neto por producto, 19 % sobre el neto total e IVA redondeado. El redondeo del efectivo se guarda una sola vez, como ajuste del pago en efectivo con referencia al documento (Q-53) |
| Referencias y OV | Q-25, Q-43, Q-110 | No existen | `document_reference`, OV destino por línea y división por máximo de líneas |
| Devoluciones y NC | N-18, Q-16, Q-97, Q-98, Q-99, Q-02 | Módulo `returns` vacío | Esquema `returns` completo: tope por país ($1.000.000 en Chile) y por motivo, con aprobación a distancia sobre el tope (Q-16); plazo de 6 meses (Q-97); devolución de dinero sólo de NC del día y sin superar el efectivo de la caja (Q-98); cantidades enteras (N-18); aviso en ventas de marketplace |
| Cobranza y abonos | Q-27, Q-33, N-20, N-55, Q-101 | Módulo `collections` vacío | `receivable`, `collection`, `application`, `advance` y la caja de canal |
| Crédito | N-32, N-34, N-51, N-13 | Sólo `catalog.customer.blocked` | `credit_line`, `consumption` y el medio de pago crédito |
| Cobro en duda | Q-09, Q-37, Q-45, N-46 | No hay bandeja y no se construye | Un cobro en duda se consulta al terminal y, si no se sabe, cuenta como no pagado y se cobra con otro medio; el intento queda en la venta y en el informe del cierre. Los pagos en curso del legacy no se migran. No hace falta `payments.reconciliation_item` |
| Excepciones | Q-57 | No existe | `reporting.exception_log`: cada excepción del cajero con quién, caja, motivo y monto, visible en los reportes. Tesorería revisa después, en el ERP y en los reportes |
| Cheques | Q-54, Q-90, Q-20 | No existe | `check_instrument` y `check_verification`, con verificador genérico y no sólo Orsan, y un parámetro para desactivar la verificación que sólo cambia el Administrador (Q-20) |
| Transferencias | Q-82 | Verificación por un segundo operador ya implementada | Dejar la transferencia aprobada al registrarla, como hoy, y apagar `transfer_verification*` |
| Descuento manual | Q-12 | `pricing.discount_authorization` existe | Deshabilitarla por configuración, sin borrarla |
| Dólares | Q-38 | No existe | No se aceptan dólares en el piloto. Si se habilitan, tipo de cambio publicado por el ERP y sincronizado a la sucursal |
| Cierre y medios de pago | Q-14, Q-104, N-25, N-26, Q-04 | `cash` completo, con la aprobación del cierre y la segunda persona; marcas de medios en JSON | Cierre guiado como hoy (Q-104); cheques y transferencias confirmados pago por pago (N-25); efectivo por denominación de $10 a $20.000. `cash.shift_closure_method` y columnas de marcas en `register_payment_method`, incluidas «confirmar pago por pago» y «admite devolución». Se apagan la aprobación del cierre y la segunda persona (Q-14, N-26) |
| Migración | Q-37 | F05-10 sin empezar | Esquema `migration`; de `numero_tarjeta`, sólo los últimos 4 dígitos; fechas convertidas a la hora de Chile; historia de los últimos 12 meses. Las ventas en espera y los pagos en curso no se migran |
| Multipaís | Q-66 | Sin empezar | Una base de país por país; columnas comunes más extensión validada por país |
| Comprobante por sucursal | Q-64 | No existe | Como hoy: número de comprobante propio de la sucursal (prefijo y correlativo) para venta, cobranza, abono y devolución; se imprime y es la referencia de cada pago enviado al ERP. Sin las excepciones fijas del legacy |
| Aprobaciones construidas que no van | Q-57, Q-12, Q-23, Q-82, N-26 | Existen en `cash`, `pricing` y `payments` | Apagar por configuración, sin borrar: retiros con aprobación (Q-23), descuento autorizado por otra persona (Q-12), verificación de transferencias por segundo operador (Q-82), aprobación y vigencia del cierre y segunda persona en el cierre (N-26) |

## Decisiones que cambian el esquema

Decisiones del registro con efecto directo en las tablas. Las del 16 y 17 de diciembre reemplazan a las del 7-12 donde se contradicen.

| Decisión | Qué quedó | Efecto en el esquema |
| --- | --- | --- |
| Q-85, N-63, N-68 | El proveedor fiscal (Acepta en Chile) asigna los folios. No se lleva ningún generador de folios; el simulador queda sólo en ambientes de prueba | Sale `fiscal.folio_range` y la custodia del CAF. Queda la unicidad emisor + tipo + folio y la respuesta del proveedor |
| Q-84 | Maestro fiscal por país, administrado por Contabilidad; en el piloto de Chile, datos por sucursal | `fiscal.issuer` por sociedad y `fiscal.issuer_branch` por sucursal |
| Q-03, Q-41, N-30 | El cajero crea clientes (alta express) y edita teléfono, correo, contactos y direcciones. No edita RUT, razón social, giro, clasificación, crédito ni bloqueos | La sucursal escribe clientes nuevos y datos de contacto, y los informa al maestro. Lo demás sigue siendo proyección |
| Q-57, Q-19, Q-76, Q-94 | Tres perfiles: Cajero y Bodeguero en la tienda, y un Administrador externo de soporte. Las excepciones las hace el propio cajero con motivo y nunca lo bloquean | Roles Cajero, Bodeguero y Administrador; permiso por acción en el servidor; registro de excepciones con motivo. Se apagan las aprobaciones con presencia de otra persona |
| Q-09, Q-37, Q-45, N-46 | El cobro en duda se consulta y, si no se sabe, cuenta como no pagado. Los pagos en curso del legacy no se migran | No se crea `payments.reconciliation_item` ni se migran los pagos en curso. El intento queda en la venta y en el informe del cierre |
| Q-27, N-20, N-65, Q-33 | La caja cobra lo que informa el ERP, sin acuerdos ni intereses. El saldo a favor vive sólo en el ERP. Abonar (sin documento) y pagar deudas (con documentos) son flujos distintos | Se confirma `collections` como cobro sobre deudas proyectadas. Sin tabla de saldo a favor en el POS |
| N-34, N-13 | Venta mixta: deuda por el total con abono. Si el crédito no cabe en un documento, se llenan de mayor a menor, un acuerdo por documento | La deuda se registra por documento y el pago al contado como abono |
| Q-16, Q-97, Q-98, Q-04, N-18 | Tope de NC por país ($1.000.000 en Chile) y por motivo, con aprobación remota sobre el tope; plazo de 6 meses; devolución de dinero sólo de NC del día y sin superar el efectivo de la caja; cantidades enteras; medios devolvibles parametrizables | `returns.reason` con monto máximo; solicitud de aprobación para la NC sobre el tope; parámetros por país en `configuration_revision` |
| Q-02, N-53 | El Bodeguero crea NC al recibir productos, sin caja abierta ni dinero | `returns.return_request` no exige turno cuando no hay devolución de dinero |
| N-55 | Los abonos que llegan desde el ERP van a una caja de canal, fuera del cierre, con medios de la lista oficial | Una caja de tipo canal y una cola de revisión para códigos de medio desconocidos |
| Q-74 | Referencia única por cada cobro con tarjeta, en lugar de un valor fijo | Unicidad de la referencia del intento de pago |
| Q-36, N-09 | El inventario queda en el ERP; la caja sólo consulta una copia local de la sucursal | `catalog.availability` sigue sólo de consulta; no se modelan ingresos de bodega |
| Q-14, Q-104, N-25, N-26 | Cierre como hoy: guiado, cheques y transferencias pago por pago, efectivo por denominación; la diferencia va al ERP con motivo si supera la tolerancia; un turno abandonado lo cierra otro cajero con motivo | `cash.shift_closure_method`; sin estado de aprobación del cierre; marca «confirmar pago por pago» por medio de cada caja |
| Q-53 | Redondeo del efectivo con las mismas reglas de hoy, guardado una sola vez | Ajuste con signo en el pago en efectivo, con referencia al documento; el total del documento no cambia |
| Q-64 | Número de comprobante propio de la sucursal, como hoy | Correlativo por sucursal y tipo de operación, impreso y enviado al ERP como referencia del pago |
| Q-20, Q-73, Q-68 | Parámetro para desactivar la verificación de cheques; tarjeta manual con código de 6 y últimos 4 dígitos; ningún bloqueo impide pagar deudas | Parámetro de configuración; columnas obligatorias en el voucher manual; el catálogo de bloqueos no afecta a `collections` |

## Panorama del esquema de la caja actual

Tablas de la caja actual agrupadas por dominio. El análisis original también registra el volumen aproximado de cada dominio; esta página no lo publica.

| Dominio | Tablas | Tablas principales |
| --- | --- | --- |
| Clientes | 20 | `empresas`, `personas`, `direccion_empresas`, `direcciones`, `contactos`, `giro_empresas` |
| Cobranza y crédito | 21 | `cobranzas`, `cobranza_acuerdos`, `cobranza_cuotas`, `pago_cobranzas`, `estado_cuentas`, `abonos` |
| Pagos | 13 | `pagos`, `pago_comprobante_ventas`, `detalle_confirmacion_transacciones`, `forma_pagos` |
| Venta y documentos | 19 | `comprobante_ventas`, `documentos`, `dtes`, `documento_referencias` |
| Respaldos de 2022 | 2 | `direccion_empresas_20220407`, `direcciones_20220407` |
| Catálogo y precios | 25 | `productos`, `producto_impuestos`, `marcas`, `impuestos` |
| Caja y turno | 13 | `cajas_usuarios`, `movimientos_cajas`, `cajas` |
| Usuarios y permisos | 8 | `tokens`, `usuarios`, `perfiles` |
| Devoluciones y NC | 6 | `nota_de_credito_externas`, `devoluciones` |
| Cheques | 4 | `cheques`, `cheque_historial_verificaciones` |
| Sincronización | 9 | `sincronizador.mensajes`, `mensaje_detalles` |
| Bodega y stock | 7 | `bodegas`; stock e ingresos sin filas |
| Configuración | 10 | `configuracion_variables`, `sucursales` |

## Cómo opera la caja actual según su esquema

Lo que el esquema actual muestra sobre el funcionamiento de la caja y qué implica para el POS nuevo.

| Concepto | Cómo lo modela el legacy | Qué implica para el POS nuevo |
| --- | --- | --- |
| Comprobante de venta | `comprobante_ventas` es la transacción de cobro, no el documento. Agrupa varios documentos (`comprobante_venta_has_documentos`) y varios pagos (`pago_comprobante_ventas`), y guarda redondeo, `venta_en_pausa` y `creado_otra_sucursal` | Una venta puede generar más de un documento tributario: `fiscal.document` ya admite varios por `sale_id`, pero la regla de división no está modelada |
| Documento | `documentos` tiene 44 columnas: OV, OC, HES, HEM, guía (`gd`), `ref_802`, bodega, saldo para crédito, tipo de modificación y motivo de NC | Confirma `fiscal.document_reference`, la referencia a la OV en `sales.sale` y una cuenta por cobrar separada del documento |
| División por líneas | `tipo_documentos.maximo_lineas_facturacion`, `copias` y `copia_cliente` | Estas tres columnas van en `fiscal.document_type` |
| Pago | `pagos` guarda medio por caja, cuotas, `plazo_credito`, `dias_cuota`, código de autorización, `orden_compra`, anticipo, `efectivo_vuelto_como_anticipo` y `es_pago_manual` | En `payments` faltan las condiciones de crédito por pago y el vuelto convertido en anticipo |
| Cupo de crédito | `estado_cuentas` separa el cupo, lo usado según el ERP (`monto_cupo_usado_externo`) y lo aún no sincronizado: `ventas_credito_ns`, `pago_de_deudas_ns`, `abonos_ns` | Es la fórmula de N-32: proyección del ERP más movimientos locales pendientes. Calza con `credit.credit_line` + `credit.consumption` |
| Deudas | `cobranza_acuerdos` con clave compuesta única, cuotas con vencimiento y `actualizacion_en_linea` | Parecen ser la proyección de las deudas del ERP, no acuerdos negociados en caja. Apoya que la caja sólo cobre sobre deudas del ERP |
| Cobro de deudas | `cobranzas` se aplica cuota por cuota en `cobranza_pagos_has_cobranza_cuotas`, con `saldo_anterior` y `saldo_cuota` | Es el modelo de `collections.application` propuesto, con el saldo anterior como control de versión |
| Notas de crédito | La caja emite NC como documento (tipo de modificación y motivo en `documentos`). Además, `nota_de_credito_externas` usa como medio de pago NC emitidas por el ERP, con saldo | `returns.credit_balance` debe aceptar NC de origen externo, no sólo las emitidas por el POS |
| Devolución de dinero | `devoluciones` y su detalle registran dinero devuelto contra una NC, con `saldo_anterior`. `motivo_devolucion_nota_creditos.monto_maximo` fija un tope por motivo | Confirma `returns.refund` y un tope por motivo para Q-16 |
| Cierre por medio | `movimientos_cajas_has_forma_pagos` compara monto del sistema y declarado por medio, con detalle por denominación. `detalle_confirmacion_transacciones` confirma cada transacción | `cash.shift_closure.payment_summary` es JSON; conviene una tabla `cash.shift_closure_method` con esperado, declarado y diferencia por medio |
| Medios de pago | `forma_pagos` define dónde se muestra cada medio (venta, cierre, ficha, cobranza) y si exige confirmar transacciones. `caja_has_forma_pagos` asigna la cuenta bancaria | Pasar esas marcas a columnas de `administration.register_payment_method`, en lugar de `extension` |
| Configuración | `configuracion_variables` admite valor por sucursal (`sucursal_id`) y reglas de validación en JSON | Calza con `configuration_revision` por nivel; las validaciones van a `country-policies` |
| Productos | `precio_minimo`, `requiere_instalacion`, `valor_instalacion`, `portable`, `numero_serie`, `atributos` | Agregar los atributos de servicio y de serie a `catalog.product` |
| Impuestos | `producto_impuestos` tiene una fila por producto. `documentos_has_impuestos.factor` es `numeric(10,0)` y pierde los decimales de la tasa | Los precios incluyen IVA y no hay impuestos adicionales (Q-60). La tasa en el POS nuevo debe conservar decimales |
| Número de comprobante | `comprobante_ventas`, `cobranzas`, `abonos` y `devoluciones` guardan `numero_unico`: 6 letras de la sucursal + correlativo de 5 dígitos. El sincronizador lo envía al ERP como PF, PC y PA | Se mantiene (Q-64), sin las excepciones fijas del legacy |

## Panorama del esquema del POS nuevo

Esquemas del POS nuevo al 8-12-2026, qué resuelve cada uno y su estado frente al piloto.

| Esquema | Tablas | Qué resuelve | Estado frente al piloto |
| --- | --- | --- | --- |
| `administration` | 45 | Sucursal, cajas, equipos, operadores, roles, sesiones, soporte, configuración versionada | Completo para operar; `country` y `legal_entity` sólo tienen id |
| `erp` | 34 | Revisiones de maestros (personas, cajas, sucursales, medios de pago), publicación comercial, correspondencia de identidades con el legacy | Lectura del legacy lista; sin escritura hacia el ERP |
| `payments` | 27 | Plan de cobro, efectivo, transferencia, voucher manual, terminal, compensaciones | Completo para efectivo y transferencia; sin cheque, crédito ni pago con NC; la verificación de transferencias por segundo operador se apaga (Q-82) |
| `sync` | 20 | Outbox de sucursal, inbox de país, proyecciones, conciliación, señales de equipos | Completo para enviar al país |
| `catalog` | 15 | Productos, unidades, códigos, disponibilidad, clientes, publicaciones | Faltan datos tributarios del cliente |
| `cash` | 12 | Turno, movimientos, arqueo, cierre, custodia | Completo; la aprobación del cierre, los retiros con aprobación y la segunda persona en el cierre se apagan (Q-14, Q-23, N-26) |
| `platform` | 8 | Recibos de comandos (idempotencia), migraciones, retención legal | Completo |
| `pricing` | 7 | Lista de precios, cotización, autorización de descuentos | Un solo impuesto por precio; la autorización de descuentos se apaga (Q-12) |
| `sales` | 7 | Borrador, venta confirmada, líneas, reservas | Sin referencias externas ni redondeo |
| `devices` | 6 | Trabajos de impresión y resultados | Sin modelo de periférico físico |
| `fiscal` | 5 | Documento, intentos, evidencia, representación PDF | Genérico; sin emisor, folios ni referencias |
| `reporting` | 3 | Expedientes y acciones operativas («casos de operación») | Sin reportes de venta; los expedientes asignables no se usan para los cobros en duda (Q-09) |
| `returns`, `collections` | 0 | Módulos vacíos en `libs/backend` | Sin empezar |

## Mapa de cobertura por dominio

Equivalencia entre las tablas de la caja actual y el POS nuevo, y lo que falta.

| Dominio | Tablas legacy | Equivalente en el POS nuevo | Cobertura | Qué falta |
| --- | --- | --- | --- | --- |
| Usuarios y permisos | `usuarios`, `perfiles`, `modulos`, `submodulos`, `botones`, `tokens` | `administration.operator_account`, `operational_role`, `operator_assignment`, sesiones | Cubierto | Perfiles Cajero y Bodeguero en la tienda y Administrador externo de soporte, con permisos por acción en el servidor (Q-57, Q-94) |
| Sucursales y cajas | `sucursales`, `cajas`, `caja_has_forma_pagos`, `canales` | `administration.branch`, `register`, `register_payment_method`, `erp.branch_catalog` | Cubierto | El canal de venta no existe como entidad |
| Configuración | `configuracion_variables`, grupos, opciones, tipos | `administration.configuration_revision` (valores en JSON) | Parcial | Decidir qué variables se conservan y en qué nivel (Q-66) |
| Catálogo | `productos`, `marcas`, `categoria_*`, `producto_impuestos`, `impuestos` | `catalog.product`, `product_unit`, `product_code`, `pricing.price_book_entry` | Parcial | Jerarquía de categorías, varios impuestos por producto, servicios e instalación |
| Precios y ofertas | `precios` y `ofertas` (sin filas), esquema `servicios` | `pricing.price_book`, `price_book_entry` con escalas | Cubierto | Las promociones viven en reglas JSON |
| Clientes | `empresas`, `personas`, `direcciones`, `contactos`, `giros`, `giro_empresas` | `catalog.customer` y su proyección | Parcial | Giro, contactos para el DTE, direcciones de despacho, condición de pago |
| Venta | `comprobante_ventas`, `documentos` (OV), `detalle_documentos` | `sales.draft`, `sale`, `sale_line` | Parcial | Referencias externas (OV, OC), redondeo, montos por línea como columnas |
| Documentos tributarios | `dtes`, `documento_referencias`, `tipo_documentos`, `documentos_has_impuestos` | `fiscal.document`, `attempt`, `evidence`, `representation` | Parcial | Emisor, referencias, impuestos del documento, tipos SII |
| Pagos | `pagos`, `pago_comprobante_ventas`, `forma_pagos`, `pago_integraciones`, `detalle_confirmacion_transacciones` | 27 tablas de `payments` | Cubierto | Medios crédito, cheque y nota de crédito; número de comprobante por sucursal (Q-64) |
| Cheques | `cheques`, `cheque_historial_verificaciones`, `cheque_verificadores`, `bancos`, `plazas_bancos` | Ninguno | Falta | Todo (F02-11) |
| Caja y turno | `cajas_usuarios`, `movimientos_cajas`, `moneda_denominaciones` | 12 tablas de `cash` | Cubierto | Cierre guiado como hoy (Q-104, N-25) con tolerancia por sucursal (Q-14); apagar la aprobación del cierre y la segunda persona |
| Devoluciones y NC | `devoluciones`, `detalle_devoluciones`, `motivo_devolucion_nota_creditos`, `nota_de_credito_externas` | Ninguno | Falta | Todo (F04-01), con tope por país y por motivo (Q-16) y los límites de devolución de Q-98 |
| Cobranza y abonos | `cobranzas`, `cobranza_acuerdos`, `cobranza_cuotas`, `pago_cobranzas`, `abonos` | Ninguno | Falta | Todo (F04-02, F04-09) |
| Crédito y cupo | `estado_cuentas`, `empresa_bloqueos`, cupo en `empresas` | Sólo `catalog.customer.blocked` | Falta | Cupo, consumo, bloqueos y venta a crédito (F04-11) |
| Impresión | `impresoras`, `sucursales_has_impresoras` | `devices.registration`, `job`, `print_request` | Parcial | Modelo del periférico y plantilla por tipo de documento |
| Sincronización | Esquema `sincronizador`, columnas `sincronizado` e `id_externo` | `sync.outbox_*`, `sync.country_inbox`, `erp.identity_correspondence` | Cubierto | Adaptador de escritura hacia el ERP (F03-03) |
| Bodega y stock | `bodegas`, `bodegas_has_productos`, `documento_ingresos`, `traspasos`, `mermas` | `catalog.availability` (sólo consulta) | No replicar | El inventario queda en el ERP y la caja sólo consulta (Q-36, N-09) |
| Carro web y despacho | `carro_compras`, `carro_compra_entregas`, `metodo_envios` | Ninguno | No replicar | No se usa: se retira (N-10) |
| Respaldos y vistas del ERP | `*_20220407`, vistas `Clientes`, `Articulos`, `Direcciones` | Ninguno | No replicar | Nada |

## Brechas de esquema para el piloto en Chile

Tablas **[PROPUESTA]** para los bloques de prioridad 1. Ninguna existe todavía.

### Emisor y documento fiscal

Bloquean la primera venta con documento real.

| Tabla propuesta | Columnas clave | Para qué |
| --- | --- | --- |
| `fiscal.issuer` | `legal_entity_id`, `tax_id`, `legal_name`, `business_activity`, `activity_codes`, `head_office_address`, `authority_resolution_number`, `authority_resolution_date`, `provider`, `valid_from` | Maestro fiscal por país que administra Contabilidad (Q-84), con versión |
| `fiscal.issuer_branch` | `issuer_id`, `branch_id`, `authority_branch_code`, `address`, `valid_from` | Datos por sucursal, como pide el piloto de Chile (Q-84) |
| `fiscal.document_type` | `country_id`, `code` (33, 39, 52, 56, 61…), `name`, `requires_customer`, `allows_references`, `max_lines`, `copies` | Catálogo por país en lugar de `tipo_documentos.codigo_sii` |
| `fiscal.document` (ampliar) | `issuer_id`, `document_type`, `folio`, `issued_at`, `provider_status` + UNIQUE (`issuer_id`, `document_type`, `folio`) | El folio que devuelve el proveedor, único por emisor y tipo |
| `fiscal.attempt` y `fiscal.evidence` (existen) | Solicitud y respuesta al facturador con su hash | Cumplen N-16; un proveedor lento deja la venta confirmada y el documento en reintento (N-05) |

### Datos tributarios del cliente

Bloquean la primera venta con documento real.

| Tabla propuesta | Columnas clave | Origen legacy |
| --- | --- | --- |
| `catalog.customer_tax_profile` | `customer_id`, `business_activity`, `activity_code`, `tax_flags` | `giro_empresas`, `giros`, `actividad_economicas` |
| `catalog.customer_contact` | `customer_id`, `kind` (envío DTE, cobranza, despacho), `email`, `phone`, `is_primary` | `contactos`, `contacto_correos`, `contacto_telefonos` |
| `catalog.customer_address` | `customer_id`, `kind` (fiscal, despacho), `street`, `number`, `unit`, `locality_code`, `region_code`, `country_id`, `is_primary` | `direcciones`, `direccion_empresas`, `comunas` |
| `catalog.customer_terms` | `customer_id`, `payment_terms`, `credit_days`, `price_class`, `source_version` | `empresas.forma_pago_id`, `dias_credito`, `segmento` |

### Devoluciones y notas de crédito

Necesarias para operar la sucursal en el piloto.

| Tabla propuesta | Columnas clave |
| --- | --- |
| `returns.return_request` | `branch_id`, `original_sale_id`, `original_document_id`, `kind` (devolución, anulación, corrección de texto o monto), `reason_code`, `state`, `requested_by`, `remote_approval` (sólo sobre el tope, Q-16), `command_id` |
| `returns.return_line` | `return_id`, `original_line_id`, `quantity` (entera, mínimo 1), `net_amount`, `tax_amount`, `line_total` + check de no superar lo vendido |
| `returns.refund` | `return_id`, `method`, `amount`, `cash_movement_id`, `payment_compensation_id`; sólo NC del día y sin superar el efectivo de la caja (Q-98) |
| `returns.credit_balance` | `credit_document_id`, `customer_id`, `original_amount`, `remaining_amount`, `valid_until`, `version` (si la NC se usa como medio de pago) |
| `returns.reason` | `country_id`, `code`, `name`, `affects_stock`, `max_amount` (tope por motivo, Q-16) |

### Cobranza

Necesarias para operar la sucursal en el piloto.

| Tabla propuesta | Columnas clave |
| --- | --- |
| `collections.receivable` | Proyección de la deuda publicada por el país: `customer_id`, `document_ref`, `due_date`, `original_amount`, `balance`, `source_version`, `observed_at` |
| `collections.collection` | Cobro en caja: `customer_id`, `payment_plan_id`, `amount`, `state`, `command_id` |
| `collections.application` | `collection_id`, `receivable_id`, `applied_amount`, `receivable_version` (protege contra cobrar sobre un saldo viejo) |
| `collections.advance` | Abono o anticipo: `customer_id`, `order_ref`, `amount`, `remaining_amount`, `state` |

### Registro de excepciones

| Tabla propuesta | Columnas clave | Decisión |
| --- | --- | --- |
| `reporting.exception_log` | `kind`, `actor_id`, `register_id`, `reason`, `target_ref`, `amount`, `occurred_at` | Cada excepción que hace el propio cajero, con motivo obligatorio, visible en los reportes para Tesorería (Q-57) |

`payments.reconciliation_item` no se construye: un cobro en duda se consulta y no pasa a una bandeja (Q-09, Q-37, Q-45, N-46).

## Brechas de esquema para Perú y España

La caja es una sola para los tres países. Lo que depende del país queda como parámetro o extensión por país, con el valor de Chile como el primero (Q-66). Las preguntas de Perú y España siguen abiertas.

| Tema | Chile | Perú | España | Cambio en el esquema |
| --- | --- | --- | --- | --- |
| Numeración | Folios autorizados por rango (CAF) | Serie de 4 caracteres + correlativo por tipo | Serie + correlativo libre por emisor | `fiscal.numbering_series` común, con estrategia por país; `folio_range` sólo para Chile |
| Registro ante la autoridad | DTE enviado al SII | Envío a SUNAT u OSE, resumen diario de boletas y comunicación de baja (PE-01, PE-02) | VeriFactu: registro de alta o anulación encadenado con huella y QR (ES-01) | `fiscal.authority_submission` por documento o lote; para España, `fiscal.invoice_record` inalterable con `previous_hash` y `hash` |
| Anulación | NC obligatoria | Comunicación de baja dentro de plazo, o NC | Factura rectificativa | `returns` + `fiscal.document_reference` con motivo por país |
| Impuestos | IVA 19 % | IGV, ISC, impuesto a bolsas, percepción (PE-04, PE-07) | IVA con varias tasas, recargo de equivalencia (ES-05); IGIC o IPSI en Canarias, Ceuta y Melilla (ES-02) | `fiscal.tax` por país y vigencia, `catalog.product_tax` y `sales.sale_tax`, con varios impuestos por línea |
| Identidad del cliente | RUT con dígito verificador | RUC para factura; DNI, carné de extranjería o pasaporte para boleta (PE-05) | NIF o NIE (ES-07) | Catálogo `identity_type` por país con regla de validación; más de una identidad por cliente |
| Condiciones tributarias del cliente | Giro | Agente de retención o percepción (PE-07) | Recargo de equivalencia (ES-05) | `catalog.customer_tax_profile.tax_flags` con claves por país |
| Dirección | Comuna y región | Ubigeo | Código postal y provincia | `locality_code`, `postal_code` y `region_code` en `customer_address`, validados por país |
| Moneda | CLP sin decimales | PEN y USD, con tipo de cambio | EUR con 2 decimales | `finance.exchange_rate` (fecha, par, tasa, fuente) y tasa congelada en la venta |
| Efectivo | Redondeo a la decena ([ADR-20](decisions/cash-rounding.md), propuesta) | Umbral de bancarización (PE-03) | Límite legal de pago en efectivo (ES-03) | Política por país en `configuration_revision`; evidencia del bloqueo en el plan de cobro |
| Datos personales | Ley chilena | Ley de protección de datos (PE-06) | RGPD (ES-08) | `catalog.customer_consent` (finalidad, origen, fecha, vencimiento) y clase de retención por tabla |
| Hora local | Una zona | Una zona | Península y Canarias con zonas distintas | `time_zone` y `locale` en `administration.branch` |

## Decisiones abiertas que condicionan el modelo

| Pregunta | Qué se decide | Decide | Qué cambia en el esquema |
| --- | --- | --- | --- |
| Q-44 | Si la venta a cliente genérico registra los datos de contacto del comprador, para qué y cuánto tiempo. Hoy la caja pide RUT, nombre, correo y teléfono, todos opcionales, y los guarda con la venta. Hay dos propuestas registradas: no registrarlos, o registrar sólo el correo cuando el cliente pide el documento por correo | Comercial y Legal | Datos de contacto opcionales del comprador ocasional y su retención |
| Q-63 | Si al cambiar el cliente de una venta con líneas de OV esas líneas conservan su precio o se recotizan. La propuesta registrada es no permitir el cambio | Comercial | Si se confirma la propuesta, ninguno: la OV fija el cliente (N-37) |
| PE-01 a PE-07, ES-01 a ES-08 | Normativa de Perú y España | Las áreas de cada país | Todo el bloque fiscal multipaís |

## Ficha por tabla para el diseño

Campos que debe tener la ficha de cada tabla nueva en el artefacto de diseño.

| Campo | Contenido |
| --- | --- |
| Propósito | Qué hecho o entidad guarda, en una frase |
| Esquema y base | Contexto y si vive en la base de sucursal o de país |
| Autoridad | POS, país o ERP, y quién puede escribir |
| Columnas | Nombre, tipo, nulabilidad, descripción y ejemplo |
| Claves y restricciones | PK, FK, UNIQUE, CHECK |
| Países | Dónde aplica y qué extensión lleva cada país |
| Origen legacy | Tablas y columnas de las que se migra, o «nueva» |
| Decisiones | Preguntas y reglas que la condicionan, y la opción asumida |
| Retención | Clase de retención y si contiene datos personales |
| Entregable | Paquete Fxx-xx que la necesita |

## Fuentes y método

| Fuente | Qué aporta | Límite |
| --- | --- | --- |
| Esquema exportado el 9-12-2026 de una base de pruebas de la caja actual, conectada al ERP de pruebas | Las 181 tablas y vistas | La exportación llegó recortada y se completó con un detalle por columna |
| Volcado inicial y migraciones de `mountain-implementos` | Columnas de las tablas principales | La base tiene 82 migraciones aplicadas: hay cambios que no están en el repositorio |
| Migraciones de pos-platform en `main` (`96b00da`, 8-12-2026) | 189 tablas y 162 alteraciones del POS nuevo, leídas del SQL de cada migración | No incluye las tablas creadas sólo en pruebas |
| Registro «Decisiones de negocio de la caja» al 17-12-2026 | 194 preguntas: 179 decididas y 15 abiertas (Q-44, Q-63 y 13 de Perú y España); revisiones de coherencia del 7, 16 y 17 de diciembre | Las de Perú y España siguen abiertas |
| ADR de POS Docs (redondeo, precios con impuesto, proyección de clientes) | Decisiones de diseño ya tomadas | El ADR-20 (redondeo) sigue como propuesta |
| Informe «Validaciones del legacy y su estado en el POS nuevo» (15-12-2026) | 200 validaciones del legacy con su cobertura; aportó valores del legacy (tope de NC, número de comprobante, datos de tarjeta manual) | Anterior a las decisiones del 16 y 17-12 |
| Código de `mountain-implementos` y `mountain-sync-sucursal` | Cómo opera hoy la caja: perfiles, cierre, sincronización de sobrantes y faltantes, número de comprobante, clases de empleado | Las semillas muestran la configuración base; producción puede diferir |

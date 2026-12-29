# Historial de cambios

Qué cambió en POS Docs y cuándo, versión por versión, con la más reciente arriba. Cada entrada resume un PR integrado y enlaza a él; el PR conserva el detalle, las fuentes y la revisión. Cuando un PR cambia seguimientos, preguntas abiertas, decisiones o el avance importado de POS Platform, la entrada los nombra por su identificador.

- **Novedades:** páginas, recorridos, vistas o secciones nuevas.
- **Correcciones:** contenido que estaba equivocado o enlaces rotos.
- **Contenido actualizado:** cambios de estado, alcance, fuentes o redacción del contenido existente.
- **Reversiones:** cambios publicados que se deshicieron.

Los cambios de herramientas, pruebas y CI no aparecen aquí; quedan en el [registro de Git](https://github.com/developer-implementos/pos-docs/commits/main). Un cambio que retira o renombra una ruta pública de `/guide/` se marca como incompatible.

Este archivo lo escribe [release-please](https://github.com/googleapis/release-please) desde los títulos de los PR, y cada versión queda como [release en GitHub](https://github.com/developer-implementos/pos-docs/releases). Para recibir un aviso por versión, usa *Watch → Custom → Releases* en el repositorio. No se edita a mano: cómo se escribe una buena entrada está en la [guía de versiones](tools/release/README.md).

## [0.11.48](https://github.com/developer-implementos/pos-docs/compare/v0.11.47...v0.11.48) (2026-12-29)


### Contenido actualizado

* **follow-up:** FOLLOWUP-014 actualizado (impacto): Aislar el fleet de CI con runners efímeros y un pool confiable ([4ca1681](https://github.com/developer-implementos/pos-docs/commit/4ca16818e6c5221db13bfce33ff7c404c0d6a810))
* **follow-up:** FOLLOWUP-034 actualizado (impacto): Rehabilitar los adjuntos de transferencias y vouchers sólo cuando exista un escáner de seguridad, deshabilitados por política de forma provisional ([4ca1681](https://github.com/developer-implementos/pos-docs/commit/4ca16818e6c5221db13bfce33ff7c404c0d6a810))
* **follow-up:** FOLLOWUP-044 actualizado (resumen, impacto, próxima acción, criterio de cierre): Confirmar la cadencia, el alcance y la vigencia de la publicación comercial del país ([4ca1681](https://github.com/developer-implementos/pos-docs/commit/4ca16818e6c5221db13bfce33ff7c404c0d6a810))
* **follow-up:** FOLLOWUP-047 actualizado (impacto): Decidir cómo se retira al controlador anterior del host de periféricos cuando otro equipo lo reemplaza con la misma copia del diario ([4ca1681](https://github.com/developer-implementos/pos-docs/commit/4ca16818e6c5221db13bfce33ff7c404c0d6a810))
* **follow-up:** FOLLOWUP-048 resuelto: Decisión técnica: el motor nombra sus decisiones con un prefijo que lleva dos puntos (engine:quantity-tier, engine:manual-authorization; la conversión de unida… ([4ca1681](https://github.com/developer-implementos/pos-docs/commit/4ca16818e6c5221db13bfce33ff7c404c0d6a810))
* **follow-up:** FOLLOWUP-050 actualizado (resumen, impacto, próxima acción, criterio de cierre): Definir y verificar el aislamiento, la capacidad, las alertas y la recuperación del Redis de trabajos… ([4ca1681](https://github.com/developer-implementos/pos-docs/commit/4ca16818e6c5221db13bfce33ff7c404c0d6a810))
* **follow-up:** FOLLOWUP-054 nuevo · Decisión: Decidir si se aceptan las licencias MPL-2.0, Unicode-3.0 y Zlib de las dependencias nativas del cliente de escritorio ([4ca1681](https://github.com/developer-implementos/pos-docs/commit/4ca16818e6c5221db13bfce33ff7c404c0d6a810))
* **follow-up:** FOLLOWUP-055 nuevo · Pregunta: Confirmar que el PostgreSQL de producción de las sucursales admite la extensión pg_trgm ([4ca1681](https://github.com/developer-implementos/pos-docs/commit/4ca16818e6c5221db13bfce33ff7c404c0d6a810))
* **progress:** F01-08 actualizado (resumen): Verificados consulta por ámbito, solicitudes de cliente idempotentes, precedencia de versiones, receptor y snapshot de venta ([4ca1681](https://github.com/developer-implementos/pos-docs/commit/4ca16818e6c5221db13bfce33ff7c404c0d6a810))
* **progress:** F01-12 actualizado (resumen): Revalidados contratos v1, errores, límites, idempotencia y consumidores ([4ca1681](https://github.com/developer-implementos/pos-docs/commit/4ca16818e6c5221db13bfce33ff7c404c0d6a810))
* **progress:** F03-01 actualizado (resumen): branch-sync-worker entrega al país los eventos confirmados del outbox con DeliverEvents v1, con identidad, versión, ámbito y hash estables, en orden por… ([4ca1681](https://github.com/developer-implementos/pos-docs/commit/4ca16818e6c5221db13bfce33ff7c404c0d6a810))
* **progress:** F03-04 actualizado (resumen): En curso: la consola lee del país, por sucursal de su ámbito, el último resumen del atraso que informó la sucursal con su frescura, el trabajo del país p… ([4ca1681](https://github.com/developer-implementos/pos-docs/commit/4ca16818e6c5221db13bfce33ff7c404c0d6a810))
* **progress:** F03-05 pasa de Pendiente a En desarrollo ([4ca1681](https://github.com/developer-implementos/pos-docs/commit/4ca16818e6c5221db13bfce33ff7c404c0d6a810))
* **progress:** F03-06 actualizado (resumen): Las instalaciones cliente de escritorio, móvil y web se activan, por quien tiene installation.activate o con un código de un solo uso, vinculando una lla… ([4ca1681](https://github.com/developer-implementos/pos-docs/commit/4ca16818e6c5221db13bfce33ff7c404c0d6a810))
* **progress:** F03-07 actualizado (resumen): Pendiente de implementación y verificación técnica: El operador usa identidad corporativa homologada y la sucursal aplica autorizaciones de continuidad f… ([4ca1681](https://github.com/developer-implementos/pos-docs/commit/4ca16818e6c5221db13bfce33ff7c404c0d6a810))
* **progress:** F03-09 actualizado (resumen): erp-worker lee del legacy de Chile, en una transacción de sólo lectura como corte consistente, el catálogo y los clientes de una sucursal mediante Master… ([4ca1681](https://github.com/developer-implementos/pos-docs/commit/4ca16818e6c5221db13bfce33ff7c404c0d6a810))
* **progress:** F03-10 actualizado (resumen): database.js import-commercial carga una publicación completa: staging, validación de esquema, hash, sucursal, cobertura y reglas, y activación con compar… ([4ca1681](https://github.com/developer-implementos/pos-docs/commit/4ca16818e6c5221db13bfce33ff7c404c0d6a810))
* **progress:** F04-07 actualizado (resumen): En curso: listActiveOffersV1 y la pantalla «Ofertas vigentes» de la caja muestran, sólo en lectura, las ofertas de la versión comercial activada con su a… ([4ca1681](https://github.com/developer-implementos/pos-docs/commit/4ca16818e6c5221db13bfce33ff7c404c0d6a810))
* **progress:** F04-10 actualizado (resumen): El panel «Pendientes de la sucursal» cuenta lo que quedó sin resolver (TASK-498, 73a519e, PR [#503](https://github.com/developer-implementos/pos-docs/issues/503)), y listOpenOperationCasesV1 pagina los expedientes del… ([4ca1681](https://github.com/developer-implementos/pos-docs/commit/4ca16818e6c5221db13bfce33ff7c404c0d6a810))
* **progress:** F05-01 actualizado (resumen): En curso: branch-api y country-api, ante SIGINT o SIGTERM, dejan de anunciar readiness, rechazan las escrituras nuevas con 503 SERVICE_UNAVAILABLE y Retr… ([4ca1681](https://github.com/developer-implementos/pos-docs/commit/4ca16818e6c5221db13bfce33ff7c404c0d6a810))
* **progress:** F05-02 actualizado (resumen): database.js backup respalda la base de sucursal con pg_dump sobre una instantánea REPEATABLE READ y un manifiesto con SHA-256, ámbito, migraciones y fila… ([4ca1681](https://github.com/developer-implementos/pos-docs/commit/4ca16818e6c5221db13bfce33ff7c404c0d6a810))
* **progress:** F05-05 actualizado (resumen): En curso: con PostgreSQL caído, branch-api pasa la readiness a 503, rechaza la venta sin escribir y la ejecuta una sola vez al volver la base (TASK-1088,… ([4ca1681](https://github.com/developer-implementos/pos-docs/commit/4ca16818e6c5221db13bfce33ff7c404c0d6a810))
* **progress:** F05-06 actualizado (resumen): TASK-148 dejó el relay de fallos de clientes y el presupuesto de errores de Sentry. getSyncBacklogV1 resume sin payload el outbox pendiente (TASK-622, 5b… ([4ca1681](https://github.com/developer-implementos/pos-docs/commit/4ca16818e6c5221db13bfce33ff7c404c0d6a810))
* **progress:** F05-07 actualizado (resumen): tools/load mide branch-api con escenarios reproducibles, en hardware de desarrollo, que no acredita la capacidad del piloto (TASK-515, 72c1e5d, PR [#519](https://github.com/developer-implementos/pos-docs/issues/519)) ([4ca1681](https://github.com/developer-implementos/pos-docs/commit/4ca16818e6c5221db13bfce33ff7c404c0d6a810))
* **progress:** F05-08 actualizado (resumen): En curso: el modelo de amenazas del piloto y las pruebas negativas de IDs, claims y reloj en branch-api y country-api están integrados (TASK-765, 8796b58… ([4ca1681](https://github.com/developer-implementos/pos-docs/commit/4ca16818e6c5221db13bfce33ff7c404c0d6a810))
* **progress:** F05-09 actualizado (resumen): retention-plan simula en sólo lectura la purga por categoría y sus motivos; una ventana sin configurar queda retenida por policy-not-approved y nunca bor… ([4ca1681](https://github.com/developer-implementos/pos-docs/commit/4ca16818e6c5221db13bfce33ff7c404c0d6a810))
* **progress:** F05-11 actualizado (resumen): tools/supply-chain genera un SBOM CycloneDX 1.5 determinista por artefacto (cuatro apps Nest, tres clientes Angular y el host .NET), lo evalúa contra una… ([4ca1681](https://github.com/developer-implementos/pos-docs/commit/4ca16818e6c5221db13bfce33ff7c404c0d6a810))
* **progress:** F05-12 actualizado (resumen): El recorrido del cajero se completa sólo con teclado, desde la apertura del turno hasta el comprobante, con foco visible, diálogos que devuelven el foco… ([4ca1681](https://github.com/developer-implementos/pos-docs/commit/4ca16818e6c5221db13bfce33ff7c404c0d6a810))
* **project:** [TASK-361] importar el corte 83ec6e9 de avance y seguimientos ([4ca1681](https://github.com/developer-implementos/pos-docs/commit/4ca16818e6c5221db13bfce33ff7c404c0d6a810))

## [0.11.47](https://github.com/developer-implementos/pos-docs/compare/v0.11.46...v0.11.47) (2026-12-28)


### Contenido actualizado

* **flows:** [TASK-1750] decir cómo vuelve una sucursal restaurada y qué avisa el Redis del país ([#272](https://github.com/developer-implementos/pos-docs/issues/272)) ([4b4ce23](https://github.com/developer-implementos/pos-docs/commit/4b4ce23b9cae3661f2655d8fa56aeb2048e4db01))

## [0.11.46](https://github.com/developer-implementos/pos-docs/compare/v0.11.45...v0.11.46) (2026-12-28)


### Contenido actualizado

* **security:** [TASK-1763] decir a quién detiene un aviso de seguridad de una dependencia ([#270](https://github.com/developer-implementos/pos-docs/issues/270)) ([e33fe5c](https://github.com/developer-implementos/pos-docs/commit/e33fe5cd0fac697b869da979dbbaf1e09b91ce92))

## [0.11.45](https://github.com/developer-implementos/pos-docs/compare/v0.11.44...v0.11.45) (2026-12-27)


### Contenido actualizado

* **decisions:** [TASK-1623] actualizar el ADR-39 con las dos lecturas lentas corregidas ([#268](https://github.com/developer-implementos/pos-docs/issues/268)) ([180d68c](https://github.com/developer-implementos/pos-docs/commit/180d68c92389d285ababd998c893cb9d2bd7727c))

## [0.11.44](https://github.com/developer-implementos/pos-docs/compare/v0.11.43...v0.11.44) (2026-12-27)


### Contenido actualizado

* **testing:** [TASK-1704] publicar cuánto demora la venta con la sucursal ocupada ([#266](https://github.com/developer-implementos/pos-docs/issues/266)) ([8c94fb5](https://github.com/developer-implementos/pos-docs/commit/8c94fb5ea0150212a7a55cb3817c2bd7ebb82dd6))

## [0.11.43](https://github.com/developer-implementos/pos-docs/compare/v0.11.42...v0.11.43) (2026-12-24)


### Contenido actualizado

* **observability:** [TASK-1633] decir quién avisa cuando un worker deja de correr ([#264](https://github.com/developer-implementos/pos-docs/issues/264)) ([d81e3b9](https://github.com/developer-implementos/pos-docs/commit/d81e3b91e3e69f799d93fd4dee3718b1f22e437b))

## [0.11.42](https://github.com/developer-implementos/pos-docs/compare/v0.11.41...v0.11.42) (2026-12-24)


### Contenido actualizado

* **decisions:** [TASK-1616] describir cómo se comprueba un paquete antes de instalarlo ([#262](https://github.com/developer-implementos/pos-docs/issues/262)) ([191c39b](https://github.com/developer-implementos/pos-docs/commit/191c39b727d5911919d6bb012bb152361f935f12))

## [0.11.41](https://github.com/developer-implementos/pos-docs/compare/v0.11.40...v0.11.41) (2026-12-24)


### Contenido actualizado

* **decisions:** [TASK-1528] los clientes se buscan con un índice y se publican con topes menores ([#260](https://github.com/developer-implementos/pos-docs/issues/260)) ([3824695](https://github.com/developer-implementos/pos-docs/commit/38246954d2370ab341b9ca7c188cab8452322f24))

## [0.11.40](https://github.com/developer-implementos/pos-docs/compare/v0.11.39...v0.11.40) (2026-12-23)


### Contenido actualizado

* **decisions:** [TASK-1525] los workers comprueban su base al arrancar ([#258](https://github.com/developer-implementos/pos-docs/issues/258)) ([a4d43ea](https://github.com/developer-implementos/pos-docs/commit/a4d43ea8486e7276d2e8aa985b51b3d7965203b0))

## [0.11.39](https://github.com/developer-implementos/pos-docs/compare/v0.11.38...v0.11.39) (2026-12-23)


### Contenido actualizado

* **decisions:** [TASK-1506] ADR-39 propone leer la consola del país sin una caché ([#256](https://github.com/developer-implementos/pos-docs/issues/256)) ([f460c01](https://github.com/developer-implementos/pos-docs/commit/f460c01d0a0dcbaa28aabe0c9d9696860143e1dc))

## [0.11.38](https://github.com/developer-implementos/pos-docs/compare/v0.11.37...v0.11.38) (2026-12-23)


### Contenido actualizado

* **decisions:** [TASK-1524] ADR-27 explica qué espera la venta mientras se aplican los clientes ([#252](https://github.com/developer-implementos/pos-docs/issues/252)) ([2b1ec87](https://github.com/developer-implementos/pos-docs/commit/2b1ec87687bab8df992ebe259e6f3b83abad7e62))

## [0.11.37](https://github.com/developer-implementos/pos-docs/compare/v0.11.36...v0.11.37) (2026-12-22)


### Contenido actualizado

* **flows:** [TASK-1630] describir las capacidades integradas que quedaron anotadas ([#253](https://github.com/developer-implementos/pos-docs/issues/253)) ([c030e8f](https://github.com/developer-implementos/pos-docs/commit/c030e8fa2cb54f73cce0b0ee69befe38c89d3883))

## [0.11.36](https://github.com/developer-implementos/pos-docs/compare/v0.11.35...v0.11.36) (2026-12-22)


### Contenido actualizado

* **decisions:** [TASK-1614] describir como integrado lo que ya está en main ([#249](https://github.com/developer-implementos/pos-docs/issues/249)) ([be48a6a](https://github.com/developer-implementos/pos-docs/commit/be48a6a0c4786e5f477d1d075c2f10ea9018165e))

## [0.11.35](https://github.com/developer-implementos/pos-docs/compare/v0.11.34...v0.11.35) (2026-12-21)


### Contenido actualizado

* **contracts:** [TASK-1511] describir la credencial de cada sucursal y los secretos por archivo ([#247](https://github.com/developer-implementos/pos-docs/issues/247)) ([7cf3dfd](https://github.com/developer-implementos/pos-docs/commit/7cf3dfd99c0ab46fc80e63e4a1b9d20bba2e12f7))

## [0.11.34](https://github.com/developer-implementos/pos-docs/compare/v0.11.33...v0.11.34) (2026-12-20)


### Contenido actualizado

* **architecture:** [TASK-1519] explicar el calendario de país sobre BullMQ ([#245](https://github.com/developer-implementos/pos-docs/issues/245)) ([29c542e](https://github.com/developer-implementos/pos-docs/commit/29c542e4efa8ac1d1fcd97361de879b5d8c54061))

## [0.11.33](https://github.com/developer-implementos/pos-docs/compare/v0.11.32...v0.11.33) (2026-12-18)


### Contenido actualizado

* **follow-up:** FOLLOWUP-053 nuevo · Decisión: Aprobar la ventana de la purga de publicaciones comerciales del país para poder habilitarla ([f9007fb](https://github.com/developer-implementos/pos-docs/commit/f9007fb01cccbb5634aedc491eb2b504749be8af))
* **progress:** F03-02 actualizado (resumen): En curso: erp-worker crea, con un bucle reclamado en PostgreSQL, una solicitud de publicación por sucursal e intervalo, única aunque dos réplicas dispare… ([f9007fb](https://github.com/developer-implementos/pos-docs/commit/f9007fb01cccbb5634aedc491eb2b504749be8af))
* **progress:** F03-09 actualizado (resumen): erp-worker lee del legacy de Chile, en una sola transacción REPEATABLE READ READ ONLY como corte consistente, el catálogo y los clientes de una sucursal… ([f9007fb](https://github.com/developer-implementos/pos-docs/commit/f9007fb01cccbb5634aedc491eb2b504749be8af))
* **progress:** F03-10 actualizado (resumen): database.js import-commercial carga desde archivo una publicación completa: staging, validación de esquema, hash, sucursal, cobertura y reglas, y activac… ([f9007fb](https://github.com/developer-implementos/pos-docs/commit/f9007fb01cccbb5634aedc491eb2b504749be8af))
* **progress:** F04-10 actualizado (resumen): El panel «Pendientes de la sucursal» cuenta transferencias, vouchers, pagos inciertos, efectos sin resolver y expedientes abiertos (TASK-498, 73a519e, PR… ([f9007fb](https://github.com/developer-implementos/pos-docs/commit/f9007fb01cccbb5634aedc491eb2b504749be8af))
* **progress:** F05-05 actualizado (resumen): En curso: con PostgreSQL caído, branch-api pasa la readiness a 503, rechaza la venta sin escribir y la ejecuta una sola vez al volver la base (TASK-1088,… ([f9007fb](https://github.com/developer-implementos/pos-docs/commit/f9007fb01cccbb5634aedc491eb2b504749be8af))
* **progress:** F05-06 actualizado (resumen): TASK-148 (95ccc5e, b66a31a, 6d9194b y d55bad7) dejó el relay de fallos de clientes y el presupuesto de errores de Sentry como base técnica. getSyncBacklo… ([f9007fb](https://github.com/developer-implementos/pos-docs/commit/f9007fb01cccbb5634aedc491eb2b504749be8af))
* **progress:** F05-08 actualizado (resumen): En curso: el modelo de amenazas del piloto y las pruebas negativas de IDs, claims y reloj en branch-api y country-api están integrados (TASK-765, 8796b58… ([f9007fb](https://github.com/developer-implementos/pos-docs/commit/f9007fb01cccbb5634aedc491eb2b504749be8af))
* **progress:** F05-12 actualizado (resumen): El recorrido del cajero se completa sólo con teclado, desde la apertura del turno hasta el comprobante, con foco visible, diálogos que devuelven el foco… ([f9007fb](https://github.com/developer-implementos/pos-docs/commit/f9007fb01cccbb5634aedc491eb2b504749be8af))
* **project:** [TASK-361] importar el corte 6e0badd de avance y seguimientos ([f9007fb](https://github.com/developer-implementos/pos-docs/commit/f9007fb01cccbb5634aedc491eb2b504749be8af))

## [0.11.32](https://github.com/developer-implementos/pos-docs/compare/v0.11.31...v0.11.32) (2026-12-16)


### Contenido actualizado

* **contracts:** [TASK-1376] registrar la purga comercial del país y el salto de las secuencias purgadas ([#236](https://github.com/developer-implementos/pos-docs/issues/236)) ([5765808](https://github.com/developer-implementos/pos-docs/commit/576580809d4e57804746de2104dab2d368797dc6))

## [0.11.31](https://github.com/developer-implementos/pos-docs/compare/v0.11.30...v0.11.31) (2026-12-15)


### Contenido actualizado

* **follow-up:** FOLLOWUP-043 resuelto: La decisión está implementada (TASK-1174, PR [#1176](https://github.com/developer-implementos/pos-docs/issues/1176), con pruebas de integración de adopción y recuperación) y registrada en POS Docs (pos-docs[#222](https://github.com/developer-implementos/pos-docs/issues/222)) ([f94b019](https://github.com/developer-implementos/pos-docs/commit/f94b0192c1e22bc4e683b1fca98c67f71e2c9efa))
* **follow-up:** FOLLOWUP-049 resuelto: Medición en QA de las publicaciones nocturnas del 2026-12-12, 13 y 14, del tamaño de la sucursal de QA (artefacto comercial de 30 MB y proyección de 242 738 cl… ([f94b019](https://github.com/developer-implementos/pos-docs/commit/f94b0192c1e22bc4e683b1fca98c67f71e2c9efa))
* **follow-up:** FOLLOWUP-050 nuevo · Decisión: Decidir si Redis sigue en la arquitectura del piloto o si los criterios que lo exigen se reescriben sin él ([f94b019](https://github.com/developer-implementos/pos-docs/commit/f94b0192c1e22bc4e683b1fca98c67f71e2c9efa))
* **follow-up:** FOLLOWUP-051 nuevo · Validación: Comprobar si una base restaurada conserva los REVOKE de las funciones del registro de retenciones legales ([f94b019](https://github.com/developer-implementos/pos-docs/commit/f94b0192c1e22bc4e683b1fca98c67f71e2c9efa))
* **follow-up:** FOLLOWUP-052 nuevo · Decisión: Decidir si una retención legal debe congelar el contenido de las filas retenidas, además de impedir su purga ([f94b019](https://github.com/developer-implementos/pos-docs/commit/f94b0192c1e22bc4e683b1fca98c67f71e2c9efa))
* **progress:** F01-06 actualizado (resumen): Revalidada persistencia PostgreSQL: migraciones concurrentes, actualización 070 a 100, datos históricos, permisos mínimos, readiness y recuperación ([f94b019](https://github.com/developer-implementos/pos-docs/commit/f94b0192c1e22bc4e683b1fca98c67f71e2c9efa))
* **progress:** F01-11 actualizado (resumen): Conector Mountain y consultas de catálogo implementados y probados con HTTPS local controlado ([f94b019](https://github.com/developer-implementos/pos-docs/commit/f94b0192c1e22bc4e683b1fca98c67f71e2c9efa))
* **progress:** F03-01 actualizado (resumen): branch-sync-worker entrega al país los eventos confirmados del outbox con DeliverEvents v1, con identidad, versión, ámbito y hash estables, en orden por… ([f94b019](https://github.com/developer-implementos/pos-docs/commit/f94b0192c1e22bc4e683b1fca98c67f71e2c9efa))
* **progress:** F03-02 actualizado (resumen): En curso: erp-worker crea, con un bucle reclamado en PostgreSQL, una solicitud de publicación por sucursal e intervalo, única aunque dos réplicas dispare… ([f94b019](https://github.com/developer-implementos/pos-docs/commit/f94b0192c1e22bc4e683b1fca98c67f71e2c9efa))
* **progress:** F03-08 pasa de Pendiente a En desarrollo ([f94b019](https://github.com/developer-implementos/pos-docs/commit/f94b0192c1e22bc4e683b1fca98c67f71e2c9efa))
* **progress:** F04-03 actualizado (resumen): getShiftSummaryV1 separa los cobros por medio en aceptado, pendiente y excluido; closeShiftV1 cierra a ciegas con expectedVersion, registra cada declarac… ([f94b019](https://github.com/developer-implementos/pos-docs/commit/f94b0192c1e22bc4e683b1fca98c67f71e2c9efa))
* **progress:** F04-05 actualizado (resumen): listShiftSalesV1 lista con sale.read y paginación keyset las ventas que el solicitante confirmó en su turno, caja e instalación, y cada fila abre su comp… ([f94b019](https://github.com/developer-implementos/pos-docs/commit/f94b0192c1e22bc4e683b1fca98c67f71e2c9efa))
* **progress:** F04-07 actualizado (resumen): En curso: listActiveOffersV1 y la pantalla «Ofertas vigentes» de la caja muestran, sólo en lectura, las ofertas de la versión comercial activada con su a… ([f94b019](https://github.com/developer-implementos/pos-docs/commit/f94b0192c1e22bc4e683b1fca98c67f71e2c9efa))
* **progress:** F04-10 actualizado (resumen): El panel «Pendientes de la sucursal» cuenta transferencias, vouchers, pagos inciertos, efectos sin resolver y expedientes abiertos con los permisos exist… ([f94b019](https://github.com/developer-implementos/pos-docs/commit/f94b0192c1e22bc4e683b1fca98c67f71e2c9efa))
* **progress:** F05-05 actualizado (resumen): En curso: con PostgreSQL caído, branch-api pasa la readiness a 503, rechaza la venta sin escribir y la ejecuta una sola vez al volver la base (TASK-1088,… ([f94b019](https://github.com/developer-implementos/pos-docs/commit/f94b0192c1e22bc4e683b1fca98c67f71e2c9efa))
* **progress:** F05-06 actualizado (resumen): TASK-148 (95ccc5e, b66a31a, 6d9194b y d55bad7) dejó el relay de fallos de clientes y el presupuesto de errores de Sentry como base técnica. getSyncBacklo… ([f94b019](https://github.com/developer-implementos/pos-docs/commit/f94b0192c1e22bc4e683b1fca98c67f71e2c9efa))
* **progress:** F05-07 actualizado (resumen): tools/load mide branch-api con escenarios reproducibles por semilla, preparados por las puertas oficiales; la línea base es de hardware de desarrollo y n… ([f94b019](https://github.com/developer-implementos/pos-docs/commit/f94b0192c1e22bc4e683b1fca98c67f71e2c9efa))
* **progress:** F05-09 actualizado (resumen): retention-plan simula en sólo lectura la purga por categoría y sus motivos; una ventana sin configurar queda retenida por policy-not-approved y nunca bor… ([f94b019](https://github.com/developer-implementos/pos-docs/commit/f94b0192c1e22bc4e683b1fca98c67f71e2c9efa))
* **progress:** F05-12 actualizado (resumen): El recorrido del cajero se completa sólo con teclado, desde la apertura del turno hasta el comprobante, con foco visible, diálogos que devuelven el foco… ([f94b019](https://github.com/developer-implementos/pos-docs/commit/f94b0192c1e22bc4e683b1fca98c67f71e2c9efa))
* **project:** [TASK-361] importar el corte 25198c8 de avance y seguimientos ([f94b019](https://github.com/developer-implementos/pos-docs/commit/f94b0192c1e22bc4e683b1fca98c67f71e2c9efa))

## [0.11.30](https://github.com/developer-implementos/pos-docs/compare/v0.11.29...v0.11.30) (2026-12-14)


### Contenido actualizado

* **architecture:** [TASK-1310] mostrar la versión del producto en el menú lateral y en el sello ([#233](https://github.com/developer-implementos/pos-docs/issues/233)) ([85a41cc](https://github.com/developer-implementos/pos-docs/commit/85a41cc32691585b5e2d9e66926887477c36e79d))

## [0.11.29](https://github.com/developer-implementos/pos-docs/compare/v0.11.28...v0.11.29) (2026-12-12)


### Contenido actualizado

* **contracts:** [TASK-1224] registrar el seguimiento de las solicitudes comerciales en la consola ([#230](https://github.com/developer-implementos/pos-docs/issues/230)) ([64d43d8](https://github.com/developer-implementos/pos-docs/commit/64d43d8e2ca9c6ac07fe4c3cb915b323f04d8729))

## [0.11.28](https://github.com/developer-implementos/pos-docs/compare/v0.11.27...v0.11.28) (2026-12-11)


### Contenido actualizado

* **follow-up:** FOLLOWUP-047 actualizado (impacto): Decidir cómo se retira al controlador anterior del host de periféricos cuando otro equipo lo reemplaza con la misma copia del diario ([836a6a6](https://github.com/developer-implementos/pos-docs/commit/836a6a6e0d38ac312e3bed26f5609235b2ccf97e))
* **follow-up:** FOLLOWUP-048 actualizado (impacto): Decidir si la publicación comercial rechaza los nombres de regla de promoción que el motor de precios reserva para sus propias decisiones ([836a6a6](https://github.com/developer-implementos/pos-docs/commit/836a6a6e0d38ac312e3bed26f5609235b2ccf97e))
* **follow-up:** FOLLOWUP-049 actualizado (próxima acción): Sacar del event loop de erp-worker el procesamiento del artefacto de la publicación comercial ([836a6a6](https://github.com/developer-implementos/pos-docs/commit/836a6a6e0d38ac312e3bed26f5609235b2ccf97e))
* **progress:** F02-10 actualizado (resumen): Contrato de recibo no fiscal existente, payload/hash y distinción spool/efecto implementados ([836a6a6](https://github.com/developer-implementos/pos-docs/commit/836a6a6e0d38ac312e3bed26f5609235b2ccf97e))
* **progress:** F03-02 actualizado (resumen): En curso: erp-worker crea, con un bucle reclamado en PostgreSQL, una solicitud de publicación por sucursal e intervalo, única aunque dos réplicas dispare… ([836a6a6](https://github.com/developer-implementos/pos-docs/commit/836a6a6e0d38ac312e3bed26f5609235b2ccf97e))
* **progress:** F03-10 actualizado (resumen): La sucursal carga desde archivo una publicación comercial completa con database.js import-commercial: staging, validación de esquema, hash, sucursal, cob… ([836a6a6](https://github.com/developer-implementos/pos-docs/commit/836a6a6e0d38ac312e3bed26f5609235b2ccf97e))
* **progress:** F04-07 actualizado (resumen): En curso: listActiveOffersV1 y la pantalla «Ofertas vigentes» de la caja muestran, sólo en lectura, las ofertas de la versión comercial activada con su a… ([836a6a6](https://github.com/developer-implementos/pos-docs/commit/836a6a6e0d38ac312e3bed26f5609235b2ccf97e))
* **progress:** F05-02 actualizado (resumen): database.js backup respalda la base de sucursal con pg_dump sobre una instantánea REPEATABLE READ y un manifiesto con SHA-256, ámbito, migraciones y fila… ([836a6a6](https://github.com/developer-implementos/pos-docs/commit/836a6a6e0d38ac312e3bed26f5609235b2ccf97e))
* **progress:** F05-12 actualizado (resumen): El recorrido del cajero se completa sólo con teclado, desde la apertura del turno hasta el comprobante, con foco visible, diálogos que devuelven el foco… ([836a6a6](https://github.com/developer-implementos/pos-docs/commit/836a6a6e0d38ac312e3bed26f5609235b2ccf97e))
* **project:** [TASK-361] importar el corte bd7d2c6 de avance y seguimientos ([836a6a6](https://github.com/developer-implementos/pos-docs/commit/836a6a6e0d38ac312e3bed26f5609235b2ccf97e))

## [0.11.27](https://github.com/developer-implementos/pos-docs/compare/v0.11.26...v0.11.27) (2026-12-11)


### Contenido actualizado

* **follow-up:** FOLLOWUP-039 actualizado (impacto, próxima acción): Decidir si un cambio de red de una sesión alerta o bloquea, y fijar la retención de la dirección registrada ([5d3f558](https://github.com/developer-implementos/pos-docs/commit/5d3f558954991904596fce75b887d10524ba6d02))
* **follow-up:** FOLLOWUP-041 nuevo · Decisión: Confirmar con el negocio las reglas que los ADR-31, ADR-32 y ADR-33 dejan provisionales: cajas, equipos, continuidad del turno, soporte y consola ([5d3f558](https://github.com/developer-implementos/pos-docs/commit/5d3f558954991904596fce75b887d10524ba6d02))
* **follow-up:** FOLLOWUP-042 nuevo · Decisión: Decidir qué hace la aplicación de país ante un error que no es transitorio ni un rechazo de almacenamiento: detener todo el entorno o poner en cuarente… ([5d3f558](https://github.com/developer-implementos/pos-docs/commit/5d3f558954991904596fce75b887d10524ba6d02))
* **follow-up:** FOLLOWUP-043 nuevo · Decisión: Definir cómo se recupera una sucursal de una publicación comercial rechazada y cómo empieza a descargar una sucursal cargada con import-commercial ([5d3f558](https://github.com/developer-implementos/pos-docs/commit/5d3f558954991904596fce75b887d10524ba6d02))
* **follow-up:** FOLLOWUP-044 nuevo · Decisión: Confirmar la cadencia, el alcance y la vigencia de la publicación comercial del país, y el mecanismo de ejecución elegido provisionalmente ([5d3f558](https://github.com/developer-implementos/pos-docs/commit/5d3f558954991904596fce75b887d10524ba6d02))
* **follow-up:** FOLLOWUP-045 nuevo · Decisión: Decidir cómo se consultan, tras restaurar la sucursal, los pagos, documentos fiscales y trabajos que se despacharon después del respaldo ([5d3f558](https://github.com/developer-implementos/pos-docs/commit/5d3f558954991904596fce75b887d10524ba6d02))
* **follow-up:** FOLLOWUP-046 nuevo · Decisión: Aprobar el presupuesto de latencia de la venta y el volumen representativo de catálogo y publicación comercial contra los que se evalúan las mediciones… ([5d3f558](https://github.com/developer-implementos/pos-docs/commit/5d3f558954991904596fce75b887d10524ba6d02))
* **follow-up:** FOLLOWUP-047 nuevo · Decisión: Decidir cómo se retira al controlador anterior del host de periféricos cuando otro equipo lo reemplaza con la misma copia del diario ([5d3f558](https://github.com/developer-implementos/pos-docs/commit/5d3f558954991904596fce75b887d10524ba6d02))
* **follow-up:** FOLLOWUP-048 nuevo · Decisión: Decidir si la publicación comercial rechaza los nombres de regla de promoción que el motor de precios reserva para sus propias decisiones ([5d3f558](https://github.com/developer-implementos/pos-docs/commit/5d3f558954991904596fce75b887d10524ba6d02))
* **follow-up:** FOLLOWUP-049 nuevo · Investigación: Sacar del event loop de erp-worker el procesamiento del artefacto de la publicación comercial ([5d3f558](https://github.com/developer-implementos/pos-docs/commit/5d3f558954991904596fce75b887d10524ba6d02))
* **progress:** F02-04 actualizado (resumen): Seguimiento muestra por operación los estados independientes de venta, pago, documento fiscal e impresión con su evidencia (TASK-110, 3669873) ([5d3f558](https://github.com/developer-implementos/pos-docs/commit/5d3f558954991904596fce75b887d10524ba6d02))
* **progress:** F03-01 actualizado (resumen): branch-sync-worker entrega al país los eventos confirmados del outbox con DeliverEvents v1, con identidad, versión, ámbito y hash estables, en orden por… ([5d3f558](https://github.com/developer-implementos/pos-docs/commit/5d3f558954991904596fce75b887d10524ba6d02))
* **progress:** F03-02 pasa de Pendiente a En desarrollo ([5d3f558](https://github.com/developer-implementos/pos-docs/commit/5d3f558954991904596fce75b887d10524ba6d02))
* **progress:** F03-04 pasa de Pendiente a En desarrollo ([5d3f558](https://github.com/developer-implementos/pos-docs/commit/5d3f558954991904596fce75b887d10524ba6d02))
* **progress:** F03-09 actualizado (resumen): erp-worker lee del legacy de Chile, en una sola transacción REPEATABLE READ READ ONLY como corte consistente, el catálogo y los clientes de una sucursal… ([5d3f558](https://github.com/developer-implementos/pos-docs/commit/5d3f558954991904596fce75b887d10524ba6d02))
* **progress:** F03-10 actualizado (resumen): La sucursal carga desde archivo una publicación comercial completa con database.js import-commercial: staging, validación de esquema, hash, sucursal, cob… ([5d3f558](https://github.com/developer-implementos/pos-docs/commit/5d3f558954991904596fce75b887d10524ba6d02))
* **progress:** F03-12 pasa de Pendiente a En desarrollo ([5d3f558](https://github.com/developer-implementos/pos-docs/commit/5d3f558954991904596fce75b887d10524ba6d02))
* **progress:** F04-03 actualizado (resumen): getShiftSummaryV1 resume el turno con cobros por medio separados en aceptado, pendiente y excluido; closeShiftV1 cierra a ciegas con expectedVersion, reg… ([5d3f558](https://github.com/developer-implementos/pos-docs/commit/5d3f558954991904596fce75b887d10524ba6d02))
* **progress:** F04-04 pasa de Pendiente a En desarrollo ([5d3f558](https://github.com/developer-implementos/pos-docs/commit/5d3f558954991904596fce75b887d10524ba6d02))
* **progress:** F04-07 pasa de Pendiente a En desarrollo ([5d3f558](https://github.com/developer-implementos/pos-docs/commit/5d3f558954991904596fce75b887d10524ba6d02))
* **progress:** F04-10 actualizado (resumen): El panel «Pendientes de la sucursal» de Seguimiento de operaciones cuenta, con las lecturas y permisos existentes, transferencias y vouchers por verifica… ([5d3f558](https://github.com/developer-implementos/pos-docs/commit/5d3f558954991904596fce75b887d10524ba6d02))
* **progress:** F05-01 pasa de Pendiente a En desarrollo ([5d3f558](https://github.com/developer-implementos/pos-docs/commit/5d3f558954991904596fce75b887d10524ba6d02))
* **progress:** F05-02 actualizado (resumen): database.js backup respalda la base de sucursal con pg_dump sobre una instantánea REPEATABLE READ y un manifiesto con SHA-256, versiones, ámbito, migraci… ([5d3f558](https://github.com/developer-implementos/pos-docs/commit/5d3f558954991904596fce75b887d10524ba6d02))
* **progress:** F05-05 pasa de Pendiente a En desarrollo ([5d3f558](https://github.com/developer-implementos/pos-docs/commit/5d3f558954991904596fce75b887d10524ba6d02))
* **progress:** F05-06 actualizado (resumen): Se detectan fallos y degradación del recorrido mediante métricas y alertas accionables con responsables y objetivos medidos ([5d3f558](https://github.com/developer-implementos/pos-docs/commit/5d3f558954991904596fce75b887d10524ba6d02))
* **progress:** F05-07 actualizado (resumen): tools/load mide branch-api con escenarios reproducibles por semilla, preparados sólo por las puertas oficiales, e informa percentiles, errores, recursos… ([5d3f558](https://github.com/developer-implementos/pos-docs/commit/5d3f558954991904596fce75b887d10524ba6d02))
* **progress:** F05-08 pasa de Pendiente a En desarrollo ([5d3f558](https://github.com/developer-implementos/pos-docs/commit/5d3f558954991904596fce75b887d10524ba6d02))
* **progress:** F05-09 actualizado (resumen): Datos personales, auditoría, documentos y evidencias técnicas tienen propiedad, retención y acceso aprobados y mecanismos comprobables. database.js reten… ([5d3f558](https://github.com/developer-implementos/pos-docs/commit/5d3f558954991904596fce75b887d10524ba6d02))
* **progress:** F05-12 actualizado (resumen): El recorrido del cajero se completa sólo con teclado, desde la apertura del turno hasta el comprobante, con foco visible, diálogos que devuelven el foco… ([5d3f558](https://github.com/developer-implementos/pos-docs/commit/5d3f558954991904596fce75b887d10524ba6d02))
* **project:** [TASK-361] importar el corte 63d6ee7 de avance, seguimientos, preguntas y reglas ([5d3f558](https://github.com/developer-implementos/pos-docs/commit/5d3f558954991904596fce75b887d10524ba6d02))

## [0.11.26](https://github.com/developer-implementos/pos-docs/compare/v0.11.25...v0.11.26) (2026-12-11)


### Contenido actualizado

* **architecture:** [TASK-965] registrar el menú lateral de la sucursal y su botón «Menú» ([#205](https://github.com/developer-implementos/pos-docs/issues/205)) ([e2e2d6a](https://github.com/developer-implementos/pos-docs/commit/e2e2d6ae6b046b5327538ff6df50f9dec448cc76))

## [0.11.25](https://github.com/developer-implementos/pos-docs/compare/v0.11.24...v0.11.25) (2026-12-11)


### Contenido actualizado

* **contracts:** [FOLLOWUP-043] registrar la adopción y la recuperación de la base comercial ([#222](https://github.com/developer-implementos/pos-docs/issues/222)) ([271b4ce](https://github.com/developer-implementos/pos-docs/commit/271b4cef39297071289e1c64e84151639f459f19))

## [0.11.24](https://github.com/developer-implementos/pos-docs/compare/v0.11.23...v0.11.24) (2026-12-10)


### Contenido actualizado

* **architecture:** [TASK-1197] documentar los límites de impuestos del recibo y su carga ([#223](https://github.com/developer-implementos/pos-docs/issues/223)) ([2ccc239](https://github.com/developer-implementos/pos-docs/commit/2ccc2394aaca42c6eb9535bd50feb4521b60aae3))

## [0.11.23](https://github.com/developer-implementos/pos-docs/compare/v0.11.22...v0.11.23) (2026-12-09)


### Contenido actualizado

* **architecture:** [TASK-431] registrar la contracción de la lista del libro de precios en el ADR-26 ([#216](https://github.com/developer-implementos/pos-docs/issues/216)) ([0758c7e](https://github.com/developer-implementos/pos-docs/commit/0758c7edc66578976207c748d57a6b5d3b356c66))
* **architecture:** [TASK-969] describir cómo Renovate lee los paquetes privados de la empresa ([#219](https://github.com/developer-implementos/pos-docs/issues/219)) ([2509029](https://github.com/developer-implementos/pos-docs/commit/2509029f0bdaec4c861018935e9713cca8b7e5f3))

## [0.11.22](https://github.com/developer-implementos/pos-docs/compare/v0.11.21...v0.11.22) (2026-12-07)


### Contenido actualizado

* **architecture:** [TASK-980] describir implementos-ui en lugar de PrimeNG en las páginas vigentes ([#217](https://github.com/developer-implementos/pos-docs/issues/217)) ([525f9cd](https://github.com/developer-implementos/pos-docs/commit/525f9cda1d6013f400d833bb36c5753e506da704))

## [0.11.21](https://github.com/developer-implementos/pos-docs/compare/v0.11.20...v0.11.21) (2026-12-06)


### Contenido actualizado

* **architecture:** [TASK-978] registrar las métricas con ui-metric-card en ADR-35 ([#214](https://github.com/developer-implementos/pos-docs/issues/214)) ([684c8ac](https://github.com/developer-implementos/pos-docs/commit/684c8ac558baa0196beea768533ca27e0d09da82))

## [0.11.20](https://github.com/developer-implementos/pos-docs/compare/v0.11.19...v0.11.20) (2026-12-05)


### Contenido actualizado

* **architecture:** [TASK-978] registrar las cabeceras y los estados vacíos de implementos-ui ([#212](https://github.com/developer-implementos/pos-docs/issues/212)) ([52ddfdd](https://github.com/developer-implementos/pos-docs/commit/52ddfdd8135a5462d1d53d31d2b132203171c2d0))

## [0.11.19](https://github.com/developer-implementos/pos-docs/compare/v0.11.18...v0.11.19) (2026-12-04)


### Contenido actualizado

* **architecture:** [TASK-989] registrar Font Awesome Sharp desde el paquete privado de iconos ([#207](https://github.com/developer-implementos/pos-docs/issues/207)) ([0894898](https://github.com/developer-implementos/pos-docs/commit/0894898aad689f04940783c6e714675cbc99a293))

## [0.11.18](https://github.com/developer-implementos/pos-docs/compare/v0.11.17...v0.11.18) (2026-12-03)


### Contenido actualizado

* **decisions:** [TASK-1045] la cuenta del equipo de QA reemplaza al rol de solo lectura de jefatura ([#208](https://github.com/developer-implementos/pos-docs/issues/208)) ([fa0a609](https://github.com/developer-implementos/pos-docs/commit/fa0a609a084a0e4f6f4a566c7f428b24ac99f45f))

## [0.11.17](https://github.com/developer-implementos/pos-docs/compare/v0.11.16...v0.11.17) (2026-12-02)


### Contenido actualizado

* **architecture:** [TASK-960] registrar en el ADR-33 el menú lateral compartido con la sucursal y los maestros ([#201](https://github.com/developer-implementos/pos-docs/issues/201)) ([780dca0](https://github.com/developer-implementos/pos-docs/commit/780dca00905890ca27abc69c68b7eeb34f100f86))
* **architecture:** [TASK-968] proponer el ADR-35 de implementos-ui como biblioteca de componentes ([#202](https://github.com/developer-implementos/pos-docs/issues/202)) ([ab9be2d](https://github.com/developer-implementos/pos-docs/commit/ab9be2da92ea00b2a3044a71151bd27153ec5966))
* **monorepo:** [TASK-969] explicar el acceso a los paquetes privados de la empresa ([#206](https://github.com/developer-implementos/pos-docs/issues/206)) ([99372a4](https://github.com/developer-implementos/pos-docs/commit/99372a4422a19d3af81553ebb115da4faf183120))

## [0.11.16](https://github.com/developer-implementos/pos-docs/compare/v0.11.15...v0.11.16) (2026-12-02)


### Contenido actualizado

* **architecture:** [TASK-963] registrar el preset de PrimeNG de la empresa en los clientes ([#199](https://github.com/developer-implementos/pos-docs/issues/199)) ([a92e47a](https://github.com/developer-implementos/pos-docs/commit/a92e47ad348ee5a34a0f10b620861807bd4f9d6c))

## [0.11.15](https://github.com/developer-implementos/pos-docs/compare/v0.11.14...v0.11.15) (2026-12-02)


### Contenido actualizado

* **architecture:** [TASK-959] registrar el estado por excepción del encabezado en el ADR-30 ([#197](https://github.com/developer-implementos/pos-docs/issues/197)) ([6570b93](https://github.com/developer-implementos/pos-docs/commit/6570b935918049f97992e7d878abfa3d31b6a46d))

## [0.11.14](https://github.com/developer-implementos/pos-docs/compare/v0.11.13...v0.11.14) (2026-12-01)


### Contenido actualizado

* **architecture:** [TASK-785] registrar el nombre de la sucursal en un equipo sin activar ([#178](https://github.com/developer-implementos/pos-docs/issues/178)) ([5db4b78](https://github.com/developer-implementos/pos-docs/commit/5db4b78b18ed95042674f004f7e9035d6f65a92e))

## [0.11.13](https://github.com/developer-implementos/pos-docs/compare/v0.11.12...v0.11.13) (2026-12-01)


### Contenido actualizado

* **architecture:** [TASK-937] llevar «Cerrar sesión» al menú del perfil en el ADR-30 ([#194](https://github.com/developer-implementos/pos-docs/issues/194)) ([efdb45a](https://github.com/developer-implementos/pos-docs/commit/efdb45a605842962aa6cd48e8c1f176e6c2682f4))

## [0.11.12](https://github.com/developer-implementos/pos-docs/compare/v0.11.11...v0.11.12) (2026-11-28)


### Contenido actualizado

* **architecture:** [TASK-881] documentar en el ADR-31 el trabajo de sucursal sin caja ([#192](https://github.com/developer-implementos/pos-docs/issues/192)) ([974657a](https://github.com/developer-implementos/pos-docs/commit/974657a8684605d70b94c2d5041c415a813b0e05))

## [0.11.11](https://github.com/developer-implementos/pos-docs/compare/v0.11.10...v0.11.11) (2026-11-28)


### Contenido actualizado

* **architecture:** [TASK-881] documentar en el ADR-31 quién asiste una caja y para qué ([#190](https://github.com/developer-implementos/pos-docs/issues/190)) ([9384205](https://github.com/developer-implementos/pos-docs/commit/9384205bb32c113b75454bee9dbba2794081d4b4))

## [0.11.10](https://github.com/developer-implementos/pos-docs/compare/v0.11.9...v0.11.10) (2026-11-27)


### Contenido actualizado

* **architecture:** [TASK-782] registrar el ADR-34 aceptado del sincronizador corporativo de maestros ([#188](https://github.com/developer-implementos/pos-docs/issues/188)) ([086b32e](https://github.com/developer-implementos/pos-docs/commit/086b32e3769757579b0d9149be93dd4abe4b36ae))

## [0.11.9](https://github.com/developer-implementos/pos-docs/compare/v0.11.8...v0.11.9) (2026-11-25)


### Contenido actualizado

* **architecture:** [TASK-782] reemplazar «ver como» por diagnóstico, asistencia y acceso temporal ([#186](https://github.com/developer-implementos/pos-docs/issues/186)) ([c671d53](https://github.com/developer-implementos/pos-docs/commit/c671d531008283d72583f91182ceab4a375f3cf6))

## [0.11.8](https://github.com/developer-implementos/pos-docs/compare/v0.11.7...v0.11.8) (2026-11-24)


### Contenido actualizado

* **architecture:** [TASK-778] registrar el aviso de 120 s y la vigencia de la sesión en el ADR-30 ([#181](https://github.com/developer-implementos/pos-docs/issues/181)) ([42fcd8a](https://github.com/developer-implementos/pos-docs/commit/42fcd8a8c432f7df66ad127c1b33ceb99b578d02))
* **architecture:** [TASK-782] corregir la época, los periféricos y los roles del ADR-31 ([#184](https://github.com/developer-implementos/pos-docs/issues/184)) ([c7b4df0](https://github.com/developer-implementos/pos-docs/commit/c7b4df0af1a339a839087ffc553d8e2f9f2558f0))
* **follow-up:** FOLLOWUP-026 actualizado (impacto): Confirmar con seguridad la política de sesión y de bloqueo por intentos adoptada como provisional en QA ([638016a](https://github.com/developer-implementos/pos-docs/commit/638016a1c4126fac480b03bb88abd7ef4cc3e7d8))
* **follow-up:** FOLLOWUP-039 nuevo · Decisión: Decidir si un cambio de red de una sesión alerta o bloquea, y fijar la retención de la dirección registrada ([638016a](https://github.com/developer-implementos/pos-docs/commit/638016a1c4126fac480b03bb88abd7ef4cc3e7d8))
* **follow-up:** FOLLOWUP-040 nuevo · Validación: Declarar el proxy de QA en BRANCH_API_TRUSTED_PROXIES para registrar la dirección real del equipo ([638016a](https://github.com/developer-implementos/pos-docs/commit/638016a1c4126fac480b03bb88abd7ef4cc3e7d8))
* **progress:** F03-10 actualizado (resumen): database.js import-commercial carga desde archivo una publicación comercial con StageCandidate, ValidateCandidate y ActivateCommercialVersion(expectedBas… ([638016a](https://github.com/developer-implementos/pos-docs/commit/638016a1c4126fac480b03bb88abd7ef4cc3e7d8))
* **progress:** F04-03 actualizado (resumen): getShiftSummaryV1 resume el turno propio con ventas finalizadas y cobros por medio separados en aceptado, pendiente y excluido mediante un puerto público… ([638016a](https://github.com/developer-implementos/pos-docs/commit/638016a1c4126fac480b03bb88abd7ef4cc3e7d8))
* **progress:** F05-06 actualizado (resumen): Se detectan fallos y degradación del recorrido mediante métricas y alertas accionables con responsables y objetivos medidos ([a8798e4](https://github.com/developer-implementos/pos-docs/commit/a8798e4ea6f2887a71d3a94fe31a7c553fdfa8ab))
* **progress:** F05-06 actualizado (resumen): Se detectan fallos y degradación del recorrido mediante métricas y alertas accionables con responsables y objetivos medidos ([638016a](https://github.com/developer-implementos/pos-docs/commit/638016a1c4126fac480b03bb88abd7ef4cc3e7d8))
* **progress:** F05-07 actualizado (resumen): tools/load mide branch-api con escenarios reproducibles por semilla, preparados sólo por las puertas oficiales, e informa percentiles, errores, recursos… ([a8798e4](https://github.com/developer-implementos/pos-docs/commit/a8798e4ea6f2887a71d3a94fe31a7c553fdfa8ab))
* **progress:** F05-12 actualizado (resumen): El recorrido del cajero se completa sólo con teclado, desde la apertura del turno hasta el comprobante, con foco visible, diálogos que devuelven el foco… ([638016a](https://github.com/developer-implementos/pos-docs/commit/638016a1c4126fac480b03bb88abd7ef4cc3e7d8))
* **project:** [TASK-361] importar el corte 35b6cae de avance, seguimientos y preguntas ([638016a](https://github.com/developer-implementos/pos-docs/commit/638016a1c4126fac480b03bb88abd7ef4cc3e7d8))
* **project:** [TASK-361] importar el corte cf00023 de avance ([a8798e4](https://github.com/developer-implementos/pos-docs/commit/a8798e4ea6f2887a71d3a94fe31a7c553fdfa8ab))

## [0.11.7](https://github.com/developer-implementos/pos-docs/compare/v0.11.6...v0.11.7) (2026-11-24)


### Contenido actualizado

* **architecture:** [TASK-782] registrar los ADR-31 a ADR-33 de cajas, soporte y consola ([#177](https://github.com/developer-implementos/pos-docs/issues/177)) ([f754792](https://github.com/developer-implementos/pos-docs/commit/f75479298c45611ffa54e116e967467766d4ddbd))

## [0.11.6](https://github.com/developer-implementos/pos-docs/compare/v0.11.5...v0.11.6) (2026-11-24)


### Contenido actualizado

* **progress:** F03-01 actualizado (resumen): branch-sync-worker entrega al país los eventos confirmados del outbox con el contrato DeliverEvents v1, en orden por agregado (un hueco o una predecesora… ([c1ff511](https://github.com/developer-implementos/pos-docs/commit/c1ff511c52472af152d4d66175c920e785cd4b70))
* **progress:** F04-10 actualizado (resumen): El panel «Pendientes de la sucursal» de Seguimiento de operaciones cuenta, con las lecturas y permisos existentes, transferencias y vouchers por verifica… ([c1ff511](https://github.com/developer-implementos/pos-docs/commit/c1ff511c52472af152d4d66175c920e785cd4b70))
* **project:** [TASK-361] importar el corte c55c31a de avance y preguntas ([c1ff511](https://github.com/developer-implementos/pos-docs/commit/c1ff511c52472af152d4d66175c920e785cd4b70))

## [0.11.5](https://github.com/developer-implementos/pos-docs/compare/v0.11.4...v0.11.5) (2026-11-24)


### Contenido actualizado

* **progress:** F02-03 actualizado (resumen): Host .NET, SQLite, HTTPS, deduplicación y recuperación implementados ([67f77f9](https://github.com/developer-implementos/pos-docs/commit/67f77f956e45f71a91234ea116eda3538cca4bdc))
* **progress:** F02-07 actualizado (resumen): Perfiles de pago versionados, destino fiscal congelado y asignación de instalación/época implementados ([67f77f9](https://github.com/developer-implementos/pos-docs/commit/67f77f956e45f71a91234ea116eda3538cca4bdc))
* **progress:** F03-11 actualizado (resumen): pnpm run contracts:check compara los esquemas del código con un manifiesto versionado (tools/contracts/contract-manifest.json) y rechaza sin cambio de ve… ([67f77f9](https://github.com/developer-implementos/pos-docs/commit/67f77f956e45f71a91234ea116eda3538cca4bdc))
* **progress:** F04-05 actualizado (resumen): listShiftSalesV1 lista con sale.read y paginación keyset las ventas que el solicitante confirmó en su turno, caja e instalación, y cada fila abre su comp… ([67f77f9](https://github.com/developer-implementos/pos-docs/commit/67f77f956e45f71a91234ea116eda3538cca4bdc))
* **progress:** F05-09 actualizado (resumen): Datos personales, auditoría, documentos y evidencias técnicas tienen propiedad, retención y acceso aprobados y mecanismos comprobables. database.js reten… ([67f77f9](https://github.com/developer-implementos/pos-docs/commit/67f77f956e45f71a91234ea116eda3538cca4bdc))
* **progress:** F05-11 actualizado (resumen): tools/supply-chain genera un SBOM CycloneDX 1.5 determinista por artefacto (cuatro apps Nest, tres clientes Angular y el host .NET), lo evalúa contra una… ([67f77f9](https://github.com/developer-implementos/pos-docs/commit/67f77f956e45f71a91234ea116eda3538cca4bdc))
* **project:** [TASK-361] importar el corte d549e18 de avance ([67f77f9](https://github.com/developer-implementos/pos-docs/commit/67f77f956e45f71a91234ea116eda3538cca4bdc))

## [0.11.4](https://github.com/developer-implementos/pos-docs/compare/v0.11.3...v0.11.4) (2026-11-24)


### Contenido actualizado

* **follow-up:** FOLLOWUP-038 nuevo · Decisión: Definir quién aprueba una excepción de aviso de seguridad y acordar los controles compensatorios de la reconstrucción nativa ([d0b692e](https://github.com/developer-implementos/pos-docs/commit/d0b692ec0bc0465b0b0c1837851d0519a4c682f5))
* **project:** [TASK-361] importar el corte 8dd59cf de seguimientos ([d0b692e](https://github.com/developer-implementos/pos-docs/commit/d0b692ec0bc0465b0b0c1837851d0519a4c682f5))

## [0.11.3](https://github.com/developer-implementos/pos-docs/compare/v0.11.2...v0.11.3) (2026-11-24)


### Contenido actualizado

* **project:** [TASK-361] importar el corte 73a7dd9 de avance ([afafbb6](https://github.com/developer-implementos/pos-docs/commit/afafbb61b635a0ce6825d9abbaaf532eb270f9c7))

## [0.11.2](https://github.com/developer-implementos/pos-docs/compare/v0.11.1...v0.11.2) (2026-11-24)


### Contenido actualizado

* **follow-up:** FOLLOWUP-037 nuevo · Decisión: Decidir si un cobro con tarjeta sin plan de pago y de resultado no resuelto debe seguir impidiendo el cierre de todos los turnos de su caja ([e758074](https://github.com/developer-implementos/pos-docs/commit/e758074b38e9e4f65f62355f71965dbd4bf76ca9))
* **project:** [TASK-361] importar el corte 35eeb5c de seguimientos y preguntas ([e758074](https://github.com/developer-implementos/pos-docs/commit/e758074b38e9e4f65f62355f71965dbd4bf76ca9))

## [0.11.1](https://github.com/developer-implementos/pos-docs/compare/v0.11.0...v0.11.1) (2026-11-23)


### Contenido actualizado

* **project:** [TASK-361] importar el corte 690662a de avance ([cdad8c1](https://github.com/developer-implementos/pos-docs/commit/cdad8c1fe31ce4ceeddcfd2496d0cd5be2dec164))

## [0.11.0](https://github.com/developer-implementos/pos-docs/compare/v0.10.22...v0.11.0) (2026-11-23)


### Novedades

* **project:** [TASK-716] mostrar los criterios cumplidos con evidencia junto al porcentaje ([#161](https://github.com/developer-implementos/pos-docs/issues/161)) ([347a76c](https://github.com/developer-implementos/pos-docs/commit/347a76cda60799d08b6546530665348b33c74af1))


### Contenido actualizado

* **follow-up:** FOLLOWUP-017 actualizado (impacto): Obtener las decisiones de negocio del registro de preguntas y reglas de paridad ([4237c8e](https://github.com/developer-implementos/pos-docs/commit/4237c8e919878498452da92637f51c71a3167210))
* **progress:** F01-02 actualizado (resumen): Verificados cálculo decimal, cotización reproducible y comparación con consentimiento o rechazo de recotización ([4237c8e](https://github.com/developer-implementos/pos-docs/commit/4237c8e919878498452da92637f51c71a3167210))
* **progress:** F01-09 actualizado (resumen): Verificados borradores y presupuestos persistidos, captura por código/unidad, cantidad repetida, pausa y recuperación explícita entre puestos con CAS ([4237c8e](https://github.com/developer-implementos/pos-docs/commit/4237c8e919878498452da92637f51c71a3167210))
* **progress:** F01-12 actualizado (resumen): Revalidados contratos v1, errores, límites, idempotencia y consumidores ([4237c8e](https://github.com/developer-implementos/pos-docs/commit/4237c8e919878498452da92637f51c71a3167210))
* **progress:** F02-04 actualizado (resumen): Seguimiento conectado muestra por operación los estados independientes de venta, pago, documento fiscal e impresión con su evidencia cronológica (TASK-11… ([4237c8e](https://github.com/developer-implementos/pos-docs/commit/4237c8e919878498452da92637f51c71a3167210))
* **progress:** F02-05 actualizado (resumen): Verificados el plan de cobro congelado, las asignaciones exactas, el bloqueo del saldo incierto, los reintentos y el vuelto sólo de efectivo ([4237c8e](https://github.com/developer-implementos/pos-docs/commit/4237c8e919878498452da92637f51c71a3167210))
* **progress:** F02-06 actualizado (resumen): Implementadas transferencias manuales con cuenta autorizada, referencia única entre ventas de la sucursal, aprobación independiente, bandeja por permisos… ([4237c8e](https://github.com/developer-implementos/pos-docs/commit/4237c8e919878498452da92637f51c71a3167210))
* **progress:** F02-10 actualizado (resumen): Contrato de recibo no fiscal existente, payload/hash y distinción spool/efecto implementados ([4237c8e](https://github.com/developer-implementos/pos-docs/commit/4237c8e919878498452da92637f51c71a3167210))
* **progress:** F02-14 actualizado (resumen): GetTerminalStatus distingue desconectado, conectado en modo manual, listo e indisponible con su origen y antigüedad, y sólo un adaptador puede afirmar qu… ([4237c8e](https://github.com/developer-implementos/pos-docs/commit/4237c8e919878498452da92637f51c71a3167210))
* **progress:** F03-01 pasa de Pendiente a En desarrollo ([4237c8e](https://github.com/developer-implementos/pos-docs/commit/4237c8e919878498452da92637f51c71a3167210))
* **progress:** F03-11 actualizado (resumen): pnpm run contracts:check compara los esquemas del código con un manifiesto versionado (tools/contracts/contract-manifest.json) y rechaza sin cambio de ve… ([4237c8e](https://github.com/developer-implementos/pos-docs/commit/4237c8e919878498452da92637f51c71a3167210))
* **progress:** F04-03 pasa de Pendiente a En desarrollo ([4237c8e](https://github.com/developer-implementos/pos-docs/commit/4237c8e919878498452da92637f51c71a3167210))
* **progress:** F04-05 actualizado (resumen): listShiftSalesV1 lista con sale.read y paginación keyset las ventas que el solicitante confirmó en su turno, caja e instalación, y cada fila abre su comp… ([4237c8e](https://github.com/developer-implementos/pos-docs/commit/4237c8e919878498452da92637f51c71a3167210))
* **progress:** F05-02 actualizado (resumen): database.js backup respalda la base de sucursal con pg_dump sobre una instantánea REPEATABLE READ y un manifiesto con SHA-256, versiones, ámbito, migraci… ([4237c8e](https://github.com/developer-implementos/pos-docs/commit/4237c8e919878498452da92637f51c71a3167210))
* **progress:** F05-06 pasa de Pendiente a En desarrollo ([4237c8e](https://github.com/developer-implementos/pos-docs/commit/4237c8e919878498452da92637f51c71a3167210))
* **progress:** F05-07 actualizado (resumen): tools/load mide branch-api con escenarios reproducibles por semilla, preparados sólo por las puertas oficiales, e informa percentiles, errores, recursos… ([4237c8e](https://github.com/developer-implementos/pos-docs/commit/4237c8e919878498452da92637f51c71a3167210))
* **progress:** F05-09 pasa de Pendiente a En desarrollo ([4237c8e](https://github.com/developer-implementos/pos-docs/commit/4237c8e919878498452da92637f51c71a3167210))
* **progress:** F05-12 actualizado (resumen): El recorrido del cajero se completa sólo con teclado, desde la apertura del turno hasta el comprobante, con foco visible, diálogos que devuelven el foco… ([4237c8e](https://github.com/developer-implementos/pos-docs/commit/4237c8e919878498452da92637f51c71a3167210))
* **project:** [TASK-361] importar el corte 4999b1a de avance, seguimientos y preguntas ([4237c8e](https://github.com/developer-implementos/pos-docs/commit/4237c8e919878498452da92637f51c71a3167210))

## [0.10.22](https://github.com/developer-implementos/pos-docs/compare/v0.10.21...v0.10.22) (2026-11-23)


### Contenido actualizado

* **architecture:** [TASK-705] registrar el perfil firmado del equipo en el ADR-30 ([#158](https://github.com/developer-implementos/pos-docs/issues/158)) ([3caa981](https://github.com/developer-implementos/pos-docs/commit/3caa9813dcb2e848a94403969cde3893b26a5944))

## [0.10.21](https://github.com/developer-implementos/pos-docs/compare/v0.10.20...v0.10.21) (2026-11-23)


### Contenido actualizado

* **api:** [TASK-635] describir la vista previa por PR y la publicación en Apidog desde el artefacto de main ([38bd3c8](https://github.com/developer-implementos/pos-docs/commit/38bd3c8645688326ad602b884af36e88623647b0))
* **api:** [TASK-679] importar los contratos del producto en d94dfbe con la documentación OpenAPI de pagos, reporting, fiscal y pricing ([38bd3c8](https://github.com/developer-implementos/pos-docs/commit/38bd3c8645688326ad602b884af36e88623647b0))
* **architecture:** [TASK-663] registrar en el ADR-30 el renombre auditado de una caja ([38bd3c8](https://github.com/developer-implementos/pos-docs/commit/38bd3c8645688326ad602b884af36e88623647b0))
* **devices:** [TASK-581] documentar la reimpresión autorizada con permiso propio y motivo ([38bd3c8](https://github.com/developer-implementos/pos-docs/commit/38bd3c8645688326ad602b884af36e88623647b0))
* **devices:** [TASK-655] documentar la lectura acotada de errores y el acuse aplazado del host ([38bd3c8](https://github.com/developer-implementos/pos-docs/commit/38bd3c8645688326ad602b884af36e88623647b0))
* **payments:** [TASK-658] documentar el rechazo de block-sale sin verificador autorizado y FOLLOWUP-036 ([38bd3c8](https://github.com/developer-implementos/pos-docs/commit/38bd3c8645688326ad602b884af36e88623647b0))
* **sync:** [TASK-636] documentar la recepción del país con deduplicación estricta y lotes concurrentes ([38bd3c8](https://github.com/developer-implementos/pos-docs/commit/38bd3c8645688326ad602b884af36e88623647b0))
* **testing:** [TASK-676] registrar la medición de carga de la exportación de ventas del turno ([38bd3c8](https://github.com/developer-implementos/pos-docs/commit/38bd3c8645688326ad602b884af36e88623647b0))

## [0.10.20](https://github.com/developer-implementos/pos-docs/compare/v0.10.19...v0.10.20) (2026-11-23)


### Contenido actualizado

* **follow-up:** FOLLOWUP-025 nuevo · Decisión: Decidir cómo representar en el POS los precios y clientes del legacy que el contrato no admite ([eda2ddd](https://github.com/developer-implementos/pos-docs/commit/eda2ddd67c691c7f81edf1f58bd08a501f4cad72))
* **follow-up:** FOLLOWUP-026 nuevo · Decisión: Confirmar con seguridad la política de sesión y de bloqueo por intentos adoptada como provisional en QA ([eda2ddd](https://github.com/developer-implementos/pos-docs/commit/eda2ddd67c691c7f81edf1f58bd08a501f4cad72))
* **follow-up:** FOLLOWUP-027 nuevo · Acceso: Crear el buzón propio del POS con su credencial y abrir la salida SMTP desde los servidores ([eda2ddd](https://github.com/developer-implementos/pos-docs/commit/eda2ddd67c691c7f81edf1f58bd08a501f4cad72))
* **follow-up:** FOLLOWUP-028 nuevo · Decisión: Decidir el remitente y la cuenta de los correos del POS ([eda2ddd](https://github.com/developer-implementos/pos-docs/commit/eda2ddd67c691c7f81edf1f58bd08a501f4cad72))
* **follow-up:** FOLLOWUP-029 nuevo · Decisión: Confirmar con Tesorería la regla del voucher manual de tarjeta adoptada como provisional en QA ([eda2ddd](https://github.com/developer-implementos/pos-docs/commit/eda2ddd67c691c7f81edf1f58bd08a501f4cad72))
* **follow-up:** FOLLOWUP-030 nuevo · Decisión: Confirmar con Tesorería y Operaciones las reglas del cierre de turno adoptadas como provisionales en QA ([eda2ddd](https://github.com/developer-implementos/pos-docs/commit/eda2ddd67c691c7f81edf1f58bd08a501f4cad72))
* **follow-up:** FOLLOWUP-031 nuevo · Decisión: Confirmar con Operaciones los reportes del turno adoptados como provisionales en QA ([eda2ddd](https://github.com/developer-implementos/pos-docs/commit/eda2ddd67c691c7f81edf1f58bd08a501f4cad72))
* **follow-up:** FOLLOWUP-032 nuevo · Decisión: Confirmar qué rol recibe los permisos del voucher manual, adoptados como provisionales en QA para el administrador protegido ([eda2ddd](https://github.com/developer-implementos/pos-docs/commit/eda2ddd67c691c7f81edf1f58bd08a501f4cad72))
* **follow-up:** FOLLOWUP-033 nuevo · Decisión: Fijar con el negocio las ventanas reales de soporte y deprecación de las versiones de contrato, adoptadas como provisionales sin plazo fijo ([eda2ddd](https://github.com/developer-implementos/pos-docs/commit/eda2ddd67c691c7f81edf1f58bd08a501f4cad72))
* **follow-up:** FOLLOWUP-034 nuevo · Decisión: Rehabilitar los adjuntos de transferencias y vouchers sólo cuando exista un escáner de seguridad, deshabilitados por política de forma provisional ([eda2ddd](https://github.com/developer-implementos/pos-docs/commit/eda2ddd67c691c7f81edf1f58bd08a501f4cad72))
* **follow-up:** FOLLOWUP-035 nuevo · Decisión: Definir las reglas de negocio de la reimpresión que Q-17 no fija ([eda2ddd](https://github.com/developer-implementos/pos-docs/commit/eda2ddd67c691c7f81edf1f58bd08a501f4cad72))
* **follow-up:** FOLLOWUP-036 nuevo · Decisión: Decidir si una cuenta receptora puede bloquear la venta mientras no existe un verificador de transferencias autorizado ([eda2ddd](https://github.com/developer-implementos/pos-docs/commit/eda2ddd67c691c7f81edf1f58bd08a501f4cad72))
* **progress:** F01-09 actualizado (resumen): Verificados borradores y presupuestos persistidos, captura por código/unidad, cantidad repetida, pausa y recuperación explícita entre puestos con CAS ([eda2ddd](https://github.com/developer-implementos/pos-docs/commit/eda2ddd67c691c7f81edf1f58bd08a501f4cad72))
* **progress:** F02-01 actualizado (resumen): Intenciones, intentos y destinos durables, reserva de venta y recuperación implementados y probados en PostgreSQL ([eda2ddd](https://github.com/developer-implementos/pos-docs/commit/eda2ddd67c691c7f81edf1f58bd08a501f4cad72))
* **progress:** F02-04 actualizado (resumen): Seguimiento conectado muestra por operación los estados independientes de venta, pago, documento fiscal e impresión con su evidencia cronológica (TASK-11… ([eda2ddd](https://github.com/developer-implementos/pos-docs/commit/eda2ddd67c691c7f81edf1f58bd08a501f4cad72))
* **progress:** F02-05 actualizado (resumen): Verificados el plan de cobro congelado, las asignaciones exactas, el bloqueo del saldo incierto, los reintentos y el vuelto sólo de efectivo ([eda2ddd](https://github.com/developer-implementos/pos-docs/commit/eda2ddd67c691c7f81edf1f58bd08a501f4cad72))
* **progress:** F02-06 actualizado (resumen): Implementadas transferencias manuales con cuenta autorizada, referencia única entre ventas de la sucursal, aprobación independiente, bandeja por permisos… ([eda2ddd](https://github.com/developer-implementos/pos-docs/commit/eda2ddd67c691c7f81edf1f58bd08a501f4cad72))
* **progress:** F02-07 actualizado (resumen): Perfiles de pago versionados, destino fiscal congelado y asignación de instalación/época implementados ([eda2ddd](https://github.com/developer-implementos/pos-docs/commit/eda2ddd67c691c7f81edf1f58bd08a501f4cad72))
* **progress:** F02-14 pasa de Pendiente a En desarrollo ([eda2ddd](https://github.com/developer-implementos/pos-docs/commit/eda2ddd67c691c7f81edf1f58bd08a501f4cad72))
* **progress:** F03-06 pasa de Pendiente a En desarrollo ([eda2ddd](https://github.com/developer-implementos/pos-docs/commit/eda2ddd67c691c7f81edf1f58bd08a501f4cad72))
* **progress:** F03-07 actualizado (resumen): Pendiente de implementación y verificación técnica: El operador usa identidad corporativa homologada y la sucursal aplica autorizaciones de continuidad f… ([eda2ddd](https://github.com/developer-implementos/pos-docs/commit/eda2ddd67c691c7f81edf1f58bd08a501f4cad72))
* **progress:** F03-09 pasa de Pendiente a En desarrollo ([eda2ddd](https://github.com/developer-implementos/pos-docs/commit/eda2ddd67c691c7f81edf1f58bd08a501f4cad72))
* **progress:** F03-10 pasa de Pendiente a En desarrollo ([eda2ddd](https://github.com/developer-implementos/pos-docs/commit/eda2ddd67c691c7f81edf1f58bd08a501f4cad72))
* **progress:** F03-11 pasa de Pendiente a En desarrollo ([eda2ddd](https://github.com/developer-implementos/pos-docs/commit/eda2ddd67c691c7f81edf1f58bd08a501f4cad72))
* **progress:** F04-05 pasa de Pendiente a En desarrollo ([eda2ddd](https://github.com/developer-implementos/pos-docs/commit/eda2ddd67c691c7f81edf1f58bd08a501f4cad72))
* **progress:** F04-10 pasa de Pendiente a En desarrollo ([eda2ddd](https://github.com/developer-implementos/pos-docs/commit/eda2ddd67c691c7f81edf1f58bd08a501f4cad72))
* **progress:** F05-02 pasa de Pendiente a En desarrollo ([eda2ddd](https://github.com/developer-implementos/pos-docs/commit/eda2ddd67c691c7f81edf1f58bd08a501f4cad72))
* **progress:** F05-06 actualizado (resumen): Pendiente de implementación y verificación técnica: Se detectan fallos y degradación del recorrido mediante métricas y alertas accionables con responsabl… ([eda2ddd](https://github.com/developer-implementos/pos-docs/commit/eda2ddd67c691c7f81edf1f58bd08a501f4cad72))
* **progress:** F05-07 pasa de Pendiente a En desarrollo ([eda2ddd](https://github.com/developer-implementos/pos-docs/commit/eda2ddd67c691c7f81edf1f58bd08a501f4cad72))
* **progress:** F05-11 pasa de Pendiente a En desarrollo ([eda2ddd](https://github.com/developer-implementos/pos-docs/commit/eda2ddd67c691c7f81edf1f58bd08a501f4cad72))
* **progress:** F05-12 pasa de Pendiente a En desarrollo ([eda2ddd](https://github.com/developer-implementos/pos-docs/commit/eda2ddd67c691c7f81edf1f58bd08a501f4cad72))
* **progress:** F06-03 actualizado (resumen): Pendiente de implementación y verificación técnica: Configuraciones aceptadas se habilitan gradualmente con versiones compatibles y criterios explícitos… ([eda2ddd](https://github.com/developer-implementos/pos-docs/commit/eda2ddd67c691c7f81edf1f58bd08a501f4cad72))
* **project:** [TASK-361] importar el corte 0488333 de avance, seguimientos y preguntas ([eda2ddd](https://github.com/developer-implementos/pos-docs/commit/eda2ddd67c691c7f81edf1f58bd08a501f4cad72))

## [0.10.19](https://github.com/developer-implementos/pos-docs/compare/v0.10.18...v0.10.19) (2026-11-20)


### Contenido actualizado

* **api:** [TASK-458] documentar el código de referencia, la versión del cliente y su arranque ([#150](https://github.com/developer-implementos/pos-docs/issues/150)) ([348ff50](https://github.com/developer-implementos/pos-docs/commit/348ff50837918618fc7fcb5f8729552bddcb1152))

## [0.10.18](https://github.com/developer-implementos/pos-docs/compare/v0.10.17...v0.10.18) (2026-11-20)


### Contenido actualizado

* **architecture:** [TASK-450] registrar el ADR-29 de recuperación de contraseña por correo ([#151](https://github.com/developer-implementos/pos-docs/issues/151)) ([1d2d118](https://github.com/developer-implementos/pos-docs/commit/1d2d11865764b35b8f54b309eeab198d8dd86861))

## [0.10.17](https://github.com/developer-implementos/pos-docs/compare/v0.10.16...v0.10.17) (2026-11-20)


### Contenido actualizado

* **api:** [TASK-457] documentar la sonda de conexión de los clientes con la sucursal ([#148](https://github.com/developer-implementos/pos-docs/issues/148)) ([fcaa52a](https://github.com/developer-implementos/pos-docs/commit/fcaa52a3c5ce75abfef1daacf114722b98aef726))

## [0.10.16](https://github.com/developer-implementos/pos-docs/compare/v0.10.15...v0.10.16) (2026-11-20)


### Contenido actualizado

* **architecture:** [TASK-461] registrar el ADR-30 de la sesión del puesto y su marco común ([#147](https://github.com/developer-implementos/pos-docs/issues/147)) ([bd6d7d6](https://github.com/developer-implementos/pos-docs/commit/bd6d7d63aa7a88b69c6817094c596eee107dd91d))

## [0.10.15](https://github.com/developer-implementos/pos-docs/compare/v0.10.14...v0.10.15) (2026-11-20)


### Contenido actualizado

* **architecture:** [TASK-445] registrar el ADR-28 de precios con impuesto incluido ([#144](https://github.com/developer-implementos/pos-docs/issues/144)) ([c8d4a55](https://github.com/developer-implementos/pos-docs/commit/c8d4a55837c9891eb5554721435d298638fcd6fb))

## [0.10.14](https://github.com/developer-implementos/pos-docs/compare/v0.10.13...v0.10.14) (2026-11-19)


### Contenido actualizado

* **decisions:** [TASK-444] exigir en el ADR-22 que el despliegue compare los archivos del servidor ([#143](https://github.com/developer-implementos/pos-docs/issues/143)) ([e323702](https://github.com/developer-implementos/pos-docs/commit/e323702ecb5c36cdd287c859be07c11764fc7e98))

## [0.10.13](https://github.com/developer-implementos/pos-docs/compare/v0.10.12...v0.10.13) (2026-11-19)


### Contenido actualizado

* **api:** [TASK-431] importar los contratos y el esquema del producto en 3561274 ([#141](https://github.com/developer-implementos/pos-docs/issues/141)) ([4df280d](https://github.com/developer-implementos/pos-docs/commit/4df280dffad490c79e4e849183a578b3f0cfe5dd))

## [0.10.12](https://github.com/developer-implementos/pos-docs/compare/v0.10.11...v0.10.12) (2026-11-19)


### Contenido actualizado

* **architecture:** [TASK-431] registrar los ADR-26 y ADR-27 de la carga comercial ([#139](https://github.com/developer-implementos/pos-docs/issues/139)) ([a8316aa](https://github.com/developer-implementos/pos-docs/commit/a8316aa1a1edb318a006d91fc47b7f1640e6d23c))

## [0.10.11](https://github.com/developer-implementos/pos-docs/compare/v0.10.10...v0.10.11) (2026-11-19)


### Contenido actualizado

* **api:** [TASK-406] importar los contratos y el esquema del producto en 76b8e11 ([352d559](https://github.com/developer-implementos/pos-docs/commit/352d55941ee0da8657c7aacb4b6a6c3f24be68ed))
* **implementation:** [TASK-406] las guías describen el modo único de operación y el ambiente local preparado igual que QA, y el ADR-25 pasa a implementado ([352d559](https://github.com/developer-implementos/pos-docs/commit/352d55941ee0da8657c7aacb4b6a6c3f24be68ed))

## [0.10.10](https://github.com/developer-implementos/pos-docs/compare/v0.10.9...v0.10.10) (2026-11-18)


### Contenido actualizado

* **decisions:** [TASK-406] registrar el modo único de operación sin laboratorio ni demo como ADR-25 ([#133](https://github.com/developer-implementos/pos-docs/issues/133)) ([fd7fafb](https://github.com/developer-implementos/pos-docs/commit/fd7fafb57e1e3c59f5b677381aa0b20aa8d5665f))

## [0.10.9](https://github.com/developer-implementos/pos-docs/compare/v0.10.8...v0.10.9) (2026-11-18)


### Contenido actualizado

* **decisions:** [TASK-416] registrar el ingreso con correo y códigos de activación como ADR-24 ([#130](https://github.com/developer-implementos/pos-docs/issues/130)) ([74eba5f](https://github.com/developer-implementos/pos-docs/commit/74eba5f7b06c6d7c855a153f040ca3bc104678ca))

## [0.10.8](https://github.com/developer-implementos/pos-docs/compare/v0.10.7...v0.10.8) (2026-11-18)


### Contenido actualizado

* **contracts:** [TASK-404] registrar en revisión la carga comercial desde archivo en la sucursal ([#129](https://github.com/developer-implementos/pos-docs/issues/129)) ([ffc902c](https://github.com/developer-implementos/pos-docs/commit/ffc902cda8cef4f75545e5ad777bf7f39f640571))

## [0.10.7](https://github.com/developer-implementos/pos-docs/compare/v0.10.6...v0.10.7) (2026-11-18)


### Contenido actualizado

* **decisions:** [TASK-412] registrar la activación de equipos con prueba de posesión como ADR-23 ([#127](https://github.com/developer-implementos/pos-docs/issues/127)) ([aaf53dc](https://github.com/developer-implementos/pos-docs/commit/aaf53dcd6636567f5295cf9aae7a18419bdee5cf))

## [0.10.6](https://github.com/developer-implementos/pos-docs/compare/v0.10.5...v0.10.6) (2026-11-17)


### Contenido actualizado

* **decisions:** [TASK-402] registrar los ambientes QA y producción como ADR-22 ([#124](https://github.com/developer-implementos/pos-docs/issues/124)) ([3de6bbc](https://github.com/developer-implementos/pos-docs/commit/3de6bbcc679e735da0a2dc884e0c742533b436e6))

## [0.10.5](https://github.com/developer-implementos/pos-docs/compare/v0.10.4...v0.10.5) (2026-11-17)


### Contenido actualizado

* **decisions:** [TASK-403] registrar el cliente web conectado como ADR-21 ([#123](https://github.com/developer-implementos/pos-docs/issues/123)) ([894d0d8](https://github.com/developer-implementos/pos-docs/commit/894d0d88f100d153fa11fb4a2a4d82207f9bdc05))

## [0.10.4](https://github.com/developer-implementos/pos-docs/compare/v0.10.3...v0.10.4) (2026-11-17)


### Contenido actualizado

* **api:** [TASK-389] importar los contratos y el esquema del producto en f3290b5 ([#120](https://github.com/developer-implementos/pos-docs/issues/120)) ([b331cc6](https://github.com/developer-implementos/pos-docs/commit/b331cc69fb1972fdaccdfe0e5f78fa6df74550b7))

## [0.10.3](https://github.com/developer-implementos/pos-docs/compare/v0.10.2...v0.10.3) (2026-11-17)


### Contenido actualizado

* **project:** [TASK-361] importar el corte f3290b5 de seguimientos y preguntas ([e738342](https://github.com/developer-implementos/pos-docs/commit/e7383425388db4bd4797655523634122bc84d774))

## [0.10.2](https://github.com/developer-implementos/pos-docs/compare/v0.10.1...v0.10.2) (2026-11-17)


### Correcciones

* **project:** [TASK-386] reconocer los commits que GitHub firma para la App de importación ([#114](https://github.com/developer-implementos/pos-docs/issues/114)) ([624767e](https://github.com/developer-implementos/pos-docs/commit/624767e1ab51e92cbf48c7c91103139696c9e9e5))


### Contenido actualizado

* **decisions:** [TASK-389] ADR-20 sigue en propuesta; su política pura de redondeo del efectivo existe sin consumidores ([abfb770](https://github.com/developer-implementos/pos-docs/commit/abfb770a38f3479264dd9630a12336ae89cd9d28))
* **payments:** [TASK-389] F02-01 y F02-06 explican el cobro con tarjeta en la caja conectada y el voucher manual ([abfb770](https://github.com/developer-implementos/pos-docs/commit/abfb770a38f3479264dd9630a12336ae89cd9d28))
* **payments:** [TASK-389] F02-07 explica la ejecutabilidad de los perfiles de pago y el canal de notificación del proveedor ([abfb770](https://github.com/developer-implementos/pos-docs/commit/abfb770a38f3479264dd9630a12336ae89cd9d28))
* **payments:** [TASK-389] F02-14 explica el estado y mantenimiento del terminal y el cierre de su lote sin tocar la caja ([abfb770](https://github.com/developer-implementos/pos-docs/commit/abfb770a38f3479264dd9630a12336ae89cd9d28))
* **recovery:** [TASK-389] F02-04 explica la bandeja de efectos sin resolver de Seguimiento de operaciones ([abfb770](https://github.com/developer-implementos/pos-docs/commit/abfb770a38f3479264dd9630a12336ae89cd9d28))

## [0.10.1](https://github.com/developer-implementos/pos-docs/compare/v0.10.0...v0.10.1) (2026-11-13)


### Correcciones

* **project:** [TASK-361] comprobar antes de publicar que la issue de la importación esté abierta ([#111](https://github.com/developer-implementos/pos-docs/issues/111)) ([2ba9d8f](https://github.com/developer-implementos/pos-docs/commit/2ba9d8f9713b02f7190a062e828f3aded97f88c7))

## [0.10.0](https://github.com/developer-implementos/pos-docs/compare/v0.9.4...v0.10.0) (2026-11-13)


### Novedades

* **project:** [TASK-356] separar en la agenda por rol lo que cada rol decide de los datos que aporta ([#107](https://github.com/developer-implementos/pos-docs/issues/107)) ([31f12c3](https://github.com/developer-implementos/pos-docs/commit/31f12c38ca7d6a55fe3a6580c96a19245b5622b2))

## [0.9.4](https://github.com/developer-implementos/pos-docs/compare/v0.9.3...v0.9.4) (2026-11-13)


### Contenido actualizado

* **odd:** [TASK-283] cerrar la primera corrida real de la importación automática ([#108](https://github.com/developer-implementos/pos-docs/issues/108)) ([cb0924e](https://github.com/developer-implementos/pos-docs/commit/cb0924e056da9630557d13f0ecc927048827e3a3))

## [0.9.3](https://github.com/developer-implementos/pos-docs/compare/v0.9.2...v0.9.3) (2026-11-13)


### Contenido actualizado

* **follow-up:** FOLLOWUP-017 actualizado (próxima acción): Obtener las decisiones de negocio del registro de preguntas y reglas de paridad ([0c93314](https://github.com/developer-implementos/pos-docs/commit/0c9331487a98c19aa709831e5e4359a41f0f180a))
* **project:** [TASK-283] importar el corte 2eaf8f6 de seguimientos y preguntas ([0c93314](https://github.com/developer-implementos/pos-docs/commit/0c9331487a98c19aa709831e5e4359a41f0f180a))

## [0.9.2](https://github.com/developer-implementos/pos-docs/compare/v0.9.1...v0.9.2) (2026-11-13)


### Contenido actualizado

* **project:** [TASK-258] importar el corte 0625f93 con cuatro reglas enlazadas a sus preguntas ([#102](https://github.com/developer-implementos/pos-docs/issues/102)) ([9e05a46](https://github.com/developer-implementos/pos-docs/commit/9e05a4672a880d6dd6b0dc4f1b5977399523f0bb))

## [0.9.1](https://github.com/developer-implementos/pos-docs/compare/v0.9.0...v0.9.1) (2026-11-13)


### Contenido actualizado

* **project:** [TASK-342] importar el corte ba1d279 con la segunda revisión de preguntas ([a9ec958](https://github.com/developer-implementos/pos-docs/commit/a9ec958e7e9ab562e81b38397506c56a36ac205f))

## [0.9.0](https://github.com/developer-implementos/pos-docs/compare/v0.8.0...v0.9.0) (2026-11-13)


### Novedades

* **project:** [TASK-258] mostrar las preguntas abiertas de cada rol y filtrar por prioridad ([#98](https://github.com/developer-implementos/pos-docs/issues/98)) ([1a7d77a](https://github.com/developer-implementos/pos-docs/commit/1a7d77ada04efe73696216eb478fe8b488a7994e))

## [0.8.0](https://github.com/developer-implementos/pos-docs/compare/v0.7.2...v0.8.0) (2026-11-13)


### Novedades

* **project:** [TASK-339] aceptar sólo el esquema 4 del registro de preguntas ([66a54ac](https://github.com/developer-implementos/pos-docs/commit/66a54ac9f2ede7a2c4090a9bd922d73ab0397846))
* **project:** [TASK-339] leer el esquema 4 de preguntas con roles y preguntas unidas ([#94](https://github.com/developer-implementos/pos-docs/issues/94)) ([8ecdbd9](https://github.com/developer-implementos/pos-docs/commit/8ecdbd9a343a45c3896bed35c65aaf934632cdf0))


### Correcciones

* **release:** [TASK-341] derivar de la versión candidata las versiones ajenas de las pruebas ([#97](https://github.com/developer-implementos/pos-docs/issues/97)) ([31b8294](https://github.com/developer-implementos/pos-docs/commit/31b82949861d2e42ad4771341446a0903cce8156))


### Contenido actualizado

* **evidence:** [TASK-258] publicar los hallazgos de seguridad del legacy sólo por identificador ([#87](https://github.com/developer-implementos/pos-docs/issues/87)) ([638363e](https://github.com/developer-implementos/pos-docs/commit/638363ea52eacf5887d6b1c5f45194b1a6333cd0))
* **follow-up:** FOLLOWUP-017 actualizado (impacto, próxima acción): Obtener las decisiones de negocio del registro de preguntas y reglas de paridad ([66a54ac](https://github.com/developer-implementos/pos-docs/commit/66a54ac9f2ede7a2c4090a9bd922d73ab0397846))
* **project:** [TASK-339] importar el corte 55ba70a con 108 preguntas, 17 unidas y el catálogo de roles ([66a54ac](https://github.com/developer-implementos/pos-docs/commit/66a54ac9f2ede7a2c4090a9bd922d73ab0397846))

## [0.7.2](https://github.com/developer-implementos/pos-docs/compare/v0.7.1...v0.7.2) (2026-11-12)


### Contenido actualizado

* **follow-up:** FOLLOWUP-017 actualizado (impacto): Obtener las decisiones de negocio del registro de preguntas y reglas de paridad ([a914586](https://github.com/developer-implementos/pos-docs/commit/a914586d980726d988b2e1032352af078df638c8))
* **project:** [TASK-280] publicar el índice de las reglas de negocio de la caja ([a914586](https://github.com/developer-implementos/pos-docs/commit/a914586d980726d988b2e1032352af078df638c8))
* **project:** [TASK-296] importar el corte 9cc8a3f con 122 preguntas y sus recomendaciones ([a914586](https://github.com/developer-implementos/pos-docs/commit/a914586d980726d988b2e1032352af078df638c8))

## [0.7.1](https://github.com/developer-implementos/pos-docs/compare/v0.7.0...v0.7.1) (2026-11-12)


### Contenido actualizado

* **follow-up:** FOLLOWUP-017 actualizado (resumen, impacto, próxima acción, criterio de cierre): Obtener las decisiones de negocio del registro de preguntas y reglas de paridad ([1ec0260](https://github.com/developer-implementos/pos-docs/commit/1ec0260543529e276f8665be8fbfccb525156f40))
* **project:** [TASK-333] Q-05, Q-17, Q-30, Q-34 y Q-36 muestran la decisión final que consta en las fichas del producto ([1ec0260](https://github.com/developer-implementos/pos-docs/commit/1ec0260543529e276f8665be8fbfccb525156f40))

## [0.7.0](https://github.com/developer-implementos/pos-docs/compare/v0.6.5...v0.7.0) (2026-11-12)


### Novedades

* **project:** [TASK-333] mostrar la decisión final y retirar el respaldo de las recomendaciones ([#88](https://github.com/developer-implementos/pos-docs/issues/88)) ([cc2709b](https://github.com/developer-implementos/pos-docs/commit/cc2709b617fc313763dc4d50d17bcbb4dbd5446b))

## [0.6.5](https://github.com/developer-implementos/pos-docs/compare/v0.6.4...v0.6.5) (2026-11-12)


### Correcciones

* **docs:** [TASK-314] enlazar el formato vigente de boletas del SII ([#84](https://github.com/developer-implementos/pos-docs/issues/84)) ([cfd37f9](https://github.com/developer-implementos/pos-docs/commit/cfd37f94aefc2a604004623d73aeab343ab070b8))

## [0.6.4](https://github.com/developer-implementos/pos-docs/compare/v0.6.3...v0.6.4) (2026-11-12)


### Contenido actualizado

* **project:** [TASK-324] importar el corte 661e2df con la recomendación de las 64 reglas abiertas ([#82](https://github.com/developer-implementos/pos-docs/issues/82)) ([5c8349d](https://github.com/developer-implementos/pos-docs/commit/5c8349d69749d075a8ebcbd4526e40728bc0e2d9))

## [0.6.3](https://github.com/developer-implementos/pos-docs/compare/v0.6.2...v0.6.3) (2026-11-12)


### Correcciones

* **project:** [TASK-314] rechazar localhost con punto final y aclarar el límite de 2000 caracteres ([#79](https://github.com/developer-implementos/pos-docs/issues/79)) ([c853c35](https://github.com/developer-implementos/pos-docs/commit/c853c356688c6deb7ea42e45f96a8a3e0974053a))

## [0.6.2](https://github.com/developer-implementos/pos-docs/compare/v0.6.1...v0.6.2) (2026-11-12)


### Contenido actualizado

* **progress:** F01-09 en GitHub pasa de Por clasificar a En validación ([a5ad016](https://github.com/developer-implementos/pos-docs/commit/a5ad016005a5f11b5c034b82f64f66d65791e1d8))
* **progress:** F01-09 pasa de En desarrollo a Verificado técnicamente ([a5ad016](https://github.com/developer-implementos/pos-docs/commit/a5ad016005a5f11b5c034b82f64f66d65791e1d8))
* **project:** [TASK-258] importar el corte 79a5111 con F01-09 verificado de nuevo, 15 de 71 ([a5ad016](https://github.com/developer-implementos/pos-docs/commit/a5ad016005a5f11b5c034b82f64f66d65791e1d8))

## [0.6.1](https://github.com/developer-implementos/pos-docs/compare/v0.6.0...v0.6.1) (2026-11-12)


### Contenido actualizado

* **project:** [TASK-314] importar el corte dc53521 con 35 recomendaciones multipaís ([#75](https://github.com/developer-implementos/pos-docs/issues/75)) ([d7af079](https://github.com/developer-implementos/pos-docs/commit/d7af0794ee601cbd71e08bde9099c5ec43e31112))

## [0.6.0](https://github.com/developer-implementos/pos-docs/compare/v0.5.10...v0.6.0) (2026-11-12)


### Novedades

* **project:** [TASK-314] mostrar la recomendación multipaís de cada pregunta de negocio ([#71](https://github.com/developer-implementos/pos-docs/issues/71)) ([caf2a80](https://github.com/developer-implementos/pos-docs/commit/caf2a80bbb89969a4a4a94f16edf6dfc2d6d2e89))

## [0.5.10](https://github.com/developer-implementos/pos-docs/compare/v0.5.9...v0.5.10) (2026-11-12)


### Contenido actualizado

* **progress:** F01-04 en GitHub pasa de Por clasificar a En validación ([d8763a6](https://github.com/developer-implementos/pos-docs/commit/d8763a6b13f040641b538006edab9415dab91c6d))
* **progress:** F01-04 pasa de En desarrollo a Verificado técnicamente ([d8763a6](https://github.com/developer-implementos/pos-docs/commit/d8763a6b13f040641b538006edab9415dab91c6d))
* **project:** [TASK-258] importar el corte 95e3419 con F01-04 verificado de nuevo, 14 de 71 ([d8763a6](https://github.com/developer-implementos/pos-docs/commit/d8763a6b13f040641b538006edab9415dab91c6d))

## [0.5.9](https://github.com/developer-implementos/pos-docs/compare/v0.5.8...v0.5.9) (2026-11-12)


### Correcciones

* **tooling:** [TASK-313] aislar del repositorio que las lanza las pruebas que crean fixtures git ([#69](https://github.com/developer-implementos/pos-docs/issues/69)) ([d1cd471](https://github.com/developer-implementos/pos-docs/commit/d1cd471ec836445fe7e8a57faab00579ac0dfead))

## [0.5.8](https://github.com/developer-implementos/pos-docs/compare/v0.5.7...v0.5.8) (2026-11-12)


### Contenido actualizado

* **follow-up:** FOLLOWUP-017 actualizado (impacto): Validar el registro de preguntas y reglas de negocio de paridad ([ab06645](https://github.com/developer-implementos/pos-docs/commit/ab0664541ab92efc29293a60b5b530cea9c9b4e2))
* **project:** [TASK-258] importar el corte 2ada3dc con diecinueve preguntas de paridad de F03 a F05 ([ab06645](https://github.com/developer-implementos/pos-docs/commit/ab0664541ab92efc29293a60b5b530cea9c9b4e2))

## [0.5.7](https://github.com/developer-implementos/pos-docs/compare/v0.5.6...v0.5.7) (2026-11-12)


### Contenido actualizado

* **api:** [TASK-148] documentar el relay de fallos de clientes y la cuota gratuita de Sentry ([#28](https://github.com/developer-implementos/pos-docs/issues/28)) ([9d99eb1](https://github.com/developer-implementos/pos-docs/commit/9d99eb17fa58f00fd3e282c4e25f5edd8139d2e7))

## [0.5.6](https://github.com/developer-implementos/pos-docs/compare/v0.5.5...v0.5.6) (2026-11-12)


### Contenido actualizado

* **api:** [TASK-298] declarar nx 24 en la base técnica del backend ([#64](https://github.com/developer-implementos/pos-docs/issues/64)) ([fa0c005](https://github.com/developer-implementos/pos-docs/commit/fa0c0054463b6fcd3f5bb155ca0e57bb0a172a7f))

## [0.5.5](https://github.com/developer-implementos/pos-docs/compare/v0.5.4...v0.5.5) (2026-11-11)


### Correcciones

* **content:** [F02-05] admitir enlaces a la vista de preguntas del portal desde la documentación ([4211185](https://github.com/developer-implementos/pos-docs/commit/4211185172c6bdb3061ec7faf47dd5795fba2410))


### Contenido actualizado

* **decisions:** [F02-05] proponer el redondeo de efectivo como ajuste de pago en el ADR-20 ([4211185](https://github.com/developer-implementos/pos-docs/commit/4211185172c6bdb3061ec7faf47dd5795fba2410))
* **follow-up:** FOLLOWUP-019 nuevo · Decisión: Definir la contabilización del ajuste de redondeo de efectivo y su concepto en el ERP ([4211185](https://github.com/developer-implementos/pos-docs/commit/4211185172c6bdb3061ec7faf47dd5795fba2410))
* **follow-up:** FOLLOWUP-020 nuevo · Decisión: Aprobar la política de caja para el redondeo de efectivo ([4211185](https://github.com/developer-implementos/pos-docs/commit/4211185172c6bdb3061ec7faf47dd5795fba2410))
* **follow-up:** FOLLOWUP-021 nuevo · Decisión: Aprobar devoluciones y notas de crédito de ventas con redondeo ([4211185](https://github.com/developer-implementos/pos-docs/commit/4211185172c6bdb3061ec7faf47dd5795fba2410))
* **follow-up:** FOLLOWUP-022 nuevo · Decisión: Definir el redondeo en cobranzas, cuotas, anticipos y USD ([4211185](https://github.com/developer-implementos/pos-docs/commit/4211185172c6bdb3061ec7faf47dd5795fba2410))
* **follow-up:** FOLLOWUP-023 nuevo · Pregunta: Confirmar con asesor o SII la representación y el tratamiento tributario del redondeo ([4211185](https://github.com/developer-implementos/pos-docs/commit/4211185172c6bdb3061ec7faf47dd5795fba2410))
* **follow-up:** FOLLOWUP-024 nuevo · Investigación: Contrastar el redondeo del legacy con datos y con la lógica de AX ([4211185](https://github.com/developer-implementos/pos-docs/commit/4211185172c6bdb3061ec7faf47dd5795fba2410))
* **questions:** [F02-05] Q-53 remite a FOLLOWUP-020, la política de caja del redondeo de efectivo ([4211185](https://github.com/developer-implementos/pos-docs/commit/4211185172c6bdb3061ec7faf47dd5795fba2410))

## [0.5.4](https://github.com/developer-implementos/pos-docs/compare/v0.5.3...v0.5.4) (2026-11-11)


### Contenido actualizado

* **follow-up:** FOLLOWUP-017 actualizado (impacto): Validar el registro de preguntas y reglas de negocio de paridad ([5adb800](https://github.com/developer-implementos/pos-docs/commit/5adb800d05c719b5c739d132f8d5e0fa86003e89))
* **progress:** F01-01 en GitHub pasa de Por clasificar a En validación ([5adb800](https://github.com/developer-implementos/pos-docs/commit/5adb800d05c719b5c739d132f8d5e0fa86003e89))
* **progress:** F01-01 pasa de En desarrollo a Verificado técnicamente ([5adb800](https://github.com/developer-implementos/pos-docs/commit/5adb800d05c719b5c739d132f8d5e0fa86003e89))
* **progress:** F01-05 en GitHub pasa de Por clasificar a Cerrada ([5adb800](https://github.com/developer-implementos/pos-docs/commit/5adb800d05c719b5c739d132f8d5e0fa86003e89))
* **progress:** F01-05 pasa de En desarrollo a Verificado técnicamente ([5adb800](https://github.com/developer-implementos/pos-docs/commit/5adb800d05c719b5c739d132f8d5e0fa86003e89))
* **progress:** F02-09 en GitHub pasa de Por clasificar a En validación ([5adb800](https://github.com/developer-implementos/pos-docs/commit/5adb800d05c719b5c739d132f8d5e0fa86003e89))
* **progress:** F02-09 pasa de En desarrollo a Verificado técnicamente ([5adb800](https://github.com/developer-implementos/pos-docs/commit/5adb800d05c719b5c739d132f8d5e0fa86003e89))
* **project:** [TASK-258] importar el corte da7da6d con 13 de 71 verificados y quince preguntas de paridad nuevas ([5adb800](https://github.com/developer-implementos/pos-docs/commit/5adb800d05c719b5c739d132f8d5e0fa86003e89))

## [0.5.3](https://github.com/developer-implementos/pos-docs/compare/v0.5.2...v0.5.3) (2026-11-11)


### Contenido actualizado

* **progress:** F01-01 en GitHub pasa de En validación a Por clasificar ([57b1b2f](https://github.com/developer-implementos/pos-docs/commit/57b1b2f68c3639fdbb17be0616229b4c114a231c))
* **progress:** F01-01 pasa de Verificado técnicamente a En desarrollo ([57b1b2f](https://github.com/developer-implementos/pos-docs/commit/57b1b2f68c3639fdbb17be0616229b4c114a231c))
* **progress:** F01-04 en GitHub pasa de Cerrada a Por clasificar ([57b1b2f](https://github.com/developer-implementos/pos-docs/commit/57b1b2f68c3639fdbb17be0616229b4c114a231c))
* **progress:** F01-04 pasa de Verificado técnicamente a En desarrollo ([57b1b2f](https://github.com/developer-implementos/pos-docs/commit/57b1b2f68c3639fdbb17be0616229b4c114a231c))
* **progress:** F01-05 en GitHub pasa de Cerrada a Por clasificar ([57b1b2f](https://github.com/developer-implementos/pos-docs/commit/57b1b2f68c3639fdbb17be0616229b4c114a231c))
* **progress:** F01-05 pasa de Verificado técnicamente a En desarrollo ([57b1b2f](https://github.com/developer-implementos/pos-docs/commit/57b1b2f68c3639fdbb17be0616229b4c114a231c))
* **progress:** F01-09 en GitHub pasa de En validación a Por clasificar ([57b1b2f](https://github.com/developer-implementos/pos-docs/commit/57b1b2f68c3639fdbb17be0616229b4c114a231c))
* **progress:** F01-09 pasa de Verificado técnicamente a En desarrollo ([57b1b2f](https://github.com/developer-implementos/pos-docs/commit/57b1b2f68c3639fdbb17be0616229b4c114a231c))
* **progress:** F02-09 en GitHub pasa de En validación a Por clasificar ([57b1b2f](https://github.com/developer-implementos/pos-docs/commit/57b1b2f68c3639fdbb17be0616229b4c114a231c))
* **progress:** F02-09 pasa de Verificado técnicamente a En desarrollo ([57b1b2f](https://github.com/developer-implementos/pos-docs/commit/57b1b2f68c3639fdbb17be0616229b4c114a231c))
* **project:** [TASK-258] importar el corte 667235e con el avance corregido a 10 de 71 entregables ([57b1b2f](https://github.com/developer-implementos/pos-docs/commit/57b1b2f68c3639fdbb17be0616229b4c114a231c))

## [0.5.2](https://github.com/developer-implementos/pos-docs/compare/v0.5.1...v0.5.2) (2026-11-11)


### Contenido actualizado

* **follow-up:** FOLLOWUP-017 actualizado (impacto): Validar el registro de preguntas y reglas de negocio de paridad ([00dcf50](https://github.com/developer-implementos/pos-docs/commit/00dcf5065b6de11269eef8caa75c07fcab8520e6))
* **project:** [TASK-258] importar el corte 02f8bdc con siete preguntas nuevas de paridad legacy ([00dcf50](https://github.com/developer-implementos/pos-docs/commit/00dcf5065b6de11269eef8caa75c07fcab8520e6))

## [0.5.1](https://github.com/developer-implementos/pos-docs/compare/v0.5.0...v0.5.1) (2026-11-11)


### Correcciones

* **release:** [TASK-258] desempatar por identificador las corridas de verificación creadas en el mismo segundo ([#53](https://github.com/developer-implementos/pos-docs/issues/53)) ([4bc931b](https://github.com/developer-implementos/pos-docs/commit/4bc931bbd045956a65813bb9e4d116b5a14e4e28))

## [0.5.0](https://github.com/developer-implementos/pos-docs/compare/v0.4.2...v0.5.0) (2026-11-10)


### Novedades

* **portal:** [TASK-258] mostrar por fase las preguntas y reglas de negocio pendientes de validar ([ab2d370](https://github.com/developer-implementos/pos-docs/commit/ab2d370ab99e5763e24e41c44a6996001493dbd6))


### Contenido actualizado

* **evidence:** [TASK-258] contrastar la operación de Chile con sus sistemas de QA y producción y los límites de paridad ([ab2d370](https://github.com/developer-implementos/pos-docs/commit/ab2d370ab99e5763e24e41c44a6996001493dbd6))
* **follow-up:** FOLLOWUP-001 actualizado (impacto, próxima acción): Completar acceso de lectura a Mountain ([ab2d370](https://github.com/developer-implementos/pos-docs/commit/ab2d370ab99e5763e24e41c44a6996001493dbd6))
* **follow-up:** FOLLOWUP-002 actualizado (próxima acción): Integrar y comprobar Transbank POS integrado ([ab2d370](https://github.com/developer-implementos/pos-docs/commit/ab2d370ab99e5763e24e41c44a6996001493dbd6))
* **follow-up:** FOLLOWUP-003 actualizado (impacto, próxima acción): Concretar el primer adaptador fiscal ([ab2d370](https://github.com/developer-implementos/pos-docs/commit/ab2d370ab99e5763e24e41c44a6996001493dbd6))
* **follow-up:** FOLLOWUP-004 actualizado (próxima acción): Integrar drivers y comprobar periféricos del puesto ([ab2d370](https://github.com/developer-implementos/pos-docs/commit/ab2d370ab99e5763e24e41c44a6996001493dbd6))
* **follow-up:** FOLLOWUP-005 actualizado (próxima acción): Validar el perfil operativo de pagos, promociones y resolución de excepciones ([ab2d370](https://github.com/developer-implementos/pos-docs/commit/ab2d370ab99e5763e24e41c44a6996001493dbd6))
* **follow-up:** FOLLOWUP-009 actualizado (próxima acción): Definir contrato ERP y extracción de maestros ([ab2d370](https://github.com/developer-implementos/pos-docs/commit/ab2d370ab99e5763e24e41c44a6996001493dbd6))
* **follow-up:** FOLLOWUP-016 nuevo · Investigación: Conciliar con el adquirente los pagos en curso del legacy ([ab2d370](https://github.com/developer-implementos/pos-docs/commit/ab2d370ab99e5763e24e41c44a6996001493dbd6))
* **follow-up:** FOLLOWUP-017 actualizado (impacto): Validar el registro de preguntas y reglas de negocio de paridad ([fb51ca4](https://github.com/developer-implementos/pos-docs/commit/fb51ca4f36819657920bc1a771e705fc2e247c57))
* **follow-up:** FOLLOWUP-017 nuevo · Validación: Validar el registro de preguntas y reglas de negocio de paridad ([ab2d370](https://github.com/developer-implementos/pos-docs/commit/ab2d370ab99e5763e24e41c44a6996001493dbd6))
* **follow-up:** FOLLOWUP-018 nuevo · Investigación: Recorrer la interfaz legacy de QA con las cuentas aportadas ([ab2d370](https://github.com/developer-implementos/pos-docs/commit/ab2d370ab99e5763e24e41c44a6996001493dbd6))
* **project:** [TASK-258] importar el corte cab44e4 con dos preguntas de paridad respondidas y datos para cuatro reglas ([fb51ca4](https://github.com/developer-implementos/pos-docs/commit/fb51ca4f36819657920bc1a771e705fc2e247c57))

## [0.4.2](https://github.com/developer-implementos/pos-docs/compare/v0.4.1...v0.4.2) (2026-11-10)


### Contenido actualizado

* **follow-up:** FOLLOWUP-013 resuelto: Decisión registrada de no proveer capacidad propia de Windows ni de macOS: el responsable no tiene presupuesto para más máquinas (ADR-0006 D3) ([3dc039e](https://github.com/developer-implementos/pos-docs/commit/3dc039e0e8bc58e29b0568b01589499d24fd3442))
* **follow-up:** FOLLOWUP-014 actualizado (resumen, impacto, próxima acción, criterio de cierre): Aislar el fleet de CI con runners efímeros y un pool confiable ([3dc039e](https://github.com/developer-implementos/pos-docs/commit/3dc039e0e8bc58e29b0568b01589499d24fd3442))

## [0.4.1](https://github.com/developer-implementos/pos-docs/compare/v0.4.0...v0.4.1) (2026-11-10)


### Correcciones

* **release:** [TASK-255] tomar la primera oración del texto de un seguimiento en su entrada del historial ([#45](https://github.com/developer-implementos/pos-docs/issues/45)) ([0b44078](https://github.com/developer-implementos/pos-docs/commit/0b44078646ea79f7a8b6e535465bacc6dc1017ee))

## [0.4.0](https://github.com/developer-implementos/pos-docs/compare/v0.3.0...v0.4.0) (2026-11-09)


### Novedades

* **release:** [TASK-253] registrar en el historial cada cambio de avance, seguimientos y planificación ([#43](https://github.com/developer-implementos/pos-docs/issues/43)) ([0c7f0e9](https://github.com/developer-implementos/pos-docs/commit/0c7f0e9f034e3c1b913014eeab7591e02ce3bc0d))

## [0.3.0](https://github.com/developer-implementos/pos-docs/compare/v0.2.0...v0.3.0) (2026-11-09)


### Novedades

* **portal:** [TASK-253] mostrar qué cambió en la portada y en el resumen del proyecto ([#41](https://github.com/developer-implementos/pos-docs/issues/41)) ([62d6edc](https://github.com/developer-implementos/pos-docs/commit/62d6edc37e83df4be8acf66fb48a5d488db06539))

## [0.2.0](https://github.com/developer-implementos/pos-docs/compare/v0.1.0...v0.2.0) (2026-11-09)


### Novedades

* **release:** [TASK-253] versionar POS Docs y publicar su historial de cambios ([#37](https://github.com/developer-implementos/pos-docs/issues/37)) ([1b3cbd6](https://github.com/developer-implementos/pos-docs/commit/1b3cbd6261338e8e8dc941b88623c58aca0a35e3))


### Correcciones

* **release:** [TASK-253] integrar el PR de versión desde la rama que crea release-please ([#39](https://github.com/developer-implementos/pos-docs/issues/39)) ([5264250](https://github.com/developer-implementos/pos-docs/commit/5264250294ee371ab9df54b502ef4ec4fe46ed9e))

## 0.1.0 (2026-11-08)

Punto de partida del historial versionado: el contenido publicado en `main` hasta [2375b0e](https://github.com/developer-implementos/pos-docs/commit/2375b0e0cda6295b035807b066c196b9c897ca15). Los cambios anteriores están en el [registro de Git](https://github.com/developer-implementos/pos-docs/commits/2375b0e0cda6295b035807b066c196b9c897ca15).

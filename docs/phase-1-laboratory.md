# F01 · Operación incremental de sucursal

El código integrado en `main` conecta Angular, `branch-api` y PostgreSQL real. El incremento para Chile incorpora usuarios y permisos propios del POS, provisión persistente de puestos, HTTPS y administración de accesos. Desde el [ADR-25](decisions/single-operational-mode.md) el producto corre de una sola forma en el equipo de desarrollo, la CI, QA y producción: no hay perfil de laboratorio ni demo, y la venta completa se verifica sobre una sucursal aprovisionada cuyos datos sintéticos entran por las mismas puertas que en QA. Nada de esto habilita cobros, precios no verificados ni emisión fiscal.

La evidencia del código se fija en POS Docs mediante la revisión del producto indicada en la [guía del repositorio](product-repository.md). El [issue de la fase F01](https://github.com/developer-implementos/pos-platform/issues/4) reúne sus entregables: [F01-04](https://github.com/developer-implementos/pos-platform/issues/13) cubre el recorrido integrado y la recuperación visible, [F01-06](https://github.com/developer-implementos/pos-platform/issues/15) la persistencia y [F01-13](https://github.com/developer-implementos/pos-platform/issues/22) la estructura compartida y sus fronteras. Los checks y decisiones se registran en esos issues y sus PR. Esta página no sustituye las fichas F01 ni declara la fase aceptada.

## Incremento operativo integrado

`branch-api` utiliza siempre una base de sucursal aprovisionada con identidades y configuración explícitas. No instala usuarios ni datos comerciales predeterminados. Permite crear y deshabilitar operadores, administrar roles y asignaciones, cambiar contraseñas y revocar sesiones. El servidor controla permisos otorgables, ámbito, versiones y conservación del último administrador. La identidad propia POS es la decisión inicial de Chile; no depende de disponer de un proveedor corporativo de login.

Los puestos se aprovisionan con identidad de caja e instalación, y una persona autorizada activa el equipo de cada caja con una llave propia ([ADR-23](decisions/device-activation.md)): la caja se deriva de la instalación, no de un dato que envíe el cliente. El aprovisionamiento deja habilitadas sólo la lectura de catálogo y clientes, las cestas y la cotización. Turno, venta en efectivo, planes de pago, transferencias, promociones, descuento manual y solicitud de cliente se habilitan únicamente con la activación explícita de cada caja (`database.js activate-checkout`), que aprueba el administrador de la sucursal: soportar una capacidad no la habilita. Cotizar sigue indisponible mientras el contexto de precios no confirme una publicación comercial válida.

`erp-worker` incorpora una CLI separada de consultas HTTPS a Mountain para buscar referencias de productos y clientes. Es un adaptador de lectura real con configuración externa, token técnico propio, rutas permitidas y validación de respuesta; **todavía no alimenta el espejo de sucursal ni la UI**. Las pruebas HTTPS locales no acreditan conectividad con la empresa. La comprobación de red registrada resolvió el nombre con VPN, pero la conexión al puerto HTTPS fue rechazada antes de negociar TLS. Es evidencia histórica, no una comprobación de acceso actual; consulta los [bloqueos y decisiones vigentes](/project/attention/) antes de preparar una integración. Todavía deben verificarse disponibilidad, certificado, origen aprobado y acceso con una cuenta restringida; no se ha consultado el proveedor. El precio mínimo del resultado no se interpreta como precio de venta.

El código de este incremento está integrado en `main`; el corte de escritorio corresponde a la [revisión a603a77](https://github.com/developer-implementos/pos-platform/commit/a603a770c8c950dd1499158606b0ff72801d1f45). La [matriz de verificación técnica](../delivery/reviews/F01-technical-verification.md) identifica los entregables comprobados y la evidencia de cada revisión; la aceptación manual sigue pendiente. El [registro de avance](project-progress.md) conserva ambas mediciones por separado; integrar código no habilita una caja productiva.

La [guía de puesta en marcha](../tools/database/README.operational.md) detalla infraestructura, certificados, provisión y registro de puestos. La [matriz del incremento](../delivery/reviews/F01-operational-increment.md) enlaza las pruebas y los pendientes de aceptación. El recorrido automatizado `pnpm run test:e2e:operational` usa cliente, API HTTPS y PostgreSQL reales con identidades efímeras de prueba: administra un usuario, concede acceso, lo revoca y lo reactiva. No utiliza mocks HTTP ni consulta servicios corporativos.

<span id="recorrido-del-laboratorio-transaccional"></span>

## Recorrido de venta conectado

```mermaid
flowchart LR
  UI[Angular compartido<br/>pos-desktop / pos-mobile]
  API[branch-api<br/>NestJS + Fastify]
  DB[(PostgreSQL de sucursal)]
  UI -->|HTTPS · comandos y consultas<br/>sesión ligada a la llave del equipo| API
  API -->|Una transacción por operación<br/>venta, caja, auditoría, outbox y resultado| DB
  DB -->|Resultado durable por commandId| API
  API -->|Cotización y comprobante calculados en servidor| UI
```

| Paso | Comportamiento verificable |
| --- | --- |
| Acceso | Sesión de operador con caja e instalación, iniciada con el correo y la firma del equipo activado; token sólo en memoria, expiración y revocación |
| Configuración | Versión efectiva con procedencia por nivel; permisos y capacidades separados |
| Apertura | Fondo y moneda validados por servidor; un turno vigente por caja; reintento conserva identidad |
| Catálogo | Búsqueda paginada, resolución de códigos y unidades; stock informativo con origen y fecha |
| Cliente | Consulta de maestro y solicitud de alta/actualización; estados pendiente, aprobado, rechazado o conflicto |
| Cesta | Creación, edición con versión esperada, pausa, reapertura y cancelación confirmada por servidor |
| Presupuesto local | Cesta conservada y cotizable; no admite confirmación en efectivo ni reserva stock |
| Documento previsto | Recibo o factura previstos; se validan identidad y domicilio requeridos sin emitir fiscalmente |
| Cotización | Importes decimales, impuestos, promociones, reglas aplicadas/rechazadas y versiones de configuración/política |
| Descuento manual | Implementado, y contradice [Q-12](/project/questions/#q-12), que excluye el descuento manual: se apaga con su capacidad ([TASK-1465](https://github.com/developer-implementos/pos-platform/issues/1465)). Credenciales de una segunda persona; autorización ligada a cesta, versión, límite y vencimiento |
| Confirmación | Venta, efectivo, movimiento, auditoría, outbox y resultado durable en la misma transacción |
| Recuperación | Consulta por el mismo `commandId`; respuesta perdida y solicitud no recibida siguen caminos explícitos |
| Comprobante | Detalle histórico de productos, cliente, operador, reglas e importes guardados al confirmar |

Cambiar cliente, líneas, documento o reglas invalida la cotización. La versión de configuración que autorizó una operación no se sustituye silenciosamente: una incompatibilidad exige resolver el conflicto. Un cliente solicitado no se convierte automáticamente en maestro aprobado; se consulta el estado y luego se recupera el maestro autorizado.

El recorrido está disponible en la caja cuya activación incluye esas capacidades. En el ambiente local y en las pruebas, la publicación comercial ficticia aporta productos, precios, cupones y clientes sintéticos, con identidades RUT reservadas; un cambio de precio se prueba publicando otra versión, como en producción.

## Revisión de datos y recuperación entre puestos

Estos comportamientos están integrados y técnicamente verificados en [F01-02](https://github.com/developer-implementos/pos-platform/issues/11), [F01-08](https://github.com/developer-implementos/pos-platform/issues/17) y [F01-09](https://github.com/developer-implementos/pos-platform/issues/18). La matriz del producto identifica pruebas, revisión y límites; la aceptación manual permanece separada.

**Recotización.** La interfaz compara dos respuestas del servidor: total anterior y actual, cantidades, unidades, precios, descuentos, impuestos, reglas y versiones. No recalcula dinero. Una nueva cotización exige aceptar o rechazar antes de confirmar, incluso si sólo se renueva su vigencia. Rechazar conserva la cesta; una consulta fallida no convierte el precio anterior en un precio vigente. La aceptación deja de servir si cambia la cesta o vence la cotización.

**Cliente.** La ficha muestra la versión y el instante observado que entrega la API. «Volver a consultar cliente» lee la copia autorizada de sucursal; no dispara una actualización del ERP ni acredita una antigüedad máxima de negocio. Una respuesta anterior no reemplaza la ficha conocida y una búsqueda no cambia silenciosamente el cliente activo. Si cambia su versión, se revalida la cesta con control de versión y se requiere cotizar de nuevo. Un fallo conserva la operación y muestra el motivo; consultar al cliente bloquea temporalmente la edición, cotización y confirmación de esa cesta.

**Cesta pausada en otro puesto.** El operador puede recuperar una cesta propia de la misma sucursal desde una instalación a la que tenga acceso. El servidor verifica estado pausado, vencimiento, dueño, permisos, compatibilidad de la configuración destino y versión esperada. La toma cambia el contexto de edición, conserva el puesto y la configuración de creación, e invalida cotización y descuento autorizado. Dos tomas concurrentes no sobrescriben la cesta: una gana y la otra recibe conflicto. Una venta confirmada o un cobro pendiente no se recuperan como borrador.

**Captura repetida.** Cada confirmación de «Agregar» expresa una cantidad. Repetir el mismo código de barras para el mismo producto y unidad acumula esa cantidad de forma decimal exacta; otro código o presentación conserva su propia línea. Leer un código sin confirmar no agrega productos. El servidor vuelve a validar unidad, cantidad y versión de la cesta.

## Compatibilidad de la configuración de puesto

El incremento de [F01-07](https://github.com/developer-implementos/pos-platform/issues/16) comprueba la configuración efectiva de todas las instalaciones activas de un puesto antes de publicar una cadena de revisiones. La jerarquía es corporación → país → sucursal → puesto, con revisiones inmutables y procedencia por campo. La publicación, el alta o reactivación de una instalación y el cambio de sus capacidades se serializan por puesto; también se comprueba la configuración heredada programada.

La publicación utiliza el puerto administrativo del aprovisionador, con credenciales separadas del runtime. No hay un editor público de configuración ni un nuevo endpoint para modificarla. Las operaciones conservan su versión fijada y una revisión técnica compatible no habilita precios comerciales, pagos o fiscalización. La matriz de verificación incluye las pruebas PostgreSQL de publicaciones incompatibles, instalaciones y concurrencia.

## Perfiles del cliente

El cliente admite dos perfiles:

- `unconfigured`: el paquete no tiene servidor; el cliente muestra que falta su configuración y no permite iniciar sesión.
- `branch`: operación contra `branch-api`, con login propio POS, administración y capacidades efectivas del servidor.

El archivo de despliegue del cliente declara `mode: unconfigured` y, para conectarse, `apiOrigin`: el origen HTTPS exacto de la API, sin credenciales, ruta, query, fragmentos ni comodines. Con ese origen el cliente usa `/api/v1` en modo `branch`. HTTP no se admite, tampoco en loopback. `demo`, `branch-lab` y cualquier modo desconocido se rechazan antes del arranque, sin caer en otro modo ([ADR-25](decisions/single-operational-mode.md#clientes)). Al iniciar, el cliente borra las claves `corporate-pos:demo:v1` y `corporate-pos:auth:v1` que dejaba la demo retirada. CORS de la API y CSP del cliente deben permitir únicamente los orígenes configurados.

La UI conserva el diseño Angular/PrimeNG. Presenta los importes enviados por el servidor; no los recalcula ni actúa como autoridad comercial. F01-04 exige comprobar que el empaquetado conserva el perfil conectado y la política de origen autorizada, además del recorrido con API y PostgreSQL. Pasar Playwright en navegador no demuestra qué configuración contiene el paquete.

El paquete nativo fija un origen HTTPS permitido mediante su configuración de despliegue, sin contraseñas, tokens ni identificadores del puesto. Desde [TASK-412](https://github.com/developer-implementos/pos-platform/issues/412) ([ADR-23](decisions/device-activation.md)) el login es la pantalla inicial y una persona autorizada activa el equipo con una llave propia; el cliente descarta el registro de puesto que importaban las versiones anteriores. CSP y la configuración Tauri se generan para ese origen exacto, sin comodines ni proxy que evite la validación TLS.

La [evidencia Android](../delivery/evidence/f01-android-package.json) registra dos APK reales del corte móvil revisado. La [evidencia Tauri](../delivery/evidence/f01-tauri-package.json) añade dos ejecutables Windows compilados: sin configuración inicial y con una política de origen exacto. Se inspeccionan los recursos y la configuración realmente embebidos en cada binario, y se comprueba el rechazo de una política distinta. Los manifiestos conservan revisión, hashes y límites de cada comprobación; no presentan el corte móvil como una nueva ejecución.

El empaquetado comprobado cubre F01-04 junto con el recorrido integrado. La inspección del ejecutable termina antes de iniciar el WebView: no acredita instalador, firma, instalación, hardware ni funcionamiento nativo sobre equipos reales. Esos alcances pertenecen a F02/F05; disponer de macOS o completar iOS no añade un criterio de cierre a esta ficha F01.

`branch-api` exige siempre TLS explícito, CORS limitado y confianza en el certificado del servidor, también en el ambiente local y en las pruebas, que generan un certificado de loopback propio. Las pruebas de navegador y compilación no acreditan distribución firmada, instalación en terminales, certificados desplegados ni validación de dispositivos.

<span id="ejecutar-las-comprobaciones-del-laboratorio"></span>

## Ambiente local y comprobaciones

Utiliza un checkout de la revisión de POS Platform identificada en la [guía del repositorio](product-repository.md), no una versión distinta de `main` por defecto. Publicar esta guía o un resultado de CI no implica que el código ya se haya integrado en esa rama. Se requiere Node compatible con su `engines`, pnpm 10.28.1 y PostgreSQL 18.6 aislado en loopback. Las URLs administrativas y credenciales se suministran al proceso por un medio local protegido; no se publican ni se copian a ejemplos versionados.

El ambiente local se prepara igual que QA ([ADR-25](decisions/single-operational-mode.md#ambiente-local)). `compose.local.yaml` puede iniciar el PostgreSQL de loopback, con su contraseña definida fuera de Git, y `POS_LOCAL_ADMIN_URL` apunta a su cuenta administradora; la herramienta rechaza cualquier servidor que no esté en loopback.

```sh
pnpm install --frozen-lockfile
pnpm run backend:build
pnpm run local:provision -- --admin-email admin@example.test --admin-name "Administración local"
pnpm run local:api
pnpm run local:client -- --target desktop
```

`local:provision` crea bases y roles separados de migración y de ejecución para sucursal y país, un certificado de loopback y los archivos de entorno en `tmp/local/`, que Git ignora; no sobrescribe un ambiente existente. Después migra, aprovisiona la sucursal con el administrador indicado, importa la publicación comercial ficticia con `import-commercial`, activa la caja con `activate-checkout` y comprueba el esquema. La contraseña inicial se muestra una sola vez: se entra con ese correo, se activa el equipo y se cambia la contraseña, como en QA. `local:country`, `local:migrate`, `local:check` y `local:remove -- --confirm` completan el ciclo. El [README del producto](https://github.com/developer-implementos/pos-platform/blob/b170bf10239a16aa50c9f753f36eaf9f9ba5c9a4/README.md#ambiente-local-operativo) conserva los comandos exactos.

```sh
pnpm run test:e2e:branch
```

El runner recibe `POS_TEST_ADMIN_URL` para un servidor de pruebas aislado. Crea bases y roles sintéticos, construye artefactos y migra con credenciales separadas. Después aprovisiona una sucursal efímera con `provision`, importa la tienda ficticia con `import-commercial`, activa la caja con promociones, descuento manual y solicitud de cliente mediante `activate-checkout`, y crea por la API de administración un cajero y una segunda persona con permiso de autorizar descuentos, cuyo perfil se retira ([TASK-1463](https://github.com/developer-implementos/pos-platform/issues/1463)); cada contexto del navegador activa su propio equipo. Las contraseñas se generan para la ejecución. Inicia API y cliente por HTTPS, ejecuta Playwright y limpia sus recursos. No apunta a una base de sucursal existente.

Las pruebas de navegador recorren la API y PostgreSQL reales: pérdida de respuesta después del commit, interrupción antes de enviar con reintento idéntico, descuento autorizado por una segunda persona y recotización después de publicar otra versión comercial. Verifican además la consulta del comprobante persistido. Las trazas de Playwright están deshabilitadas en esta suite para no capturar bearer o contraseñas.

La [evidencia de CI portable](../delivery/evidence/f01-portable-ci.json) conserva los 25 pasos aprobados del corte de API y clientes, con versiones, exclusiones y equivalencia del árbol probado con su revisión integrada. El cambio nativo posterior tiene evidencia separada; la matriz técnica identifica los componentes sin cambios cuyas pruebas se reutilizan. Ni el squash ni esa reutilización se presentan como una nueva ejecución de los 25 pasos. Android y Tauri conservan manifiestos propios; la evidencia de gobierno de PR se evalúa en F01-05.

Las pruebas y el ambiente local cargan sus datos por las mismas puertas que QA y producción: `provision`, `activate-checkout`, `import-commercial`, la API de administración y la activación de equipos. Los estados que ninguna puerta produce, como el resultado de un proveedor de pago ficticio, se siembran desde fixtures exclusivos de prueba y sólo sobre bases generadas para la corrida; nunca crean identidades ni datos comerciales. El CLI de base ejecuta migraciones y comprobaciones con credenciales separadas del runtime. El README del producto conserva los comandos exactos y la configuración del artefacto; esta guía concentra el recorrido y sus límites.

## Gobierno de cambios

El flujo normal exige una PR vinculada a su issue, revisión ajena, CODEOWNERS, conversaciones resueltas y los checks obligatorios del candidato. La [guía de pruebas](testing.md#política-de-ci-del-producto) distingue los controles de PR en runners propios, los recorridos posteriores a la integración y las compilaciones nativas separadas. Windows e iOS se compilan por despacho manual alojado con costo; una compilación histórica no acredita cada revisión posterior. La política de metadatos ejecuta código de `main`, con token de lectura, sin instalar ni ejecutar código de la rama propuesta.

La comprobación alojada inicial rechazó cuatro entradas inválidas —sin issue, issue inexistente, referencia a otro PR y cierre en una contribución parcial— y aprobó los metadatos corregidos. La consulta de reglas de ese corte confirmó que `PR policy` era obligatorio; conserva evidencia histórica de F01 y no describe la configuración posterior de TASK-161. El [manifiesto de gobierno](../delivery/evidence/f01-governance.json) conserva las revisiones y ejecuciones observadas; la [revisión de F01-05](../delivery/reviews/F01-governance-verification.md) relaciona esa evidencia con sus criterios.

La [guía de contribución](https://github.com/developer-implementos/pos-platform/blob/main/CONTRIBUTING.md) y las [reglas de integración](https://github.com/developer-implementos/pos-platform/blob/main/.github/rulesets/README.md) definen el flujo y la excepción administrativa mediante PR. Esa excepción conserva responsable, motivo y evidencia; no registra aprobación humana, aceptación manual ni checks aprobados que no se hayan ejecutado.

## Resolver un resultado incierto

Antes de enviar una confirmación, el cliente conserva una referencia y la solicitud mínima exacta. Si no puede guardarla, no envía la operación. No conserva tokens, contraseñas ni una copia completa del cliente en ese registro.

| Resultado observado | Acción disponible |
| --- | --- |
| `completed` | Mostrar el resultado y consultar el comprobante persistido |
| `rejected` durable | Mostrar el motivo, liberar el pendiente y revisar la cesta antes de cotizar de nuevo |
| Timeout, desconexión o error temporal | Conservar el ID; consultar el resultado sin generar otra venta |
| `COMMAND_NOT_FOUND` al consultar | Ofrecer reenvío explícito del mismo ID y contenido; no inventar otro comando |
| Permiso o sesión vencida | Recuperar acceso al mismo ámbito antes de resolver la operación |

No se borra un pendiente por un 404 o 403 transitorio. Sólo un resultado terminal durable permite resolverlo. El [ADR-19](decisions/postgresql-unit-of-work.md) explica atomicidad, identidad del comando y commit incierto.

## Límites de F01

`country-api` dispone de base técnica y comprobación PostgreSQL por ámbito; no recibe ventas ni ejecuta consolidación comercial. `branch-sync-worker` no sincroniza y `erp-worker` no procesa trabajos ERP. Su CLI de lectura acotada es independiente de ese circuito; no acredita jobs BullMQ, publicación ni aplicación de maestros. Un evento en outbox no implica entrega al país o al ERP.

Tampoco se ejecutan pagos con tarjeta, emisión fiscal, hardware, cierre de caja completo, devoluciones ni conciliación externa. Sus capacidades se mantienen deshabilitadas hasta las fases correspondientes. El presupuesto y el comprobante no tienen validez fiscal. El enrolamiento y la rotación de identidades de servicio, las integraciones externas y las homologaciones conservan sus criterios de seguridad y operación.

Para cotizar desde fuentes chilenas deben confirmarse moneda, naturaleza neta/bruta del precio, impuestos, unidades, redondeos, contexto de vendedor/sucursal, vigencia y tratamiento de precio ausente. La fuente legacy puede devolver un importe sustituto ante ausencia de precio: un número positivo no acredita un precio cobrable. No se completa el cálculo con ceros, IVA supuesto o datos sintéticos cuando falla una consulta real.

La estructura y el contrato técnico se describen en [monorepo](monorepo.md) y [API](api.md). El [roadmap](roadmap.md) define el alcance de las siguientes fases; el avance exige verificar los criterios completos de cada entregable con evidencia. La aceptación manual del equipo se registra por separado.

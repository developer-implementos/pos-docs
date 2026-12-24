# ADR-19 · PostgreSQL y unidad de trabajo

**Decisión:** PostgreSQL 18.6 y el driver `pg` 8.23.1 para la persistencia de sucursal y país. SQL parametrizado en los adaptadores, una unidad de trabajo explícita y migraciones versionadas con una credencial separada. La implementación de F01 se revisa en laboratorio; esta decisión no acredita una operación productiva ni el cierre de la fase.

## Qué resuelve

Confirmar una venta modifica varias responsabilidades: venta y partidas, cobro en efectivo, movimiento del turno, auditoría, evento pendiente de entrega y resultado del comando. Si cualquiera falla, no deben quedar efectos parciales. Si el cliente pierde la respuesta, necesita consultar la operación original sin generar otra venta.

La sucursal conserva la autoridad transaccional en PostgreSQL. La base de país tiene otro ámbito y otras credenciales; una transacción local no alcanza país, Redis, ERP ni proveedores externos. BullMQ se incorpora en los procesos definidos por el [ADR-18](job-processing.md), con reconstrucción desde registros durables. No participa en el commit local de F01.

## Propiedad y límites del código

| Pieza del producto | Responsabilidad |
| --- | --- |
| `libs/shared/kernel` | Puertos puros `UnitOfWork` y contexto transaccional; sin Nest, `pg` ni SQL |
| `libs/shared/backend/persistence` | Conexión PostgreSQL, unidad de trabajo, migraciones, comprobación de esquema y registro durable de comandos |
| `libs/backend/<context>/infrastructure` | SQL y repositorios del contexto dueño de los datos |
| `libs/backend/<context>/application` | Casos de uso y coordinación mediante puertos públicos |
| `libs/backend/branch-database` y `libs/backend/country-database` | La lista ordenada de las migraciones de cada base y sus sumas SHA-256. No se conectan ni conceden permisos |
| `apps/branch-api` y `apps/country-api` | Composición, comandos que migran su base y privilegios que conceden |
| `libs/shared/backend/testing` | Bases y roles sintéticos aislados para pruebas reales de PostgreSQL |

Los repositorios que intervienen en un caso de uso reciben la misma capacidad transaccional. No abren transacciones anidadas ni conservan conexiones para usarlas después. El callback sólo puede consultar mediante esa capacidad mientras está vigente. Con `pg`, todas las sentencias de una transacción deben usar el mismo cliente adquirido del pool. [Documentación de node-postgres](https://node-postgres.com/features/transactions).

Se usa SQL explícito para hacer revisables locks, versiones, restricciones, permisos y límites de commit. No se incorpora un ORM ni un repositorio genérico que oculte esas reglas. El coste es mantener mapeos y consultas por contexto, validarlos en revisión y probarlos contra PostgreSQL real. Este criterio no autoriza SQL en controladores, dominio o frontend.

## Confirmación e idempotencia

```mermaid
sequenceDiagram
  participant UI as Cliente Angular
  participant API as branch-api
  participant DB as PostgreSQL de sucursal
  UI->>UI: Guardar commandId y solicitud pendiente
  UI->>API: Confirmar efectivo con mismo ID y versión
  API->>DB: BEGIN y reservar identidad del comando
  API->>DB: Validar ámbito, caja, cesta y cotización
  API->>DB: Venta + efectivo + auditoría + outbox + resultado
  API->>DB: COMMIT
  DB-->>API: Confirmado
  API-->>UI: Resultado o respuesta perdida
  UI->>API: GET /commands/{commandId}
  API->>DB: Leer resultado durable del mismo ámbito
  DB-->>API: Resultado terminal conservado
  API-->>UI: completed o rejected
```

La clave de exclusión es `(branch_id, command_id)`. Antes de reproducir un resultado se comprueban actor, caja, instalación, tipo de comando y hash del contenido normalizado. Reutilizar el ID con otro contenido se rechaza. La normalización contempla UUID y decimales, conservando el orden significativo de las líneas.

| Situación | Resultado durable y acción del cliente |
| --- | --- |
| Operación aceptada | Efectos y recibo `completed` se confirman juntos |
| Rechazo conocido de negocio | Se revierten los efectos hasta un savepoint y se confirma únicamente el recibo `rejected`; ese ID no podrá ejecutarse después |
| Fallo técnico antes del commit | Se revierte la transacción; no se inventa un resultado comercial |
| Respuesta de commit perdida | Se informa resultado incierto; no se vuelve a ejecutar automáticamente el callback |
| Consulta de comando devuelve 404 | No demuestra que jamás se envió; el usuario puede reenviar explícitamente el mismo ID y contenido conservados |
| Dos solicitudes con el mismo ID | Se serializan; obtienen el mismo resultado terminal o un conflicto de identidad/contenido |

Los recibos terminales son inmutables. Una restricción diferida impide confirmar un recibo pendiente. F01 no elimina estos registros: su archivo y retención se deben acordar sin abrir una ventana que permita ejecutar de nuevo una operación antigua. Un recibo de comando no equivale a documento fiscal, envío ERP ni log diagnóstico.

## Importes, conexión y plazos

Los importes usan `numeric` en PostgreSQL y cadenas decimales en los contratos HTTP. La cotización aplica la política de moneda, conversión y redondeo del backend. El precio unitario admite precisión adicional para conversiones; los totales usan la escala de liquidación. No se convierte globalmente `numeric` a `number`. [Tipos numéricos de PostgreSQL](https://www.postgresql.org/docs/18/datatype-numeric.html).

La configuración valida el ámbito de la base, TLS y límites de pool, consulta, espera de locks y duración total. TLS verificable es el modo predeterminado; `disable-local` sólo admite el PostgreSQL de laboratorio en loopback. Al vencer el plazo total se invalida la capacidad y se destruye la conexión para impedir una escritura tardía. Un error SQLSTATE que confirma el rechazo del commit se distingue de una pérdida de transporte cuyo resultado se desconoce.

## Migraciones y privilegios

El despliegue ejecuta migraciones con otra credencial. El runtime no crea tablas, no es dueño de la base y sólo recibe los privilegios explícitos requeridos por cada contexto, incluso por columna cuando corresponde. No se conceden permisos sobre tablas futuras. Los privilegios de PostgreSQL permiten delimitar las operaciones y columnas autorizadas. [Modelo de privilegios](https://www.postgresql.org/docs/18/ddl-priv.html).

La base de la sucursal usa una extensión, `pg_trgm`, para buscar clientes por una parte del nombre o del documento sin recorrer el directorio ([TASK-1528](https://github.com/developer-implementos/pos-platform/issues/1528)). La crea una migración con la cuenta propietaria, a la que le basta `CREATE` sobre la base. La traen la imagen oficial de PostgreSQL y el instalador de Windows; falta confirmar que el servidor de producción la admite. El rol de ejecución no lee la tabla de clientes: busca mediante vistas del propietario con barrera de seguridad, que no muestran clientes en preparación ni retirados. [pg_trgm](https://www.postgresql.org/docs/18/pgtrgm.html).

El migrador comprueba orden y SHA-256, adquiere un lock y aplica DDL e historial dentro de una transacción. Una migración publicada no se modifica. No hay auto-sync ni rollback destructivo automático. Si se pierde la conexión, se consulta el historial usando el mismo artefacto antes de decidir el siguiente paso.

Antes de detener la versión vigente, la nueva pregunta a la base instalada si puede partir de ella, con `database.js check-upgrade` ([TASK-1616](https://github.com/developer-implementos/pos-platform/issues/1616)). Comprueba que lo aplicado sea el comienzo exacto de su propia lista de migraciones, que el ámbito sea el suyo y que no quede una restauración sin verificar. Usa el rol de ejecución en una transacción de solo lectura y no espera al migrador, que conserva la última palabra con la cuenta propietaria.

`platform.database_realm` fija el ámbito de cada base. Readiness compara el ámbito y el conjunto exacto de migraciones/checksums esperado por el artefacto. Una versión desconocida deja la instancia no disponible; no se presume compatibilidad. La base de país tiene su propia sonda y no obtiene por ello recepción de ventas o integración ERP.

Los workers no tienen sonda. `branch-sync-worker` y `erp-worker` hacen esa misma comprobación una vez, al arrancar y antes de empezar a trabajar, con la sucursal o el país de su propia configuración ([TASK-1525](https://github.com/developer-implementos/pos-platform/issues/1525)). Si la base es otra o de otra versión, registran `application.start.failed` con un código fijo y terminan con 1, sin cambiarla. `erp-worker` sólo la necesita si tiene alguna tarea encendida.

La regla del rol es la misma en las API y en los workers: un login restringido que no sea dueño de la base. No reconoce a qué proceso pertenece ese login.

## Evidencia necesaria

La aceptación exige comprobar con PostgreSQL real: duplicados concurrentes, rollback de todos los efectos, rechazo terminal durable, recibos inmutables, pérdida del acuse de commit, recuperación por ID, conexión cortada, migradores concurrentes, roles runtime sin DDL y grants por columna. El proxy de pruebas descarta la respuesta de un commit efectuado por PostgreSQL; no simula que la venta se guardó.

Los resultados pertenecen a los checks y PR del producto. La [guía F01](../phase-1-laboratory.md) describe el recorrido de laboratorio y su alcance. El [roadmap](../roadmap.md) conserva los criterios para aceptar el entregable; publicar este ADR no cambia su avance.

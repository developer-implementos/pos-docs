# Identidad y confianza entre fronteras

**Estado: propuesta de implementación — ADR-16.** Precisa autenticación, autorización y continuidad para las siete aplicaciones. F01 utiliza usuarios, roles y asignaciones propios del POS para Chile, sin identidades sintéticas: el [ADR-25](../decisions/single-operational-mode.md) retiró el laboratorio. El [ADR-23](../decisions/device-activation.md) concreta el alta y la prueba de posesión de las instalaciones cliente, integrado en `main` con [TASK-412](https://github.com/developer-implementos/pos-platform/issues/412). El [ADR-24](../decisions/email-sign-in.md), integrado en `main` con [TASK-416](https://github.com/developer-implementos/pos-platform/issues/416), fija el correo como identificador de ingreso del operador, distingue cuentas `local` y `erp` y agrega códigos de activación de un solo uso. La federación, la PKI, la vinculación de tokens y las identidades de workloads descritas aquí siguen siendo propuestas; no se ha seleccionado ni integrado un proveedor corporativo. F03/F05 deben comprobar sus fronteras y ciclo de vida antes de una habilitación productiva.

## Identidades distintas

| Identidad | Qué representa | Quién comprueba su autoridad |
| --- | --- | --- |
| Operador | Persona autorizada para operaciones y ámbitos concretos | `branch-api` verifica sesión, permisos, país/entidad/sucursal/caja y límites del comando |
| Puesto | Instalación de `pos-desktop`, `pos-mobile` o `pos-web`, identificada por `deviceId` y época de instalación; su equipo activado, por la credencial y su época ([ADR-23](../decisions/device-activation.md)) | Registro de dispositivos y backend de sucursal; posesión de una clave no concede permisos del operador |
| Sucursal | Instalación y escritor autorizado del backend local, con época de recuperación | Registro de instalaciones en país; restaurar una copia no crea otro escritor autorizado |
| Workload | Instancia/capacidad de `branch-sync-worker`, `erp-worker`, `device-agent` y de las APIs | API receptora valida audiencia, identidad, ámbito y capacidades; un worker no usa la sesión personal de un administrador |

En F01, `branch-api` administra las identidades propias del POS y verifica las asignaciones persistidas de operador a puesto e instalación. Recuperar una cesta propia pausada en otro puesto requiere una asignación válida en el destino y conserva la misma sucursal; conocer sus identificadores no concede acceso. El [recorrido F01](../phase-1-laboratory.md) distingue ese control de una identidad criptográfica de dispositivo.

En la arquitectura propuesta, `country-api` mantendrá el registro POS de instalaciones, workloads, ámbitos y revocaciones. Si se incorpora un proveedor corporativo, autenticará personas; `branch-api` seguirá decidiendo la autorización del comando mediante políticas y asignaciones del producto. La operación de PKI y esa integración deben asignarse a plataforma/seguridad. No se añade una aplicación `identity-api` ni se atribuye ese servicio al legacy.

## Autenticación por frontera

| Frontera | Contrato propuesto | Denegación obligatoria |
| --- | --- | --- |
| Operador → cliente nativo → `branch-api` | Inicio de sesión OIDC/OAuth con Authorization Code + PKCE en agente de usuario externo; token de acceso para la API POS. El puesto aporta una prueba de posesión de su clave registrada, ligada al token mediante DPoP cuando se homologue ese perfil | Firma/emisor/audiencia/expiración inválidos, puesto no inscrito o ámbito incompatible. Un ID token no sustituye el token de acceso de API |
| `branch-sync-worker` → `country-api` | OAuth de workload con mTLS y token ligado al certificado; permisos de entrega y descarga limitados a su instalación y entidades | Certificado/token no relacionados, audiencia distinta o lote que declara otra sucursal |
| `erp-worker` → `country-api` | Identidad de workload y mTLS; capacidades separadas `erp.execute`, `masters.prepare` y entrega de sus resultados autorizados | Reclamar un trabajo de otra entidad/origen/capacidad o finalizar con un claim antiguo |
| `erp-worker` → origen/ERP | Credencial de servicio propia del destino, mínimo privilegio y almacenamiento seguro | No reutilizar el token de país como credencial del ERP ni suponer que el proveedor admite OAuth/mTLS |
| `device-agent` → `branch-api` | HTTPS LAN con identidad de instalación y mTLS; el agente solicita trabajo y reporta evidencia, limitado a sucursal/dispositivos/capacidades inscritos. El backend autoriza al operador y persiste el trabajo; el agente valida contrato, integridad, vigencia y asignación antes del efecto | Certificado/época no registrados, destino ajeno, comando vencido o mismo ID con contenido distinto. El cliente no es un relé obligatorio; IP y recepción no demuestran identidad ni efecto físico |

Estos perfiles deben validarse con bibliotecas y componentes mantenidos; no se diseña un algoritmo criptográfico propio. OAuth y OIDC no conceden autorización de negocio por sí solos. El receptor comprueba el permiso sobre la operación y su objeto: una venta o un resultado no se autoriza sólo porque el token contenga un rol.

La clave del puesto se genera y protege en el almacén nativo; nunca se incluye un secreto compartido en el bundle Angular. El paso implementado en TASK-412 ([ADR-23](../decisions/device-activation.md)) usa una llave ECDSA P-256 no extraíble de WebCrypto, guardada en IndexedDB en los tres clientes, y prueba su posesión al iniciar sesión firmando un desafío de un solo uso; la sesión resultante queda ligada en el servidor a esa credencial. El almacén nativo y la prueba en cada petición siguen siendo el perfil propuesto. El perfil DPoP debe validarse en Tauri y Capacitor, incluido ciclo de vida y reloj; si no es interoperable con los componentes elegidos, requiere una decisión de seguridad equivalente antes de habilitar ese cliente. No se degrada silenciosamente a un token reutilizable en cualquier equipo.

## Datos del contrato y comprobaciones

Un contexto autorizado conserva `subjectId`, `actorType`, `deviceId` cuando aplica, `installationEpoch`, `countryId`, `legalEntityIds`, `branchIds`, `audience`, `capabilities`, `policyVersion`, `issuedAt`, `expiresAt`, `keyId` y vinculación a la clave/certificado. Son atributos del contrato propuesto: los nombres finales y su mapeo a claims estándar se fijan al homologar el emisor. No se confía en esos campos si llegan sólo en el cuerpo de una petición.

La API coteja identidad autenticada y ámbito del mensaje; deriva su propietario a partir del contexto autorizado. `eventId`, `commandId` y `publicationId` identifican trabajo, no autenticación. `correlationId` sirve para diagnóstico, no para conceder acceso. Las operaciones rechazadas registran motivo técnico sin volcar tokens, claves, contraseñas o datos personales completos.

Si TLS termina en un proxy, sólo se aceptan atributos certificados desde ese proxy autenticado y configurado; se eliminan cabeceras de identidad aportadas por clientes. El canal proxy→API y su lista de confianza forman parte de la homologación. La aplicación no convierte cualquier cabecera `X-Client-Cert` en identidad válida.

## Alta, rotación, revocación y recuperación

| Etapa | Cambio durable | Qué se comprueba |
| --- | --- | --- |
| Alta | Administrador autorizado registra equipo/instalación, genera un desafío de uso único y aprueba el ámbito; se prueba posesión de la clave antes de activar | Caducidad y consumo único del desafío, inventario y auditoría. Requiere conexión y no permite autoasignar una sucursal. Para las instalaciones cliente, integrado en el [ADR-23](../decisions/device-activation.md): token de activación de un uso, instalación ya aprovisionada del mismo canal y época nueva en cada activación. En revisión en el [ADR-24](../decisions/email-sign-in.md): código de activación de un solo uso y diez minutos generado por quien tiene `installation.activate`, con solo su HMAC en la base, cinco intentos y auditoría de emisión y canje |
| Rotación | Se registra la nueva clave/certificado, se prueba posesión y se publica la transición; el solapamiento y sus fechas son acotados | La clave anterior deja de autorizar al terminar su ventana. Rotar no altera IDs de negocio ni reclamos pendientes |
| Revocación | Se marca identidad/clave/política revocada, se incrementa su versión y se distribuye a receptores | Online se deniegan nuevos comandos y claims según el estado vigente; el TTL no reemplaza la revocación conocida |
| Cambio de equipo o restore | Se crea una época nueva y se excluye al escritor anterior antes de admitir negocio | Una copia de disco no puede clonar indefinidamente la autoridad. Se recuperan pendientes sin duplicar efectos ni renovar permisos por restaurar datos viejos |
| Baja | Se bloquea admisión, se concilian pendientes y se retiran credenciales | La revocación no borra auditoría, ventas o resultados ya producidos; la recuperación usa una identidad de servicio autorizada para esa tarea |

### Credencial de cada sucursal ante el país

Implementado en TASK-1511. Es un paso hacia la identidad de workload propuesta arriba, no su reemplazo: sigue siendo un secreto por sucursal, sin mTLS ni token ligado a un certificado. El país guarda en su base sólo el SHA-256 de cada secreto y lo consulta en cada solicitud.

- **Rotar** emite otra credencial; la anterior vale durante un solapamiento de 0 a 168 horas. Las entregas no se cortan.
- **Revocar** rige desde la solicitud siguiente, sin reiniciar el país. Una credencial que dejó de valer nunca vuelve a valer.
- **Abrir una época** deja entregar a una sola copia de una sucursal restaurada en otro equipo.
- **Rechazos.** Toda credencial que no vale recibe el mismo 401, sin decir por qué. Si la base no responde, la respuesta es 503 y la sucursal reintenta.
- **Después de restaurar la base del país** puede volver a valer una credencial que se revocó después del respaldo: la guía de operación dice qué repetir antes de arrancar la API.

Lo administra quien tiene la cuenta propietaria, con `database.js`. Se activa con `COUNTRY_API_DELIVERY_AUTH=registry`; QA sigue con la lista.

Los tiempos de token, rotación, propagación y tolerancia offline requieren aprobación de seguridad y operaciones por alcance; este contrato no inventa valores. Las pruebas registran el límite acordado y rechazan credenciales fuera de él. Certificados fiscales y credenciales de pago tienen ciclos de vida propios; no se distribuyen como una credencial genérica de puesto.

## Operación durante una caída de WAN

El perfil inicial mantiene `branch-api`, LAN y PostgreSQL de sucursal disponibles. Antes del aislamiento, la sucursal recibe una **autorización de continuidad firmada**, vinculada a operador, puesto, instalación, política, capacidades, importes y vencimiento. No es un token central de duración ilimitada ni una contraseña corporativa almacenada para imitar al proveedor.

La capacidad de administración/autorización de `country-api` emite ese grant sólo después de verificar la identidad del operador y las asignaciones aprobadas del POS; conserva su ID, política y auditoría. La firma se realiza con claves de servicio bajo custodia de plataforma/seguridad, cuyo mecanismo debe seleccionarse y operarse. `branch-api` recibe de forma autenticada el conjunto de claves públicas y sus ventanas de confianza; una clave desconocida, retirada o fuera de vigencia no habilita emisión local ni descarga desde una URL suministrada por el token.

El desbloqueo local prueba presencia mediante un mecanismo nativo homologado y protegido contra intentos repetidos. La API local verifica firma, vinculación, reloj confiable, vigencia y revocaciones conocidas, y aplica las restricciones aprobadas. No se admiten alta de usuarios/equipos, elevación de permisos, publicación global de campañas ni otras capacidades no concedidas durante el aislamiento. La política puede bloquear operaciones sensibles aunque exista una autorización vigente.

Una revocación central posterior al corte no puede conocerse inmediatamente en la sucursal aislada. Esa ventana residual debe aceptarse expresamente y limitarse por vigencia y capacidades. Si no hay autorización previa válida, el reloj no es verificable, se detecta retroceso o se pierde LAN/escritor, se bloquean nuevos comandos dependientes de esa autoridad. No se amplía la vigencia para evitar el bloqueo.

Al reconectar se actualizan políticas, revocaciones y hora antes de renovar admisión. Las operaciones aceptadas bajo la autorización válida conservan evidencia del grant, política, operador e instalación y se concilian; no se borran ni se declaran automáticamente inválidas por una revocación posterior. El transporte de pendientes usa la identidad del workload, sin necesitar que el operador mantenga una sesión abierta. Si esa identidad también fue revocada, se utiliza el procedimiento supervisado de recuperación con identidad nueva y preservación de los IDs.

## Pruebas y evidencia

| ID | Escenario | Resultado que debe conservarse |
| --- | --- | --- |
| IDN-01 | Operador válido desde otro puesto, entidad o sucursal | Rechazo del comando y ningún efecto; [F01-V03](/guide/roadmap/phase-01/#f01-v03) |
| IDN-02 | Reutilizar un token sin su clave/certificado o enviar cabeceras de certificado desde un cliente | Rechazo antes del caso de uso; traza sin secretos |
| IDN-03 | Rotación con peticiones en curso y posterior uso de la clave retirada | Intentos existentes recuperables; nuevos accesos con la clave retirada rechazados |
| IDN-04 | Revocación durante aislamiento, vencimiento, retroceso de reloj y reconexión | Límites acordados aplicados y nueva admisión sólo tras renovar la autoridad; [F05-V08](/guide/roadmap/phase-05/#f05-v08) |
| IDN-05 | Dos equipos restaurados con la misma identidad de sucursal | Sólo el escritor con época vigente admite negocio; el otro conserva evidencia para recuperación |
| IDN-06 | Worker de maestros intenta reclamar o finalizar trabajo financiero | Denegación por capacidad/ámbito, incluso si la conexión mTLS es válida; [F03-V08](/guide/roadmap/phase-03/#f03-v08) |

Los resultados de estas pruebas de federación y confianza siguen pendientes. La identidad propia POS de [F01-01](/guide/roadmap/phase-01/#work-f01-01) no acreditan federación corporativa. [F03-01](/guide/roadmap/phase-03/#work-f03-01), [F03-03](/guide/roadmap/phase-03/#work-f03-03) y [F05-03](/guide/roadmap/phase-05/#work-f05-03) deben incorporar estas fronteras; el móvil requiere además sus pruebas nativas en F06.

## Referencias del perfil propuesto

El perfil de OAuth sigue las recomendaciones de seguridad de [RFC 9700](https://www.rfc-editor.org/rfc/rfc9700). La vinculación de tokens a certificados se define en [RFC 8705](https://www.rfc-editor.org/rfc/rfc8705) y DPoP en [RFC 9449](https://www.rfc-editor.org/rfc/rfc9449). Estos estándares sustentan mecanismos; no demuestran compatibilidad del proveedor corporativo ni resuelven la política offline del POS. La selección, interoperabilidad y operación se deben homologar.

## Agente de periféricos

El [ADR-17](../decisions/device-agent.md) aplica este contrato al host .NET y sus adaptadores. En F02/F05 el agente y los destinos están asignados a un puesto; se rechazan solicitudes de otra caja. F06 añade permisos explícitos para dispositivos de red compartidos y móvil, siempre dentro de empresa/sucursal y capacidades aprobadas. La credencial de agente se protege fuera de Angular; el diario SQLite conserva evidencia técnica y acceso restringido. Alta/rotación/revocación y cambio de dueño físico deben probarse con trabajos pendientes. Un lease vencido no excluye por sí mismo al proceso que aún controla el dispositivo. La caída de WAN no elimina verificación local de credenciales, política y vigencia; la pérdida de LAN bloquea nuevas solicitudes dependientes de sucursal.

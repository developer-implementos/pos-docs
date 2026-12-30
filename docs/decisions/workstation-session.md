# ADR-30 · Sesión del puesto, reautenticación y marco común de los clientes

**Estado:** diseño de [TASK-461](https://github.com/developer-implementos/pos-platform/issues/461) del 20-11-2026, base común de las tareas P0 y P1 de la [auditoría de pantallas y recorridos](https://github.com/developer-implementos/pos-platform/issues/451). El responsable del producto las pidió así: «queremos una solucion enterprise-grade, sin parches y como lo harian las bigtechs». La implementación llega en cinco tareas, todas sin integrar en `main`:

- [TASK-462](https://github.com/developer-implementos/pos-platform/issues/462): bloqueo del puesto por inactividad y cambio de usuario.
- [TASK-463](https://github.com/developer-implementos/pos-platform/issues/463): aviso y vuelta a la venta al llegar al tope de la sesión.
- [TASK-464](https://github.com/developer-implementos/pos-platform/issues/464): reautenticación para acciones sensibles.
- [TASK-465](https://github.com/developer-implementos/pos-platform/issues/465): bloqueo por intentos fallidos y desbloqueo por un administrador.
- [TASK-466](https://github.com/developer-implementos/pos-platform/issues/466): encabezado, «Mi cuenta», ayuda y «Acerca de este equipo».

Después, [TASK-705](https://github.com/developer-implementos/pos-platform/issues/705) agrega el [perfil del equipo](#perfil-del-equipo), para que la bienvenida muestre los nombres vigentes sin iniciar sesión, y [TASK-965](https://github.com/developer-implementos/pos-platform/issues/965), el [menú lateral](#menú-lateral) de la sucursal con su botón «Menú». [TASK-1576](https://github.com/developer-implementos/pos-platform/issues/1576) ubica ese marco donde lo tiene la caja actual (ADR-36, propuesta pendiente de aceptación en [developer-implementos/pos-docs#239](https://github.com/developer-implementos/pos-docs/pull/239)): el menú por módulos, la barra superior, el menú de usuario y los nombres de las pantallas. Está implementada en [developer-implementos/pos-platform#1621](https://github.com/developer-implementos/pos-platform/pull/1621), sin integrar en `main`.

Los valores de la política son los **provisionales de QA** que el responsable adoptó el 20-11-2026 a partir de la recomendación de [Q-58](/project/questions/#q-58), hasta que seguridad la decida. Este ADR no acredita la implementación, el despliegue en QA, la homologación ni la aceptación.

**Decisión:**

- La sesión de una persona en un puesto tiene dos plazos. Vence tras 15 min sin actividad y nunca dura más de 8 h desde el último ingreso con contraseña. Los fija una política de acceso versionada, no el código, y `branch-api` los impone.
- La actividad de la persona renueva la sesión con la prueba de posesión del equipo de [ADR-23](device-activation.md), y cada renovación rota el token.
- Antes de cada vencimiento, el cliente avisa con al menos 20 s. Al vencer, o cuando la persona lo pide, una capa opaca bloquea el puesto sin descartar nada.
- Desbloquear es volver a ingresar con contraseña y llave del equipo. Solo la misma persona sigue donde estaba; «Cambiar de usuario» descarta todo.
- Las acciones administrativas sensibles exigen reingresar la contraseña. Esa prueba vale 5 min, para esa sesión y esa acción.
- 5 fallos en 15 min bloquean por 30 min el ingreso con un correo, con un mensaje que no revela si la cuenta existe. Un administrador puede desbloquearlo tras verificar a la persona.
- El encabezado muestra siempre quién opera, con qué rol, en qué sucursal, caja y turno, y en qué ambiente. «Mi cuenta» reúne los datos, la contraseña y las sesiones propias.

## Qué resuelve

La auditoría encontró que el hueco del POS no estaba en las pantallas de negocio, sino en el marco común de los clientes:

- La sesión era absoluta, de una hora, sin vencimiento por inactividad, sin aviso y sin renovación.
- Al vencer, el cliente volvía al login y descartaba lo que tenía en memoria: el cajero entraba a la pantalla de inicio de su rol y buscaba su cesta.
- En un puesto compartido, una sesión de administración desatendida permitía crear usuarios, roles o códigos de activación sin ninguna prueba reciente.
- El bloqueo por intentos duraba 5 min, no se explicaba y nadie podía levantarlo.
- El encabezado no decía quién operaba, dónde ni en qué ambiente, y no había cuenta propia, ayuda ni versión visible.

Implementar cada hallazgo por separado habría dejado cinco temporizadores, cinco diálogos y cinco maneras de pedir la contraseña. Este ADR define un solo modelo.

## Estados del puesto

| Estado | Qué ve la persona | Qué impone `branch-api` | Dueño |
| --- | --- | --- | --- |
| Activo | La operación normal. Su actividad renueva la sesión. | Acepta la sesión hasta su vencimiento por inactividad y su tope. | Este ADR |
| Por vencer | Un `alertdialog` con cuenta regresiva, al menos 20 s antes de vencer por inactividad o por el tope. | Nada distinto: la sesión sigue vigente. | Este ADR |
| Bloqueado | Una capa opaca con su nombre y el motivo, que pide su contraseña y ofrece «Cambiar de usuario». La pantalla de abajo queda inerte, con sus diálogos abiertos. | Rechaza una sesión vencida con 401 `SESSION_EXPIRED`. | Este ADR |
| Sin conexión | Un aviso global y el aviso del encabezado ([TASK-959](https://github.com/developer-implementos/pos-platform/issues/959)). Los comandos fallan al instante como no enviados, con su motivo; las lecturas siguen. | — | [TASK-457](https://github.com/developer-implementos/pos-platform/issues/457) |
| Versión nueva | Un aviso que no bloquea; la recarga espera a que no haya una operación en curso. | — | [TASK-458](https://github.com/developer-implementos/pos-platform/issues/458) |
| Error | Un aviso con código de referencia, «Reintentar» y «Volver al inicio». | — | [TASK-458](https://github.com/developer-implementos/pos-platform/issues/458) |

Cómo se combinan:

- **Bloqueo y conexión.** Sin conexión, la renovación falla. Si llega el vencimiento sin una renovación confirmada, el cliente bloquea igual, con su propio reloj. Desbloquear necesita la sucursal: la capa dice que no está disponible y permite reintentar.
- **Bloqueo, versión nueva y errores.** La capa cubre los avisos. El token vive solo en memoria y una recarga termina la sesión, así que el cliente nunca recarga con el puesto bloqueado.
- **Cobro en curso.** Un cobro que espera al terminal cuenta como actividad: no aparece el aviso ni la capa, y se aplican al terminar.

## Política de acceso

### Parámetros

| Parámetro | Valor provisional | Rango aceptado | Fuente |
| --- | --- | --- | --- |
| `idleTimeoutSeconds` | 900 (15 min) | 60 a 3 600 | Q-58; PCI DSS 4.0.1, 8.2.8 |
| `expiryWarningSeconds` | 120 desde la revisión 2; 60 en la revisión 1 | 20 a 300, menor que los otros dos plazos | WCAG 2.2, 2.2.1 (al menos 20 s); [patrón de HMRC](https://design.tax.service.gov.uk/hmrc-design-patterns/service-timeout/), que avisa 2 min antes de 15 min de inactividad |
| `maxSessionSeconds` | 28 800 (8 h) | 300 a 28 800 | Q-58; OWASP sugiere de 4 a 8 h |
| `lockoutThreshold` | 5 | 3 a 10 | Q-58; PCI DSS 4.0.1, 8.3.4 (no más de 10) |
| `lockoutWindowSeconds` | 900 (15 min) | 60 a 86 400 | Q-58 |
| `lockoutDurationSeconds` | 1 800 (30 min) | 60 a 86 400 | Q-58; PCI DSS 4.0.1, 8.3.4 (al menos 30 min o hasta verificar la identidad) |
| `reauthenticationWindowSeconds` | 300 (5 min) | 60 a 900 | Este ADR; OWASP ASVS 4.0.3, V3.7.1 |

Las notas de aplicabilidad de PCI DSS 8.2.8 y 8.3.4 excluyen la cuenta de cajero de un terminal que accede a un solo número de tarjeta por transacción, y el POS solo guarda los últimos cuatro dígitos. Para el cajero, el fundamento son las reglas `CAJ-052`, `CAJ-071` y `CAJ-072` del producto y OWASP ASVS. El alcance PCI lo fija [F05-08](https://github.com/developer-implementos/pos-platform/issues/67).

### Revisiones versionadas

- La política vive en `administration.access_policy_revision`, en revisiones inmutables. Cada una guarda los valores, desde cuándo rige, quién la decidió (un rol, nunca una persona) y su fuente. Rige la más reciente cuya vigencia ya empezó.
- Es corporativa: Q-58 la propone igual en todos los países. Hay una sola por base de sucursal, con el mismo contenido en todas. No depende de la caja, porque el bloqueo por intentos se decide antes de saber desde qué equipo se entra. Un ajuste por caja ([F01-07](https://github.com/developer-implementos/pos-platform/issues/16)) queda para cuando operaciones lo pida.
- La migración publica la revisión 1 con los valores provisionales. La decidió el responsable del producto y su fuente es «Q-58, valor provisional de QA del 20-11-2026, pendiente de seguridad».
- Las revisiones siguientes las publica el dueño del servidor con `database.js publish-access-policy --file <documento>`, la misma puerta propietaria de `activate-checkout`. El documento se valida contra los rangos de la tabla, y repetirlo no publica nada nuevo.
- Cada sesión guarda la revisión que la rige al emitirse. Una revisión nueva aplica a las sesiones siguientes y no cambia las abiertas.
- `BRANCH_API_SESSION_TTL_MS` se retira. Si un servidor la conserva, `branch-api` no arranca y el mensaje nombra este ADR: así nadie cree que todavía tiene efecto.
- Cuando seguridad decida Q-58, se publica la revisión que corresponda, sin cambiar código.

## Contrato con branch-api

### Tope, inactividad y renovación

Al ingresar (`operationalLoginV2`), la sesión recibe dos plazos:

- `expiresAt`, el tope: el ingreso más `maxSessionSeconds`;
- `idleExpiresAt`: el ingreso más `idleTimeoutSeconds`, sin pasar el tope.

La respuesta del login y `GET /auth/session` agregan `sessionId`, `issuedAt`, `idleExpiresAt` y la política que rige la sesión (`accessPolicy`: su versión, la inactividad y el aviso).

`POST /auth/session/renewal` (`renewSessionV1`) renueva la sesión. Recibe el token vigente y una prueba de posesión del equipo: la firma, con la llave no extraíble del equipo, de un desafío de un solo uso de `POST /auth/challenges`, con su propio dominio de firma (`pos-session-renewal-v1`). En una transacción, el servidor:

1. comprueba que la sesión siga vigente y que firme la misma credencial con la que se ingresó;
2. rota el token, y el anterior deja de valer;
3. mueve `idleExpiresAt` a ahora más la inactividad, sin pasar el tope.

Una sesión vencida por inactividad no se renueva: hay que volver a ingresar.

Reglas del cliente:

- **Solo la actividad de la persona renueva:** teclado, puntero o toque, o un cobro en curso. Una consulta de fondo no renueva.
- **Cuándo:** después de la mitad de la ventana de inactividad desde la última renovación, si hubo actividad.
- **Sin carreras:** antes de renovar, el cliente espera que terminen las solicitudes en curso, y retiene las nuevas hasta tener el token rotado.
- **Reloj:** el cliente cuenta sus plazos desde que envió la renovación, con su reloj monotónico. Así nunca cree tener más tiempo que el servidor.

Respuestas:

- Con la sesión vencida, por inactividad o por el tope, cualquier operación responde 401 `SESSION_EXPIRED`.
- Con un token revocado o desconocido, sigue respondiendo 401 `UNAUTHORIZED`.
- El cliente bloquea el puesto en ambos casos.
- `logoutV1` acepta además una sesión vencida que no esté revocada, para que «Cambiar de usuario» la cierre igual.

### Bloqueo del puesto y desbloqueo

El cliente bloquea el puesto:

- por inactividad, al llegar a `idleExpiresAt` según su reloj;
- al llegar al tope;
- a pedido, con «Bloquear pantalla»;
- cuando el servidor responde 401 a cualquier operación.

La capa es opaca y queda sobre todo lo demás, también sobre los diálogos y avisos de la biblioteca de componentes, que viven en `body`. Lo que queda debajo se marca `inert`: no lo alcanzan el teclado ni los lectores de pantalla. La capa muestra el nombre de la persona y el motivo, pide su contraseña y ofrece «Desbloquear» y «Cambiar de usuario».

Desbloquear es un ingreso completo, con el mismo login y el mismo bloqueo por intentos: el correo de la sesión, que el cliente conserva en memoria, la contraseña y la prueba de posesión.

- Crea una sesión nueva con su propio tope de 8 h: el tope se cuenta desde la última vez que la persona probó su contraseña.
- Si la sesión nueva es de la misma persona (`subjectId`), el cliente retira la capa y todo sigue igual: ruta, cesta, turno y diálogos. Después cierra la sesión anterior.
- Si fuera otra persona, cierra la sesión nueva y descarta todo.

«Cambiar de usuario» cierra la sesión y destruye el shell con sus stores: la persona siguiente no ve nada de la anterior.

### Aviso y vuelta al lugar

- **Por inactividad,** el `alertdialog` aparece `expiryWarningSeconds` antes y cuenta hacia atrás. «Seguir trabajando», o Escape, renueva. Muestra la cuenta en minutos y segundos con su progreso, y el título de la ventana también la muestra mientras está abierto. Un lector de pantalla oye el plazo al abrirse y después a los 60, 30 y 10 s.
- **Por el tope,** el mismo aviso no puede extender la sesión. Ofrece «Confirmar mi contraseña ahora», que abre la capa de desbloqueo antes de tiempo, o seguir y confirmarla al vencer.
- WCAG 2.2.1 pide poder extender un límite de tiempo con una acción simple. Un tope de seguridad no se extiende sin reautenticarse; a cambio, tras reautenticarse se sigue sin perder datos, como pide 2.2.5 (AAA, de referencia).
- **La vuelta al lugar no navega.** El shell no se destruye mientras la persona sea la misma, así que no hay una URL de retorno que validar y la aplicación no sigue ninguna que reciba.
- **Una recarga termina la sesión,** porque el token vive solo en memoria: la persona vuelve al login y a la pantalla de inicio de su rol. Las cestas siguen guardadas en la sucursal.

### Reautenticación para acciones sensibles

El producto publica el catálogo `REAUTHENTICATION_REQUIRED_OPERATIONS` en los contratos de administración:

| Operación | Acción |
| --- | --- |
| `createOperatorV1` y `updateOperatorV1` | Crear un usuario y cambiar su correo, nombre o habilitación |
| `resetOperatorPasswordV1` | Cambiar la contraseña de otra persona |
| `revokeOperatorSessionsV1` | Cerrar las sesiones de otra persona |
| `createRoleV1` y `updateRoleV1` | Crear un rol y cambiar sus permisos |
| `createAssignmentV1` y `updateAssignmentV1` | Asignar o revocar un rol en una caja |
| `createInstallationActivationCodeV1` | Generar un código de activación |
| `deactivateInstallationV1` | Desactivar el equipo de una caja |
| `unlockOperatorSignInV1` | Desbloquear el ingreso de una persona |
| `revokeOwnSessionV1` | Cerrar otra sesión propia |

`POST /auth/session/reauthentications` (`reauthenticateSessionV1`) recibe:

- el token vigente;
- el `operationId` del catálogo;
- la contraseña;
- una prueba de posesión con el dominio `pos-session-reauthentication-v1`.

Concede una prueba ligada a esa sesión y a esa acción, que vale `reauthenticationWindowSeconds`. Dentro de esa ventana, la misma acción se repite sin volver a pedir la contraseña.

- Sin una prueba vigente, la acción responde 403 `REAUTHENTICATION_REQUIRED` antes de ejecutarse. Se usa 403 y no el 401 de RFC 9470, porque en esta API un 401 significa que la sesión ya no vale y el cliente bloquearía el puesto.
- Una contraseña equivocada responde 403 `REAUTHENTICATION_FAILED` y cuenta para el bloqueo por intentos.
- La auditoría registra cada reautenticación, concedida o rechazada, con su acción.
- El cliente pide la contraseña antes de enviar la acción y, si la prueba venció en el servidor, la vuelve a pedir una vez.

Queda fuera autorizar la acción con la credencial de un supervisor cuando el actor no tiene el permiso. Es doble control y pertenece a [F04-06](https://github.com/developer-implementos/pos-platform/issues/54); hoy solo el descuento manual lo usa.

### Bloqueo por intentos

- **Qué se cuenta.** El conteo es por la huella del correo normalizado, exista o no la cuenta. `lockoutThreshold` fallos dentro de `lockoutWindowSeconds`, contados desde el primero, bloquean el ingreso por `lockoutDurationSeconds`. Un ingreso correcto reinicia el conteo. Durante el bloqueo no se verifica la contraseña ni se cuenta otro fallo.
- **Dónde.** Cuentan los fallos del login (también el desbloqueo del puesto), de la activación con la cuenta, de la reautenticación y del cambio de la contraseña propia.
- **Respuesta.** 429 `SIGN_IN_LOCKED`, con `Retry-After` en segundos, que CORS expone. El login dice que el ingreso con ese correo está bloqueado hasta las HH:MM y que, para entrar antes, quien administra los usuarios puede verificar la identidad y desbloquearlo. Un correo que no existe recibe la misma respuesta.
- **Desbloqueo.** «Usuarios y accesos» muestra «Bloqueada hasta HH:MM» (`listSignInLocksV1`) y la acción «Desbloquear» (`unlockOperatorSignInV1`). Esta exige:
  - el permiso `administration.operators.manage`;
  - no tener menos permisos que la persona desbloqueada;
  - declarar que se verificó su identidad;
  - reautenticarse.

  Queda en la auditoría con el motivo.
- **Costo conocido.** Quien conozca un correo puede bloquearlo fallando a propósito. Es el precio del bloqueo por cuenta que documenta OWASP; el desbloqueo por un administrador lo mitiga y la auditoría lo deja a la vista.

### Cuenta y sesiones propias

- `GET /auth/account` (`getOwnAccountV1`) entrega los datos del encabezado y de «Mi cuenta»: nombre, correo, rol, sucursal, caja, canal, la sesión actual y el ingreso anterior.
- `GET /auth/sessions` (`listOwnSessionsV1`) lista las sesiones vigentes de la persona en la sucursal, con su caja, canal, inicio, última renovación y plazos, y marca la actual.
- `POST /auth/sessions/:sessionId/revoke` (`revokeOwnSessionV1`) cierra una sesión propia y está en el catálogo de acciones sensibles. Cerrar la actual es «Cerrar sesión».

### Perfil del equipo

[TASK-705](https://github.com/developer-implementos/pos-platform/issues/705). La bienvenida muestra la caja y la sucursal antes de que alguien inicie sesión. Hasta este cambio las tomaba de lo que el equipo guardó al activarse, así que no veía un renombre posterior ni el nombre de la sucursal.

- `POST /auth/device-profile` (`readDeviceProfileV1`) es público, como el ingreso. El equipo prueba la posesión de su llave con un desafío de un solo uso de `createLoginChallengeV1`, firmado con el dominio `pos-device-profile-v1`. Una firma de ingreso, renovación o recuperación no lee el perfil, y una firma de perfil no inicia sesión.
- Responde los nombres que la base tiene ahora: `{installationId, channel, branch: {branchId, name}, register: {registerId, name}}`. La sucursal sin nombre visible responde `name: null`.
- Cualquier rechazo responde `UNAUTHORIZED` sin decir su causa, y deja una fila `installation.profile` denegada con el motivo. Una lectura correcta no deja fila: no devuelve datos sensibles y se repite en cada apertura de la bienvenida.
- **No informa el estado de la instalación.** Una instalación deshabilitada o revocada no puede firmar un desafío válido, y responderlo sin esa prueba se lo diría a quien conozca el `installationId`, que no es secreto ([ADR-23](device-activation.md)). Ese equipo se entera al intentar ingresar, como antes.
- **Caché y revalidación.** La bienvenida muestra al instante los nombres guardados en la credencial del equipo y lee el perfil en segundo plano, una vez por apertura. Sin conexión o ante un rechazo conserva lo guardado y no muestra error.
- **Escritura condicional.** La credencial guarda los nombres nuevos solo si sigue siendo la que firmó (misma instalación, época y llave), en una sola transacción. Si el equipo se activó otra vez mientras leía el perfil, conserva su credencial nueva.
- Cada apertura suma dos solicitudes a `/api/v1/auth/` (el desafío y el perfil), dentro del límite por IP de nginx.

### Nombre de la sucursal en un equipo sin activar

[TASK-785](https://github.com/developer-implementos/pos-platform/issues/785). Un equipo sin activar no tiene llave con que leer el perfil, así que la primera vez que se abre la dirección de una sucursal la bienvenida no decía cuál era.

- `GET /auth/branch-identity` (`getBranchIdentityV1`) es público y responde solo `{name}`, con `null` si la sucursal no tiene nombre visible. No recibe parámetros ni devuelve identificadores, cajas o estados de equipos. Una lectura no deja fila de auditoría.
- El nombre no es confidencial: estará en la dirección del ambiente. Aun así sale de la base y no de la dirección, para que sea el mismo al entrar por un alias o una IP.
- Lo lee solo el equipo sin credencial. Uno activado conserva el perfil firmado. Sin nombre o sin respuesta, la bienvenida no muestra sucursal ni error.

### Errores públicos nuevos

| Código | Estado | Cuándo | Qué hace el cliente |
| --- | --- | --- | --- |
| `SESSION_EXPIRED` | 401 | La sesión venció por inactividad o por su tope | Bloquea el puesto |
| `REAUTHENTICATION_REQUIRED` | 403 | Una acción sensible sin prueba vigente | Pide la contraseña |
| `REAUTHENTICATION_FAILED` | 403 | La contraseña o la posesión no se comprobaron al reautenticar | Lo dice y permite reintentar |
| `SIGN_IN_LOCKED` | 429 | El ingreso con ese correo está bloqueado | Muestra hasta cuándo y a quién acudir |

`TOO_MANY_REQUESTS` sigue para los demás límites, como la admisión del catálogo. El contrato de error sigue siendo `{ code, message, category, timestamp }`, sin detalles.

## Encabezado y «Mi cuenta»

### Encabezado

De izquierda a derecha:

1. el logo, que lleva al inicio;
2. el botón «Menú», en los clientes que tienen [menú lateral](#menú-lateral);
3. la etiqueta del ambiente, cuando el paquete del cliente la trae;
4. en la sucursal, su nombre, con la versión del producto debajo;
5. el lugar del estado, vacío mientras nada requiere atención;
6. en la sucursal, «Caja: …» y «Apertura: …»;
7. el perfil, con el tiempo que falta para el bloqueo bajo el nombre y la salida como última entrada de su menú.

La sucursal sigue la caja actual ([TASK-1576](https://github.com/developer-implementos/pos-platform/issues/1576)): su nombre a la izquierda, la caja y la apertura a la derecha, el contador bajo el nombre y «Salir» al final del menú. La [consola de operaciones](operations-console.md) conserva su encabezado y su «Cerrar sesión».

- **Ambiente.** El sello de compilación del cliente, `client-build.json`, se genera al empaquetar y puede traer una etiqueta, por ejemplo «QA». El cliente la muestra tal cual, con el color de advertencia del preset y en todos los anchos; sin etiqueta no muestra nada. El cliente no tiene lógica por ambiente.
- **Estado por excepción.** El encabezado no muestra la conexión ni la vigencia de la sesión mientras todo funciona; muestra un único aviso cuando algo requiere a la persona ([TASK-959](https://github.com/developer-implementos/pos-platform/issues/959)). Reemplaza el indicador permanente «Sucursal conectada · Comprobada a las HH:MM» de [TASK-457](https://github.com/developer-implementos/pos-platform/issues/457) y el texto «Sesión hasta 18:30» de TASK-778.
  - **Por qué.** El estado sano ocupaba el espacio más valioso de la pantalla para decir que nada pasaba. La sonda comprueba cada 2 min sin tráfico, así que «Comprobada a las» casi siempre parecía vieja. El plazo cercano de la sesión es la inactividad, no el tope de 8 h, y la hora del tope no decía el día: «05:48» de una sesión abierta en la tarde es de mañana.
  - **El aviso.** Es una insignia de la biblioteca de componentes (`ui-badge`), con su propio icono y un texto corto, legible sobre el fondo de marca. Por prioridad: «Sin red en este equipo» o «Sucursal no disponible» mientras dura la pérdida; «Bloqueo en m:ss» durante el aviso de inactividad; «Sesión termina en N min» desde 15 min antes del tope y «Sesión termina en m:ss» durante su aviso. Nunca muestra dos a la vez: sin la sucursal tampoco se renueva la sesión, y el aviso global dice qué significa.
  - **Accesibilidad.** El aviso no es un control ni una región viva: anuncian el aviso global de conexión, el diálogo de vencimiento y la región que avisa el tope a los 15 y 5 min. El icono y el texto nombran la causa, así que el color no es la única señal. Bajo 640 px queda el icono, con el texto como nombre accesible. Mientras se muestra, el turno y después el texto del perfil le ceden el ancho.
  - **El detalle, a demanda.** El menú del perfil dice la conexión, con su última comprobación o desde cuándo falta, y cuándo termina la sesión con su día: «Termina hoy a las 18:30», «Termina mañana a las 05:48».
- **Caja y apertura.** Mientras la sesión tiene caja, la barra muestra «Caja: {caja}» con el icono de equipo y, con un turno abierto, «Apertura: {fecha y hora}», en el formato de fecha y hora del producto. Bajo 1100 px, y bajo 1440 px mientras hay un aviso, pasan al menú del perfil, como el nombre de la sucursal.
- **Contador del bloqueo.** Bajo el nombre de la persona, «Bloqueo en m:ss» cuenta cada segundo hasta el primero de los plazos con que el puesto se bloquea: la inactividad o el tope de la sesión. No cambia cuándo se bloquea. Al llegar a cero bloquea la pantalla y conserva la venta; nunca cierra la sesión ([Q-35](/project/questions/#q-35), [Q-58](/project/questions/#q-58)).
  - La caja actual dice «Cierre de sesión en»; aquí el texto nombra lo que ocurre.
  - Es la excepción a la regla del estado por excepción: la caja actual muestra siempre su contador ([TASK-1576](https://github.com/developer-implementos/pos-platform/issues/1576)).
  - No entra en la etiqueta accesible del perfil, para que un lector de pantalla no lo anuncie cada segundo.
- **Perfil.** Muestra un avatar tonal de 32 px, con radio de 8 px y las iniciales, el nombre y, debajo, el contador del bloqueo. Lleva 12 px de separación horizontal y 2 px entre líneas, según las reglas de diseño de `AGENTS.md`. Por debajo de 800 px queda solo el avatar, en un botón de 44 × 44 px.
  - Su etiqueta accesible nombra a la persona, su rol, la sucursal y la caja, también en móvil, y no muestra tooltip.
  - Abre un menú que repite siempre el rol, la sucursal y la caja, como la caja actual, con el turno, la conexión y el fin de la sesión.
  - Sus entradas son «Mi cuenta», «Cambiar contraseña», «Ayuda», «Acerca de este equipo» y «Bloquear pantalla»; tras un separador, la última es «Salir» ([TASK-937](https://github.com/developer-implementos/pos-platform/issues/937), [TASK-1576](https://github.com/developer-implementos/pos-platform/issues/1576)).
  - «Cambiar contraseña» abre el mismo diálogo de «Mi cuenta», con el mismo permiso.
- **Encabezado compartido.** El logo, los espacios de cada cliente y el perfil con su menú son el componente `pos-brand-header` de `@pos-platform/ui`. La [consola de operaciones](operations-console.md) usa el mismo encabezado ([TASK-937](https://github.com/developer-implementos/pos-platform/issues/937)). Lo dibuja `ui-app-header` de implementos-ui: la banda de marca, el logo y los 64 px del backoffice de la empresa ([TASK-1178](https://github.com/developer-implementos/pos-platform/issues/1178)).
- **Identidad visual.** Fondo de marca con el patrón de prime-showcase, Inter e iconos Font Awesome Pro Sharp en cajas de 24 px dentro de botones de 44 px ([iconografía](../iconography.md)). Componentes, tokens y foco son los de implementos-ui, la biblioteca de componentes de la empresa ([ADR-35](component-library.md)): un contorno sólido de 3 px pegado al control.

### Menú lateral

[TASK-965](https://github.com/developer-implementos/pos-platform/issues/965) devuelve a la sucursal lo que tenía la app maquetada de referencia, retirado con la demo en TASK-406. El menú es el componente lateral que la sucursal comparte con la consola de operaciones ([TASK-960](https://github.com/developer-implementos/pos-platform/issues/960)).

- **Módulos.** En la sucursal, el menú tiene la misma estructura que la caja actual: sus módulos y sus tarjetas, en su orden y con sus nombres. Cada módulo abre una página con una tarjeta por pantalla, como hoy. Lo decidió el responsable el 29-12-2026: «idéntica a la otra en estructura; el diseño cambia solamente» ([TASK-1576](https://github.com/developer-implementos/pos-platform/issues/1576)). «Inicio» va primero cuando se integre [TASK-1595](https://github.com/developer-implementos/pos-platform/issues/1595).

  | Módulo | Ruta | Tarjetas |
  | --- | --- | --- |
  | Punto de Venta | `/pos` | «Abrir Caja» (el tablero de cajas), «Cerrar Caja» («Mi caja»), «Punto de Venta» y «Devolución NC» |
  | Cobranzas | `/cobranzas` | «Cartola Clientes» |
  | Reportes | `/reportes` | «Resumen Ventas», «Ventas por tipos» y «Cierre de cajas» |
  | Configuraciones | `/configuraciones` | «Transbank», «Categoria 1», «Categoria 2», «Impuestos», «Clientes», «Usuarios y accesos», «Perfiles», «Módulos», «Sub Modulos», «Variables de sistema» y «Cajas» |
  | Nota de Crédito | `/nota-credito` | «Nota Crédito emitidas» y «Emisión NC» |

  - **Tarjetas sin pantalla.** Las que aún no tienen pantalla abren una página con su nombre y un botón para volver a su módulo, sin datos. Dice «Pantalla en preparación» y nombra su issue: «Devolución NC» y Nota de Crédito ([TASK-1777](https://github.com/developer-implementos/pos-platform/issues/1777)), «Cartola Clientes» ([TASK-1776](https://github.com/developer-implementos/pos-platform/issues/1776)), «Resumen Ventas» ([TASK-1781](https://github.com/developer-implementos/pos-platform/issues/1781)) y «Clientes» ([TASK-1782](https://github.com/developer-implementos/pos-platform/issues/1782)). «Ventas por tipos», «Transbank», «Variables de sistema» y «Cajas» no tienen issue todavía.
  - **Fuera de la sucursal.** «Categoria 1», «Categoria 2», «Impuestos», «Módulos» y «Sub Modulos» dicen «Se administra fuera de la sucursal»: el registro deja los datos maestros y los parámetros fuera de la caja ([Q-40](/project/questions/#q-40), [Q-66](/project/questions/#q-66)) y el menú es fijo. Están por la decisión de copiar la estructura, no porque se vayan a construir.
  - **Sin tarjeta.** Las pantallas que la caja actual no lista salen del menú: «Mis ventas», «Custodia de efectivo», «Ofertas vigentes», «Seguimiento de operaciones», «Equipos», «Auditoría de accesos» y «Acceso de soporte». Conservan su ruta y su permiso, y se abren por su dirección o desde otra pantalla. «Usuarios y accesos» no existe en la caja actual y se conserva: es donde entra el administrador.
  - Un módulo aparece sólo cuando la sesión puede abrir alguna de sus tarjetas. Su página, cada pantalla y cada página «en preparación» vuelven a exigir el permiso: abiertas por su dirección, responden «Sin acceso» con su nombre. El menú sólo oculta. El cajero ve «Configuraciones» sólo con «Clientes».
  - Mientras se usa una pantalla, listada o no, la entrada de su módulo queda marcada como el lugar actual.
  - Con caja, la página «Punto de Venta» se abre dentro del área de la caja, así que pasar por ella entre dos pantallas no descarta la venta en curso.
  - Las pantallas llevan el nombre de la caja actual: «Punto de Venta», «Mis ventas», «Cierre de cajas» y «Perfiles», antes «Roles y permisos». Si la caja vende o sólo cotiza lo dice el subtítulo de «Punto de Venta». «Cajas de la sucursal» y «Mi caja» conservan su título.
- **Consola de operaciones.** Conserva su lista de entradas, sin módulos.

- **Botón «Menú».** Va inmediatamente después del logo y usa el [control animado de la guía de iconografía](../iconography.md#control-animado-del-menú). Es un botón tonal con la cápsula oscura de la banda, la misma del perfil. Tiene `aria-expanded` y `aria-controls`. Bajo 375 px queda solo el icono, en un botón de 44 × 44 px con tooltip.
  - En escritorio oculta y muestra el menú, y la pantalla gana el ancho.
  - Hasta 800 px el menú se abre sobre la pantalla con un fondo. Se cierra con Escape, que devuelve el foco a «Menú», con el fondo o al elegir una entrada.
- **Entradas.** Cada una lleva su icono de Font Awesome Pro Sharp ([iconografía](../iconography.md)).
- **Arriba**, la caja y el estado de la conexión. Sin caja elegida dice «Sin caja elegida». En la sucursal, su nombre está en la barra superior.
- **Abajo**, la versión del producto que trae el sello de compilación ([TASK-1310](https://github.com/developer-implementos/pos-platform/issues/1310)): `0.2.0` en un release y `0.2.1-dev · 0123456`, con la revisión corta, en cualquier otro build, para que nunca parezca el release. Sin versión en el sello muestra la revisión corta, y sin sello, «Sin sello»: no se inventa un número.
  - **Una sola fuente.** La versión es la de `package.json` en la raíz de POS Platform, que sólo sube release-please en su PR de versión; esa PR la integra una persona cuando el responsable decide publicar.
  - **Reproducible.** La versión de un build depende sólo de su commit: el que subió la versión es el release; cualquier otro lleva la pseudo-versión de Go modules, `X.Y.(Z+1)-0.<fecha UTC del commit>-<12 caracteres del SHA>`, que se ordena después del release y antes del siguiente.
- **Estado.** `SideNavState` de `@pos-platform/ui` guarda si el menú está oculto o abierto sobre la pantalla. Lo provee el cliente que compone el encabezado y el menú, y no guarda nada en el equipo.
- **Consola de operaciones.** También provee ese estado, así que muestra el mismo botón «Menú» y el mismo comportamiento ([TASK-1003](https://github.com/developer-implementos/pos-platform/issues/1003), [ADR-33](operations-console.md)).

### «Mi cuenta»

Es la ruta `/account`, con el título «Mi cuenta · POS Platform», y se abre desde el perfil en todos los anchos. Tiene cuatro secciones:

- «Tus datos»: nombre, correo, rol, sucursal, caja y equipo.
- «Esta sesión»: inicio, vencimiento por inactividad, tope e ingreso anterior.
- «Contraseña»: «Cambiar mi contraseña», que sale del menú lateral.
- «Sesiones abiertas»: las propias, con «Cerrar» en las otras, que pide la contraseña.

### Ayuda y «Acerca de este equipo»

- Son diálogos, no rutas: abrirlos no saca a la persona de la venta. «Ayuda» está siempre en el mismo lugar, el perfil, y también en el login (WCAG 2.2, 3.2.6).
- «Ayuda» trae una guía breve del puesto (bloqueo, vencimiento, cuenta bloqueada, contraseña olvidada y sin conexión) y el contacto de soporte del sello de compilación. Sin contacto configurado, indica pedir ayuda a quien administra la sucursal.
- «Acerca de este equipo» muestra la versión del producto, la revisión del cliente, el canal, la caja, la instalación (un identificador que no es secreto), la versión de la API y la sucursal. «Copiar datos para soporte» copia esos datos, sin nombre, correo ni credenciales.
- Sin sesión, la caja y la sucursal son las que el equipo leyó con su [perfil](#perfil-del-equipo). Si todavía no leyó ninguna sucursal, indica «Se informa al iniciar sesión».
- La bienvenida muestra «Equipo activado para {caja}.» y, debajo, «Sucursal {nombre}.» cuando la sucursal tiene nombre visible. Un equipo sin activar muestra ese segundo texto bajo el aviso de activación.

## Datos

- `administration.access_policy_revision`: tabla nueva, inmutable.
- `administration.operator_session` agrega la revisión de la política que la rige, `idle_expires_at` y la última renovación.
- La auditoría de autorización y la sesión guardan la dirección de red que observa `branch-api`: la del ingreso y la última renovación, visibles en «Mi cuenta» sólo para su titular. Una cabecera de reenvío sólo cuenta si llega desde un proxy declarado en `BRANCH_API_TRUSTED_PROXIES`. Es un dato personal: no va a logs ni a Sentry, y su retención provisional es de 90 días (Q-135, TASK-777).
  - El token puede rotar mientras la sesión está vigente.
  - El inicio, el tope, la asignación y la credencial siguen inmutables.
  - Al migrar se cierran las sesiones abiertas.
- `administration.session_reauthentication`: tabla nueva, con la sesión, la acción, el momento y el vencimiento de cada prueba.
- `administration.login_throttle` agrega el inicio de la ventana de conteo.
- `administration.branch` agrega un nombre visible opcional, que se fija al aprovisionar o con un comando propietario.
- El nombre de la caja (`administration.register.display_name`) que muestran el perfil y «Acerca de este equipo» se cambia con el comando propietario `database name-register` ([TASK-663](https://github.com/developer-implementos/pos-platform/pull/671), integrado en [`0488333`](https://github.com/developer-implementos/pos-platform/commit/04883330804cc7e84e3b7169c069c690ffa28479)). Funciona como el de la sucursal: bloquea la fila, responde `named` o `unchanged` y, al renombrar, deja una sola auditoría `register.name` con la caja como recurso. Rechaza otra sucursal (`SCOPE_MISMATCH`), una caja inexistente (`RESOURCE_NOT_FOUND`) y una base sin aprovisionar (`CONFIGURATION_INCOMPATIBLE`). La migración `663_register_display_name_line` le aplica la misma regla de una línea que al nombre de la sucursal: de 1 a 120 caracteres, sin espacios en los extremos ni caracteres de control. Si una caja existente no la cumple, la migración falla entera en vez de reescribir el nombre.

Cada cambio actualiza el diccionario de datos del contexto.

## Compatibilidad y despliegue

- Los clientes y `branch-api` se publican juntos ([ADR-22](environments.md)). Los contratos nuevos son operaciones nuevas. Las respuestas que agregan campos, la sesión y el login, las leen los clientes de la misma versión; un cliente anterior que recibe un contrato distinto lo trata como versión nueva ([TASK-458](https://github.com/developer-implementos/pos-platform/issues/458)).
- Al migrar, las sesiones abiertas se cierran una vez: quien estaba operando vuelve a ingresar.
- En QA la revisión 1 llega con la migración: no hay que configurar nada para tener los valores provisionales. La etiqueta del ambiente, el contacto de soporte y los nombres de la sucursal y de sus cajas se fijan según la guía de despliegue del producto.
- Un equipo sin sesión abierta sigue mostrando en el inicio de sesión y en «Acerca de este equipo» el nombre de la caja guardado en su credencial local hasta renovarla; con sesión abierta ya ve el nombre nuevo.

## Alternativas descartadas

- **Desbloquear sobre la misma sesión.** Exigiría dos caminos, uno para la sesión inactiva y otro para la que pasó su tope, y dejaría el tope contado desde un ingreso de hace horas aunque la persona acabara de escribir su contraseña.
- **Que cualquier solicitud renueve.** Una consulta periódica mantendría viva una sesión abandonada.
- **Renovar sin rotar el token.** Un token copiado valdría lo mismo que la sesión, hasta 8 h.
- **Un token de refresco aparte.** El cliente no guarda credenciales fuera de memoria, y la llave no extraíble del equipo ya es la prueba de larga duración, sin exponer un segundo secreto.
- **Variables de entorno o constantes.** No tienen versión ni procedencia, y el responsable pidió configuración versionada.
- **La política dentro de la configuración por caja.** El bloqueo por intentos se decide antes de conocer la caja; una política por caja, además, permitiría deducir si un equipo existe por cómo responde.
- **Un PIN por persona.** Es [F03-07](https://github.com/developer-implementos/pos-platform/issues/43); hasta entonces el desbloqueo usa la contraseña.

## Relación con otras decisiones

- **[ADR-16](../contracts/identity-and-trust.md).** La sesión sigue siendo local a la sucursal y no reemplaza una identidad corporativa futura.
- **[ADR-22](environments.md).** QA y producción difieren solo en la configuración y los datos: la política se publica por la puerta propietaria y el sello de compilación lo genera el empaquetado de cada ambiente.
- **[ADR-23](device-activation.md).** La renovación y la reautenticación usan la llave no extraíble del equipo y sus desafíos de un solo uso, con dominios de firma propios. Desactivar un equipo revoca su credencial, y con ella cualquier renovación.
- **[ADR-24](email-sign-in.md).** El correo de ingreso identifica también el conteo de intentos; la recuperación de emergencia del servidor sigue limpiando ese conteo.
- **[ADR-25](single-operational-mode.md).** Las pruebas cargan la política por la misma puerta propietaria, o con la revisión inicial de la migración.
- **ADR-29**, en revisión en [TASK-450](https://github.com/developer-implementos/pos-platform/issues/450). Su límite de códigos de recuperación es independiente del bloqueo por intentos, y el cambio de contraseña que hace cierra las sesiones igual que hoy.

## Límites

- **La capa no protege contra el depurador.** Quien abre las herramientas de desarrollo del navegador puede ver lo que quedó en memoria debajo de la capa. El control es el servidor, que rechaza la sesión vencida; la capa protege la pantalla del puesto compartido.
- **El bloqueo por intentos es por correo:** ver el costo conocido arriba.
- **Una sola política por base.** No hay ajuste por caja ni distribución automática a todas las sucursales (F04 y F06): hoy cada revisión se publica en cada base.
- **Sin homologar en las cáscaras nativas.** El recorrido se prueba en el navegador; Tauri y Capacitor no están homologados.
- **Valores provisionales** hasta que seguridad decida Q-58.

## Verificación

Cada tarea entrega su evidencia en su PR y en la ficha `odd/tasks/workstation-session.md` del producto:

- **Integración con PostgreSQL desechable:** vencimiento por inactividad y por el tope, renovación con y sin posesión, rotación del token, reautenticación por acción, bloqueo por intentos y su desbloqueo, y sesiones propias.
- **Pruebas unitarias** del store de sesión, del transporte y de la actividad.
- **Recorridos Playwright** contra la API real, con el reloj del navegador adelantado:
  - el aviso;
  - el bloqueo y el desbloqueo que conserva la cesta;
  - «Cambiar de usuario»;
  - la reautenticación de una acción;
  - el bloqueo por intentos y su desbloqueo;
  - el encabezado a 375 y 1440 px.

Esa evidencia no acredita la decisión de Q-58, el despliegue en QA, la homologación en Tauri o Capacitor ni la aceptación de QA.

# Seguimiento del avance

El [resumen del proyecto](/project/) presenta el avance técnico y la aceptación manual, con distribución por fase y aplicación. [Próximo incremento](/project/plan/) presenta trabajo acotado y su preparación. [Entregables](/project/work/) permite consultar qué falta, su ejecución, asignación y evidencia. [Bloqueos y decisiones](/project/attention/) explica qué acceso o información se necesita, quién impulsa la acción y qué permite resolverla. [Preguntas y reglas](https://pos-docs-starlight.vercel.app/project/questions/) agrupa por fase las preguntas y reglas de negocio, con quién decide, la respuesta actual, la recomendación del agente y la decisión final. [Equipo](/project/team/) reúne las asignaciones de desarrollo y los responsables de seguimiento. Las vistas se generan desde los mismos registros revisados; no se editan porcentajes ni listas de tareas en páginas independientes.

Los indicadores enlazan al detalle filtrado. Los filtros se guardan en la URL y los enlaces permanentes identifican cada entregable o acción; pueden compartirse y recorrerse con Atrás y Adelante. Sin JavaScript, permanecen disponibles los registros, sus enlaces y la navegación entre vistas. La portada conserva un acceso breve y los catálogos completos se consultan en [presentaciones](/presentations/) y [fuentes](/materials/).

## Dónde se mantiene cada dato

| Información | Fuente responsable |
| --- | --- |
| Alcance y criterios del entregable | Roadmap y fichas del producto. |
| Orden del próximo incremento, tipo de trabajo, alcance y condiciones | `delivery/planning.json` en POS Platform; las identidades se vinculan con `delivery/planning-issues.json`. |
| Estado de ejecución, desarrollador asignado y conversación | GitHub Issues de POS Platform. |
| Verificación técnica, evidencia y aceptación manual | `delivery/progress.json` en POS Platform. |
| Accesos, preguntas, decisiones y condiciones pendientes | `delivery/follow-ups.json` en POS Platform. |
| Preguntas y reglas de negocio, quién decide, respuesta actual, recomendación del agente y decisión final | `delivery/business-questions.json` en POS Platform. |
| Publicación | Snapshots revisados en POS Docs; sin consultar GitHub desde el navegador. |

Un seguimiento describe una acción concreta que requiere información, acceso, decisión o validación. Enlaza los entregables afectados; no reemplaza sus tareas de desarrollo. El **responsable de seguimiento** impulsa la acción; **información de** identifica la contraparte necesaria. No son equivalentes al desarrollador asignado en GitHub. Si no se acordó responsable, se muestra **Por asignar**.

Cada acción distingue si afecta la verificación técnica, la habilitación operativa o una revisión del equipo. Una fase futura pendiente no constituye un bloqueo actual. Un contrato de proveedor sin validar puede impedir completar su adaptador sin detener el resto del software. La fecha del seguimiento, la revisión técnica y la consulta a GitHub se muestran separadas.

Para resolver una acción se registra explicación, fecha y evidencia. Las preguntas se concretan con el contacto apropiado; nunca se solicita publicar contraseñas, direcciones internas ni datos comerciales. La evidencia técnica y las conversaciones privadas se enlazan, no se copian automáticamente al portal público.

## Preguntas y reglas de negocio

El registro de preguntas de POS Platform reúne, una por una, las preguntas y reglas que surgen de una auditoría: qué se pregunta, qué hace hoy el sistema, de dónde sale esa respuesta, quién debe decidir y, cuando la regla ya se decidió, la decisión final. Su esquema y sus estados se describen en la sección «Preguntas y reglas de negocio» de `delivery/README.md` en POS Platform; la vista enlaza el registro en la revisión importada. Un seguimiento conserva la acción agregada; la pregunta enlaza ese seguimiento sin repetir su acción ni su criterio de cierre. El registro no cambia porcentajes, no cierra issues ni acredita aceptación de entregables.

La vista ubica cada pregunta en la fase más temprana de sus entregables, según el roadmap, y las ordena por prioridad (P1 a P3) y código. El filtro de fase incluye también las preguntas que afectan a esa fase. En una regla, **Quién decide** nombra un rol, no una persona, y **Se consulta a**, los roles que se oyen antes de decidir. En un hecho, los mismos campos se muestran como **Quién confirma** y **Aportan datos**. Todos proceden del catálogo de roles del registro, el mismo para todas las preguntas. Es una propuesta que el negocio aún debe confirmar ([FOLLOWUP-017](/project/attention/#followup-017)). El filtro **Quién decide** selecciona el rol que decide; **Rol que participa**, el que decide o al que se consulta, y **Tipo**, reglas o hechos.

**Preguntas abiertas por rol** separa, antes de los filtros, lo que cada rol debe decidir de los datos que debe aportar:

- **Por decidir:** las reglas abiertas que decide, en total y por prioridad.
- **Datos por aportar:** los hechos abiertos que confirma o para los que se le consulta. Un hecho figura en cada rol que tiene sus datos, y un rol que sólo aporta datos también aparece en la tabla.

Primero van los roles con más decisiones P1, después los que tienen más decisiones y más datos, y a igual cifra, el orden alfabético. Cada cifra abre la lista filtrada con el mismo criterio, y el nombre del rol abre todo lo abierto en que participa, también donde sólo se le consulta. Así cada rol puede recibir un enlace a lo que le toca decidir o aportar. La tabla sólo cuenta: no asigna nada, y un rol que sólo se consulta sobre reglas no figura en ella. El **responsable de seguimiento** es el login GitHub de quien impulsa la pregunta; sin uno registrado se muestra **Por asignar**. El seguimiento se enlaza cuando figura en el corte publicado de seguimientos; si no, se muestra su código como texto.

El comportamiento legacy citado en la respuesta actual describe lo observado, no una regla decidida. Cada registro es un hecho (`fact`), que se responde con evidencia, o una regla (`rule`), que decide el negocio. Su estado es `open`, `answered` o `decided`: un hecho respondido queda en `answered` y una regla pasa a `decided` sólo cuando el registro anota su decisión final en `decision`. La decisión indica la regla decidida, el rol u órgano que decidió (nunca una persona), la fecha y el documento de decisiones de negocio del que procede, citado por nombre y fecha y sin enlace. También indica si la decisión adopta, ajusta o descarta la recomendación (`adopted`, `adapted` o `rejected`), o `null` si no había recomendación o si la decisión es anterior a ella. El documento no se publica: un agente lo recibe y registra sus decisiones en POS Platform con el procedimiento de `delivery/README.md`, mediante el cambio y la revisión habituales del producto. Una prueba, la importación o esta publicación no deciden una regla. La vista muestra el bloque **Decisión** antes de la respuesta actual, con quién decidió y cuándo, y «Pendiente» en las reglas abiertas.

`tools/sync-project-questions.mjs` importa el registro sin consultar GitHub. Lo valida con las reglas de POS Platform en la revisión importada: forma y estados, paquetes del backlog, seguimientos, identificadores de la auditoría y archivos citados. También rechaza en cualquier texto hosts corporativos, alias SSH, direcciones privadas y dominios internos, con la misma regla que el producto; el build repite esa comprobación sobre el snapshot. La revisión editorial descarta además credenciales, datos de clientes y datos personales.

`tools/sync-project-rules.mjs` importa del mismo modo una proyección de `delivery/business-rules.json`, el registro de reglas de negocio de la caja, para el [catálogo de reglas](/project/rules/). El registro no se copia: el importador toma por lista cerrada sólo los campos que la clasificación de cada regla permite publicar, según el [contrato de publicación del producto](https://github.com/developer-implementos/pos-platform/blob/main/delivery/README.md#publicación-en-pos-docs). De una regla interna (de seguridad, un defecto del legacy o con un título que revela un control débil) publica su código, área, entregable y preguntas; de una pública agrega título, clasificación, verificación del legacy y estado en POS Platform. El comportamiento del legacy, su evidencia, las notas y las propuestas quedan en el producto. La importación falla si una regla de seguridad o un defecto figuran como públicos o si un título público revela un control débil, y el build rechaza un snapshot con cualquier otro campo. El catálogo no guarda decisiones: la vista las deriva del corte de preguntas, que debe venir de la misma revisión.

Cada regla puede llevar la recomendación del agente (IA) para un POS corporativo multipaís. Incluye la regla propuesta y su ámbito: el núcleo común, igual en todos los países, o una configuración por país, sociedad, sucursal o caja. También registra el valor por defecto, el motivo, el fundamento, las referencias y el agente que la generó, con su tarea. La recomendación orienta la decisión y nadie la aprueba: no cambia el estado de la regla ni sustituye la decisión final, y sigue visible después de ella. El importador aplica las mismas reglas que el producto, con los mismos mensajes: una recomendación basada en una norma cita una fuente oficial y un hecho no lleva recomendación ni decisión. Acepta el esquema 4 del registro, el que publica POS Platform, con el catálogo de roles, los roles consultados y las preguntas unidas a otra. También acepta el esquema 5, que admite códigos `Q-`, `N-`, `PE-`, `ES-` y `PP-` y agrega a cada pregunta su prioridad de negocio (`businessTier`: 1, 2, 3 o sin definir) y su país (`country`). Esa prioridad no reemplaza a P1, P2 y P3, y la vista todavía no muestra los dos campos nuevos. El esquema 4 se retira cuando POS Platform publique el 5 ([TASK-1438](https://github.com/developer-implementos/pos-platform/issues/1438)).

Una pregunta que repetía otra o formaba parte de ella se une a la que la reúne, sin reutilizar nunca su código. La vista la muestra al final, en **Preguntas unidas a otra**, con su texto original, el motivo y un enlace a la pregunta donde se decide. Así, un enlace a su ancla sigue llevando a algún sitio. No cuenta como registro ni la seleccionan los filtros, y una regla no puede enlazarla: enlaza la pregunta que la reúne.

El importador registra si `main` del repositorio corporativo contiene la revisión, según `origin/main` del checkout; conviene actualizarlo con `git fetch` antes de importar. Una revisión publicada en una rama todavía sin integrar puede importarse para revisar la vista. En ese caso, la página la identifica como **Corte previo a la integración**: su contenido puede cambiar antes de integrarse y, al integrarse, se vuelve a importar desde `main`. Una revisión que no está en ninguna rama remota se rechaza.


## Cómo se prepara el próximo incremento

Los entregables del roadmap son compromisos de alcance de cada fase. Su obligatoriedad no determina qué debe tomar un desarrollador primero. El plan del próximo incremento establece un orden por dependencias, riesgo y valor, con una razón explícita por unidad. P0 se reserva para urgencias críticas; P1 identifica el siguiente incremento y P2 el trabajo posterior. No se asignan fechas ni estimaciones a partir del orden.

El trabajo puede ser historia, error, tarea técnica, investigación o mantenimiento. Cada unidad enlaza un entregable padre y conserva resultado, límites, condiciones de entrada, criterios, pruebas y evidencia esperada. Una investigación añade la pregunta y un límite de exploración: su resultado puede ser una decisión documentada o un impedimento concreto; no exige simular funcionalidad terminada. Las fases lejanas conservan sus entregables generales hasta contar con contratos y decisiones suficientes.

El responsable humano y el estado de ejecución proceden de GitHub. Una ficha detallada no está automáticamente lista: el panel exige una persona asignada, una sola etiqueta `status:ready` y dependencias cerradas con motivo `completed`. Cierres `not_planned`, sin motivo, o dependencias abiertas no satisfacen esa condición. El responsable debe comprobar las condiciones de entrada antes de iniciar; el panel no puede verificar por una etiqueta que se recibió un contrato o un permiso real.

Los seguimientos relacionados conservan su fuente y sus condiciones de resolución. Una investigación puede tener como objetivo resolver una pregunta abierta, por lo que el enlace no se convierte automáticamente en un bloqueo de ejecución. La coordinación del incremento y la asignación de una tarea son responsabilidades diferentes; ambas permanecen sin confirmar hasta que exista acuerdo.

Las unidades pequeñas no agregan peso ni nuevos elementos al porcentaje del roadmap. Cerrarlas en GitHub no verifica automáticamente al entregable padre ni registra aceptación humana o habilitación operativa. Al finalizar un trabajo, se deja evidencia en su issue y se revisa por separado si el paquete padre cumple todos sus criterios.

## Qué significa el porcentaje

El denominador corresponde a todos los paquetes del [roadmap versionado](/guide/proposal/roadmap/). El resumen del proyecto muestra su cantidad actual. Todos tienen el mismo peso en esta métrica:

- **Proyecto:** paquetes únicos verificados / paquetes del alcance × 100.
- **Fase:** paquetes verificados de la fase / paquetes de esa fase × 100.
- **Aplicación:** paquetes verificados en los que participa / paquetes que tiene asignados × 100.

Un paquete compartido cuenta una sola vez en el total del proyecto. Aparece también en cada aplicación que participa, por lo que **el avance general no es la media de los porcentajes de las apps**. Los porcentajes se muestran con hasta un decimal; el 100 % requiere que todos los paquetes correspondientes estén verificados. Por ejemplo, tres entregables verificados de 71 representan 4,2 % del proyecto; si pertenecen a una fase con 13 entregables, representan 23,1 % de esa fase. Es un ejemplo del cálculo, no una declaración del estado publicado.

Esta medida expresa implementación y verificación de los entregables acordados, que incluyen capacidades funcionales, infraestructura, gobierno del desarrollo y validaciones. No expresa esfuerzo consumido, tiempo restante, cantidad de código ni preparación para producción. Un paquete aporta cuando la evidencia cubre todos sus criterios dentro del alcance definido, incluido el recorrido integrado si participan varias aplicaciones. El trabajo parcial conserva su resumen y estado, pero no recibe un porcentaje estimado.

El resumen de cada app señala el alcance comprobado y sus límites: una prueba de navegador no acredita instalación nativa, una consulta local de contrato no acredita el proveedor y una CI verde no acredita por sí sola todos los criterios del entregable. La integración en `main` no verifica automáticamente una tarea ni registra aceptación manual. El resumen del proyecto muestra cuántos entregables están verificados, cuántos aceptó el equipo y cuántos verificados esperan esa revisión manual.

## Criterios cumplidos con evidencia

Junto al porcentaje oficial, el resumen del proyecto, cada fase y cada entregable pueden mostrar un segundo indicador: **criterios de las fichas cumplidos con evidencia**, expresado como cumplidos de total y su porcentaje. Cuenta las casillas de las secciones `## Implementación` y `## Criterios de aceptación` de cada ficha `delivery/specs/Fxx-xx.md` de POS Platform. Una casilla cuenta como cumplida sólo cuando está marcada con evidencia integrada en `main`; POS Platform comprueba esa evidencia antes de publicar los conteos en `delivery/progress.json`.

Este indicador muestra el trabajo integrado dentro de los entregables en curso, pero no sustituye ni modifica el porcentaje oficial: éste cuenta sólo entregables verificados completos, sin crédito parcial. Un entregable con todas sus casillas marcadas no queda verificado por ello. Tampoco acredita aceptación humana, habilitación operativa ni homologación de proveedores o dispositivos.

Los conteos son opcionales. Cuando el registro importado no los contiene, el panel no muestra el indicador en lugar de presentar un cero. La fase y el total se calculan sumando los conteos de sus entregables, sólo cuando todos los entregables los informan. El registro puede declarar también el total por fase (`F01`, `F02`…); en ese caso debe cubrir todas las fases del roadmap. La importación rechaza valores que no sean enteros, un cumplido mayor que el total, campos desconocidos, una fase que difiera de la suma de sus entregables y fases cuya suma no coincida con el total declarado.

## Estados y evidencia

| Estado del registro | Significado | Aporta al porcentaje |
| --- | --- | --- |
| `not_started` | Entregable pendiente según la revisión registrada. | No |
| `in_progress` | Trabajo en curso descrito en el resumen. | No recibe un porcentaje parcial automático. |
| `blocked` | Trabajo bloqueado; el resumen identifica la dependencia. | No |
| `verified` | Entregable implementado y comprobado con revisión técnica y evidencia versionada. | Sí, aunque la aceptación manual esté pendiente. |

El esquema 2 exige `verification` para `verified`: commit del producto, fecha de revisión, revisor técnico y rutas de evidencia versionada. El revisor identifica quién realizó la comprobación, incluida una sesión de agente cuando corresponda; no se presenta como aprobación humana. El informe debe describir el alcance probado y los resultados de los criterios correspondientes, incluidos fallos y recuperación. La presencia de carpetas, un build exitoso o una captura de una pantalla mock no sustituyen esa verificación.

`acceptance` es una revisión manual independiente con los mismos campos. Puede permanecer en `null` después de verificar el entregable. Cuando el equipo la registra, debe revisar una versión que incluya la verificación técnica y una fecha igual o posterior. Sólo los entregables `verified` pueden tener aceptación manual. Los demás estados mantienen ambos campos en `null`. El indicador de aceptación humana muestra las aceptaciones y los verificados pendientes de revisión; no añade una segunda barra ni modifica el avance técnico.

Los snapshots de esquema 1 conservan su medición histórica de aceptación, identificada como **Aceptación del roadmap**. No se convierten en verificación técnica automáticamente: el porcentaje principal cambia a la nueva medición al importar un registro de esquema 2.

Las validaciones comprueban el formato, las referencias y la correspondencia con el roadmap. **No determinan automáticamente que el comportamiento esté implementado correctamente.** La revisión técnica y funcional sigue siendo responsabilidad del equipo.

El registro separa tres revisiones: el código al que se refiere la evidencia de las aplicaciones (`productRevision`), el commit del roadmap que define el alcance (`scope.revision`) y el commit que contiene el registro importado (`source.revision` en POS Docs). `productRevision` admite un SHA completo o el valor exacto `source`: este último significa **la revisión fuente del registro, resuelta al SHA publicado**. La importación fija ese SHA inmutable en `source.revision` y comprueba los paths de evidencia en ese árbol Git; no consulta después una rama mutable.

El snapshot conserva el contenido original, incluido `productRevision: "source"`, para comprobar su hash contra el JSON del producto. Las salidas derivadas resuelven ese valor al SHA de `source.revision`; los snapshots anteriores con SHA explícito siguen siendo válidos. Así, un squash puede cambiar el SHA del registro sin dejar la evidencia de aplicaciones apuntando a un commit de rama que ya no pertenece al historial integrado.

`verification.revision`, `acceptance.revision` y `scope.revision` siempre requieren un SHA completo; no admiten `source`. La verificación debe pertenecer al historial del producto efectivo. Si hay aceptación, su revisión debe incluir la verificación y pertenecer también a ese historial. Las evidencias se comprueban en el commit de cada revisión y deben ser archivos o directorios versionados, sin enlaces simbólicos. Si un squash deja una verificación o aceptación fuera de ese historial, la importación la rechaza; no la reubica automáticamente. Actualizar el panel o resolver `source` tampoco cambia por sí solo el revisor, la fecha o los estados.

## Actualizar el seguimiento

1. En POS Platform, registrar el resultado de la sesión en la issue. Actualizar `delivery/progress.json` si cambia el alcance comprobado, `delivery/follow-ups.json` si aparece o se resuelve una acción y `delivery/business-questions.json` si cambia una pregunta, su respuesta o su decisión final. Conservar preguntas ya respondidas como decisiones/evidencia y no reabrirlas por cambiar de sesión. Ejecutar los controles de progreso y entrega; confirmar los archivos en Git.
2. Publicar el resumen de ejecución desde ese checkout limpio. `pnpm run delivery:status` muestra el plan; `pnpm run delivery:status --apply` actualiza únicamente comentarios administrados de seguimiento. Conserva conversación, estado, asignados y etiquetas. `--check` detecta comentarios desactualizados.
3. Importar en POS Docs. El workflow [`Project import`](https://github.com/developer-implementos/pos-docs/blob/main/tools/project-import/README.md) lo hace solo, cada hora o al despacharlo:
   - importa desde un checkout limpio de `main` del producto;
   - si cambian los hechos, abre o actualiza la PR de la rama `automation/project-import` con el cuerpo editorial y las entradas del historial.

   Una persona la revisa y la integra (pasos 4 y 5). Para importar a mano una revisión concreta, o mientras la App de importación no esté configurada, usar el checkout limpio de esa revisión:

   ```sh
   node tools/sync-project-progress.mjs --workspace ../pos-platform
   node tools/sync-project-follow-up.mjs --workspace ../pos-platform
   node tools/sync-project-planning.mjs --workspace ../pos-platform
   node tools/sync-project-questions.mjs --workspace ../pos-platform
   node tools/sync-project-rules.mjs --workspace ../pos-platform
   ```

   Los importadores de seguimiento y planificación consultan GitHub de forma explícita con la sesión autorizada del mantenedor. Importan sólo código, número/enlace de issue, estado abierto/cerrado, etiquetas de ejecución, asignados y fecha de actualización. La planificación añade el motivo de cierre para distinguir trabajo completado de descartado. No importan cuerpos, comentarios, tokens ni credenciales. El importador de preguntas no consulta GitHub: lee el registro, el backlog, los seguimientos y la auditoría de la revisión importada.

4. Revisar los snapshots de `portal/data/`. Sus hashes y revisiones identifican las fuentes; el progreso técnico debe coincidir con el producto importado. Revisar cualquier diferencia de seguimiento: issue cerrada con etiqueta activa, etiquetas contradictorias o bloqueo técnico sin acción registrada.
5. Ejecutar las comprobaciones y publicar la PR documental:

   ```sh
   node tools/sync-project-progress.mjs --workspace ../pos-platform --check
   node tools/sync-project-follow-up.mjs --workspace ../pos-platform --check
   node tools/sync-project-planning.mjs --workspace ../pos-platform --check
   node tools/sync-project-questions.mjs --workspace ../pos-platform --check
   node tools/sync-project-rules.mjs --workspace ../pos-platform --check
   npm run progress:test
   npm run follow-up:test
   npm run planning:test
   npm run questions:test
   npm run rules:test
   npm run validate
   npm run typecheck
   npm run build
   npm run portal:check
   npm run follow-up:check
   npm run project:check
   ```

6. Generar las entradas del historial de cambios con `npm run release:entries` y pegar el bloque que imprime en el cuerpo de la PR. Cada seguimiento nuevo o resuelto, cambio de estado o texto actualizado queda como una entrada propia en la próxima versión. La política editorial rechaza la PR si falta alguna. Ese cálculo cubre avance, seguimientos y planificación; un cambio del registro de preguntas o del de reglas se describe con su propia entrada. Si la PR cambia algo más, agregar su entrada al mismo bloque ([guía de versiones](https://github.com/developer-implementos/pos-docs/blob/main/tools/release/README.md#un-pr-que-importa-avance-seguimientos-o-planificación)).

`--check` no escribe. En seguimiento compara el contenido y estado observado; no falla sólo por transcurrir el reloj. La importación normal registra una nueva fecha de consulta. La fuente debe ser un commit del repositorio corporativo y un checkout limpio; las referencias de evidencia del progreso deben pertenecer a su historial. Un clon superficial necesita recuperar esos commits.

El build de Vercel es autónomo y usa los snapshots confirmados. **Un push a POS Platform o un cambio de issue no publican nada por sí solos.** `Project import` detecta el cambio en su próxima corrida y abre la PR, pero el corte se publica sólo cuando una persona la revisa e integra. Mientras el workflow esté inactivo, el equipo importa a mano al actualizar entregables, resolver impedimentos o preparar una revisión de avance. La fecha visible permite reconocer qué corte se está consultando.

Los enlaces de POS Platform requieren acceso al repositorio privado. Los datos de seguimiento incluidos en el snapshot son públicos: no incluir información que sólo deba circular dentro de la empresa.

## Cambios de alcance

Si se añaden, eliminan o reasignan entregables, revisar conjuntamente `docs/roadmap.json` y el registro de POS Platform. Actualizar la revisión y hash del alcance, incluir todos sus IDs y reevaluar las verificaciones y aceptaciones afectadas antes de importar el nuevo snapshot. No eliminar pendientes para elevar el porcentaje ni conservar un denominador antiguo después de ampliar el alcance.

El roadmap mantiene la propuesta y sus criterios; POS Platform mantiene el avance técnico y las aceptaciones manuales. POS Docs calcula y presenta una copia revisada de esos datos, con trazabilidad a ambas fuentes.

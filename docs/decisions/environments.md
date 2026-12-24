# ADR-22 · Ambientes QA y producción con despliegue manual

**Estado:** decisión del responsable del producto del 17-11-2026, implementada en [TASK-402](https://github.com/developer-implementos/pos-platform/issues/402) e integrada en `main` el 17-11-2026 con [pos-platform#408](https://github.com/developer-implementos/pos-platform/pull/408). No acredita operación productiva, aceptación de QA ni el cierre de una fase.

**Decisión:** POS Platform tiene dos ambientes desplegados: QA y producción. Ambos ejecutan el mismo artefacto por el mismo camino; los distinguen solo la configuración y los datos. QA vive on-prem, en el servidor del QA del legacy, y se despliega a mano desde GitHub Actions con una versión contenida en `main`.

## Qué resuelve

Jefatura necesita ver el avance de las fases 1 y 2 y hacer QA manual. Para eso hace falta un lugar persistente que ejecute lo mismo que ejecutará una sucursal, con un despliegue que solo publique código revisado en `main` y que no saque los secretos del servidor.

## Ambientes

| Ambiente | Para qué | Dónde | Despliegue | Datos |
| --- | --- | --- | --- | --- |
| QA | Mostrar el avance y hacer QA manual. | Servidor on-prem del QA del legacy, compartido con él. | Manual, con el workflow `Deploy`, desde `main`. | Sin datos personales reales; ver [datos de QA](#datos-de-qa). |
| Producción | Operar las sucursales. | Sucursales. | Por anillos, en el entregable [F06-03](/guide/roadmap/phase-06/#work-f06-03). Este ADR solo reserva el ambiente. | Los de la operación. |

El desarrollo local y la CI son efímeros y no son ambientes: se crean para una tarea o una corrida y no conservan datos entre usos.

## Un solo modo de ejecución

QA ejecuta el mismo artefacto y el mismo camino que producción:

- `branch-api` con el perfil `operational` y `NODE_ENV=production`;
- HTTPS entre el cliente y la API, y TLS hacia la base;
- usuarios, roles y asignaciones propios del POS. La administración vive en la misma app de caja y se habilita según el rol.

Las diferencias entre ambientes son solo de configuración (origen, certificados, secretos y cajas aprovisionadas) y de datos. QA no tiene un modo propio ni atajos de prueba.

Como consecuencia, ningún ambiente usa el perfil de laboratorio ni la demo. El [ADR-25](single-operational-mode.md) extendió ese modo único al desarrollo local y a la CI, y [TASK-406](https://github.com/developer-implementos/pos-platform/issues/406) retiró ambos del producto.

## Datos de QA

- QA no contiene datos personales reales.
- Los datos comerciales entran por las mismas puertas que en producción. Los extrae del QA del legacy un extractor que anonimiza a los clientes ([TASK-405](https://github.com/developer-implementos/pos-platform/issues/405)), conforme a la Ley 21.719 de protección de datos personales, vigente desde el 1-12-2026.
- La primera carga usó el comando [`import-commercial`](/guide/architecture/master-data-publication/#carga-desde-archivo-en-la-sucursal) de `branch-api`, que recibe un archivo `commercial-publication-v1` ([TASK-404](https://github.com/developer-implementos/pos-platform/issues/404)). Desde diciembre, el país prepara y publica la siguiente sin intervención ([TASK-1174](https://github.com/developer-implementos/pos-platform/issues/1174)).
- Un ambiente sin una publicación cargada tiene sucursal, cajas y usuarios, pero no catálogo ni precios, y cotizar responde `SOURCE_UNAVAILABLE`.

## Topología de QA

```mermaid
flowchart LR
    Browser["Navegador de QA"] -->|"HTTPS"| Web["web · nginx<br/>cliente web y proxy"]
    Web -->|"/api/ y /health/ · TLS verificado"| API["branch-api<br/>perfil operational"]
    API -->|"TLS verify-full"| DB[("PostgreSQL 18.6")]
    Team["Equipo"] -->|"TLS · cuenta del equipo"| DB
```

- **Un solo origen.** El cliente web y la API comparten origen detrás de nginx, así que no hay CORS.
- **TLS verificado de punta a punta.** nginx verifica el certificado de la API, y la API el de PostgreSQL con `verify-full`. PostgreSQL 18.6 exige TLS para toda conexión de red.
- **Cuenta del equipo.** Las personas que hacen QA entran a la base de la sucursal con una cuenta propia, que lee y escribe datos pero no cambia el esquema ni es la cuenta que migra. Solo alcanza esa base: la del país sigue cerrada desde fuera de la red interna. Reemplaza al rol de solo lectura de jefatura, por decisión del responsable del 03-12-2026 ([TASK-1045](https://github.com/developer-implementos/pos-platform/issues/1045)).
- **Migraciones aparte.** Un contenedor de un solo uso migra, comprueba y aprovisiona con la cuenta propietaria; la API en ejecución nunca recibe esa cuenta, como establece el [ADR-19](postgresql-unit-of-work.md).
- **Certificados.** Mientras infraestructura no entregue el DNS y el certificado corporativos, una CA de QA con `nameConstraints` firma solo los nombres del ambiente: instalarla en un equipo no le permite suplantar otro sitio.
- **Convivencia con el legacy.** QA usa puertos propios y límites de CPU y memoria por contenedor, y no toca los servicios del legacy.

## Despliegue

El workflow `Deploy` del producto se despacha a mano. Quien despacha elige:

- la **versión**: el SHA completo de un commit de `main`;
- las **apps**: `all`, `branch-api` o `pos-web`;
- el **ambiente**: hoy solo `qa`.

| Job | Dónde corre | Qué hace | Qué no puede hacer |
| --- | --- | --- | --- |
| `authorize` | Fleet propio | Va primero y sin `if` de job, porque un job omitido arrastra a los que dependen de él. Valida contra una lista escrita en el workflow a quien despacha y a quien re-ejecuta, que se despacha desde `main` y que el SHA está contenido en `main`. | Cambiar la lista sin una PR. |
| `build` | Fleet propio, sin environment | Compila los artefactos de las apps elegidas y arma el paquete, con la huella de cada archivo y un manifiesto que lo describe. | Leer secretos o usar Docker. |
| `deploy` | Environment `qa`, solo desde `main` | Envía los artefactos al servidor con una llave SSH cuyo `authorized_keys` fuerza el comando de despliegue. | Abrir una consola o ejecutar otro comando. |

El servidor construye las imágenes con las recetas que instaló su preparación desde `main`. Quien tenga la llave puede enviar artefactos, pero no reemplazar esas recetas ni los scripts del servidor. Los secretos del ambiente (contraseñas SQL, llaves TLS y contraseña inicial del administrador) se generan en el servidor y se quedan en él: no pasan por GitHub ni por los registros.

El responsable del producto aprueba los despliegues; hoy es la única persona en la lista.

Reglas del despliegue:

- **Nunca informa un éxito falso.** Si un paso falla, lo que depende de él queda detenido y el workflow termina en rojo.
- **La API se detiene durante el despliegue,** entre 30 s y 1 min, porque su manifiesto de esquema es exacto y dos versiones no conviven.
- **La base solo avanza.** Volver atrás es desplegar un SHA anterior mientras su esquema siga siendo compatible; si no lo es, el servidor rechaza esa versión sin detener nada, y se corrige hacia delante o se reinicia el ambiente. Una versión anterior a una migración ya aplicada no arranca, tampoco sus workers.
- **Un worker no trabaja sobre la base de otra versión** ([TASK-1525](https://github.com/developer-implementos/pos-platform/issues/1525)). Antes de reemplazar cada worker, el despliegue corre la misma comprobación que el worker hace al arrancar, con la versión que va a arrancar. Si no pasa, sigue con lo que no depende de ese worker, termina en rojo y dice qué quedó detenido y qué falta desplegar.
- **Una versión no corre con los archivos del servidor de otra.**
  - **Qué declara la versión.** El contenido (SHA-256) y el modo de cada archivo que instala la preparación del servidor: `compose`, recetas de imagen, configuración de nginx y de PostgreSQL y scripts.
  - **Qué hace el servidor.** Antes de construir, migrar o reiniciar, compara esa declaración con lo instalado. Si un archivo difiere, falta o sobra, se niega, nombra solo las rutas y pide preparar el servidor desde esa versión.
  - **Qué no cambia.** La versión trae la expectativa, nunca los archivos, así que la llave sigue sin poder instalar nada.
  - **Por qué.** El 19-11-2026, sin esa comparación, una versión se desplegó en verde con el `compose` de otra.
  - **Estado.** Lo implementó [TASK-444](https://github.com/developer-implementos/pos-platform/issues/444), integrada en `main` el 19-11-2026 con [pos-platform#449](https://github.com/developer-implementos/pos-platform/pull/449).
- **El paquete se comprueba antes de tocar lo que corre.**
  - **Qué declara el paquete.** El SHA-256 de cada archivo que trae y un manifiesto generado al compilar: la versión del producto, el commit y, por app, su huella, el Node o el navegador que la corre, sus dependencias, el esquema de base que exige y los contratos que admite. Todo sale de fuentes que ya existen, y el mismo commit con las mismas opciones da los mismos bytes.
  - **Qué hace el servidor.** Rechaza, antes de construir, un paquete alterado, incompleto, de otra versión, de otras apps o para otro Node. Después construye las imágenes y, con todo todavía en marcha, la versión nueva lee en solo lectura cada base que va a migrar y dice si puede partir de ella. Si no puede, también se rechaza.
  - **Qué deja.** Un rechazo no detiene, migra ni reemplaza nada: nombra el motivo y qué hacer. Una instalación guarda el manifiesto de cada app, y el estado del ambiente muestra su versión, su huella y su esquema.
  - **Qué no dice.** No está firmado: descubre un paquete dañado o mezclado, no quién lo hizo. La firma y la custodia de su clave siguen pendientes en [F05-01](/guide/roadmap/phase-05/#work-f05-01).
  - **Estado.** Lo implementó [TASK-1616](https://github.com/developer-implementos/pos-platform/issues/1616), integrada en `main` el 24-12-2026 con [pos-platform#1672](https://github.com/developer-implementos/pos-platform/pull/1672), [pos-platform#1673](https://github.com/developer-implementos/pos-platform/pull/1673) y [pos-platform#1674](https://github.com/developer-implementos/pos-platform/pull/1674). Rige en QA desde el primer despliegue posterior, que antes prepara el servidor con esa versión.

## Riesgos aceptados

El responsable aceptó dos riesgos de seguridad de QA:

- uno sobre la cuenta del servidor;
- otro sobre los runners que ejecutan el job `deploy`, hasta que exista el pool de runners confiables `pos-trusted` ([TASK-207](https://github.com/developer-implementos/pos-platform/issues/207)).

Este repositorio es público: la descripción, el alcance y las mitigaciones de ambos riesgos se conservan en la [guía de operación del producto](https://github.com/developer-implementos/pos-platform/blob/25b28d02499506d89aeb1ebd09b7a3ba290511b6/tools/deploy/README.md#seguridad-del-despliegue).

## Relación con otras decisiones

- En QA se despliegan la API (`branch-api`) y el cliente web (`pos-web`).
- Los clientes de escritorio y móvil del [ADR-14](native-clients.md) se entregan con sus propios artefactos; este ADR no cambia esa entrega.
- El cliente web es el [ADR-21](web-client.md).
- El acceso sigue el [ADR-23](device-activation.md), integrado en `main` con TASK-412: jefatura abre el cliente web, elige «Activar este equipo» con el usuario y la contraseña inicial del administrador, elige su caja web, inicia sesión y cambia la contraseña inicial. Los archivos de registro de caja que generaba la preparación del servidor ya no se usan para el login.
- Con el [ADR-24](email-sign-in.md), integrado en `main` con TASK-416, la preparación del servidor exige `--admin-email` y `--admin-name`, sin valores por defecto, y jefatura entra con el correo. El primer equipo web se activa con la cuenta del administrador; los demás, con un código de un solo uso generado desde **Equipos de las cajas**. Si ningún administrador puede entrar, quien tiene la credencial propietaria del servidor emite una contraseña de un solo uso con `deploy recover-admin`. Un ambiente aprovisionado antes de TASK-416 se reinicia y se aprovisiona de nuevo.
- Producción y sus anillos pertenecen a [F06-03](/guide/roadmap/phase-06/#work-f06-03).

## Verificación

El 17-11-2026, con la rama de [pos-platform#408](https://github.com/developer-implementos/pos-platform/pull/408) (`25b28d0`):

- se preparó el servidor y se desplegó la API de `main` (`0a199cc`) por el comando forzado de la llave: migrate, check y provision terminaron y `/health/ready` respondió 200;
- el rol de jefatura, que TASK-1045 reemplazó después por la cuenta del equipo, leía con `verify-full` y no podía escribir; se rechazan una conexión sin TLS y la cuenta administradora por red;
- el legacy siguió respondiendo igual.

Esa evidencia no acredita:

- una corrida del workflow `Deploy` desde `main`, que será posible al integrar #408;
- el cliente web en QA, que espera [TASK-403](https://github.com/developer-implementos/pos-platform/issues/403);
- el DNS y el certificado corporativos;
- datos comerciales en QA ni la aceptación de jefatura.

La [guía de operación](https://github.com/developer-implementos/pos-platform/blob/25b28d02499506d89aeb1ebd09b7a3ba290511b6/tools/deploy/README.md) y la [ficha de la tarea](https://github.com/developer-implementos/pos-platform/blob/25b28d02499506d89aeb1ebd09b7a3ba290511b6/odd/tasks/qa-environment.md) del producto conservan el detalle técnico de esa revisión.

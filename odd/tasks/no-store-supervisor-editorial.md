# Documentación sin supervisor, testigo ni bandeja de pagos

Objetivo: que POS Docs describa las decisiones del «Registro de decisiones de negocio de la caja, 17-12-2026» donde todavía supone un supervisor, el testigo y la caja retenida en el cierre, el cierre ciego o una bandeja de pagos por conciliar. Issue de mantenimiento en POS Platform: [TASK-1475](https://github.com/developer-implementos/pos-platform/issues/1475). Es la Etapa 2 del traspaso; la Etapa 1 es [TASK-1439](https://github.com/developer-implementos/pos-platform/issues/1439) y la compatibilidad del portal, [TASK-1438](https://github.com/developer-implementos/pos-platform/issues/1438).
Rama: `work/task-1475-no-store-supervisor`, desde `origin/main` `65d6489`. Entrega: una PR editorial, que se integra después de las de TASK-1438 y TASK-1439.
Test runner: `node --test` mediante los scripts del repositorio, el build de Starlight y las comprobaciones de diagramas.
Clasificación: unidad sustancial, no inline. Enmienda seis ADR, agrega tres y cambia el modelo C4.

## Specs

- S1. Los ADR aceptados que suponen un supervisor se enmiendan, no se reescriben: «Estado» agrega qué ADR los enmienda y desde cuándo, y sólo cambia la parte afectada. La tabla de ADR de `docs/propuesta-arquitectura.md` lo dice en cada fila.
- S2. ADR-36, ADR-37 y ADR-38 entran como propuesta pendiente de la aceptación del responsable del producto, con los números del registro reexportado: 194 preguntas, 179 decididas y 15 abiertas; Q-112 es la venta en verde, decidida, y Q-63 sigue abierta. Tienen fila en la tabla de ADR y página en Starlight.
- S3. Las guías de fase y de recorrido describen lo implementado como implementado y aclaran la decisión vigente, con la issue que lo apaga (TASK-1463 a TASK-1473).
- S4. El modelo C4 muestra Cajero, Bodeguero y Administrador, sin supervisor; los derivados se regeneran con la herramienta del repositorio, sin editarlos a mano. El deck nombra los mismos actores.
- S5. No cambian la historia (`CHANGELOG.md`, fichas ODD anteriores), lo importado del producto ni los tres usos que no nombran una idea descartada: reintentar a ciegas, el supervisor de procesos y la bandeja de entrada o de salida. Cada coincidencia que queda tiene su justificación en la PR.

## Tasks

- [x] T1 · S1,S2 · route:inline · Enmendar los ADR, agregar los tres nuevos y registrarlos en la tabla y en Starlight · status:done · evidence: L2
- [x] T2 · S3 · route:inline · Corregir las guías de fase y de recorrido · status:done · evidence: L2
- [x] T3 · S4 · route:inline · Cambiar el modelo C4 y el deck, y regenerar los derivados · status:done · evidence: L2
- [ ] T4 · S1,S2,S3,S4,S5 · route:inline · Comprobaciones, lista de coincidencias y PR · status:in_progress · evidence: L2

## Log

- L1 · 2026-12-18 · Solicitud del responsable, literal:

> Etapa 2 (corrección editorial de pos-docs):
> Redacta la issue maintenance correspondiente y muéstramela antes de crearla.
> Después, en una rama nueva desde origin/main de pos-docs, aplica pos-docs-cambios-por-archivo.md secciones 1 a 3 y los borradores de los ADR, con los números ya corregidos: Q-112 como venta en verde y Q-63 abierta.
> Recuerda que los ADR aceptados se enmiendan, no se reescriben.
> Sin push. Al final, dame la lista de coincidencias que quedan, con su justificación.

- L2 · 2026-12-18 · Aplicado por el agente Claude Code. Se enmiendan los ADR-24 y ADR-29 a ADR-33; el ADR-29 también por N-01, la contraseña de 8 caracteres con una letra y un número. `cash-rounding.md` es una propuesta, así que sólo se corrige la frase. `device-agent.md` no nombra al supervisor y no cambia. En el modelo C4, la persona `supervisor` se reemplaza por `storekeeper` (Bodeguero) y `support` pasa a llamarse Administrador, con el mismo id. Los derivados se regeneraron con `render-c4.cjs --write`, `generate-excalidraw.cjs`, `check-excalidraw.cjs`, `generate-architecture-previews.cjs --verify`, `package-excalidraw.py` y `export-drawio.py`; el generador renueva `seed`, `versionNonce` y `updated` en todas las escenas, como en las regeneraciones anteriores. Espejo Engram: pendiente, el servidor no conecta.
- L3 · 2026-12-18 · El responsable creó la issue TASK-1475 y pidió tres ajustes: el ADR-29 queda sin la regla de contraseña de N-01, que se documentará al implementarla en TASK-1473 (se agregó allí como criterio); `servicios-ia-pos.md` dice «reporte de sólo lectura», como propone el ADR-38, y los ADR-36, ADR-37 y ADR-38 siguen como propuesta pendiente de aceptación, que se registra en la PR. La rama pasa a `work/task-1475-no-store-supervisor`.

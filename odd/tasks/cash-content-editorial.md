# Contenido nuevo de la caja: qué cambia, resumen, esquema, glosario y términos retirados

Objetivo: publicar en POS Docs el contenido nuevo del «Registro de decisiones de negocio de la caja, 17-12-2026»: la página «Qué cambia respecto de la caja actual», el resumen del proyecto de la caja, el análisis del esquema de datos, los términos nuevos del glosario y una comprobación editorial que impide que vuelvan los conceptos retirados. Es la Etapa 3 del traspaso; la Etapa 2 es [TASK-1475](https://github.com/developer-implementos/pos-platform/issues/1475), [PR #239](https://github.com/developer-implementos/pos-docs/pull/239). Issue de mantenimiento en POS Platform: [TASK-1476](https://github.com/developer-implementos/pos-platform/issues/1476).
Rama: `work/task-1476-cash-content`, desde `work/task-1475-no-store-supervisor` `da166e8`, porque enlaza los ADR-36 a ADR-38. Entrega: una PR editorial en borrador con base en la rama de la #239, que se integra después de ella.
Test runner: `node --test` mediante los scripts del repositorio y el build de Starlight.
Clasificación: unidad sustancial, no inline. Agrega tres páginas, una comprobación con pruebas y cambia el glosario.

## Specs

- S1. «Qué cambia» sigue al registro: Q-05 redactada en neutro como «control uniforme de permisos», sin describir debilidades de la caja actual; Q-112 como venta en verde, decidida; Q-63 abierta. Donde el borrador y el registro difieren, manda el registro. Se enlaza desde la portada y desde la vista de preguntas.
- S2. El resumen del proyecto y el análisis del esquema son síntesis de los documentos del 17-12-2026, con los números del registro (194 preguntas: 179 decididas y 15 abiertas). No publican secretos, nombres de personas, nombres de bases, volúmenes de datos ni el detalle de un hallazgo de seguridad. Lo construido se presenta como lectura del código a una fecha y las tablas nuevas como propuesta.
- S3. Los materiales se publican sólo si su lectura completa no encuentra secretos, datos reales de clientes ni detalle de hallazgos de seguridad, y si no contradicen al registro. Un PDF original no se edita.
- S4. El glosario define Cajero, Bodeguero, Administrador, Excepción, Cobro en duda, Cierre guiado, Número de comprobante, Parámetro por país y Registro de decisiones, cambia Perfil de usuario y remite «Supervisor (no existe)» al ADR-37.
- S5. `npm run editorial:check` falla cuando reaparece un término retirado (supervisor, testigo, cierre ciego, por conciliar, caja retenida) fuera de sus lugares permitidos, con las pruebas del borrador en `editorial:test`. Pasa sobre la rama: cada coincidencia justificada lleva la marca de línea y su justificación en la PR.
- S6. La prioridad de negocio en la vista de preguntas queda fuera: espera a que el bot importe el esquema 5.

## Tasks

- [x] T1 · S1 · route:inline · Página «Qué cambia» y enlaces desde la portada, la vista de preguntas y el ADR-36 · status:done · evidence: L2
- [x] T2 · S2 · route:inline · Páginas del resumen y del análisis del esquema · status:done · evidence: L2
- [x] T3 · S3 · route:inline · Lectura completa de los tres PDF · status:done · evidence: L2
- [x] T4 · S4 · route:inline · Glosario · status:done · evidence: L2
- [x] T5 · S5 · route:inline · Comprobación de términos retirados, pruebas y marcas · status:done · evidence: L2
- [ ] T6 · S1,S2,S3,S4,S5 · route:inline · Verificación completa, borrador de issue y de PR · status:in_progress · evidence: L2

## Log

- L1 · 2026-12-18 · Solicitud del responsable, literal:

> Etapa 3 (contenido nuevo de pos-docs):
> Redacta la issue maintenance y muéstramela antes de crearla.
> Prepara en local una rama desde work/task-1475-… (la de la #239), porque enlaza los ADR-36 a 38.
> Incluye la página «Qué cambia», con Q-05 redactado en neutro («Control uniforme de permisos»), Q-112 como venta en verde y Q-63 abierta. Incluye también las páginas «Resumen del proyecto» y «Análisis del esquema de datos», los materiales de traspaso-caja-2026-12-17/materiales/ (los PDF, no los Word, catalogados en portal/catalog.json), el glosario y la comprobación de términos retirados con sus pruebas.
> Antes de publicar los materiales, léelos completos: no deben contener secretos, datos reales de clientes ni el detalle de los hallazgos de seguridad.
> Sin la prioridad en la vista: esa espera a que el bot importe el esquema 5.
> Sin push. Dame la verificación completa y la lista de coincidencias de términos retirados.

- L2 · 2026-12-18 · Aplicado por el agente Claude Code. Las páginas son fuentes en `docs/` registradas en `content-map.mjs`, en el grupo «La caja nueva». «Resumen del proyecto» se titula «Resumen del proyecto de la caja», para no confundirse con el resumen del panel del proyecto. En «Qué cambia», Q-73 y Q-20 pasan a «Lo que se mantiene», porque el registro dice «como hoy». En el análisis del esquema, Q-38 (no se aceptan dólares en el piloto) y Q-60 (sin impuestos adicionales) reemplazan lo que el documento dejaba por confirmar, y se omiten los ID `T-`, que no existen en el registro. Los tres PDF se leyeron completos y no se publican: contienen detalle de hallazgos de seguridad del legacy, nombres de personas o el nombre de una base, y contradicen al registro en Q-63, Q-112 y en los conteos. La portada enlaza las páginas con una frase, porque la prueba de navegación fija sus seis tarjetas. La comprobación de términos encontró 49 coincidencias en 37 líneas; todas llevan la marca de línea. Espejo Engram: pendiente, el servidor no conecta.
- L3 · 2026-12-18 · El responsable aprobó la issue y la PR, y dejó fuera los materiales y el resumen público de seguridad, anotados como pendientes en la issue. Se creó TASK-1476 y la rama pasa a `work/task-1476-cash-content`. La PR se abre en borrador con base en la rama de la #239, `work/task-1475-no-store-supervisor`, para no arrastrar sus cambios.

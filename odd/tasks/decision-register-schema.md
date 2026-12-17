# Esquema 5 del registro de preguntas

Objetivo: que el portal importe el registro de preguntas en el esquema 4 vigente y en el 5, antes de que POS Platform lo reconcilie con el registro de decisiones de negocio. Issue: [TASK-1438](https://github.com/developer-implementos/pos-platform/issues/1438).
Rama: `work/task-1438-questions-schema-5`. Entrega: dos PR. La primera acepta los dos esquemas; la segunda retira el esquema 4 después de importar el 5.
Test runner: `node --test` mediante los scripts del repositorio y el build de Starlight.
Clasificación: unidad sustancial, no inline. Cambia el contrato de un snapshot entre dos repositorios.

## Specs

- S1. El esquema 4 se valida igual que antes: mismos identificadores, campos y mensajes. Sólo cambia el mensaje de versión no admitida, que nombra los dos esquemas. Checks: `npm run questions:test`, `npm run project-import:test`.
- S2. El esquema 5 acepta `Q-NN`, `N-NN`, `PE-NN`, `ES-NN` y `PP-NN`, ordenados por ese prefijo y después por número, con `businessTier` (`1`, `2`, `3` o `null`) y `country` (`cl_common`, `pe` o `es`). Rechaza cualquier otro prefijo, campo o valor. Checks: `npm run questions:test`.
- S3. Una regla enlaza una pregunta con cualquiera de esos identificadores y falla si la pregunta no está publicada. Checks: `npm run rules:test`.
- S4. La vista publicada no cambia con el corte vigente y se genera con un corte en el esquema 5. Checks: `npm run project:test`, `npm run project:check`.
- S5. Los snapshots de `portal/data/` no se editan a mano. Checks: revisión del diff.

## Tasks

- [x] T1 · S1,S2 · route:inline · Aceptar los dos esquemas en el validador · status:done · evidence: `portal/questions.mjs`, `portal/questions.test.mjs`
- [x] T2 · S3 · route:inline · Compartir los identificadores con las reglas · status:done · evidence: `portal/rules.mjs`, `portal/rules.test.mjs`
- [x] T3 · S2,S4 · route:inline · Probar la importación y que las pruebas de la vista no dependan del esquema del corte · status:done · evidence: `tools/sync-project-questions.test.mjs`, `portal/project-view.test.mjs`
- [ ] T4 · S1 · route:inline · Retirar el esquema 4 en una segunda PR, después de importar el 5 · status:pending · evidence: POS Platform todavía no publica el esquema 5.

## Log

- L1 · 2026-12-17 · Solicitud original del responsable, literal en lo que corresponde a esta unidad:

> Apruebo el plan, con la PR de compatibilidad de pos-docs primero.

> Prepara en local la rama de compatibilidad de pos-docs (issue 1), sin push ni PR, con sus pruebas y comprobaciones.

- L2 · 2026-12-17 · El importador automático falla completo ante un registro que no valida, así que la compatibilidad debe estar en `main` antes de que POS Platform integre el esquema 5. Se conserva la lectura del esquema 4, como hizo TASK-339 al pasar del 3 al 4.
- L3 · 2026-12-17 · El registro de origen no separa Chile de lo común a todos los países. `country` usa `cl_common` para ese grupo, sin inferir cuál de los dos corresponde.
- L4 · 2026-12-17 · Un ensayo con el corte publicado convertido al esquema 5, fuera del repositorio, encontró una prueba de la vista que sólo reconocía anclas `q-NN`. Se corrigió para cualquier prefijo.
- L5 · 2026-12-17 · Espejo pendiente: Engram no está disponible en esta sesión.

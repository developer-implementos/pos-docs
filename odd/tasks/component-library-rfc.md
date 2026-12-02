# RFC de la biblioteca de componentes de los clientes

Objetivo: registrar como ADR-35, en forma de propuesta (RFC), la adopción de implementos-ui como biblioteca de componentes de los clientes del POS. Incluye la estrategia, las alternativas, los riesgos y el plan de trabajo de [TASK-968](https://github.com/developer-implementos/pos-platform/issues/968).
Rama: `work/task-968-implementos-ui-adr`. Entrega: una PR editorial. La implementación sale en POS Platform por TASK-969 a TASK-980, coordinadas por la ficha `odd/tasks/implementos-ui-migration.md` del producto.
Test runner: `node --test` mediante los scripts del repositorio y el build de Starlight.
Clasificación: unidad sustancial, no inline. Propone cambiar la biblioteca de componentes y la versión de Angular de todos los clientes.

## Specs

- S1. Pedido literal del responsable: «yo lo instalaría y migraría a angular 22», «pero nosotros no usamos primeng22, usamos implementos-ui» y «si. has todo eso de forma enterprise-grade, sin parches y como lo harian las bigtechs». `docs/decisions/component-library.md` registra el ADR-35 con la decisión propuesta, la evidencia, la estrategia, la seguridad y la operación, las alternativas descartadas, el plan de trabajo con sus issues y lo que queda abierto.
- S2. La decisión es localizable: la fila ADR-35 en `docs/propuesta-arquitectura.md` y la entrada en `apps/starlight/content-map.mjs` y su barra lateral. Checks: `npm run verify`.
- S3. El contenido es apto para un repositorio público: sin hosts, IP, dominios internos, cuentas, correos ni credenciales. Checks: revisión del diff.

## Tasks

- [x] T1 · S1,S3 · route:inline · Redactar el ADR-35 · status:done · evidence: `docs/decisions/component-library.md`
- [x] T2 · S2 · route:inline · Registrar la decisión en la propuesta y en la barra lateral · status:done · evidence: `docs/propuesta-arquitectura.md`, `apps/starlight/content-map.mjs`
- [x] T3 · S1,S2,S3 · route:inline · Ejecutar las comprobaciones editoriales y de build, y abrir la PR · status:done · evidence: `npm run verify` en verde y PR https://github.com/developer-implementos/pos-docs/pull/202

## Log

- L1 · 2026-12-02 · Solicitud original del responsable del producto, literal:

> yo lo instalaría y migraría a angular 22.

Luego, literales: «pero nosotros no usamos primeng22, usamos implementos-ui» y «si. has todo eso de forma enterprise-grade, sin parches y como lo harian las bigtechs».

- L2 · 2026-12-02 · Evidencia leída en implementos-ui (`a89c871495`) y en el producto (`2f606788`): la biblioteca tiene dos capas, el motor (bifurcación MIT de PrimeNG 21, con selectores `p-*` y un schematic de migración) y la capa de diseño `ui-*`; ambas exigen Angular 22 y se publican como `1.0.0-next.1`, en privado, en GitHub Packages. PrimeNG 22 dejó de ser MIT. El producto importa PrimeNG en 83 archivos. Los componentes compuestos de la empresa usan Font Awesome, y el POS usa Phosphor.
- L3 · 2026-12-02 · El responsable del producto aceptó el ADR-35 y decidió la iconografía, literal: «acepto todo lo que necesites. usaremos font-awesome pro. ayudame con todo lo pendiente de forma enterprise-grade, sin parches y como loharian las bigtechs». El estado pasa a aceptado en la decisión y en la tabla de la propuesta. La iconografía es Font Awesome Pro (familia Sharp) desde su registro privado, empaquetada con el artefacto; su ejecución es TASK-989.

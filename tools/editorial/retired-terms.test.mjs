import assert from 'node:assert/strict';
import test from 'node:test';
import { allowMarker, findRetiredTerms, formatFinding } from './retired-terms.mjs';

const page = 'docs/flows/cash.md';
const terms = (text, file = page) => findRetiredTerms(file, text).map(finding => finding.term);

test('a store supervisor who approves fails', () => {
  const [finding] = findRetiredTerms(page, 'Línea uno\nEl supervisor aprueba el cierre.');
  assert.deepEqual({ ...finding }, { file: page, line: 2, term: 'supervisor', text: 'supervisor' });
  assert.match(formatFinding(finding), /^Término retirado «supervisor» en docs\/flows\/cash\.md:2\. .*ADR-37, ADR-38.*termino-retirado: permitido/u);
});

test('a process supervisor and the scheduler component pass', () => {
  assert.deepEqual(terms('El supervisor de procesos reinicia el worker.'), []);
  assert.deepEqual(terms('Los supervisores de procesos vigilan el host.'), []);
  assert.deepEqual(terms('El Planificador y supervisor programa los trabajos.'), []);
});

test('retrying blindly is not a blind closing', () => {
  assert.deepEqual(terms('Un pago incierto no se reintenta a ciegas.'), []);
  assert.deepEqual(terms('El cajero hace un cierre a ciegas.'), ['cierre ciego']);
  assert.deepEqual(terms('Con conteo ciego no ve lo esperado.'), ['cierre ciego']);
});

test('a line marked as a legacy quotation passes', () => {
  assert.deepEqual(terms(`El legacy pedía un testigo y una caja retenida. <!-- ${allowMarker} -->`), []);
});

test('each retired term fails outside its allowed place', () => {
  assert.deepEqual(terms('Cierre con testigo.'), ['testigo']);
  assert.deepEqual(terms('Pagos por conciliar en una bandeja.'), ['por conciliar']);
  assert.deepEqual(terms('La caja retenida espera.'), ['caja retenida']);
  assert.deepEqual(terms('La caja queda retenida por un cierre.'), ['caja retenida']);
});

test('ADR-37, ADR-38, the glossary row and the legacy analysis keep their own terms', () => {
  assert.deepEqual(terms('Sin supervisor, testigo ni caja retenida; sin cierre ciego.', 'docs/decisions/no-store-supervisor.md'), []);
  assert.deepEqual(terms('No hay bandeja de pagos por conciliar.', 'docs/decisions/payment-in-doubt.md'), []);
  assert.deepEqual(terms('Un supervisor concilia.', 'docs/decisions/payment-in-doubt.md'), ['supervisor']);
  assert.deepEqual(terms('| Supervisor (no existe) | La caja no tiene supervisor. |', 'apps/starlight/src/content/docs/glossary.md'), []);
  assert.deepEqual(terms('El legacy hace un cierre ciego.', 'docs/analisis-repositorios/mountain-implementos.md'), []);
  assert.deepEqual(terms('El legacy tiene supervisor.', 'docs/analisis-repositorios/mountain-implementos.md'), ['supervisor']);
});

test('links to ADR-37 and URLs are not prose', () => {
  assert.deepEqual(terms('Ver [ADR-37](decisions/no-store-supervisor.md) y /guide/architecture/no-store-supervisor/.'), []);
  assert.deepEqual(terms('Ver [el supervisor](https://example.com/supervisor).'), ['supervisor']);
});

test('history, imported data, generated diagrams and other files are out of scope', () => {
  for (const file of ['CHANGELOG.md', 'odd/tasks/x.md', 'portal/data/project-questions.json', 'data/product-reference/a.md', 'docs/diagramas-excalidraw/a.excalidraw', 'docs/diagramas-drawio/a.drawio', 'docs/a.svg', 'docs/diagramas-excalidraw/previews/a.md', 'tools/diagrams/c4-layouts.json', 'README.md', 'portal/project-view.mjs']) {
    assert.deepEqual(terms('El supervisor aprueba con testigo.', file), [], file);
  }
  for (const file of ['docs/a.mmd', 'apps/starlight/src/content/docs/a.mdx', 'presentations/architecture/deck.json', 'tools/diagrams/models/c4-data.js']) {
    assert.deepEqual(terms('El supervisor aprueba.', file), ['supervisor'], file);
  }
});

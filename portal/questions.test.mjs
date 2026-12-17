import assert from 'node:assert/strict';
import test from 'node:test';
import { productRepository } from './follow-up.mjs';
import { compareQuestionIds, csvIds, decisionOutcomes, deriveQuestions, internalReferences, officialHosts, questionKinds, questionStates, questionsContentHash, recommendationStatuses, validateQuestionsContent } from './questions.mjs';

const revision = 'c'.repeat(40);
const audit = 'delivery/reviews/pos-parity-2026-11-10';
const phase = (id, title) => ({ id, title, href: `/guide/roadmap/${id}/` });
const work = (id, phaseId, phaseTitle, title) => ({ id, phase: phaseId, phaseTitle, title, href: `/guide/roadmap/${phaseId}/#work-${id.toLowerCase()}` });
const progress = () => ({
  phases: [phase('phase-01', 'Venta'), phase('phase-02', 'Cobro'), phase('phase-04', 'Operación')],
  workPackages: [
    work('F01-01', 'phase-01', 'Venta', 'Identidad'),
    work('F01-09', 'phase-01', 'Venta', 'Venta en espera'),
    work('F01-10', 'phase-01', 'Venta', 'Cupones'),
    work('F02-04', 'phase-02', 'Cobro', 'Pagos'),
    work('F04-01', 'phase-04', 'Operación', 'Notas de crédito'),
    work('F04-08', 'phase-04', 'Operación', 'Atribución'),
  ],
});
/** The catalog of schema 4: a stable key, the name the view shows and what the role decides. */
const roles = () => [
  { key: 'comercial', name: 'Comercial', responsibility: 'Precios, promociones, cupones y clientes' },
  { key: 'operaciones', name: 'Operaciones de tiendas', responsibility: 'Operación de las sucursales y sus cajas' },
  { key: 'finanzas', name: 'Finanzas', responsibility: 'Control de gestión y reportes financieros' },
  { key: 'producto', name: 'Producto POS Platform', responsibility: 'Alcance y comportamiento del producto' },
  { key: 'legal', name: 'Legal y Protección de datos', responsibility: 'Datos personales y cumplimiento legal' },
];
/** The agent's proposal, with the content of the fixture of tools/check-business-questions.test.mjs in POS Platform. */
const recommendation = (fields = {}) => ({
  answer: 'La exclusión aplica sólo a las líneas de la OV; un cupón manual sigue disponible para el resto de la cesta.',
  scope: 'country',
  default: 'Cupón manual habilitado para las líneas sin OV',
  rationale: 'Separa la regla comercial de la OV del cupón; cada país define sus promociones.',
  basis: ['practice', 'architecture'],
  references: [{ label: 'Fiscalidad y documentos por país', url: 'https://pos-docs-starlight.vercel.app/guide/proposal/fiscal-compliance/' }],
  sources: ['delivery/specs/F01-01.md#L34'],
  agent: 'Claude Code · TASK-314',
  proposedOn: '2026-11-10',
  ...fields,
});
/** A final decision, as an agent records it from the business decision document. */
const decision = (fields = {}) => ({
  answer: 'Sí: la autorización se exige en servidor para cada acción (F01-01)',
  decidedBy: 'Producto',
  decidedOn: '2026-11-10',
  source: 'Ficha F01-01 del producto',
  outcome: null,
  ...fields,
});
const question = (id, fields = {}) => ({
  id,
  topic: 'Cupones',
  question: `¿Pregunta ${id}?`,
  kind: 'rule',
  state: 'open',
  currentAnswer: 'Legacy: el campo de cupón se deshabilita con cualquier línea de OV.',
  answerSources: ['code'],
  auditRefs: ['C-30'],
  parityRefs: ['P-14'],
  sources: [],
  decider: 'comercial',
  consulted: [],
  owner: null,
  followUp: 'FOLLOWUP-005',
  workPackages: ['F01-10'],
  priority: 'P1',
  reviewedOn: '2026-11-10',
  recommendation: null,
  decision: null,
  ...fields,
});
/**
 * Schema 4: Q-01, Q-02 and Q-10 are open rules, Q-01 with the agent's recommendation; Q-03 was decided
 * without one, Q-04 is an answered fact and Q-05 a decision that adapts its recommendation.
 */
const content = () => ({
  schemaVersion: 4,
  reviewedOn: '2026-11-10',
  audit,
  roles: roles(),
  items: [
    question('Q-01', { workPackages: ['F04-08', 'F01-10'], recommendation: recommendation() }),
    question('Q-02', { priority: 'P2', workPackages: ['F01-09'], decider: 'operaciones' }),
    question('Q-03', { state: 'decided', answerSources: ['spec'], sources: ['delivery/specs/F01-01.md#L34'], decider: 'producto', followUp: null, workPackages: ['F01-01'], decision: decision() }),
    question('Q-04', { kind: 'fact', state: 'answered', answerSources: ['data'], workPackages: ['F04-01'], decider: 'finanzas' }),
    question('Q-05', { state: 'decided', priority: 'P3', workPackages: ['F04-08'], owner: 'pymimtos', recommendation: recommendation({ scope: 'core', default: null }), decision: decision({ answer: 'El cupón manual se habilita en todos los países para las líneas sin OV.', decidedBy: 'Comité comercial', source: 'Acta de decisiones comerciales del 10 de noviembre de 2026', outcome: 'adapted' }) }),
    question('Q-10', { workPackages: ['F02-04'], priority: 'P1', followUp: 'FOLLOWUP-017' }),
  ],
  merged: [],
});
const snapshot = (value = content(), integration = { reference: 'main', included: true }) => ({
  schemaVersion: 1,
  source: { repository: productRepository, revision, path: 'delivery/business-questions.json', sha256: questionsContentHash(value) },
  integration,
  content: value,
});
const followUp = () => ({ items: [{ id: 'FOLLOWUP-005', summary: 'Confirmar reglas de cupones', state: 'open' }] });
const derive = (mutate = () => {}, model = followUp(), base = content) => {
  const value = base();
  mutate(value);
  return deriveQuestions(snapshot(value), progress(), model);
};
const context = () => ({ workPackageIds: progress().workPackages.map(item => item.id) });
/**
 * The message, character for character, as its first line: POS Platform reports the same text, and
 * Node appends the compared values after it when an equality assertion fails.
 */
const reports = text => error => {
  assert.equal(error.message.split('\n')[0], text);
  return true;
};

test('groups each question in the earliest phase of its packages and orders by phase, priority and id', () => {
  const before = progress();
  const input = progress();
  const model = deriveQuestions(snapshot(), input, followUp());
  assert.deepEqual(input, before, 'Deriving questions never changes the roadmap projection');
  assert.deepEqual(model.groups.map(group => group.id), ['phase-01', 'phase-02', 'phase-04']);
  assert.deepEqual(model.groups.map(group => group.title), ['Venta', 'Cobro', 'Operación']);
  assert.equal(model.groups[0].href, '/guide/roadmap/phase-01/');
  assert.deepEqual(model.groups.map(group => group.items.map(item => item.id)), [['Q-01', 'Q-03', 'Q-02'], ['Q-10'], ['Q-04', 'Q-05']]);
  assert.deepEqual(model.items.map(item => item.id), ['Q-01', 'Q-03', 'Q-02', 'Q-10', 'Q-04', 'Q-05']);
  const first = model.items[0];
  assert.equal(first.phase, 'phase-01', 'F01-10 precedes F04-08 even when listed second');
  assert.deepEqual(first.phases, ['phase-01', 'phase-04']);
  assert.deepEqual(first.packages.map(item => item.id), ['F04-08', 'F01-10'], 'Packages keep the order of the registry');
  assert.equal(first.packages[1].title, 'Cupones');
});

test('orders identifiers numerically within the same phase and priority', () => {
  const model = derive(value => {
    value.items = [question('Q-09'), question('Q-10'), question('Q-100')];
  });
  assert.deepEqual(model.items.map(item => item.id), ['Q-09', 'Q-10', 'Q-100']);
});

test('names the kinds, the states, the recommendation filter and the outcomes of the registry', () => {
  assert.deepEqual(questionKinds, { fact: 'Hecho', rule: 'Regla' });
  assert.deepEqual(questionStates, { open: 'Abierta', answered: 'Respondida', decided: 'Decidida' });
  assert.deepEqual(recommendationStatuses, { present: 'Con recomendación', none: 'Sin recomendación' });
  assert.deepEqual(decisionOutcomes, { adopted: 'Adopta la recomendación', adapted: 'Ajusta la recomendación', rejected: 'Descarta la recomendación' });
});

test('counts states, pending decisions, recommendations and outcomes without inferring owners or decisions', () => {
  const model = derive();
  assert.deepEqual(model.counts, { total: 6, open: 3, answered: 1, decided: 2, pendingDecision: 3, unassigned: 5, merged: 0, recommended: 2, unrecommended: 2, adopted: 0, adapted: 1, rejected: 0 });
  assert.deepEqual(model.deciders, [['comercial', 'Comercial'], ['finanzas', 'Finanzas'], ['operaciones', 'Operaciones de tiendas'], ['producto', 'Producto POS Platform']].map(([key, name]) => ({ key, name })), 'The roles that decide, by name; Legal decides nothing');
  assert.deepEqual(model.merged, []);
  assert.equal(model.reviewedOn, '2026-11-10');
  assert.equal(model.audit, audit);
  assert.deepEqual(model.integration, { reference: 'main', included: true });
  const openFact = derive(value => { value.items[3].state = 'open'; });
  assert.equal(openFact.counts.pendingDecision, 3, 'A fact still to be answered awaits evidence, not a decision');
  for (const outcome of ['adopted', 'rejected']) {
    const counts = derive(value => { value.items[4].decision.outcome = outcome; }).counts;
    assert.deepEqual([counts.adopted, counts.adapted, counts.rejected], ['adopted', 'adapted', 'rejected'].map(name => Number(name === outcome)));
  }
});

test('derives the recommendation status and keeps the decision and the recommendation it came from', () => {
  const model = derive();
  const item = id => model.items.find(entry => entry.id === id);
  const status = id => item(id).recommendationStatus;
  assert.deepEqual(['Q-01', 'Q-02', 'Q-03', 'Q-04', 'Q-05', 'Q-10'].map(status), ['present', 'none', 'not_applicable', 'not_applicable', 'present', 'none'], 'A fact, or a rule decided without a recommendation, has none pending');
  assert.deepEqual(model.scopes, ['core', 'country'], 'Scopes follow the configuration order, from the core to the register');
  assert.equal(item('Q-01').state, 'open', 'A recommendation leaves the rule open');
  assert.equal(item('Q-01').decision, null);
  assert.deepEqual(item('Q-01').recommendation, recommendation());
  assert.deepEqual(item('Q-05').decision, content().items[4].decision);
  assert.deepEqual(item('Q-05').recommendation, recommendation({ scope: 'core', default: null }), 'A decision keeps the recommendation it came from');
  assert.deepEqual(item('Q-03').decision, decision());
});

test('links only follow-ups present in the published follow-up snapshot', () => {
  const model = derive();
  assert.equal(model.items.find(item => item.id === 'Q-01').followUpAction.summary, 'Confirmar reglas de cupones');
  assert.equal(model.items.find(item => item.id === 'Q-10').followUpAction, null, 'An unpublished follow-up stays as text');
  assert.equal(model.items.find(item => item.id === 'Q-03').followUpAction, null);
  assert.equal(derive(() => {}, null).items[0].followUpAction, null, 'Without a follow-up snapshot no action is linked');
});

test('keeps a pre-integration revision identified as such', () => {
  const model = deriveQuestions(snapshot(content(), { reference: 'main', included: false }), progress(), followUp());
  assert.equal(model.integration.included, false);
  for (const integration of [{ reference: 'develop', included: false }, { reference: 'main', included: 'no' }, { reference: 'main' }, null]) {
    assert.throws(() => deriveQuestions(snapshot(content(), integration), progress(), followUp()), /integration/i, JSON.stringify(integration));
  }
});

test('validates provenance and content hash like the other project snapshots', () => {
  const mutations = [
    [value => { value.source.repository = 'https://github.com/example/pos-platform'; }, /corporate product repository/],
    [value => { value.source.path = 'delivery/follow-ups.json'; }, /source path/],
    [value => { value.source.revision = 'main'; }, /immutable revision/],
    [value => { value.content.items[0].question = 'Cambio sin revisar'; }, /hash mismatch/],
    [value => { value.schemaVersion = 2; }, /snapshot schema/],
    [value => { value.extra = true; }, /Questions snapshot: unexpected or missing fields/],
  ];
  for (const [mutate, pattern] of mutations) {
    const value = snapshot();
    mutate(value);
    assert.throws(() => deriveQuestions(value, progress(), followUp()), pattern);
  }
});

test('applies the product validation rules to the published content', () => {
  const rejects = (mutate, pattern) => assert.throws(() => derive(mutate), pattern);
  for (const version of [1, 2, 3, 6, '4']) rejects(value => { value.schemaVersion = version; }, reports('questions: unsupported schema version; expected 4 or 5'));
  rejects(value => { value.items[0].extra = true; }, reports('questions.items[0]: unexpected or missing fields'));
  rejects(value => { value.items[0].validation = null; }, reports('questions.items[0]: unexpected or missing fields'));
  rejects(value => { delete value.items[0].decision; }, reports('questions.items[0]: unexpected or missing fields'));
  rejects(value => { delete value.items[0].recommendation; }, reports('questions.items[0]: unexpected or missing fields'));
  rejects(value => { value.items[1].id = 'Q-01'; }, /duplicate question ID/);
  rejects(value => { value.items.reverse(); }, /out of order/);
  rejects(value => { value.items[0].id = 'Q1'; }, /expected Q-NN/);
  rejects(value => { value.items[0].answerSources = []; }, /Q-01\.answerSources/);
  rejects(value => { value.items[0].answerSources = ['rumor']; }, /unsupported source rumor/);
  rejects(value => { value.items[0].answerSources = ['code', 'code']; }, /duplicate entries/);
  rejects(value => { value.items[0].priority = 'P0'; }, /Q-01\.priority/);
  rejects(value => { value.items[0].workPackages = []; }, /nonempty package list/);
  rejects(value => { value.items[0].workPackages = ['F09-99']; }, /unknown package F09-99/);
  rejects(value => { value.items[0].followUp = 'FOLLOWUP-5'; }, /Q-01\.followUp/);
  rejects(value => { value.items[0].owner = '@pymimtos'; }, /Q-01\.owner/);
  rejects(value => { value.items[0].auditRefs = ['X-01']; }, /Q-01\.auditRefs/);
  rejects(value => { value.items[0].parityRefs = ['C-30']; }, /Q-01\.parityRefs/);
  rejects(value => { value.items[0].sources = ['tmp/private/evidencia.md']; }, /tmp\//);
  rejects(value => { value.items[0].sources = ['../outside.md']; }, /relative repository path/);
  rejects(value => { value.items[0].sources = ['delivery/specs/F01-01.md#L1#L2']; }, /relative repository path/);
  rejects(value => { value.audit = '/absolute/audit'; }, /questions\.audit/);
  rejects(value => { value.items[0].reviewedOn = '2026-11-11'; }, /reviewed after registry review/);
  rejects(value => { value.items[0].reviewedOn = '2026-02-30'; }, /invalid date/);
  rejects(value => { value.items[0].question = ' Pregunta con espacios '; }, /single-line text/);
  rejects(value => { value.items[0].currentAnswer = 'Primera línea\nsegunda línea'; }, /single-line text/);
});

test('applies the kind, state and decision rules with the messages of POS Platform', () => {
  // Character for character, the messages of tools/check-business-questions.mjs in POS Platform (S4).
  const rejects = (mutate, text) => assert.throws(() => derive(mutate), reports(text));
  const decided = mutate => value => mutate(value.items[2].decision, value);
  const adapted = mutate => value => mutate(value.items[4].decision, value);
  rejects(value => { value.items[0].kind = 'decision'; }, 'Q-01.kind: expected fact or rule');
  rejects(value => { value.items[0].kind = 'policy'; }, 'Q-01.kind: expected fact or rule');
  rejects(value => { value.items[0].state = 'validated'; }, 'Q-01.state: expected open, answered or decided');
  rejects(value => { value.items[0].state = 'answered'; }, 'Q-01: an answered record must be a fact; rules need a decision');
  rejects(value => { Object.assign(value.items[3], { state: 'decided', decision: decision() }); }, 'Q-04: a fact is answered with evidence; only a rule is decided');
  rejects(value => { value.items[3].state = 'decided'; }, 'Q-04: a fact is answered with evidence; only a rule is decided');
  rejects(value => { value.items[1].state = 'decided'; }, 'Q-02: a decided record must declare its decision');
  rejects(value => { value.items[1].decision = decision(); }, 'Q-02: only a decided record declares a decision');
  rejects(value => { value.items[3].decision = decision(); }, 'Q-04: only a decided record declares a decision');
  rejects(value => { value.items[3].recommendation = recommendation(); }, 'Q-04: a fact is answered with evidence; only a rule carries a recommendation');
  rejects(value => { value.items[2].decision = 'Producto lo decidió en la ficha'; }, 'Q-03.decision: expected object');
  rejects(value => { value.items[2].decision = []; }, 'Q-03.decision: expected object');
  rejects(decided(item => { item.note = 'Sin observaciones'; }), 'Q-03.decision: unexpected or missing fields');
  rejects(decided(item => { delete item.outcome; }), 'Q-03.decision: unexpected or missing fields');
  rejects(value => { value.items[0].recommendation = 'Separar el cupón de la OV'; }, 'Q-01.recommendation: expected object');
  rejects(value => { Object.assign(value.items[0].recommendation, { author: { kind: 'agent', name: 'Claude Code · TASK-314' }, endorsement: null }); }, 'Q-01.recommendation: unexpected or missing fields');
  for (const field of ['answer', 'decidedBy', 'source']) {
    rejects(decided(item => { item[field] = ` ${item[field]} `; }), `Q-03.decision.${field}: required single-line text without control characters`);
    rejects(decided(item => { item[field] = 'a'.repeat(2001); }), `Q-03.decision.${field}: at most 2000 characters, the limit that POS Docs publishes`);
    rejects(decided(item => { item[field] = 'Acta guardada en imp-actas-01'; }), `Q-03.decision.${field}: "imp-actas-01" is a corporate host name; POS Docs publishes this text, so describe the role instead`);
  }
  rejects(value => { value.items[0].recommendation.agent = ''; }, 'Q-01.recommendation.agent: required single-line text without control characters');
  rejects(value => { value.items[0].recommendation.agent = 'b'.repeat(2001); }, 'Q-01.recommendation.agent: at most 2000 characters, the limit that POS Docs publishes');
  rejects(decided(item => { item.decidedOn = '10-11-2026'; }), 'Q-03.decision.decidedOn: expected ISO date');
  rejects(decided(item => { item.decidedOn = '2026-02-30'; }), 'Q-03.decision.decidedOn: invalid date');
  rejects(decided(item => { item.decidedOn = '2026-11-11'; }), 'Q-03.decision: decided after the item review; review the item again');
  rejects(decided(item => { item.source = 'https://docs.example.com/actas/2026-11-10'; }), 'Q-03.decision.source: cite the decision document by name and date; it is not linked');
  rejects(decided(item => { item.outcome = 'adopted'; }), 'Q-03.decision.outcome: null when there was no recommendation');
  rejects(adapted(item => { item.outcome = 'accepted'; }), 'Q-05.decision.outcome: expected adopted, adapted or rejected');
  rejects(adapted(item => { item.outcome = null; }), 'Q-05.decision.outcome: expected adopted, adapted or rejected');
  rejects(adapted(item => { item.decidedOn = '2026-11-09'; }), 'Q-05.decision: decided before its recommendation was proposed');
});

test('accepts what the registry allows a decision to be', () => {
  assert.doesNotThrow(() => derive(value => { value.items[2].sources = []; }), 'A decision no longer cites a source under delivery/specs/');
  assert.doesNotThrow(() => derive(value => { value.items[3].state = 'open'; }), 'A fact may still await its answer');
  assert.doesNotThrow(() => derive(value => { value.items[2].decision.source = 'Acta del comité de producto, 10 de noviembre de 2026'; }));
  for (const outcome of ['adopted', 'adapted', 'rejected']) assert.doesNotThrow(() => derive(value => { value.items[4].decision.outcome = outcome; }), outcome);
  // A decision taken before the agent proposed anything neither adopts, adapts nor rejects it.
  assert.doesNotThrow(() => derive(value => { Object.assign(value.items[4].decision, { decidedOn: '2026-11-09', outcome: null }); }));
});

test('applies the product rules to the recommendations', () => {
  const rejects = (mutate, pattern) => assert.throws(() => derive(mutate), pattern);
  const first = mutate => value => mutate(value.items[0].recommendation, value);
  assert.doesNotThrow(() => derive());
  rejects(first(item => { item.confidence = 'alta'; }), /Q-01\.recommendation: unexpected or missing fields/);
  rejects(first(item => { item.scope = 'global'; }), /Q-01\.recommendation\.scope: expected core, country, legal_entity, branch or register/);
  rejects(first(item => { item.scope = 'core'; }), /Q-01\.recommendation\.default: a core rule is the same in every country and has no default/);
  rejects(first(item => { item.default = null; }), /Q-01\.recommendation\.default: a configurable rule states its recommended default/);
  rejects(first(item => { item.basis = ['opinion']; }), /Q-01\.recommendation\.basis: unsupported basis opinion/);
  rejects(first(item => { item.basis = []; }), /Q-01\.recommendation\.basis: expected nonempty list/);
  rejects(first(item => { item.basis = ['regulation']; }), /Q-01\.recommendation\.references: a recommendation grounded in a regulation cites an official source/);
  rejects(first(item => { item.references = []; item.sources = []; }), /Q-01\.recommendation: a recommendation grounded in the architecture cites the spec, ADR or proposal it follows/);
  for (const url of ['http://www.sii.cl/circular.pdf', 'https://www.sii.cl:443/circular.pdf', 'https://localhost/manual', 'https://docs.localhost/manual', 'https://127.0.0.1/manual', 'https://[::1]/manual', 'https://localhost./manual', 'https://docs.localhost./manual']) {
    rejects(first(item => { item.references[0].url = url; }), /Q-01\.recommendation\.references\[0\]\.url: expected a public HTTPS URL without credentials or port/);
  }
  rejects(first(item => { item.references.push({ ...item.references[0] }); }), /Q-01\.recommendation\.references: duplicate URL/);
  rejects(first(item => { item.sources = ['tmp/private/evidencia.md']; }), /Q-01\.recommendation\.sources\[0\]: tmp\//);
  rejects(first(item => { item.proposedOn = '2026-11-11'; }), /Q-01\.recommendation: proposed after the item review/);
  rejects(first(item => { item.answer = 'Consultar imp-nueva-caja antes de vender.'; }), /Q-01\.recommendation\.answer: "imp-nueva-caja" is a corporate host name; POS Docs publishes this text/);
  rejects(first(item => { item.references[0].url = 'https://docs.caja-01.local/manual'; }), /Q-01\.recommendation\.references\[0\]\.url: ".*caja-01\.local" is a internal domain/);
  rejects(first(item => { item.rationale = 'b'.repeat(2001); }), /Q-01.recommendation.rationale: at most 2000 characters, the limit that POS Docs publishes/);
  rejects(value => { value.items[0].currentAnswer = 'a'.repeat(2001); }, /Q-01.currentAnswer: at most 2000 characters, the limit that POS Docs publishes/);
  assert.doesNotThrow(() => derive(value => { value.items[0].currentAnswer = 'a'.repeat(2000); }));
  const official = url => first(item => { item.basis = ['regulation']; item.references = [{ label: 'Norma', url }]; });
  assert.doesNotThrow(() => derive(official('https://cpe.sunat.gob.pe/sistema_emision/see_contribuyente')));
  rejects(official('https://sii.cl.example.com/circular.pdf'), /cites an official source/);
  assert.ok(officialHosts.includes('sii.cl') && officialHosts.includes('europa.eu'));
});

test('checks recommendation sources only when the import provides the product context', () => {
  const value = content();
  value.items[0].recommendation.sources = ['delivery/specs/F09-99.md'];
  assert.doesNotThrow(() => validateQuestionsContent(structuredClone(value), context()));
  assert.throws(() => validateQuestionsContent(structuredClone(value), { ...context(), sourceExists: () => false }), /Q-01\.recommendation\.sources\[0\]: delivery\/specs\/F09-99\.md is not a repository file/);
});

test('rejects text that would publish infrastructure, as the product validator does', () => {
  for (const [field, text, kind] of [
    ['currentAnswer', 'Responde en 192.168.211.50 desde la sucursal.', 'private IPv4 address'],
    ['question', '¿Se consulta imp-nueva-caja antes de vender?', 'corporate host name'],
    ['topic', 'Acceso por onprem-3', 'fleet SSH alias'],
    ['decider', 'Equipo de ci.implementos.internal', 'internal domain'],
  ]) {
    assert.throws(() => derive(value => { value.items[0][field] = text; }), new RegExp(`Q-01\\.${field}: ".+" is a ${kind}; POS Docs publishes this text`));
  }
  assert.throws(() => derive(value => { value.items[2].decision.answer = 'Confirmado en caja-01.local.'; }), /Q-03\.decision\.answer: ".+" is a internal domain/);
});

test('recognizes internal references exactly as POS Platform and accepts lookalikes', () => {
  assert.deepEqual(internalReferences('Base en 10.0.4.17:5432 y nodo 100.101.2.3.'), [{ kind: 'private IPv4 address', match: '10.0.4.17' }, { kind: 'private IPv4 address', match: '100.101.2.3' }]);
  for (const text of [
    'Hallazgos IMP-01 a IMP-03 del análisis de impresión.',
    'El servidor de laboratorio escucha en 127.0.0.1 y en localhost.',
    'Windows 10.0.22631.4460 y .NET 10.0.403; Node 22.23.3 y PostgreSQL 18.6.',
    'Las direcciones 8.8.8.8 y 172.32.0.1 no son privadas.',
    'Ver https://pos-docs-starlight.vercel.app/project/ y github.com/developer-implementos.',
  ]) assert.deepEqual(internalReferences(text), [], text);
});

test('checks product references only when the import provides the product context', () => {
  const value = content();
  assert.equal(validateQuestionsContent(structuredClone(value), context()).items.length, 6);
  const full = {
    ...context(),
    followUpIds: ['FOLLOWUP-005', 'FOLLOWUP-017'],
    sourceExists: file => file === 'delivery/specs/F01-01.md',
    readAudit: directory => {
      assert.equal(directory, audit);
      return { claims: new Set(['C-30']), parity: new Set(['P-14']) };
    },
  };
  assert.doesNotThrow(() => validateQuestionsContent(structuredClone(value), full));
  const failing = [
    [item => { item.followUp = 'FOLLOWUP-099'; }, /Q-01\.followUp: expected null or a follow-up in delivery\/follow-ups\.json/],
    [item => { item.auditRefs = ['C-99']; }, /C-99 is not in .*afirmaciones\.csv/],
    [item => { item.parityRefs = ['P-99']; }, /P-99 is not in .*paridad\.csv/],
    [item => { item.sources = ['delivery/specs/F09-99.md']; }, /is not a repository file/],
  ];
  for (const [mutate, pattern] of failing) {
    const changed = structuredClone(value);
    mutate(changed.items[0]);
    assert.throws(() => validateQuestionsContent(changed, full), pattern);
  }
});

test('rejects the schema 3 registry that POS Platform published before schema 4', () => {
  // The same records as POS Platform published them in schema 3: who decides in free text, without catalog.
  const names = Object.fromEntries(roles().map(role => [role.key, role.name]));
  const { roles: catalog, merged, ...rest } = content();
  const published = { ...rest, schemaVersion: 3, items: rest.items.map(({ consulted, ...item }) => ({ ...item, decider: names[item.decider] })) };
  assert.throws(() => validateQuestionsContent(structuredClone(published), context()), reports('questions: unsupported schema version; expected 4 or 5'));
  assert.throws(() => deriveQuestions(snapshot(published), progress(), followUp()), reports('questions: unsupported schema version; expected 4 or 5'));
});

/** Q-01 consults Operaciones and Legal, and Q-06 and Q-07 were merged into Q-01 and Q-10. */
const contentV4 = () => {
  const value = content();
  value.items[0].consulted = ['operaciones', 'legal'];
  value.merged = [
    { id: 'Q-06', question: '¿El cupón de baterías excluye toda la cesta con OV?', into: 'Q-01', mergedOn: '2026-11-10', reason: 'Pregunta lo mismo que Q-01 para una campaña concreta.' },
    { id: 'Q-07', question: '¿Quién concilia un pago en curso?', into: 'Q-10', mergedOn: '2026-11-09', reason: 'Es una parte de Q-10.' },
  ];
  return value;
};

test('names each role from the catalog and keeps the questions merged into another', () => {
  const model = derive(() => {}, followUp(), contentV4);
  const item = id => model.items.find(entry => entry.id === id);
  assert.equal(item('Q-01').decider, 'comercial');
  assert.equal(item('Q-01').deciderName, 'Comercial');
  assert.deepEqual(item('Q-01').consulted, ['operaciones', 'legal']);
  assert.deepEqual(item('Q-01').consultedNames, ['Operaciones de tiendas', 'Legal y Protección de datos']);
  assert.deepEqual(item('Q-02').consultedNames, []);
  assert.deepEqual(model.deciders, [
    { key: 'comercial', name: 'Comercial' },
    { key: 'finanzas', name: 'Finanzas' },
    { key: 'operaciones', name: 'Operaciones de tiendas' },
    { key: 'producto', name: 'Producto POS Platform' },
  ], 'The filter offers the roles that decide some question, by name; Legal is only consulted');
  assert.deepEqual(model.participants.map(role => role.key), ['comercial', 'finanzas', 'legal', 'operaciones', 'producto'], 'The role filter also offers the roles only consulted, by name');
  assert.deepEqual(model.merged.map(entry => [entry.id, entry.into, entry.intoQuestion]), [['Q-06', 'Q-01', '¿Pregunta Q-01?'], ['Q-07', 'Q-10', '¿Pregunta Q-10?']]);
  assert.equal(model.counts.total, 6, 'A merged question is not a record of the register');
  assert.equal(model.counts.merged, 2);
  assert.equal(model.counts.open, 3);
});

test('lists what each role has to decide apart from the data it has to provide, the roles with more P1 decisions first', () => {
  const model = derive(() => {}, followUp(), contentV4);
  assert.deepEqual(model.agenda, [
    { key: 'comercial', name: 'Comercial', responsibility: 'Precios, promociones, cupones y clientes', decide: 2, priorities: { P1: 2, P2: 0, P3: 0 }, data: 0 },
    { key: 'operaciones', name: 'Operaciones de tiendas', responsibility: 'Operación de las sucursales y sus cajas', decide: 1, priorities: { P1: 0, P2: 1, P3: 0 }, data: 0 },
  ], 'Producto and Finanzas have nothing open, and Legal is only consulted on a rule');
  // An open fact asks for data, not for a decision: it is on the row of the role that confirms it and
  // of every role consulted for it, and it never counts as a decision.
  const withFact = derive(value => {
    value.items.push(question('Q-11', { kind: 'fact', decider: 'finanzas', consulted: ['legal'], priority: 'P1', workPackages: ['F04-01'] }), question('Q-12', { decider: 'operaciones', workPackages: ['F01-09'] }));
  }, followUp(), contentV4);
  assert.deepEqual(withFact.agenda.map(role => [role.key, role.decide, role.priorities.P1, role.data]), [['comercial', 2, 2, 0], ['operaciones', 2, 1, 0], ['finanzas', 0, 0, 1], ['legal', 0, 0, 1]]);
  assert.equal(withFact.agenda.reduce((sum, role) => sum + role.decide, 0), withFact.counts.pendingDecision, 'Each open rule is counted once, on the row of the role that decides it');
  // An answered fact or a decided rule asks nothing more.
  const closed = derive(value => {
    value.items.push(question('Q-11', { kind: 'fact', state: 'answered', decider: 'finanzas', consulted: ['legal'], workPackages: ['F04-01'] }));
  }, followUp(), contentV4);
  assert.deepEqual(closed.agenda.map(role => role.key), ['comercial', 'operaciones']);
  // Ties keep a stable order: more decisions first, then more data, then the name.
  const tie = derive(value => {
    value.items.push(question('Q-13', { decider: 'finanzas', workPackages: ['F04-01'] }), question('Q-14', { decider: 'finanzas', workPackages: ['F04-01'] }));
    value.items.push(question('Q-15', { kind: 'fact', decider: 'producto', consulted: ['legal'], workPackages: ['F04-01'] }), question('Q-16', { kind: 'fact', decider: 'producto', workPackages: ['F04-01'] }));
  }, followUp(), contentV4);
  assert.deepEqual(tie.agenda.map(role => [role.key, role.data]), [['comercial', 0], ['finanzas', 0], ['operaciones', 0], ['producto', 2], ['legal', 1]]);
});

test('applies the role and merge rules with the messages of POS Platform', () => {
  // Character for character, the messages of tools/check-business-questions.mjs in POS Platform.
  const rejects = (mutate, text) => assert.throws(() => derive(mutate, followUp(), contentV4), reports(text));
  rejects(value => { delete value.merged; }, 'questions: unexpected or missing fields');
  rejects(value => { delete value.items[0].consulted; }, 'questions.items[0]: unexpected or missing fields');
  rejects(value => { value.roles = []; }, 'questions.roles: expected nonempty list');
  rejects(value => { value.roles[0].extra = true; }, 'questions.roles[0]: unexpected or missing fields');
  rejects(value => { value.roles[0].key = 'Comercial'; }, 'questions.roles[0].key: expected a lowercase key such as tesoreria');
  rejects(value => { value.roles[0].key = 'ti--erp'; }, 'questions.roles[0].key: expected a lowercase key such as tesoreria');
  rejects(value => { value.roles[1].key = 'comercial'; }, 'questions.roles[1].key: duplicate role comercial');
  rejects(value => { value.roles[1].name = 'Comercial'; }, 'questions.roles[1].name: duplicate role name Comercial');
  rejects(value => { value.roles[4].responsibility = ''; }, 'questions.roles[4].responsibility: required single-line text without control characters');
  rejects(value => { value.items[1].decider = 'Operaciones'; }, 'Q-02.decider: unknown role Operaciones; declare it in questions.roles');
  rejects(value => { value.items[0].consulted = ['ti']; }, 'Q-01.consulted: unknown role ti; declare it in questions.roles');
  rejects(value => { value.items[0].consulted = ['comercial']; }, 'Q-01.consulted: comercial already decides the question');
  rejects(value => { value.items[0].consulted = ['legal', 'legal']; }, 'Q-01.consulted: duplicate entries');
  rejects(value => { value.items[0].consulted = 'legal'; }, 'Q-01.consulted: expected list');
  rejects(value => { value.merged = null; }, 'questions.merged: expected list');
  rejects(value => { value.merged[0].extra = true; }, 'questions.merged[0]: unexpected or missing fields');
  rejects(value => { value.merged[0].id = 'Q6'; }, 'questions.merged[0].id: expected Q-NN');
  rejects(value => { value.merged.reverse(); }, 'Q-06: merged question out of order after Q-07');
  rejects(value => { value.merged[0].id = 'Q-02'; }, 'Q-02: listed as a question and as merged; an identifier is never reused');
  rejects(value => { value.merged[0].into = 'Q-09'; }, 'Q-06.into: expected a question of the register, got "Q-09"');
  rejects(value => { value.merged[0].into = 'Q-07'; }, 'Q-06.into: expected a question of the register, got "Q-07"');
  rejects(value => { value.merged[0].reason = ' Repetida '; }, 'Q-06.reason: required single-line text without control characters');
  rejects(value => { value.merged[0].question = 'Pregunta de ci.implementos.internal'; }, 'Q-06.question: "ci.implementos.internal" is a internal domain; POS Docs publishes this text, so describe the role instead');
  rejects(value => { value.merged[0].mergedOn = '2026-11-11'; }, 'Q-06: merged after registry review');
  rejects(value => { value.items[5].reviewedOn = '2026-11-08'; }, 'Q-07: Q-10 absorbed it on 2026-11-09; review Q-10 again');
  assert.doesNotThrow(() => derive(value => { value.merged = []; }, followUp(), contentV4), 'A register without merged questions keeps an empty list');
});

/** Schema 5: the same records with the new fields, plus one question of each new prefix. */
const contentV5 = () => {
  const value = contentV4();
  value.schemaVersion = 5;
  const added = ['N-02', 'N-10', 'PE-01', 'ES-01', 'PP-06', 'PP-112'].map(id => question(id, { workPackages: ['F01-10'] }));
  value.items = [...value.items, ...added].map(item => ({ ...item, businessTier: null, country: 'cl_common' }));
  const by = id => value.items.find(item => item.id === id);
  by('Q-01').businessTier = 1;
  by('Q-02').businessTier = 2;
  by('N-02').businessTier = 3;
  by('PE-01').country = 'pe';
  by('ES-01').country = 'es';
  return value;
};

test('schema 5: accepts the five prefixes, the business tier and the country, in the order of the registry', () => {
  const model = derive(undefined, followUp(), contentV5);
  assert.deepEqual(model.groups[0].items.filter(item => item.priority === 'P1').map(item => item.id), ['Q-01', 'Q-03', 'N-02', 'N-10', 'PE-01', 'ES-01', 'PP-06', 'PP-112'], 'By prefix and then by number within the same priority');
  const by = id => model.items.find(item => item.id === id);
  assert.deepEqual(['Q-01', 'Q-02', 'N-02', 'PP-112'].map(id => by(id).businessTier), [1, 2, 3, null]);
  assert.deepEqual(['Q-01', 'PE-01', 'ES-01'].map(id => by(id).country), ['cl_common', 'pe', 'es']);
  assert.deepEqual([by('Q-01').priority, by('Q-02').priority], ['P1', 'P2'], 'The business tier does not change the priority');
  assert.deepEqual(['PP-06', 'ES-01', 'Q-100', 'PE-01', 'N-10', 'Q-09', 'N-02'].sort(compareQuestionIds), ['Q-09', 'Q-100', 'N-02', 'N-10', 'PE-01', 'ES-01', 'PP-06']);
});

test('schema 5: the same number under another prefix is another question, live or merged', () => {
  const model = derive(value => {
    value.merged.push({ id: 'N-06', question: '¿Pregunta del registro que repetía otra?', into: 'PP-06', mergedOn: '2026-11-10', reason: 'Pregunta lo mismo que PP-06.' });
  }, followUp(), contentV5);
  assert.deepEqual(model.merged.map(entry => [entry.id, entry.into]), [['Q-06', 'Q-01'], ['Q-07', 'Q-10'], ['N-06', 'PP-06']]);
  assert.ok(model.items.some(item => item.id === 'PP-06'));
});

test('schema 5: rejects unknown prefixes, tiers and countries, repeated or unordered identifiers', () => {
  const rejects = (mutate, text) => assert.throws(() => derive(mutate, followUp(), contentV5), reports(text));
  const expected = 'expected Q-NN, N-NN, PE-NN, ES-NN, or PP-NN';
  const [n02, n10, pe01, es01, pp06] = [6, 7, 8, 9, 10];
  for (const id of ['CL-01', 'N01', 'N-1', 'n-02', 'PP-112-a', 'XN-02', null]) rejects(value => { value.items[n02].id = id; }, `questions.items[${n02}].id: ${expected}`);
  rejects(value => { value.items[n10].id = 'N-02'; }, 'N-02: duplicate question ID');
  rejects(value => { value.items[n10].id = 'N-01'; }, 'N-01: out of order after N-02');
  rejects(value => { [value.items[pe01], value.items[es01]] = [value.items[es01], value.items[pe01]]; }, 'PE-01: out of order after ES-01');
  rejects(value => { value.items.unshift(value.items.splice(pp06, 1)[0]); }, 'Q-01: out of order after PP-06');
  for (const field of ['businessTier', 'country']) rejects(value => { delete value.items[0][field]; }, 'questions.items[0]: unexpected or missing fields');
  for (const tier of [0, 4, '1', 'P1', undefined]) rejects(value => { value.items[0].businessTier = tier; }, 'Q-01.businessTier: expected 1, 2, 3 or null');
  for (const country of ['CL', 'cl', 'fr', '', null]) rejects(value => { value.items[0].country = country; }, 'Q-01.country: expected cl_common, pe or es');
  rejects(value => { value.merged[0].id = 'XX-06'; }, `questions.merged[0].id: ${expected}`);
  rejects(value => { value.merged[1].id = 'N-02'; }, 'N-02: listed as a question and as merged; an identifier is never reused');
  rejects(value => { value.merged[0].id = 'N-06'; }, 'Q-07: merged question out of order after N-06');
});

test('schema 4 keeps its own identifiers and fields while both schemas are read', () => {
  for (const id of ['N-11', 'PP-11', 'PE-11']) {
    assert.throws(() => derive(value => { value.items[5].id = id; }), reports('questions.items[5].id: expected Q-NN'));
    assert.throws(() => derive(value => { value.merged[1].id = id; }, followUp(), contentV4), reports('questions.merged[1].id: expected Q-NN'));
  }
  for (const [field, value] of [['businessTier', null], ['country', 'cl_common']]) {
    assert.throws(() => derive(content => { content.items[0][field] = value; }), reports('questions.items[0]: unexpected or missing fields'));
  }
  for (const version of [3, 6, '5', null]) assert.throws(() => derive(value => { value.schemaVersion = version; }), reports('questions: unsupported schema version; expected 4 or 5'));
});

test('reads audit identifiers from the first CSV column with quoted fields', () => {
  const ids = csvIds('﻿id,texto\r\nC-01,"Texto, con coma"\nC-02,"Con ""comillas""\nen dos líneas"\n', 'afirmaciones.csv');
  assert.deepEqual([...ids], ['C-01', 'C-02']);
  assert.throws(() => csvIds('codigo,texto\nC-01,x\n', 'afirmaciones.csv'), /expected id as the first column/);
  assert.throws(() => csvIds('id,texto\nC-01,x\nC-01,y\n', 'afirmaciones.csv'), /duplicate identifiers/);
  assert.throws(() => csvIds('id,texto\nC-01,"sin cerrar\n', 'afirmaciones.csv'), /unterminated quoted field/);
});

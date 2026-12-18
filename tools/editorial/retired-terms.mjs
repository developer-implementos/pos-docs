// Fails when a concept the register retired from the till comes back: a store
// supervisor, a witness, a blind or held closing, or a tray of payments to
// reconcile (ADR-37, ADR-38). The register decides; this check keeps the
// documentation from drifting back without someone noticing.
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

export const allowMarker = 'termino-retirado: permitido';

const ADR_37 = 'docs/decisions/no-store-supervisor.md';
const ADR_38 = 'docs/decisions/payment-in-doubt.md';
const legacyAnalysis = file => file.startsWith('docs/analisis-repositorios/');

export const retiredTerms = [
  {
    term: 'supervisor',
    pattern: /supervisor/giu,
    // «supervisor de procesos» and the component «Planificador y supervisor» name a process, not a person.
    allowedMatch: (line, index) => /^supervisor(?:es)?\s+de\s+procesos/iu.test(line.slice(index))
      || /planificador\s+y\s+$/iu.test(line.slice(0, index)),
    allowedFile: file => file === ADR_37,
    allowedLine: line => /supervisor \(no existe\)/iu.test(line),
  },
  { term: 'testigo', pattern: /testigo/giu, allowedFile: file => file === ADR_37 },
  {
    term: 'cierre ciego',
    pattern: /cierres? ciegos?|conteos? ciegos?|cierres? a ciegas/giu,
    allowedFile: file => file === ADR_37 || legacyAnalysis(file),
  },
  { term: 'por conciliar', pattern: /por conciliar/giu, allowedFile: file => file === ADR_38 },
  { term: 'caja retenida', pattern: /cajas? retenidas?|retenidas? por un cierre/giu, allowedFile: file => file === ADR_37 },
];

const scannedFile = file => {
  if (file === 'CHANGELOG.md' || file.startsWith('odd/') || file.startsWith('portal/data/') || file.startsWith('data/product-reference/')) return false;
  if (/\.(?:excalidraw|drawio|svg)$/u.test(file) || file.includes('/previews/') || file.endsWith('c4-layouts.json')) return false;
  if (file.startsWith('docs/')) return /\.(?:md|mmd)$/u.test(file);
  if (file.startsWith('apps/starlight/src/content/docs/')) return /\.mdx?$/u.test(file);
  if (file.startsWith('presentations/')) return file.endsWith('/deck.json');
  return file === 'tools/diagrams/models/c4-data.js';
};

// Link targets, URLs and the ADR-37 slug are addresses, not prose.
const prose = line => line
  .replace(/\]\([^)]*\)/gu, ']()')
  .replace(/https?:\/\/\S+/gu, '')
  .replace(/[\w./-]*no-store-supervisor[\w./-]*/gu, '');

export function findRetiredTerms(file, text) {
  if (!scannedFile(file)) return [];
  const findings = [];
  text.split(/\r?\n/u).forEach((raw, index) => {
    if (raw.includes(allowMarker)) return;
    const line = prose(raw);
    for (const rule of retiredTerms) {
      if (rule.allowedFile?.(file) || rule.allowedLine?.(line)) continue;
      for (const match of line.matchAll(rule.pattern)) {
        if (rule.allowedMatch?.(line, match.index)) continue;
        findings.push({ file, line: index + 1, term: rule.term, text: match[0] });
      }
    }
  });
  return findings;
}

export const formatFinding = finding => `Término retirado «${finding.text}» en ${finding.file}:${finding.line}. La caja no tiene supervisor ni bandeja de pagos por conciliar (ADR-37, ADR-38). Si citas el legacy, marca la línea con \`${allowMarker}\`.`;

export function scanRepository(root) {
  const files = execFileSync('git', ['ls-files', '-z'], { cwd: root, encoding: 'utf8' }).split('\0').filter(Boolean);
  return files.filter(scannedFile).flatMap(file => findRetiredTerms(file, fs.readFileSync(path.join(root, file), 'utf8')));
}

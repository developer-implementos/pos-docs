import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import { validateOwners } from './policy.mjs';
import { formatFinding, scanRepository } from './retired-terms.mjs';

const owners = fs.readFileSync(new URL('../../.github/CODEOWNERS', import.meta.url), 'utf8');
const result = validateOwners(owners);
console.log(`Editorial ownership: ${result.areas} patterns validated; remote permissions are reviewed separately.`);

const findings = scanRepository(fileURLToPath(new URL('../../', import.meta.url)));
if (findings.length) {
  for (const finding of findings) console.error(formatFinding(finding));
  console.error(`Retired terms: ${findings.length} found.`);
  process.exit(1);
}
console.log('Retired terms: none outside their allowed places.');

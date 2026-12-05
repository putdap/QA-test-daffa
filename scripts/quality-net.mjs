import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const failures = [];

function read(relative) {
  return fs.readFileSync(path.join(root, relative), 'utf8');
}

const apiClient = read('web/src/services/api.ts');
if (!apiClient.includes('Bearer ${token}')) failures.push('P0: API requests do not attach a valid Bearer token');
if (!apiClient.includes('localhost:3001/api/v1')) failures.push('P1: frontend API fallback must match backend port 3001');

const vacancyEdit = read('web/src/pages/vacancies/VacancyEditPage.tsx');
if (!vacancyEdit.includes('_destroy: true')) failures.push('P1: removed vacancy skills can remain persisted in the API');

const rootReadme = read('README.md');
if (/^(<<<<<<<|=======|>>>>>>>)$/m.test(rootReadme)) failures.push('P0: unresolved merge markers remain');

if (!fs.existsSync(path.join(root, 'assessment/02-quality-system.md'))) {
  failures.push('P2: quality-system documentation is missing');
}

if (failures.length) {
  console.error('QUALITY NET BLOCKED');
  for (const failure of failures) console.error(`- ${failure}`);
  process.exit(1);
}

console.log('QUALITY NET GREEN');
console.log('- API authentication contract: pass');
console.log('- Vacancy skill removal contract: pass');
console.log('- Repository merge-marker integrity: pass');
console.log('- Quality documentation presence: pass');

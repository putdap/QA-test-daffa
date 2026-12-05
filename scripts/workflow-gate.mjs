import fs from 'node:fs';

const eventPath = process.env.GITHUB_EVENT_PATH;
if (!eventPath) {
  console.log('WORKFLOW GATE: not running in a pull-request event (local pass)');
  process.exit(0);
}

const event = JSON.parse(fs.readFileSync(eventPath, 'utf8'));
const pr = event.pull_request;
const body = `${pr?.title ?? ''}\n${pr?.body ?? ''}`;
const failures = [];

const checkbox = (label) => new RegExp(`^\\-\\s*\\[x\\]\\s*${label.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?:\\s*:.*)?$`, 'im');

const hasSpec = checkbox('PRD/spec linked').test(body);
const hasAcceptance = checkbox('Acceptance criteria or test scenarios linked').test(body);
const hasDesign = checkbox('Short solution/design plan linked').test(body);
const hasTest = checkbox('Regression test added or updated').test(body);

if (!hasSpec) failures.push('missing linked PRD/spec');
if (!hasAcceptance) failures.push('missing linked acceptance criteria/test scenarios');
if (!hasDesign) failures.push('missing linked solution/design plan');
if (!hasTest) failures.push('missing regression test checkbox');

if (failures.length) {
  console.error('DEFINITION OF READY BLOCKED');
  for (const failure of failures) console.error(`- ${failure}`);
  process.exit(1);
}

console.log('DEFINITION OF READY GREEN');

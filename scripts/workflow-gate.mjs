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

const hasSpec = /PRD\/spec linked:[\s\S]*?\[x\]|spec(?:ification)?\s*(?:link|:).*https?:\/\//i.test(body);
const hasAcceptance = /Acceptance criteria or test scenarios linked:[\s\S]*?\[x\]|acceptance criteria.*https?:\/\//i.test(body);
const hasDesign = /solution\/design plan linked:[\s\S]*?\[x\]|design plan.*https?:\/\//i.test(body);
const hasTest = /Regression test added or updated[\s\S]*?\[x\]|tests?:.*https?:\/\//i.test(body);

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

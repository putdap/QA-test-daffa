# Quality scripts

- `quality-net.mjs` checks reproducible source contracts and repository integrity.
- `workflow-gate.mjs` reads pull-request body checkboxes and blocks missing ready inputs.

Run from the repository root:

```text
node scripts/quality-net.mjs
node scripts/workflow-gate.mjs
```

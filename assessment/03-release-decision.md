# 03 — Release Decision

## Release

- **Proposed tag:** `v1.0.0`
- **Release notes:** [`RELEASE_NOTES.md`](../RELEASE_NOTES.md)
- **Decision:** **BLOCKED** for a general client release until the remaining P1 missing-spec/test-infrastructure finding is accepted or completed. 

This version is suitable for a technical demo and controlled internal review. It is not claimed releasable for client data because the original platform has no executable Rails suite and no upstream PRD/acceptance/design artifacts in the repository.

## What the gate checked

- React TypeScript/Vite build
- Valid Bearer authorization contract
- API fallback on backend port 3001
- Vacancy skill removal persistence contract
- No unresolved root merge markers
- Quality documentation presence
- PR Definition of Ready inputs for pull requests
- Tag-triggered quality workflow status

## What it found

- P0 malformed API interceptor: **fixed**
- P1 removed skill persistence mismatch: **fixed**
- P1 edit-load overwrite risk: **fixed**
- P1 API port mismatch: **fixed**
- P1 missing upstream specification and executable Rails coverage: **open**
- P2 CI depth: **partially mitigated**

## Recommendation and owner

- **Recommendation:** BLOCK.
- **Named risk owner:** Engineering lead for the engagement.
- **Mitigation:** Complete P1 specifications and add Rails request/model plus browser critical-path tests before client release. The existing tag workflow will turn green only after those checks are incorporated and pass.

No P0 or data-integrity P1 from the audit remains in the three fixed items. The missing-spec P1 is a process risk, not a hidden code regression; it remains visible and blocks merge via the PR gate going forward.

## Releasable/blocked status

The GitHub Actions `quality` job is the source of truth. A tag is releasable only after `quality` passes and `release-status` reports `releasable`; any failed check leaves no releasable status and blocks promotion.

The workflow-gate demonstrations were verified on the two visible pull requests:

- PR #2 is blocked with a red gate run: `47497414615`.
- PR #1 is passing with a green gate run: `47497409631`.

`main` is protected so changes must enter through a pull request and pass the repository status gate.

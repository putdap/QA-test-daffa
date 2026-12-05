# Release v1.0.0

## Claimed delivery

This release is a hardened technical candidate build of the platform that claims:

- Authenticated web API requests attach a valid Bearer token.
- Frontend defaults match the Rails API on port 3001.
- Vacancy editing does not silently retain removed skill records.
- Vacancy load failures are visible and do not leave a blank overwrite form active.
- Repository setup documentation is free of merge conflict markers.
- Pull requests cannot merge without linked specification, acceptance/test scenarios, design, and regression-test inputs.
- Tag builds run the web build and quality regression contracts before showing a release status.

## Known limitation

Broader Rails database, live AI/WebSocket, and browser execution are not claimed by this release until infrastructure and credentials are available. The release decision is therefore **blocked** for general client use; see `assessment/03-release-decision.md`.

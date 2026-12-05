# 01 — Platform Audit

## Scope and assumptions

I assessed the API and web as a combined delivery unit, with emphasis on vacancy create/edit and the authenticated API seam. The source repo contains no product PRD, acceptance criteria, or solution/design plan in `/assessment` or linked project context; therefore requirements ambiguity is recorded rather than invented. I treated a vacancy edit as persisting exactly the skills the UI presents.

## Ranked findings

| Rank | Severity | Class | Finding | Impact | Evidence / repro | Status |
|---|---|---|---|---|---|---|
| 1 | P0 Blocker | Built wrong | The web API interceptor contains a malformed Authorization assignment (`******`) and is not syntactically/semantically usable | Every authenticated vacancy/API request is broken; the main product workflows cannot use the API | Open `web/src/services/api.ts` and inspect the request interceptor | **Fixed** — restored `Bearer ${token}` |
| 2 | P1 Major | Missing/ambiguous spec | PRD, acceptance criteria, test scenarios, and solution/design plan are absent from the repository | Teams cannot determine correct behavior or define done; a shipped vacancy/fit-gap feature has an untestable contract | Repository-wide review found no specification or `/assessment` inputs before this case study | **Remaining** — workflow gate now requires them on each PR |
| 3 | P1 Major | Built wrong | Removing a skill in `VacancyEditPage` removed it only in React state; the PUT payload never sent `_destroy` for persisted skill rows | UI appears changed but API data and later fit-gap calculations retain the removed skill | Edit vacancy, remove existing skill, save, reload vacancy/API | **Fixed** — collect removed IDs and send `_destroy: true` |
| 4 | P1 Major | Built wrong | A failed vacancy load left the form at blank defaults and did not stop submission | A transient network/API failure could overwrite a real vacancy with blank data | `VacancyEditPage` GET fails, catch was empty, save remains enabled | **Fixed** — show a load-error block and do not render the form |
| 5 | P1 Major | Built wrong | Frontend default API and WebSocket origins used port 3000 while Rails API documentation and server config use 3001 | Fresh local setup can render but cannot reach core API/WebSocket paths without manual environment configuration | Compare `web/src/services/api.ts` fallback and `api/README.md` | **Fixed** — fallbacks changed to port 3001 |
| 6 | P1 Major | Missing | No automated test suite existed for the data/API critical paths | Silent regressions in auth, persistence, or vacancy skill updates can ship | Repository review found no web test script and no `api/spec` directory | **Remaining mitigated** — source contract and build net added; Rails RSpec still requires infrastructure |
| 7 | P2 Minor | Missing/ambiguous spec | README root had unresolved merge markers and mixed conflicting repository descriptions | Setup/build context is misleading and breaks trust in onboarding notes | `README.md` contained `<<<<<<<`, `=======`, and `>>>>>>>` | **Fixed** |
| 8 | P2 Minor | Systemic | Test and CI coverage were absent at both service boundaries | UI, API, and database correctness could not be checked together | No CI workflow or test scripts in initial repository | **Remaining mitigated** — shared CI workflow and quality net added |

## Systemic pattern

The highest-risk pattern is **unverified service seams**: the web can look correct while token attachment, persisted skill records, or service ports are wrong underneath. A second pattern is **specification debt**: implementation behavior is inferred from code, so the team cannot distinguish intended behavior from defects.

## Ship / do-not-ship line

**Do not ship** with unresolved P0/P1 defects. P0/P1 items found here are fixed. The remaining P1 is missing upstream specification/test infrastructure; it is actively blocked by the workflow gate for future changes but it does not prove every historical feature. I would release only with the explicit caveat that broader Rails database tests require the documented PostgreSQL/Ruby environment.

## Not covered or not verified

- Live browser and live AI/WebSocket behavior could not be exercised without credentials and running infrastructure.
- Rails request specs require Ruby/PostgreSQL/Redis infrastructure unavailable in this environment.
- Multi-tenant isolation was reviewed structurally but not executed end to end.

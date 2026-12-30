# Project audit

Initial date: 30 December 2026 (Claude, Reviewer 1). Reconciled on handover to Antigravity (Reviewer 1, per ADR-007) on 30 December 2026. **ChatGPT (Reviewer 2) has not reviewed this audit or any governance amendment.**

## Scope

Initial handover archive `friend-app-governance.zip` extracted to `D:\APP\friend-app`, initialized as a Git repository (`main`, baseline commit `808726e`, remote `origin` → `https://github.com/rogue213ss/Nook.git`). No device or emulator run, no penetration test, no store console or cloud project inspection.

## State

Project foundation only: one placeholder screen. No authentication, database, backend connection, or social feature.

## Checks run

Initial archive check (Node `22.24.0`, recorded by Claude) and handover reconciliation (Node `v24.22.1`, npm `11.19.1`, Antigravity):

| Command                    | Result                                                                           |
| -------------------------- | -------------------------------------------------------------------------------- |
| `npm ci`                   | Completed (baseline; warned on `jest-watch-typeahead` peer mismatch pre-upgrade) |
| `npx expo install --check` | Initially flagged `jest` 29→30 & `@types/jest` 29→30; passes after alignment     |
| `npm run check`            | Passed: typecheck, lint, format, 2/2 tests (see handover review evidence)        |
| `npm audit --omit=dev`     | 3 moderate findings (`minimatch` via `@expo/fingerprint` in `expo`), 0 high      |
| `npm audit`                | 24 transitive findings (20 moderate, 4 high) from 5 root advisories (see note)   |

## Age references

A text search of the source and documents (excluding the lockfile and images) found **no 17+ reference**. `ARCHITECTURE.md` and `src/shared/config/age.ts` already stated 18. The constant is not used by any enforcement.

## Findings

| ID    | Severity | Status   | Finding                                                                                                                        |
| ----- | -------- | -------- | ------------------------------------------------------------------------------------------------------------------------------ |
| PA-01 | High     | Open     | No server-side age gate exists (expected at this stage; required before any registration).                                     |
| PA-02 | Medium   | Resolved | Stale finding from `friend-app-foundation.zip`: all 9 governance documents are now present under `docs/`.                      |
| PA-03 | Medium   | Resolved | Stale finding: `ARCHITECTURE.md` now references `docs/LEGAL_AND_PLATFORM_OBLIGATIONS.md` and `docs/ARCHITECTURE_DECISIONS.md`. |
| PA-04 | Medium   | Partial  | Git is initialized on `main` (commit `808726e`, pushed to GitHub `rogue213ss/Nook`). **CI is still not configured.**           |
| PA-05 | Medium   | Open     | Transitive dependency advisories remain (5 root advisories across `minimatch`, `glob`, `parse5`; see `../DEPENDENCIES.md`).    |
| PA-06 | Medium   | Open     | No privacy policy, child safety standards, or launch-market decision.                                                          |
| PA-07 | Low      | Open     | Import boundaries are conventions only; lint does not enforce them.                                                            |
| PA-08 | Low      | Resolved | `android.package` is now set to `com.rogue213ss.nook` in `app.json`.                                                           |
| PA-09 | High     | Open     | Self-declared gate may not meet obligations in some markets (ESC-01 to 04). Needs owner and legal decisions before release.    |

## Review status

| Item                    | Reviewer 1                          | ChatGPT (Reviewer 2) |
| ----------------------- | ----------------------------------- | -------------------- |
| Governance amendment    | Claude (authored; self-checked)     | Not reviewed         |
| Handover reconciliation | Antigravity (ADR-007; self-checked) | Not reviewed         |
| Feature design and code | Not started                         | Not reviewed         |

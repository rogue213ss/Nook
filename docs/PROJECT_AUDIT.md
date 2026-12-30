# Project audit

Date: 30 December 2026. Auditor: Claude (Reviewer 1). **ChatGPT has not reviewed this audit or this amendment.**

## Scope

The files in `friend-app-foundation.zip`. No device or emulator run, no penetration test, no store console or cloud project inspection.

## State

Project foundation only: one placeholder screen. No authentication, database, backend connection, or social feature.

## Checks run

On a copy of the received project, Node 22.24.0:

| Command                | Result                                     |
| ---------------------- | ------------------------------------------ |
| `npm ci`               | Completed                                  |
| `npm run check`        | Passed: typecheck, lint, format, 2/2 tests |
| `npm audit --omit=dev` | 3 moderate findings, not resolved          |

## Age references

A text search of the source and documents (excluding the lockfile and images) found **no 17+ reference**. `ARCHITECTURE.md` and `src/shared/config/age.ts` already stated 18. The constant is not used by any enforcement.

## Findings

All are **Open**.

| ID    | Severity | Finding                                                                                                                     |
| ----- | -------- | --------------------------------------------------------------------------------------------------------------------------- |
| PA-01 | High     | No server-side age gate exists (expected at this stage; required before any registration).                                  |
| PA-02 | Medium   | The governance documents named in this amendment were not in the archive; `docs/` was empty.                                |
| PA-03 | Medium   | `ARCHITECTURE.md` referred to a product design document that is not in the archive. It was not checked for 17+ text.        |
| PA-04 | Medium   | No Git repository or CI, so reviews cannot be tied to a commit and checks are not automatic.                                |
| PA-05 | Medium   | Moderate dependency findings (see `../DEPENDENCIES.md`).                                                                    |
| PA-06 | Medium   | No privacy policy, child safety standards, or launch-market decision.                                                       |
| PA-07 | Low      | Import boundaries are conventions only; lint does not enforce them.                                                         |
| PA-08 | Low      | `android.package` is not set in `app.json`.                                                                                 |
| PA-09 | High     | Self-declared gate may not meet obligations in some markets (ESC-01 to 04). Needs owner and legal decisions before release. |

## Review status

| Item                    | Claude                 | ChatGPT      |
| ----------------------- | ---------------------- | ------------ |
| Governance amendment    | Authored; self-checked | Not reviewed |
| Feature design and code | Not started            | Not reviewed |

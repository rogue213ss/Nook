# Engineering standards

## Code

- TypeScript strict mode, including `noUncheckedIndexedAccess`.
- Follow the dependency rules in `../ARCHITECTURE.md`.
- `npm run check` passes before each commit.
- Never commit secrets, `.env`, `node_modules`, or signing keys.
- Schema changes go in versioned migrations.

## Security

- Enforce authorization and age rules on the server. Deny by default.
- Document security assumptions and known limitations with each change.
- The age gate is self-declared only (ADR-006). Escalate any conflicting requirement to the owner; do not change registration to meet it.
- Do not report a test as passing unless it was run. Record the command and output.

## Two-reviewer process (ADR-007, supersedes ADR-002)

| Role                    | Responsibilities                                                                                                                                                                                    |
| ----------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Reviewer 1: Antigravity | Proposes architecture, implements features, executes tests, documents security assumptions and limitations. (Replaces Claude per ADR-007.)                                                          |
| Reviewer 2: ChatGPT     | Independently examines architecture, threat models, authorization, database security, security-critical code, test coverage and reported results; identifies design flaws and implementation risks. |
| Owner                   | Passes artifacts to ChatGPT, records responses, decides disagreements, and approves milestones.                                                                                                     |

- Neither reviewer treats the other's approval as proof of correctness.
- Antigravity reviewing its own work is a self-check, not an independent review. Do it as a separate adversarial pass.
- A review that is not recorded has not happened. No one records an approval on another reviewer's behalf.

## Sensitive areas

Authentication; authorization; database RLS; messaging and connections; Aura transactions; gifts and virtual currency; payments and subscriptions; moderation and administration; personal data and privacy.

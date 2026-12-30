# Development workflow

## Sequence

1. Antigravity (Reviewer 1, per ADR-007) writes the design, threat model changes, and security assumptions.
2. **Gate A:** both reviewers examine the design. No implementation until it passes.
3. Antigravity implements and tests.
4. **Gate B:** both reviewers examine security-sensitive source code.
5. **Gate C:** both reviewers examine test coverage and results.
6. The owner approves or rejects the milestone.

A material change after a gate reopens that gate. A legal or platform requirement that conflicts with an owner decision is escalated to the owner before design continues on that point.

## A gate passes when

- Both reviews are recorded against the same exact version.
- No critical finding is unresolved.
- The owner has decided any disagreement. An owner decision cannot waive a critical finding for release.

## Review records

Save one file per review as `docs/reviews/<date>-<milestone>-gate<A|B|C>-<reviewer>.md`:

- Reviewer and date
- Version reviewed: commit hash, or SHA-256 of the ZIP
- Files and evidence examined
- Findings, with severity and status
- What was not reviewed
- Verdict: pass, changes required, or blocked

Git is initialized on `main` (baseline commit `808726e`, remote `origin` → `https://github.com/rogue213ss/Nook.git`). Reference commit hashes in all future review records.

## Asking ChatGPT to review

Give it the source and test output, not only Reviewer 1's summary. Ask for its own findings before showing it Reviewer 1's self-check. Remove secrets and real personal data first. Paste its response into the record unedited.

## Severity

| Level    | Meaning                                                                                              | Release                   |
| -------- | ---------------------------------------------------------------------------------------------------- | ------------------------- |
| Critical | Broad data exposure, authentication or authorization bypass, child safety failure, or theft of value | Blocks                    |
| High     | Serious harm with limited scope or harder conditions                                                 | Owner decides, in writing |
| Medium   | Limited harm                                                                                         | Track                     |
| Low      | Hardening                                                                                            | Track                     |

If reviewers disagree on whether a finding is critical, treat it as critical until the disagreement is resolved with evidence.

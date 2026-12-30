# Governance amendment, 30 December 2026

## Added (all in `docs/`; none existed before)

| File                              | Content                                                                         |
| --------------------------------- | ------------------------------------------------------------------------------- |
| `ARCHITECTURE_DECISIONS.md`       | Decision register ADR-001 to 005 and open decisions OD-1 to 5                   |
| `SECURITY_REQUIREMENTS.md`        | 18+ and registration requirements, feature security, privacy and age compliance |
| `THREAT_MODEL.md`                 | Draft threats T-01 to 15, all open                                              |
| `ENGINEERING_STANDARDS.md`        | Code and security standards, reviewer roles, sensitive areas                    |
| `DEVELOPMENT_WORKFLOW.md`         | Gates A, B, C, review records, severity, release blocking                       |
| `TESTING_STRATEGY.md`             | Test layers, planned age-gate tests, Gate C evidence                            |
| `PROJECT_AUDIT.md`                | Checks run, findings PA-01 to 08, review status                                 |
| `GOVERNANCE_AMENDMENT_SUMMARY.md` | This file                                                                       |

## Edited

- `ARCHITECTURE.md`: the age policy section now states that under-18s must not register, client checks are insufficient, government ID needs approval, and links to the new documents. Its pointer to a product design document (not in the archive) now points to `THREAT_MODEL.md`.
- `README.md`: the "More" list links to `docs/`.

## Not changed

No source code, tests, configuration, dependencies, or assets. No database tables or features.

## Not established

- No ChatGPT review or approval.
- No security finding or threat is resolved.
- No 17+ text was found to remove. Documents outside the archive were not checked.

## Second amendment: final age gate policy (ADR-006)

- `ARCHITECTURE_DECISIONS.md`: added ADR-006; marked ADR-005 superseded; revised open decisions; added ESC-01 to 04.
- `SECURITY_REQUIREMENTS.md`: replaced the age requirements. Removed birth date collection, store-signal override, and the mandatory retry block; revised privacy and compliance items.
- `THREAT_MODEL.md`: T-01 is now an accepted limitation; revised T-02 to 04 and 13.
- `TESTING_STRATEGY.md`: replaced birth date and store-signal tests with age-value tests.
- `ARCHITECTURE.md`: rewrote the age policy section (previously asked for a birth date).
- `ENGINEERING_STANDARDS.md`, `DEVELOPMENT_WORKFLOW.md`: added the escalation rule.
- `PROJECT_AUDIT.md`: updated PA-01; added PA-09.
- `LEGAL_AND_PLATFORM_OBLIGATIONS.md`: new.

Where the first summary mentions birth dates or store signals, this section replaces it. No code changed. ChatGPT has not reviewed either amendment.

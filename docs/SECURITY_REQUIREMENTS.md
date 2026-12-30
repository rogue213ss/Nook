# Security requirements

**Implementation status: none of these is implemented.** The app has no authentication, database, or backend.

SR-AGE-01 to 07 and SR-GOV come from owner decisions (ADR-001, ADR-004, ADR-006). All other requirements are **proposed** and need design review.

## Age eligibility and registration

| ID        | Requirement                                                                                                                                                                           |
| --------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| SR-AGE-01 | The user enters their age during registration. 18 or older may continue; under 18 is rejected.                                                                                        |
| SR-AGE-02 | The server validates the submitted age. Client validation is for user experience only.                                                                                                |
| SR-AGE-03 | Reject missing, negative, non-integer, and otherwise invalid values. Do not round, truncate, or coerce them.                                                                          |
| SR-AGE-04 | Never require government ID, CNIC or national identity numbers, selfie age estimation, facial recognition, third-party age verification, document uploads, or any other proof of age. |
| SR-AGE-05 | No hidden or additional verification, including inferring age from behaviour, content, or device data.                                                                                |
| SR-AGE-06 | Do not collect a date of birth unless separately approved.                                                                                                                            |
| SR-AGE-07 | Collect no identity information that the gate does not need.                                                                                                                          |
| SR-AGE-08 | Proposed: the server records only that the gate was passed and when, in a place the client cannot write. It does not use Supabase `user_metadata`.                                    |
| SR-AGE-09 | Proposed: every RLS policy and server function for user features denies identities that have not passed, whatever sign-in method or API path.                                         |
| SR-AGE-10 | Proposed: provide underage reporting, moderator review, and suspension. Moderators and appeals never request proof of age.                                                            |
| SR-AGE-11 | Proposed: accept a JSON integer from 0 to 120. Values from 0 to 17 are rejected as under age; anything else outside the range is invalid.                                             |

Accepted limitation (ADR-006): a self-declared age does not establish a user's actual age. Engineering must not try to solve this by adding verification.

## Authentication and authorization

- SR-AUTH-01: Verify tokens server-side. Keep session tokens in secure device storage.
- SR-AUTH-02: Check authorization on the server for every object. Never accept a user ID from the client as proof of identity.
- SR-AUTH-03: Secret and `service_role` keys never appear in the app, the repository, or `EXPO_PUBLIC_` variables.
- SR-RLS-01: Every exposed table has Row Level Security enabled, deny by default, with tests for allowed and denied access.
- SR-RLS-02: Privileged database functions set a fixed `search_path`, check the caller, and have restricted execute rights.

## Sensitive features

- SR-MSG-01: Only accepted connections may message. Blocking takes effect server-side at once.
- SR-ECON-01: Aura, gifts, and virtual currency change only through atomic, idempotent server operations with an append-only ledger. Balances cannot go negative.
- SR-PAY-01: Grant purchases and subscriptions only after server-side verification with the store. Handle refunds and replayed receipts.
- SR-MOD-01: Administrator roles are assigned server-side, require MFA, and every action is audit-logged.

## Privacy and age-related compliance

These are engineering requirements and a checklist, not legal advice. A qualified reviewer must confirm obligations for each launch market (OD-4).

| ID         | Requirement                                                                                                                                                                   |
| ---------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| SR-PRIV-01 | Collect the minimum. The entered age is personal data: never public, never written to logs or analytics.                                                                      |
| SR-PRIV-02 | Discard the entered age after the eligibility decision unless the owner approves keeping it.                                                                                  |
| SR-PRIV-03 | Publish a privacy policy that explains the age question's purpose, what is kept, and deletion, before collecting it.                                                          |
| SR-PRIV-04 | Provide account and data deletion, in the app and from the web. State what is retained for safety or legal reasons, including any age block record.                           |
| SR-PRIV-05 | Complete the Play Data safety declaration accurately.                                                                                                                         |
| SR-PRIV-06 | If an account is found to be under 18 through reports or the user's own statements, restrict it and delete personal data, except what law or a safety investigation requires. |
| SR-COMP-01 | Google Play: publish child sexual abuse and exploitation standards, handle abuse material as the law requires, and name a child safety contact.                               |
| SR-COMP-02 | Google Play Restrict Minor Access: mandatory for apps whose core function is dating or matchmaking. Classification and use are open (ESC-03, ESC-04).                         |
| SR-COMP-03 | Store or operating-system age signals are not part of the design. Where a law requires them, escalate (ESC-01) and do not implement without approval.                         |

Sources and market-specific obligations: `LEGAL_AND_PLATFORM_OBLIGATIONS.md`.

## Governance

- SR-GOV-01: Unresolved critical security findings block release.
- SR-GOV-02: A finding is marked resolved only with evidence: the fix, a passing test or other proof, and the review record.

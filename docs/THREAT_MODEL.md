# Threat model

**Draft baseline.** No sensitive feature is designed or implemented, so these are anticipated threats. ChatGPT has not reviewed this document. Severity is Claude's initial estimate.

## Assets

Entered ages and eligibility results, identities and sessions, profiles, messages and connections, Aura and virtual currency balances, purchases, moderation records, administrator access.

## Trust boundaries

The device and app are untrusted. Server functions and database policies are the enforcement point. Google sign-in, Supabase, and Google Play are external dependencies.

## Actors

Ordinary users, under-age users, adults seeking to exploit minors, harassers and scammers, fraudsters, attackers calling the API directly, and compromised or malicious administrators.

## Threats

Threats are **Open** unless marked otherwise. None has been mitigated or tested.

| ID   | Threat                                                                                             | Severity | Planned control                                                                |
| ---- | -------------------------------------------------------------------------------------------------- | -------- | ------------------------------------------------------------------------------ |
| T-01 | Minor enters a false age. **Accepted product limitation (ADR-006), not mitigated by verification** | Critical | None at registration. Reporting and moderation (SR-AGE-10) may act afterwards. |
| T-02 | Direct API call or new sign-in method skips the age gate                                           | Critical | SR-AGE-02, 09                                                                  |
| T-03 | Client edits its own eligibility or role                                                           | Critical | SR-AGE-08, SR-MOD-01                                                           |
| T-04 | Rejected user retries with a different age                                                         | High     | Undecided (OD-2)                                                               |
| T-05 | Missing or wrong RLS exposes other users' data                                                     | Critical | SR-RLS-01, 02                                                                  |
| T-06 | Secret key shipped in the app                                                                      | Critical | SR-AUTH-03                                                                     |
| T-07 | Session theft or account takeover                                                                  | High     | SR-AUTH-01                                                                     |
| T-08 | User reads or sends messages without an accepted connection                                        | Critical | SR-AUTH-02, SR-MSG-01                                                          |
| T-09 | Grooming, sexual exploitation, or harassment                                                       | Critical | SR-MSG-01, SR-AGE-10, SR-COMP-01                                               |
| T-10 | Race or replay duplicates Aura, gifts, or currency                                                 | High     | SR-ECON-01                                                                     |
| T-11 | Forged or replayed purchase                                                                        | High     | SR-PAY-01                                                                      |
| T-12 | Administrator abuse or compromise                                                                  | Critical | SR-MOD-01                                                                      |
| T-13 | Entered ages or messages leak through logs or analytics                                            | High     | SR-PRIV-01                                                                     |
| T-14 | Discovery reveals location or enables scraping and stalking                                        | High     | Not yet specified                                                              |
| T-15 | Vulnerable dependency                                                                              | Medium   | Audit review at each gate                                                      |

T-01 is recorded as a risk the owner has accepted. It is not resolved, and under ADR-006 it is not treated as a release-blocking engineering finding. Legal exposure is tracked separately (ESC-01 to 03).

## Assumptions

- The server platform enforces RLS and token verification as documented.
- Administrators' own devices and accounts are protected.

## Maintenance

Update this model at each design gate. Close a threat only under SR-GOV-02.

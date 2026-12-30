# Testing strategy

## Current state

One Jest suite with two tests for Supabase environment parsing. No age, database, integration, or device tests exist.

## Layers (planned)

- Unit: pure logic.
- Database: allowed and denied cases for every RLS policy and privileged function.
- Integration: server functions called directly, bypassing the app.
- Component and device: user flows on Android.
- Concurrency: retries and parallel requests for eligibility, Aura, currency, and purchases.

Run security tests against a local or disposable database with synthetic data only.

## Required age-gate tests (none written)

| ID        | Case                                                                           | Expected                                                                 |
| --------- | ------------------------------------------------------------------------------ | ------------------------------------------------------------------------ |
| TC-AGE-01 | Age 18, and a larger valid age                                                 | Accepted                                                                 |
| TC-AGE-02 | Age 17 and age 0                                                               | Rejected                                                                 |
| TC-AGE-03 | Missing, null, empty, negative, decimal (17.9, 18.5), text ("18"), or over 120 | Rejected, no account                                                     |
| TC-AGE-04 | Server function called directly, bypassing client validation                   | Same results as above                                                    |
| TC-AGE-05 | API and table access before the gate is passed                                 | Denied                                                                   |
| TC-AGE-06 | Client attempts to write its eligibility                                       | Denied                                                                   |
| TC-AGE-07 | Registration screens and data stored                                           | No date of birth, document, selfie, or identity number requested or kept |
| TC-AGE-08 | Second submission after rejection                                              | Undefined until OD-2                                                     |

## Evidence for Gate C

Record the version, commands, environment, full results, skipped tests, and untested areas. Coverage percentage alone does not show security.

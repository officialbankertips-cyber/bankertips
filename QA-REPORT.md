# Banker Tips International Upgrade — QA Report

Date: 2026-12-03

## Local checks completed

- Backend JavaScript syntax check: PASS (`node --check server.js`).
- All 10 inline frontend JavaScript blocks: PASS (`node --check` on each extracted block).
- HTML duplicate-ID scan: PASS (no duplicate IDs found across 289 IDs).
- Kenya phone-number normalization smoke test: PASS for `0712345678`, `254712345678`, and `+254712345678`.
- International country renewal selection: PASS by source-level assertion; `OTHER` is accepted by the renewal-package route.
- International checkout method allow-list: PASS; only Skrill, Eversend and Binance are accepted.
- International checkout country restriction: PASS; the manual checkout endpoint is restricted to `OTHER` accounts.
- International approval guard: PASS by source-level assertion; an approval requires a pending payment matching the user and selected package.
- Business Overview country/currency aggregation: PASS by source-level assertion for Other Countries / USD.
- USD price validation: PASS by source-level assertion for two-decimal precision.
- ZIP CRC/integrity check: PASS.

## Issues found and corrected during QA

1. Corrected an over-escaped phone-number cleanup expression in the registration form.
2. Changed the WhatsApp proof message so it does not state that payment is completed before the customer has submitted it for verification.
3. Added a server-side guard preventing an international account from being approved without a matching pending payment for its selected package.
4. Enabled Other Countries accounts to select a renewal package after membership expiry.

## Not yet verified — deployment blockers

This is a local source-level QA pass, not a live end-to-end test. The supplied project files do not include the running application dependencies, a staging URL, MongoDB test database, or test payment accounts. Therefore the following were not executed:

- Starting the Express application against MongoDB and checking database indexes/migrations.
- Browser-driven registration, login, session, checkout, logout and mobile/desktop UI tests.
- Live Kenya M-Pesa, Tanzania and Uganda OptimaPay transactions/callback reconciliation.
- Real Skrill, Eversend and Binance transfers and receipt verification.
- Admin approval/rejection against live payment records and validation of dashboard totals against provider statements.

## Release recommendation

**Do not deploy this build directly to the live site yet.** Deploy first to a staging environment with a database backup and run the outstanding end-to-end scenarios using low-value test transactions. International Skrill/Eversend/Binance payments are manual-verification flows in this build; they are not automated gateway integrations. An administrator must independently confirm the funds arrived before approving a member.

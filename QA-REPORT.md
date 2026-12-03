# Banker Tips — Source Audit and QA

Date: 2026-12-03

## Checks completed

- `node --check server.js`: PASS.
- `node --check lib/accumulator.js`: PASS.
- `npm run check`: PASS (8 accumulator tests).
- All inline JavaScript blocks in `public/index.html`: PASS.
- HTML duplicate-ID scan: PASS (289 IDs; no duplicates).
- ZIP CRC/integrity check: PASS on the supplied archive before edits.

## Changes in this release

1. Extracted the daily accumulator calculation into `lib/accumulator.js` and used the same server-side helper for the 2+ Odds API summary.
2. Added automated tests for multiple match multiplication, 2.00–2.99 limits, minimum two legs, duplicate match rejection, and empty input.
3. Repaired `npm run check`, which previously referenced a missing `tests/country-pricing.test.js` file.
4. Removed the stale `tests/football-logic.test.js` file, which failed immediately because it expected football helper functions that are not present in the current server source.

## Important production verification still required

This archive can be syntax-checked locally, but live service behavior cannot be certified without the user's configured services and credentials. Before replacing the production deployment, verify:

- Render environment variables and MongoDB connectivity / indexes.
- Registration, login, logout, admin access, and session expiry in a staging deployment.
- Kenya M-Pesa, Tanzania and Uganda OptimaPay payment initiation and status reconciliation using test transactions. Tanzania remains enabled in registration, has TZS pricing, requires a supported network selection, and uses the Tanzania Global API collection/status endpoints.
- Manual international payment proof and administrator approval.
- Push notification delivery and fixture/result provider synchronization.
- PWA installation and offline behavior on Android and desktop.

## Deployment notes

- The project is an Express application started with `npm start`; deploy it as a Node web service (for example, Render), not as a Vercel static-only site.
- Do not deploy the sample `.env.example` credentials. Configure a unique `JWT_SECRET` (at least 32 characters), `MONGODB_URI`, `ADMIN_EMAIL`, and strong `ADMIN_PASSWORD` in the hosting environment.
- Other-country Skrill, Eversend and Binance flows are manual verification workflows, not automated payment gateway integrations. Tanzania is not part of this manual-wallet flow; it remains on OptimaPay Global.
- This is a source-level QA release, not a live payment or hosting certification. Back up MongoDB and test on staging before replacing the production build.

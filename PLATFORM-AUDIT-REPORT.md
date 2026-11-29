# Banker Tips — Platform Audit & 2+ Odds Update

## 2+ Odds correction

- Individual accumulator legs now accept decimal odds greater than 1.00 instead of incorrectly requiring every leg to be 2.00 or higher.
- The daily 2+ Odds API now returns all published/scheduled selections for the selected date and includes an accumulator summary.
- An accumulator is marked ready only when it contains at least two different matches and the unrounded combined decimal odds are at least 2.00 and below 2.995 (so the displayed two-decimal total remains within 2.00–2.99).
- The member page now explains the 2.00–2.99 target and the multiple-match workflow. Add each match as a separate 2+ Odds entry using the same date; save one leg, then add the next.
- Existing admin/Weekly/Monthly access restrictions remain enforced by the server.

## Checks performed

- `node --check server.js`: PASS.
- Inline JavaScript syntax check for all 10 inline script blocks in `public/index.html`: PASS.
- Existing `tests/football-logic.test.js`: FAILS before it can run its test cases. It searches for source markers `function normalizeTeamName` and `function resolveTipMarket`, which are absent from the supplied `server.js`. This test file is stale/out of sync with the current server implementation and needs to be rewritten against the actual functions.
- No live MongoDB, payment provider, Telegram, push-notification, or deployed Vercel integration test was possible from this local archive. Those require configured credentials and deployed infrastructure.

## Audit findings / follow-up priorities

1. **Automated test suite is stale:** repair `tests/football-logic.test.js` and add tests for accumulator multiplication, minimum leg count, duplicate matches, and 2.00–2.99 boundaries.
2. **No dependency lockfile is included:** add and commit `package-lock.json` so production installs are reproducible.
3. **Deployment adapter needs verification:** this archive has an Express `server.js` start script but no `vercel.json` or Vercel serverless entrypoint. Confirm the current deployment configuration before redeploying this archive to Vercel.
4. **Environment secrets:** `.env.example` contains deliberately weak sample admin credentials. Never use those sample values in production; set a unique strong `ADMIN_PASSWORD`, `JWT_SECRET`, database URI and provider credentials in hosting environment settings, not in source control.
5. **External integrations need live validation:** payment verification, fixture/result synchronization, push notifications, and membership expiry need staging tests with real provider responses and database state.

## Scope note

This is a source-level audit of the supplied ZIP, not a certification that production payment flows, database migrations, external APIs, or hosting behavior are working. Existing records are preserved; no database migration is required for this change.

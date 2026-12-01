# Banker Tips — Membership & Reliability Release

This release builds on the supplied project rather than replacing its membership or payment architecture.

## Membership centre retained

The existing frontend and API already provide weekly/monthly/daily package selection, membership status, expiry display/countdown, renewal package selection, payment records, and VIP access enforcement. The server remains the authority for membership activation and expiry; the browser display is informational only.

## Reliability adjustment

Payment verification uses an atomic status claim (`pending` → `verifying`) before querying OptimaPay. The recovery window for a stuck `verifying` payment has been increased from 2 minutes to 10 minutes in both the member status check and the Tanzania/Uganda background verification sweep. This reduces the chance that a slow provider response is concurrently re-claimed and processed by a second worker. It does not replace provider-side transaction reconciliation or a database transaction across payment and user records.

## Security controls already present in this project

- JWT session stored in an HttpOnly cookie.
- Helmet security headers and a restricted CORS allow-list.
- CSRF/origin checks on state-changing routes.
- Authentication and general API rate limits.
- Role checks for administrator routes and server-side VIP/2+ Odds access checks.
- Server-side payment status polling and amount/phone comparison before membership activation.
- Admin audit records for supported administrative actions.
- Unique payment references and duplicate tip/registration validation.

## Operations required before production

1. Set `NODE_ENV=production`, `COOKIE_SECURE=true`, a unique `JWT_SECRET` (at least 32 random characters), exact `FRONTEND_ORIGIN`, and a private `MONGODB_URI` in the hosting provider's secret settings.
2. Never upload `.env`, API credentials, admin passwords, or database credentials to a public repository or ZIP shared publicly.
3. Enable MongoDB Atlas automated backups/snapshots where available. Separately test restoring a backup into a non-production database; a backup that has never been restored is not a verified recovery plan.
4. Confirm MongoDB indexes are created successfully from the production startup logs. Resolve duplicate legacy records before relying on unique indexes.
5. Test a low-value payment separately for Kenya, Tanzania, and Uganda. Confirm provider status, exact amount, payer phone, transaction reference, membership expiry, and payment history.
6. Test expired membership, successful renewal, duplicate status polling, failed payment, and a pending payment that later completes.
7. Review admin accounts and remove temporary bootstrap credentials from hosting settings after the initial admin has been securely created, if the deployment workflow permits.

## Validation performed for this release

- `npm run check` — passed (server syntax, test syntax, and platform logic tests).
- 10/10 focused tests passed: Nairobi date/time behavior, daily/weekly/monthly expiry, active and expired renewals, VIP expiry enforcement, 2+ Odds access rules, and the payment verification recovery window.
- `node --check public/service-worker.js` — passed.
- Frontend HTML and its inline scripts should still be tested in the deployed browser; no production MongoDB or OptimaPay credentials were available in this workspace.

## Not represented as live-verified

This package has not been connected to the production MongoDB database or live OptimaPay merchant account from this workspace. Real payments, provider callback/status behavior, database backups, and production browser flows require controlled deployment testing.

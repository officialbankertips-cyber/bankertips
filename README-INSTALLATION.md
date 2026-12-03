# Banker Tips — International VIP Upgrade

## Included files
- `server.js` — updated Express/Mongoose backend
- `public/index.html` — updated Banker Tips frontend

## Upgrade summary
- Adds `Other Countries` as a registration country.
- International accounts use USD checkout and can choose Skrill, Eversend or Binance Pay.
- International checkout creates a pending payment record and a unique payment reference before opening WhatsApp with the payment details.
- Manual international payment verification is completed through the existing Admin > Membership Approvals workflow. Approving an international member now requires a pending manual-payment record matching that member and selected package; the matched record is marked completed. Rejecting the request marks pending international payment records as failed.
- Admin Business Overview now includes Other Countries / USD registrations, active VIP members and completed collections.
- Centralised VIP price control now includes editable USD prices for Daily, Weekly and Monthly plans.
- Existing Kenya M-Pesa and Tanzania/Uganda OptimaPay integrations and local-currency prices are retained.

## Default international prices
- Daily VIP: USD 3.00
- Weekly VIP: USD 15.00
- Monthly VIP: USD 35.00

Administrators can change these values in Admin > Centralised Price Control. USD supports up to two decimal places; KES, TZS and UGX remain whole-number amounts.

## Deployment
1. Back up the current application and database.
2. Replace the existing backend `server.js` with the included `server.js`.
3. Place the included `public/index.html` in the backend's `public/` directory.
4. Keep the existing `.env` values, MongoDB connection, JWT secret, OptimaPay credentials and hosting configuration unchanged.
5. Restart/redeploy the Node.js application.
6. Sign in as an administrator, open Centralised Price Control, confirm the USD amounts, and save.
7. Test international registration and submit a low-value test payment proof before enabling the workflow for customers. Confirm the payment is visible in the admin payment ledger and that the approval screen refuses activation when no matching pending payment exists.

## International payment verification
Skrill, Eversend and Binance Pay are configured as manual-proof payment methods in this build, not live payment-gateway API integrations. The customer completes the transfer, submits the receipt through WhatsApp, and an administrator verifies it before approving VIP membership. Do not approve a membership until the transfer is confirmed in the receiving wallet.

## Notes
- This package contains the two source files supplied for this update; it does not include the rest of the original application, package manifest, image assets or environment secrets.
- No payment credentials or API keys have been added or changed.

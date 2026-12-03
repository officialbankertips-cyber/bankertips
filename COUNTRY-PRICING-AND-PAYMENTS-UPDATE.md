# Country, Currency and Payment Update

## Registration country options
New registrations can choose:
- Kenya — KES
- Tanzania — TZS
- Uganda — UGX
- Other countries — USD

Tanzania is a fully supported registration and payment country, not a legacy-only option. Tanzania customers enter a Tanzanian mobile number and select their network (Vodacom, YAS, Airtel or Halotel). Kenya, Tanzania and Uganda keep their country-specific mobile-number validation. For Other countries, the phone number is optional because checkout uses the selected digital wallet.

## Centralised VIP pricing
Administrators can edit Daily, Weekly and Monthly prices in **Admin Panel → VIP pricing settings**. The saved prices are used in registration, account plan displays and wallet checkout instructions. Defaults for Tanzania are TZS 5,000 / 35,000 / 75,000; Uganda UGX 5,000 / 50,000 / 110,000; and Other USD 3 / 15 / 35. These are starter values and can be changed by an administrator. Kenya defaults remain KES 250 / 1,500 / 3,500.

## Payment methods
Payment checkout is country-specific:
- Kenya: existing OptimaPay M-Pesa STK Push integration.
- Tanzania: OptimaPay Global API collection at `POST /api/v2/godigital/tz/collect`; customer selects Vodacom, YAS, Airtel or Halotel. Payment status is checked through the Tanzania status endpoint and verified payments can activate VIP membership.
- Uganda: OptimaPay Global API collection at `POST /api/v2/collecto/initiate`.
- Other countries: Skrill, Eversend and Binance Pay manual digital-wallet transfers using the destination details already configured in the project. Customers send their registered email and payment receipt to the support WhatsApp channel and wait for administrator verification. This update does **not** add automatic Skrill, Eversend or Binance API verification. Do not promise instant/automatic activation for these manual transfers.

For Tanzania registrations, all subscription prices are displayed in TZS. For Other registrations, all subscription prices are displayed in USD. For Binance Pay, use the displayed USD package price as the basis for the transfer and confirm any wallet-side asset/network details before sending.

## Deployment
1. Back up the live project and database.
2. Replace the project files with this complete updated project folder.
3. Keep the existing production environment variables, database URI, JWT secret, admin bootstrap settings and football API configuration.
4. Install dependencies with `npm install`.
5. Run `npm run check` and then deploy/restart the Node service.
6. Sign in as an administrator and review **Admin Panel → VIP pricing settings**. Confirm Daily, Weekly and Monthly prices for Kenya, Tanzania, Uganda and Other countries.
7. Make a test registration for each country. For Tanzania, test each supported mobile-money network and verify the TZS amount, STK prompt and final payment-status reconciliation. Verify the displayed currency and payment instructions for the other countries too.

No MongoDB migration is required; the existing user schema accepts `KE`, `TZ`, `UG` and `OTHER`. The existing unique email and mobile-number indexes remain in place.

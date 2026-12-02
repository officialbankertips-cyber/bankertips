# Country, Currency and Payment Update

## Registration country options
New registrations can choose only:
- Kenya — KES
- Uganda — UGX
- Other — USD

For Other, the phone number is optional because checkout uses the selected digital wallet. Kenya and Uganda keep their country-specific mobile number validation. Existing Tanzania accounts are retained as legacy records; Tanzania is no longer offered in the new registration form.

## Centralised VIP pricing
Administrators can edit Daily, Weekly and Monthly prices in **Admin Panel → VIP pricing settings**. The saved prices are used in registration, account plan displays and wallet checkout instructions. Defaults for Other are USD 2 / 10 / 25; these are starter values and can be changed by an administrator. Existing Kenya and Uganda defaults remain unchanged. Legacy Tanzania prices are retained for existing accounts.

## Payment methods
The customer checkout now presents only:
- Skrill
- Eversend
- Binance Pay

These are manual digital-wallet transfers using the existing destination details already configured in the project. Customers follow the instructions, send their registered email and payment receipt to the support WhatsApp channel, and wait for an administrator to verify the transfer and approve membership. This update does **not** add automatic Skrill, Eversend or Binance API verification. Do not promise instant/automatic activation for these manual transfers.

For Other registrations, all subscription prices are displayed in USD. For Binance Pay, use the displayed USD package price as the basis for the transfer and confirm any wallet-side asset/network details before sending.

## Deployment
1. Back up the live project and database.
2. Replace the project files with this complete updated project folder.
3. Keep the existing production environment variables, database URI, JWT secret, admin bootstrap settings and football API configuration.
4. Install dependencies with `npm install`.
5. Run `npm run check` and then deploy/restart the Node service.
6. Sign in as an administrator and review **Admin Panel → VIP pricing settings**. Set your intended USD Daily, Weekly and Monthly prices before advertising the Other-country option.
7. Make a small test registration for each country and verify that the displayed currency and payment destination instructions are correct.

No MongoDB migration is required for the new `OTHER` country value; the existing user schema accepts it. The existing unique email and mobile-number indexes remain in place.

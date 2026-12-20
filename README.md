# Banker Tips — cleaned API and frontend patch

## Included
- `server.js` — Express API with same-origin request handling and password-reset API removed.
- `public/index.html` — supplied frontend with the password-reset UI and route removed.
- `lib/accumulator.js` — local helper required by the supplied backend.
- `package.json` and `vercel.json` — minimal Node/Vercel project configuration.

## Required Vercel environment variables
Set these in Vercel Project → Settings → Environment Variables:

- `MONGODB_URI` — MongoDB Atlas connection string (URL-encode special characters in the password).
- `JWT_SECRET` — random secret of at least 32 characters.
- `ADMIN_EMAIL` — administrator email.
- `ADMIN_PASSWORD` — administrator password (at least 12 characters).
- `APP_BASE_URL` — deployed site origin, e.g. `https://bankertips.vercel.app`.
- `FRONTEND_ORIGIN` — optional comma-separated list of permitted browser origins. For a same-origin Vercel deployment, it can be left blank.
- `KE_OPTIMAPAY_API_KEY`, `KE_OPTIMAPAY_API_SECRET`, `KE_OPTIMAPAY_PAYMENT_ACCOUNT_ID` — Kenya payment credentials (the backend also accepts the legacy `OPTIMAPAY_*` names).
- `TZUG_OPTIMAPAY_API_KEY`, `TZUG_OPTIMAPAY_API_SECRET`, `TZUG_OPTIMAPAY_ACCOUNT_ID` — Tanzania/Uganda payment credentials.
- `VAPID_PUBLIC_KEY`, `VAPID_PRIVATE_KEY`, `VAPID_SUBJECT` — optional web-push configuration.

Payment environment variables must be copied from the existing production project unchanged. They were not present in the two uploaded files and cannot be verified from this patch.

## Important deployment note
The frontend supplied in this conversation is placed at `public/index.html`. The existing project may also contain images, icons, manifest, service worker, payment configuration, and other static files. Merge those existing assets into `public/` before deploying; this patch does not recreate assets that were not uploaded.

## Validation
The JavaScript syntax is checked before packaging. Live login, MongoDB, payment gateway, push notifications, and administrator actions require the production environment variables and connected services; they cannot be fully exercised in this offline bundle.

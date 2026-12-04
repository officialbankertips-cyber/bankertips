# Banker Tips — Vercel deployment and push notification update

## Included changes
- Express app is exported with `module.exports = app` for Vercel's Node.js runtime.
- MongoDB connection and index/admin initialization are cached per warm function instance.
- API requests initialize the database before accessing MongoDB-backed routes.
- Removed the persistent startup `setInterval()` jobs, which are not reliable in serverless functions. Membership expiry, scheduled-tip publishing, and pending Tanzania/Uganda transaction reconciliation are checked opportunistically during API traffic (throttled per warm instance).
- Added an Admin-only push diagnostics endpoint showing VAPID configuration, database state and stored subscription count.
- Notification logs now record failed and expired subscriptions plus error-code breakdowns.
- Fixed `escapeHtml is not defined` in notification history by using the local `esc()` helper.
- Existing browser push subscriptions are renewed when their VAPID application-server key differs from the current server key.
- Admin notification history and send result now show actual sent/subscribed/failed counts.
- Preserves existing Kenya, Tanzania and Uganda payment code and the existing platform features from the supplied project.

## Vercel project configuration
1. Set the Vercel Root Directory to `bankertips-main` (the folder containing `server.js`, `package.json`, `vercel.json`, and `public/`).
2. Use Node.js 20.x or a newer supported version.
3. Confirm the Vercel project is connected to the repository containing these files and redeploy after pushing the changes.
4. The app is exported as an Express application. Vercel handles incoming requests; do not run `node server.js` as a persistent production process.

## Required Production environment variables
Keep existing payment credentials and other project variables. Confirm these are set in Vercel Production:
- `MONGODB_URI` — MongoDB connection string (Secret).
- `JWT_SECRET` — random secret of at least 32 characters (Secret).
- `FRONTEND_ORIGIN` — exact deployed site origin, for example `https://your-project.vercel.app` (no trailing slash; include the custom domain if used).
- `VAPID_PUBLIC_KEY` — public key (Config).
- `VAPID_PRIVATE_KEY` — private key (Secret).
- `VAPID_SUBJECT` — `mailto:officialbankertips@gmail.com`.
- Keep existing `ADMIN_EMAIL`, `ADMIN_PASSWORD`, OptimaPay, and other payment variables if your deployment uses them.

Never expose `VAPID_PRIVATE_KEY` in the HTML, browser, Git repository, or screenshots. Since a previous screenshot displayed the private key value, generate a fresh VAPID key pair and replace BOTH Vercel values. Do not reuse the exposed private key.

## After deployment
1. Redeploy after setting environment variables.
2. Open the production domain in Chrome and sign in.
3. Tap the notification bell and allow browser notifications.
4. If an old subscription uses a different VAPID key, the updated code unsubscribes and creates a new subscription automatically.
5. Open Admin → Notification Centre → Refresh status. Confirm VAPID says Ready, Database says Connected, and Devices is greater than zero.
6. Send a test broadcast. The result reports sent, subscribed and failed counts. A `sent` result means the browser push service accepted the message; it does not guarantee the operating system displayed it. Device/browser notification permission and power-saving settings still apply.

## Important Vercel limitation
Vercel Functions are not persistent servers. The old 20-second payment polling and 30-second scheduled-tip timer cannot run continuously in Vercel. This update performs maintenance checks when API traffic reaches a warm function instance; it is not a guaranteed real-time scheduler during periods with no traffic. For dependable time-critical payment polling or exact scheduled publication, configure a Vercel Cron schedule on a plan that supports the required frequency, or use a persistent worker service. Existing payment callbacks and customer-triggered status checks remain important.

## Validation
Run `npm install` and `npm run check` in the project root. For local development, configure `.env` and run `npm start`.

BANKER TIPS — DOWNLOAD COUNTER UPDATE

Included files
- server.js: backend update with anonymous PWA download/install analytics and admin-only statistics API.
- public/index.html: frontend update with Download Web App tracking and Admin Panel download statistics.
- public/manifest.webmanifest, public/service-worker.js and public/images/*: current PWA files and app icons.

WHAT THE ADMIN COUNTERS MEASURE
- Download button users: unique anonymous browser identifiers that have tapped the Web App Download button.
- Confirmed app installs: unique anonymous browser identifiers for which the browser fired the appinstalled event.
- Today counters: first recorded download tap / install event for that browser today.
- Install conversion: confirmed installs divided by unique download-button users.

PRIVACY / LIMITATIONS
- No names, emails, phone numbers or IP addresses are stored for these counters.
- One anonymous browser identifier is counted once for each metric, so repeated taps do not inflate the totals.
- Confirmed installs rely on the browser's appinstalled event. Some manual home-screen installation flows, especially on iOS, do not expose this event and therefore may not be counted as confirmed installs. Their Download button taps are still counted.
- Admin sessions are excluded from the counters.

DEPLOYMENT
1. Replace the backend server.js with this server.js on the existing backend host (keep the existing package.json, .env values and database settings).
2. Deploy public/index.html to the public frontend directory used by the site.
3. Keep the supplied PWA manifest, service worker and image files in the public root / public/images paths shown in the ZIP.
4. Redeploy the frontend and backend. The frontend must send /api/* requests to the same backend as the existing login, tips and admin APIs. Preserve the current Vercel-to-backend routing/proxy and credentialed-cookie configuration.
5. Sign in as Admin, open Admin Panel, then Website Analytics. The Web App Downloads section appears above the visitor metrics.

No new environment variables are required. The counters are stored in the existing MongoDB database through the current MONGODB_URI connection.

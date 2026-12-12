BANKER TIPS — BROWSER ACCESS RESTORATION

What changed:
- Removed the installed-app-only access gate and the script that hid the website in normal browser tabs.
- Restored normal website access in mobile and desktop browsers.
- Kept the PWA manifest, service-worker registration, install prompt, and install/standalone analytics.
- Kept the existing Express server file unchanged because it already serves the site at / and sends the frontend HTML for the supported browser routes.

Deployment:
1. Replace your existing public/index.html with the index.html in this package.
2. Keep your existing server.js and all existing project folders/files (especially lib/, package.json, and environment variables).
3. Deploy/restart the existing Render service.
4. Open the site in Chrome/Safari using a normal browser tab. Clear the browser/site cache or hard-refresh if the old gate is still cached.

Important: This is a targeted frontend patch, not a complete standalone Node.js project. Do not delete your existing project files or environment variables.

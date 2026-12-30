BANKER TIPS — INSTALLED WEB APP ACCESS

Included:
- index.html: original supplied Banker Tips frontend with an installed-app-only entry gate.
- server.js: original supplied backend, unchanged.
- manifest.webmanifest: PWA installation metadata.
- service-worker.js: service worker needed for installability and basic shell fallback.

Deployment:
1. Replace the existing frontend index.html with this index.html.
2. Put manifest.webmanifest and service-worker.js at the website root (same level as index.html).
3. Keep your existing /images folder and all existing assets. The manifest expects:
   /images/bankertips-192.png
   /images/bankertips-512.png
   Your existing HTML also uses /images/bankertipslogo.png.
   If bankertips-512.png does not already exist, create a 512x512 PNG app icon at that exact path.
4. Keep the existing server.js/backend and environment variables. The supplied server.js is included unchanged for reference; no backend API or payment logic was modified.
5. Redeploy on Vercel and test over HTTPS.

Behaviour:
- Browser tabs show the professional installation screen, not the tips interface.
- Installed PWA launches in standalone mode and reveals the original platform.
- Android/desktop browsers with native installation support show the system install prompt.
- iPhone/iPad users receive Add to Home Screen instructions for Safari.

Important limitation:
A website cannot make a browser impossible to access at the network/API level, and a client-side gate can be bypassed by a technically capable visitor. This package gates the user interface in ordinary browser mode; it is not DRM or an API security boundary. Keep all tips/payment authorization enforced by your existing server routes.

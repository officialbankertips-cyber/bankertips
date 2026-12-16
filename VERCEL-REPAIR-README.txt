BANKER TIPS — VERCEL REPAIR NOTES

This project is configured as ONE Vercel deployment:
  Website: https://bankertips.vercel.app
  API:     https://bankertips.vercel.app/api/...

No separate backend URL is required. The frontend uses relative /api/... paths.

IMPORTANT VERCEL ENVIRONMENT VARIABLES
Required:
  MONGODB_URI       MongoDB Atlas connection string
  JWT_SECRET        Random secret of at least 32 characters
  ADMIN_EMAIL       Admin login email
  ADMIN_PASSWORD    Admin password (at least 12 characters)

Recommended:
  NODE_ENV=production
  COOKIE_SECURE=true

FRONTEND_ORIGIN is optional for this same-origin deployment. The backend now
automatically accepts same-origin requests based on the forwarded Vercel host.
If a separately hosted frontend is used, FRONTEND_ORIGIN can contain its exact
HTTPS origin(s), comma-separated.

DEPLOY
1. Import/push the contents of the bankertips-main folder to the Git repository
   connected to the existing Vercel project. Do not upload the outer ZIP folder.
2. In Vercel, set the Root Directory to the folder containing package.json,
   server.js, vercel.json, api/, lib/ and public/.
3. Set the environment variables above for Production (and Preview if needed).
4. Redeploy after saving environment variables.
5. Test https://bankertips.vercel.app/api/health.
   - HTTP 200 + database connected: backend initialized.
   - HTTP 503 + a clear message: fix the named Vercel/MongoDB configuration.
6. Test login, /api/tips, /api/tips/history and admin functions.

MONGODB ATLAS
Allow the Vercel deployment to connect to Atlas. For a quick connectivity
diagnostic, confirm Atlas Network Access permits the deployment's outbound
connection. Avoid exposing database credentials in frontend files or logs.

SECURITY
Do not put MONGODB_URI, JWT_SECRET, ADMIN_PASSWORD or payment API secrets in
public/index.html. Rotate any credential that has previously been exposed.

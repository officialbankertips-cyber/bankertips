BANKER TIPS — COMPLETE PAGE NAVIGATION UPDATE

HOME URL
The home page is now https://bankertips.vercel.app/ (root domain). The /home page link has been removed. Any old /home request is permanently redirected to /. The brand logo and Home navigation point to /.

PAGE NAVIGATION
A responsive, horizontally scrollable navigation row links to all existing public pages: Home, Free Tips, Match Centre, Free Tips Results, VIP Packages, Subscribe, VIP Tips, VIP Tips History, 2+ Odds, My Account, Membership, Payment History, Checkout and Contact. The Admin link is displayed only for an authenticated administrator.

ACCOUNT LINKS
The header now shows Register and, only after a successful login, Logout. Logout uses the existing /api/auth/logout endpoint. Existing sign-in access remains available from the registration modal's “Already have an account? Sign in” link; the existing /sign-in and /login routes remain supported for direct access and backward compatibility.

DEPLOYMENT
1. Replace public/index.html with the included public/index.html.
2. Replace server.js with the included server.js.
3. Keep package.json, lib/, MongoDB configuration, environment variables, payment credentials and all other backend files unchanged.
4. Redeploy the project.

If Vercel serves a static frontend separately from Express, configure its rewrites so all page routes serve index.html while /api/* continues to reach the API host. Do not rewrite API requests to the HTML page.

The included Express allowlist no longer includes /home; the root path / is the sole home URL.

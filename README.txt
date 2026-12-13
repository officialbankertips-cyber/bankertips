BANKER TIPS — CLEAN PAGE URL UPDATE

Requested public URLs now resolve to the existing Banker Tips pages:

  /home                 Home page
  /sign-up              Registration page
  /sign-in              Login page
  /subscribe            VIP subscription/packages page
  /free-tips-results    Free tips results/history page
  /my-account           Account page

Existing routes such as /register, /login, /vip-packages and
/free-tips-history are preserved as backward-compatible aliases.

DEPLOYMENT
1. Replace your deployed public/index.html with the included file.
2. Replace your deployed server.js with the included server.js.
3. Keep your existing package.json, lib/ folder, MongoDB settings,
   environment variables, payment credentials and other project files.
4. Redeploy/restart the project.
5. Test each URL directly in a fresh browser tab, not only by clicking
   links from the home page.

IMPORTANT
The frontend and Express route table both recognize these clean paths.
If the Vercel project is configured as a static-only deployment separate
from this Express server, configure Vercel rewrites to serve index.html
for these page paths while leaving /api/* requests routed to your API host.
Do not rewrite /api/* to the HTML page.

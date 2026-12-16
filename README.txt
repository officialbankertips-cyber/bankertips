BANKER TIPS — TANZANIA SEND MONEY PAYMENT UPDATE

Files:
- public/index.html : updated frontend with Tanzania Send Money checkout option
- server.js         : backend endpoint and admin verification support

Deployment:
1. Back up your current files.
2. Replace the deployed frontend file at public/index.html with this package's public/index.html.
3. Replace the existing server entry file with server.js (keep its existing deployment filename/path).
4. Redeploy the project on Vercel.

Tanzania checkout:
- Alternative method: Send Money
- Recipient: +255 799 186 071
- The checkout creates a pending TZS payment reference.
- Customer submits the reference and transfer receipt through the existing WhatsApp verification flow.
- VIP membership is NOT activated automatically. An administrator must verify the receipt and approve the member in the Admin Panel.
- Existing OptimaPay mobile-money checkout and other payment options are retained.

Important:
This ZIP contains replacements for the two files supplied for this change, not the complete application repository. Keep your existing package.json, vercel.json, lib directory, environment variables, and other project assets.

BANKER TIPS — PHONE VALIDATION FIX

This update replaces the registration phone validation with a consistent
normalization process on the frontend and backend.

Kenya:
- Accepts 07XXXXXXXX and 01XXXXXXXX local formats.
- Accepts 2547XXXXXXXX / 2541XXXXXXXX and +254 / 00254 variants.
- Accepts common formatting characters (spaces, brackets, dots and hyphens).
- Converts accepted numbers to +254XXXXXXXXX before registration.
- Backend normalizes to 254XXXXXXXXX for payment processing.

The Kenyan validation accepts 0724996843. It validates number format only;
it cannot prove that a number is currently assigned to Safaricom.

Deployment:
1. Back up your existing files.
2. Replace public/index.html with the ZIP's public/index.html.
3. Replace server.js with the ZIP's server.js.
4. Deploy/restart the Node service.
5. Hard-refresh the website or clear the browser cache before retesting.

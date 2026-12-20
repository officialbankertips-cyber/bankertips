BANKER TIPS - RESEND PASSWORD RESET UPDATE

Files
- server.js: Updated backend with Resend API email delivery for password reset.
- index.html: Existing frontend, retained without changes because its password-reset endpoints already match the backend.

Environment variables
RESEND_API_KEY=re_your_actual_api_key
RESEND_FROM_EMAIL=support@yourverifieddomain.com
APP_BASE_URL=https://yourwebsite.com

Setup
1. In Resend, add and verify your sending domain.
2. Create an API key in Resend.
3. Set the three environment variables above in your hosting provider (for example, Render).
4. Replace the existing backend server.js with this server.js.
5. Keep the existing frontend index.html.
6. Redeploy and test the forgot-password flow using an email address you can access.

Important
- RESEND_API_KEY must be kept on the server and must never be placed in frontend JavaScript.
- RESEND_FROM_EMAIL must use an address on a domain verified in Resend.
- Password reset tokens remain short-lived (15 minutes) and single-use, as in the existing backend.
- This archive does not include package.json or other project files because they were not present in the available project files. Keep your existing project dependencies and configuration.

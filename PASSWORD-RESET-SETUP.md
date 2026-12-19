BANKER TIPS — PASSWORD RESET EMAIL SETUP
=======================================

The password recovery feature uses Gmail SMTP and the existing MongoDB user records.

VERCEL ENVIRONMENT VARIABLES
---------------------------
Add these variables in Vercel → Project → Settings → Environment Variables:

APP_BASE_URL=https://bankertips.vercel.app
GMAIL_SMTP_USER=officialbankertips@gmail.com
GMAIL_SMTP_APP_PASSWORD=YOUR_16_CHARACTER_GOOGLE_APP_PASSWORD

Use your actual production domain for APP_BASE_URL if it differs from the example.
Keep the existing MONGODB_URI, JWT_SECRET, and other production variables unchanged.
Deploy/redeploy after adding the variables.

CREATE A GOOGLE APP PASSWORD
----------------------------
1. Sign in to the Google Account for officialbankertips@gmail.com.
2. Enable 2-Step Verification if it is not already enabled.
3. Open Google Account → Security → 2-Step Verification → App passwords.
4. Create an app password (for example, name it “Banker Tips Vercel”).
5. Copy the generated 16-character password into GMAIL_SMTP_APP_PASSWORD.
6. Do not use your normal Gmail password and do not commit the app password to GitHub.

HOW IT WORKS
------------
- Users choose “Forgot password?” on the login form and enter their registered email.
- A one-time, cryptographically random reset token is emailed to that address.
- Only a SHA-256 hash of the token is stored in MongoDB.
- The reset link expires after 15 minutes and is invalidated after one use.
- The new password is hashed with bcrypt (12 rounds), matching the existing registration/login system.
- Password recovery does not automatically sign the user in.
- Responses do not disclose whether an email address has an account.

IMPORTANT
---------
The application code and automated syntax/logic checks are prepared, but live email delivery
cannot be verified until the Gmail App Password and production APP_BASE_URL are configured
in Vercel. Never share the App Password in chat or place it in source control.


## Frontend visibility note
The login modal includes a clearly styled, always-visible **Forgot password?** link directly below the password field. The link opens the registered-email recovery form. Deploy the complete updated project (including `public/index.html` and `server.js`) rather than updating only the backend.


## Dedicated password recovery screen
The Forgot password link now opens a separate full-screen account-recovery view with its own visual layout, rather than expanding the sign-in/register card. Back to sign in, close, backdrop click, and Escape return to the sign-in screen. The existing forgot-password API request is retained.

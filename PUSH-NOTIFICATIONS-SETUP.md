BANKER TIPS — PUSH NOTIFICATIONS SETUP

Why the notification icon currently shows the configuration alert:
The application has push-subscription API routes, but the deployed server
does not have the web-push package and VAPID key pair configured. The prior
service worker also lacked push and notification-click event handlers.

1. Install dependencies from the project root:
   npm install

   The package.json now includes web-push. Deploy this ZIP/repository so
   Render installs it during its normal build.

2. Generate a VAPID key pair ONCE, locally:
   npx web-push generate-vapid-keys

3. In Render → your Banker Tips Web Service → Environment, add:
   VAPID_PUBLIC_KEY=<generated public key>
   VAPID_PRIVATE_KEY=<generated private key>
   VAPID_SUBJECT=mailto:officialbankertips@gmail.com

   Keep the private key secret. Never put it in public/index.html or commit
   it to GitHub. Do not regenerate keys for each deployment; changing the
   pair invalidates existing browser subscriptions.

4. Redeploy the service. Confirm the build installs web-push and the server
   starts successfully.

5. Open the HTTPS site on each device, refresh it, tap the bell and allow
   notifications. Each device/browser must subscribe separately.

6. To test delivery, publish a new tip or use Admin Panel → Push announcement.
   Notifications are delivered only to devices that subscribed successfully.

Notes:
- MongoDB stores subscriptions; MONGODB_URI must be working.
- Browser notification permission must be granted.
- Android Chrome supports Web Push over HTTPS. In-app browsers may not.
- If keys were changed, users may need to tap the bell again to re-subscribe.
- This code change prepares the application; live delivery still depends on
  Render environment variables, successful deployment, HTTPS, and browser
  permission. No real push was sent from this offline build environment.

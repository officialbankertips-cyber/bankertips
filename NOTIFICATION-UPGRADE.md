BANKER TIPS — NOTIFICATION SYSTEM UPGRADE

Implemented in this release:
- Admin can broadcast a custom title, message, and in-app destination.
- Admin can target all subscribed devices, active VIP subscribers, or free/non-VIP subscribers.
- Publishing Free Tips automatically targets free/non-VIP subscribers.
- Publishing VIP Tips or 2+ Odds automatically targets active VIP subscribers.
- Successful VIP payment verification sends an account-specific push notification to the subscriber's registered device(s).
- Admin can view the latest 30 manual notification broadcasts, audience and delivery counts.
- Expired/invalid browser push endpoints (HTTP 404/410) are removed automatically.

Still required for live delivery:
- Set VAPID_PUBLIC_KEY, VAPID_PRIVATE_KEY and VAPID_SUBJECT in Render.
- Deploy the project and ensure MongoDB is connected.
- Users must enable browser notifications on each device.
- Verify delivery on real Android Chrome devices after deployment.

Notes:
- Audience segmentation applies to subscriptions linked to a signed-in account. Anonymous subscriptions are included in All and Free/Non-VIP audiences.
- A device subscription is linked to the signed-in user when the browser completes the push subscription flow. Users who first subscribed anonymously should tap the bell again while signed in to associate that device with their account.
- The expiry reminder remains a local in-browser reminder in this release; a server-side scheduled expiry campaign is not included.
- Delivery counts indicate successful Web Push provider acceptance, not guaranteed user display/read receipts.

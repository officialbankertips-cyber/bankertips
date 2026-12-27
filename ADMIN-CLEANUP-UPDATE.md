BANKER TIPS — ADMIN PANEL CLEANUP

Removed:
- Website Analytics admin dashboard and its navigation button.
- Web App download/install counters and daily installation activity reports.
- Visitor totals, online-now counters, daily traffic reports and most-visited-pages reports.
- CSV export and refresh/period controls that only served the analytics dashboard.
- Frontend page-view, visitor-presence and PWA-install analytics tracking.
- Backend analytics endpoints and the MongoDB analytics models used only by those reports.

Preserved:
- The Web App install/download feature itself (the install button and browser installation prompt).
- Service worker and PWA functionality.
- Admin tip management, VIP pricing, users/membership management, payment records,
  business overview and audit log.
- Existing authentication, registration, password reset, checkout and payment workflows.

Deployment:
- Replace the existing project files with this package and deploy normally to Vercel.
- No new environment variables are required.
- Historical analytics documents, if already present in MongoDB, are left untouched;
  the updated application no longer reads or writes them.

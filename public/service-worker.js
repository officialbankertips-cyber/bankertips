const CACHE_NAME = 'bankertips-v6-professional';
const SHELL = ['/', '/manifest.webmanifest', '/images/bankertipslogo.png'];
self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key !== CACHE_NAME).map(key => caches.delete(key)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', event => {
  const request = event.request;
  const url = new URL(request.url);
  if (request.method !== 'GET' || url.origin !== self.location.origin || url.pathname.startsWith('/api/')) return;
  if (request.mode === 'navigate') {
    event.respondWith(fetch(request).then(response => { if (response.ok) caches.open(CACHE_NAME).then(cache => cache.put('/', response.clone())); return response; }).catch(() => caches.match('/')));
    return;
  }
  event.respondWith(caches.match(request).then(cached => cached || fetch(request).then(response => { if (response.ok) caches.open(CACHE_NAME).then(cache => cache.put(request, response.clone())); return response; })));
});


// Display server-sent Web Push notifications while the app is closed or in the background.
self.addEventListener('push', event => {
  let payload = {};
  try {
    payload = event.data ? event.data.json() : {};
  } catch (_) {
    payload = { body: event.data ? event.data.text() : '' };
  }

  const title = String(payload.title || 'Banker Tips').slice(0, 80);
  const options = {
    body: String(payload.body || 'New football tips and updates are available.').slice(0, 180),
    icon: '/images/bankertips-icon-192.png',
    badge: '/images/bankertips-icon-192.png',
    tag: String(payload.tag || 'bankertips-update').slice(0, 100),
    renotify: false,
    data: { url: typeof payload.url === 'string' ? payload.url : '/' }
  };

  event.waitUntil(self.registration.showNotification(title, options));
});

self.addEventListener('notificationclick', event => {
  event.notification.close();
  const target = new URL(
    event.notification.data && event.notification.data.url || '/',
    self.location.origin
  );

  // Never allow a notification payload to navigate users to another origin.
  if (target.origin !== self.location.origin) target.href = self.location.origin + '/';

  event.waitUntil((async () => {
    const windows = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    for (const client of windows) {
      if (new URL(client.url).origin === self.location.origin) {
        await client.navigate(target.href);
        return client.focus();
      }
    }
    return self.clients.openWindow(target.href);
  })());
});

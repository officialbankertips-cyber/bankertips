const CACHE_NAME = "banker-tips-shell-v4";
const CACHE_PREFIX = "banker-tips-";
const APP_SHELL = [
  "/",
  "/manifest.webmanifest",
  "/images/bankertips-192.png",
  "/images/bankertips-512.png"
];

async function cacheIfPublic(cache, request, response) {
  if (!response || !response.ok || response.type === "opaque") return;
  const control = response.headers.get("Cache-Control") || "";
  if (/\b(private|no-store)\b/i.test(control)) return;
  await cache.put(request, response);
}

self.addEventListener("install", event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    await Promise.all(APP_SHELL.map(async path => {
      try {
        const response = await fetch(path, { cache: "reload" });
        await cacheIfPublic(cache, path, response);
      } catch (error) {
        console.warn("Banker Tips app-shell cache skipped:", path, error);
      }
    }));
    await self.skipWaiting();
  })());
});

self.addEventListener("activate", event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys
      .filter(key => key.startsWith(CACHE_PREFIX) && key !== CACHE_NAME)
      .map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener("fetch", event => {
  const request = event.request;
  if (request.method !== "GET") return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin || url.pathname.startsWith("/api/")) return;

  if (request.mode === "navigate") {
    event.respondWith((async () => {
      try {
        const response = await fetch(request);
        if (response.ok && !/\b(private|no-store)\b/i.test(response.headers.get("Cache-Control") || "")) {
          const cache = await caches.open(CACHE_NAME);
          await cacheIfPublic(cache, "/", response.clone());
        }
        return response;
      } catch (_) {
        return (await caches.match("/")) || Response.error();
      }
    })());
    return;
  }

  if (!["style", "script", "image", "font"].includes(request.destination)) return;

  // Stale-while-revalidate: render a cached asset quickly, but refresh it for next time.
  const cachePromise = caches.open(CACHE_NAME);
  const networkPromise = cachePromise.then(cache => fetch(request).then(async response => {
    await cacheIfPublic(cache, request, response.clone());
    return response;
  }));
  // Register the background update while the fetch event is still active.
  event.waitUntil(networkPromise.then(() => undefined).catch(() => undefined));
  event.respondWith((async () => {
    const cache = await cachePromise;
    const cached = await cache.match(request);
    if (cached) return cached;
    try { return await networkPromise; } catch (_) { return Response.error(); }
  })());
});

self.addEventListener("push", event => {
  let data = { title: "Banker Tips", body: "There is a new update on Banker Tips.", url: "/" };
  try {
    if (event.data) data = { ...data, ...event.data.json() };
  } catch (_) {
    if (event.data) data.body = event.data.text();
  }

  event.waitUntil(self.registration.showNotification(
    String(data.title || "Banker Tips").slice(0, 80),
    {
      body: String(data.body || "There is a new update on Banker Tips.").slice(0, 180),
      icon: "/images/bankertips-192.png",
      badge: "/images/bankertips-192.png",
      data: { url: typeof data.url === "string" ? data.url : "/" },
      tag: "banker-tips-update",
      renotify: true
    }
  ));
});

self.addEventListener("notificationclick", event => {
  event.notification.close();
  let targetUrl;
  try {
    targetUrl = new URL(event.notification.data?.url || "/", self.location.origin);
    if (targetUrl.origin !== self.location.origin) targetUrl = new URL("/", self.location.origin);
  } catch (_) {
    targetUrl = new URL("/", self.location.origin);
  }
  const target = targetUrl.href;

  event.waitUntil(clients.matchAll({ type: "window", includeUncontrolled: true }).then(async list => {
    for (const client of list) {
      if (client.url.startsWith(self.location.origin) && "focus" in client) {
        try {
          const navigated = await client.navigate(target);
          return (navigated || client).focus();
        } catch (_) {
          return client.focus();
        }
      }
    }
    return clients.openWindow(target);
  }));
});

/* Life PWA application-shell cache. Workspace data is never cached here. */
const APP_VERSION = '1.20.4';

// Derive every asset URL and cache namespace from this registration's scope.
// This keeps the production root deployment and /life-preview/ isolated.
const SCOPE_URL = new URL(self.registration.scope);
const BASE_PATH = SCOPE_URL.pathname.endsWith('/') ? SCOPE_URL.pathname : SCOPE_URL.pathname + '/';
const BASE_ID = BASE_PATH.replace(/^\/+|\/+$/g, '').replace(/[^a-z0-9]+/gi, '-').toLowerCase() || 'root';
const CACHE_PREFIX = 'life-pwa-shell-' + BASE_ID + '-';
const CACHE_NAME = CACHE_PREFIX + APP_VERSION;
const SOUND_CACHE_NAME = CACHE_PREFIX + 'sounds-v3';
const APP_SHELL = [
  BASE_PATH,
  BASE_PATH + 'index.html',
  BASE_PATH + 'manifest.webmanifest',
  BASE_PATH + 'icons/icon-180.png',
  BASE_PATH + 'icons/icon-192.png',
  BASE_PATH + 'icons/icon-512.png',
  BASE_PATH + 'icons/icon-maskable-512.png',
  BASE_PATH + 'fonts/life-inter-regular.woff2',
  BASE_PATH + 'fonts/life-inter-semibold.woff2',
  BASE_PATH + 'fonts/life-cabin-regular.woff2',
  BASE_PATH + 'fonts/life-cabin-semibold.woff2'
];

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    // Install only succeeds when the complete shell is available. This avoids
    // activating a partial release that cannot open offline.
    await cache.addAll(APP_SHELL);
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const names = await caches.keys();
    await Promise.all(names.filter(name => {
      const obsoleteScopedCache = name.startsWith(CACHE_PREFIX) && name !== CACHE_NAME && name !== SOUND_CACHE_NAME;
      // Remove the previous root-only cache names on the production origin,
      // but never let a project preview delete the production cache.
      const obsoleteLegacyRootCache = BASE_PATH === '/' && name.startsWith('life-pwa-shell-') && !name.startsWith(CACHE_PREFIX);
      return obsoleteScopedCache || obsoleteLegacyRootCache;
    }).map(name => caches.delete(name)));
    await self.clients.claim();
  })());
});

self.addEventListener('message', event => {
  if (event.data && event.data.type === 'SKIP_WAITING') self.skipWaiting();
});

// Receive server-sent Web Push even when no Life page is open.
self.addEventListener('push', event => {
  let payload = {};
  try {
    if (event.data) payload = event.data.json();
  } catch (_) {
    try { payload = { body: event.data ? event.data.text() : '' }; } catch (_) {}
  }
  const title = String(payload.title || 'Life reminder');
  const options = {
    body: String(payload.body || 'A reminder is due.'),
    icon: BASE_PATH + 'icons/icon-192.png',
    badge: BASE_PATH + 'icons/icon-192.png',
    tag: payload.key ? 'life-' + String(payload.key).slice(0, 240) : 'life-push-' + Date.now(),
    renotify: false,
    data: {
      itemId: payload.itemId || null,
      key: payload.key || null,
      when: Number(payload.when) || Date.now(),
      url: BASE_PATH
    }
  };
  const when = Number(payload.when);
  if (Number.isFinite(when) && when > 0) options.timestamp = when;
  event.waitUntil(self.registration.showNotification(title, options));
});

// Notification click routing is shared by existing browser notifications and Web Push.
self.addEventListener('notificationclick', event => {
  const data = event.notification.data || {};
  event.notification.close();
  event.waitUntil((async () => {
    const windows = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    const target = windows.find(client => {
      try {
        const url = new URL(client.url);
        return url.origin === self.location.origin && url.pathname.startsWith(BASE_PATH);
      } catch (_) { return false; }
    });
    if (target) {
      try {
        await target.focus();
        target.postMessage({ type: 'LIFE_NOTIFICATION_OPEN', itemId: data.itemId || null, key: data.key || null });
        return;
      } catch (_) {}
    }
    let targetUrl = new URL(BASE_PATH, self.location.origin).href;
    try {
      if (data.url) {
        const candidate = new URL(data.url, self.location.origin);
        if (candidate.origin === self.location.origin && candidate.pathname.startsWith(BASE_PATH)) targetUrl = candidate.href;
      }
    } catch (_) {}
    await self.clients.openWindow(targetUrl);
  })());
});

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin || !url.pathname.startsWith(BASE_PATH)) return;

  // Sound assets have their own optional cache and do not participate in
  // the all-or-nothing application-shell installation.
  if (url.pathname.startsWith(BASE_PATH + 'sounds/')) {
    event.respondWith((async () => {
      const cache = await caches.open(SOUND_CACHE_NAME);
      const cached = await cache.match(request, { ignoreSearch: true });
      if (cached) return cached;
      const response = await fetch(request);
      if (response.ok) await cache.put(request, response.clone());
      return response;
    })());
    return;
  }

  // Only serve the application shell inside this worker's own scope.
  if (request.mode === 'navigate' || url.pathname === BASE_PATH || url.pathname === BASE_PATH + 'index.html') {
    event.respondWith((async () => {
      const cache = await caches.open(CACHE_NAME);
      const cached = await cache.match(BASE_PATH + 'index.html') || await cache.match(BASE_PATH);
      if (cached) return cached;
      const response = await fetch(request);
      if (response.ok) await cache.put(BASE_PATH + 'index.html', response.clone());
      return response;
    })());
    return;
  }

  if (APP_SHELL.includes(url.pathname)) {
    event.respondWith((async () => {
      const cache = await caches.open(CACHE_NAME);
      const cached = await cache.match(request, { ignoreSearch: true });
      if (cached) return cached;
      const response = await fetch(request);
      if (response.ok) await cache.put(request, response.clone());
      return response;
    })());
  }
});

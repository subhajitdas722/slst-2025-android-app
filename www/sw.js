// WBSSC SLST 2025 Super-App Service Worker (v13.14.0)
// Supports Closed-App Background Periodic Sync, Web Push, Notification Deep-Linking & Auto-Update!
const SW_VERSION = '13.38.0';
const STATE_CACHE = 'wbssc-notif-state-v1';
const SHELL_CACHE = 'wbssc-app-shell-v13.38.0';
const RUNTIME_CACHE = 'wbssc-static-runtime-v1';
const SHELL_URLS = ['./', './index.html', './apk-config.js', './manifest.json', './icon-192.png'];
const CONFIG_KEY = '/__wbssc_sw_config__';
const SEEN_KEY = '/__wbssc_sw_seen__';

self.addEventListener('install', function(event) {
  event.waitUntil((async function() {
    try {
      const cache = await caches.open(SHELL_CACHE);
      await Promise.all(SHELL_URLS.map(function(u) {
        return fetch(u, { cache: 'reload' }).then(function(resp) {
          if (resp && resp.ok) return cache.put(u, resp);
        }).catch(function() {});
      }));
    } catch (e) {}
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', function(event) {
  event.waitUntil((async function() {
    try {
      const keys = await caches.keys();
      await Promise.all(keys.map(function(k) {
        if (k.indexOf('wbssc-app-shell-') === 0 && k !== SHELL_CACHE) return caches.delete(k);
        return Promise.resolve();
      }));
    } catch (e) {}
    await self.clients.claim();
    try {
      const list = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
      list.forEach(function(cl) {
        cl.postMessage({ type: 'SW_ACTIVATED', version: SW_VERSION });
      });
    } catch (e) {}
  })());
});

self.addEventListener('fetch', function(event) {
  const req = event.request;
  if (!req || req.method !== 'GET') return;
  let urlObj;
  try { urlObj = new URL(req.url); } catch (e) { return; }

  // Never intercept live Google Apps Script RPC/feed endpoints or map tile servers
  if (/script\.google\.com|script\.googleusercontent\.com|tile\.openstreetmap|arcgisonline|ntfy\.sh|onesignal\.com/i.test(urlObj.hostname)) {
    return;
  }

  // Same-origin App Shell: Network-First with fast Offline Cache fallback
  if (urlObj.origin === self.location.origin) {
    event.respondWith((async function() {
      const cache = await caches.open(SHELL_CACHE);
      try {
        const netResp = await fetch(req);
        if (netResp && netResp.ok) {
          cache.put(req, netResp.clone()).catch(function() {});
        }
        return netResp;
      } catch (e) {
        const cached = await cache.match(req, { ignoreSearch: true });
        if (cached) return cached;
        if (req.mode === 'navigate') {
          const fallback = (await cache.match('./index.html')) || (await cache.match('./'));
          if (fallback) return fallback;
        }
        return new Response('Offline — open the app once online to cache app shell.', { status: 503, headers: { 'Content-Type': 'text/plain' } });
      }
    })());
    return;
  }

  // Static CDN fonts & Leaflet library: Cache-First with background fill
  if (/fonts\.googleapis\.com|fonts\.gstatic\.com|cdnjs\.cloudflare\.com|cdn\.jsdelivr\.net/i.test(urlObj.hostname)) {
    event.respondWith((async function() {
      const cache = await caches.open(RUNTIME_CACHE);
      const hit = await cache.match(req);
      if (hit) return hit;
      try {
        const netResp = await fetch(req);
        if (netResp && (netResp.ok || netResp.type === 'opaque')) {
          cache.put(req, netResp.clone()).catch(function() {});
        }
        return netResp;
      } catch (e) {
        return new Response('', { status: 504 });
      }
    })());
  }
});

async function readJsonState_(key) {
  try {
    const cache = await caches.open(STATE_CACHE);
    const res = await cache.match(key);
    if (!res) return null;
    return await res.json();
  } catch (e) { return null; }
}

async function writeJsonState_(key, obj) {
  try {
    const cache = await caches.open(STATE_CACHE);
    await cache.put(key, new Response(JSON.stringify(obj || {}), {
      headers: { 'Content-Type': 'application/json' }
    }));
  } catch (e) {}
}

async function checkLiveFeedAndNotify_() {
  const cfg = await readJsonState_(CONFIG_KEY);
  if (!cfg || !cfg.apiUrl || cfg.apiUrl.indexOf('REPLACE_WITH') >= 0) return;
  try {
    const sep = cfg.apiUrl.indexOf('?') >= 0 ? '&' : '?';
    const resp = await fetch(cfg.apiUrl + sep + 'action=liveFeed&_ts=' + Date.now(), {
      method: 'GET',
      cache: 'no-store',
      credentials: 'omit'
    });
    if (!resp.ok) return;
    const data = await resp.json();
    if (!data || !data.ok) return;

    const seenObj = (await readJsonState_(SEEN_KEY)) || { ids: [], lastAppVer: '' };
    const seen = Array.isArray(seenObj.ids) ? seenObj.ids : [];
    const seenSet = {};
    seen.forEach(function(id) { seenSet[id] = true; });

    const bcasts = Array.isArray(data.broadcasts) ? data.broadcasts : [];
    const fresh = bcasts.filter(function(b) { return b && b.id && !seenSet[b.id]; });

    if (fresh.length) {
      const top = fresh[0];
      const extra = fresh.length > 1 ? (' (+' + (fresh.length - 1) + ' more alerts)') : '';
      await self.registration.showNotification(top.title || '🔔 WBSSC SLST 2025 Update', {
        body: (top.body || 'New official WBSSC / Court update available.') + extra,
        icon: './icon-192.png',
        badge: './icon-192.png',
        tag: 'wbssc-' + top.id,
        renotify: true,
        requireInteraction: String(top.priority || '').toUpperCase() === 'URGENT',
        vibrate: [200, 100, 200],
        data: { url: './index.html?open=alerts', id: top.id }
      });
      bcasts.forEach(function(b) { if (b && b.id && !seenSet[b.id]) seen.push(b.id); });
      seenObj.ids = seen.slice(-150);
    }

    if (data.appVersion && cfg.appVersion && data.appVersion !== cfg.appVersion && seenObj.lastAppVer !== data.appVersion) {
      seenObj.lastAppVer = data.appVersion;
      await self.registration.showNotification('🚀 WBSSC Super-App Update v' + data.appVersion, {
        body: 'New court updates, interview reports & features are ready. Tap to reload automatically!',
        icon: './icon-192.png',
        tag: 'wbssc-ver-' + data.appVersion,
        data: { url: './index.html?reload=1' }
      });
    }
    await writeJsonState_(SEEN_KEY, seenObj);
  } catch (e) {}
}

self.addEventListener('periodicsync', function(event) {
  if (event.tag === 'wbssc-live-updates') {
    event.waitUntil(checkLiveFeedAndNotify_());
  }
});

self.addEventListener('sync', function(event) {
  if (event.tag === 'wbssc-live-updates') {
    event.waitUntil(checkLiveFeedAndNotify_());
  }
});

self.addEventListener('push', function(event) {
  let title = '🔔 WBSSC SLST 2025 Live Update';
  let body = 'New court ruling, WBSSC notice, or interview report published. Tap to open!';
  let url = './index.html?open=alerts';
  try {
    if (event.data) {
      const txt = event.data.text();
      try {
        const j = JSON.parse(txt);
        if (j.title) title = j.title;
        if (j.body || j.message) body = j.body || j.message;
        if (j.url) url = j.url;
      } catch (eP) {
        if (txt) body = txt;
      }
    }
  } catch (e) {}
  event.waitUntil(
    self.registration.showNotification(title, {
      body: body,
      icon: './icon-192.png',
      badge: './icon-192.png',
      tag: 'wbssc-push-' + Date.now(),
      requireInteraction: true,
      vibrate: [220, 100, 220],
      data: { url: url }
    })
  );
});

self.addEventListener('notificationclick', function(event) {
  event.notification.close();
  const targetUrl = (event.notification && event.notification.data && event.notification.data.url) || './index.html?open=alerts';
  event.waitUntil((async function() {
    const allClients = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    for (let i = 0; i < allClients.length; i++) {
      const cl = allClients[i];
      if ('focus' in cl) {
        await cl.focus();
        try { cl.postMessage({ type: 'OPEN_ALERTS_CENTER' }); } catch (e) {}
        return;
      }
    }
    if (self.clients.openWindow) {
      await self.clients.openWindow(targetUrl);
    }
  })());
});

self.addEventListener('message', function(event) {
  const msg = event.data || {};
  if (msg.type === 'SET_CONFIG') {
    event.waitUntil((async function() {
      await writeJsonState_(CONFIG_KEY, { apiUrl: msg.apiUrl || '', appVersion: msg.appVersion || SW_VERSION });
      if (Array.isArray(msg.seedSeenIds) && msg.seedSeenIds.length) {
        const cur = (await readJsonState_(SEEN_KEY)) || { ids: [], lastAppVer: '' };
        const map = {};
        (cur.ids || []).forEach(function(id) { map[id] = true; });
        msg.seedSeenIds.forEach(function(id) { if (id && !map[id]) { cur.ids.push(id); map[id] = true; } });
        cur.ids = cur.ids.slice(-150);
        await writeJsonState_(SEEN_KEY, cur);
      }
    })());
  } else if (msg.type === 'CHECK_NOW') {
    event.waitUntil(checkLiveFeedAndNotify_());
  } else if (msg.type === 'SHOW_TEST') {
    event.waitUntil(self.registration.showNotification(msg.title || '🔔 WBSSC SLST 2025 Alert Test', {
      body: msg.body || 'Background notifications are active! You will be notified whenever a new WBSSC or Court update arrives.',
      icon: './icon-192.png',
      badge: './icon-192.png',
      tag: 'wbssc-test-notif',
      vibrate: [180, 90, 180],
      data: { url: './index.html?open=alerts' }
    }));
  }
});

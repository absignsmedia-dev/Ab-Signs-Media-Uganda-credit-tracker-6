/* Lets the Credit Tracker page open without internet (after one online visit) */
const C = 'abx-cache-v1';
self.addEventListener('install', e => { self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const u = new URL(e.request.url);
  if (u.hostname.indexOf('firebaseio.com') >= 0 || u.hostname.indexOf('googleapis.com') >= 0 && u.pathname.indexOf('identitytoolkit') >= 0) return;
  e.respondWith(fetch(e.request).then(r => { const c = r.clone(); caches.open(C).then(x => x.put(e.request, c)).catch(() => {}); return r; })
    .catch(() => caches.match(e.request).then(r => r || caches.match('./'))));
});

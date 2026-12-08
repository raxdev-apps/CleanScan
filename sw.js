// CleanScan service worker: namestitev (PWA) in delovanje brez povezave.
// VERSION spremeni ob vsaki objavi (osveži lastne datoteke).
// OCR knjižnica, modeli in pisave so v LOČENEM predpomnilniku (OCR_CACHE), ki ga posodobitev ne briše.
const VERSION = 'cleanscan-v4.0.0';
const OCR_CACHE = 'cleanscan-ocr-v1';
const SHELL = ['./', 'index.html', 'manifest.webmanifest', 'icon.svg', 'icon-192.png', 'icon-512.png', 'icon-maskable-512.png'];
const HEAVY = ['cdn.jsdelivr.net', 'fonts.googleapis.com', 'fonts.gstatic.com'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION && k !== OCR_CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET') return;
  const u = new URL(r.url);
  if (u.origin === location.origin) {
    // lastne datoteke: najprej omrežje (vedno sveže), sicer predpomnilnik
    e.respondWith(fetch(r).then(res => { const cp = res.clone(); caches.open(VERSION).then(c => c.put(r, cp)); return res; })
      .catch(() => caches.match(r).then(m => m || caches.match('index.html'))));
  } else if (HEAVY.indexOf(u.hostname) !== -1) {
    // OCR (knjižnica, jedro, jezikovni modeli) in pisave: najprej predpomnilnik
    e.respondWith(caches.open(OCR_CACHE).then(c => c.match(r).then(m => m || fetch(r).then(res => {
      if (res && (res.ok || res.type === 'opaque')) c.put(r, res.clone());
      return res;
    }))));
  }
});

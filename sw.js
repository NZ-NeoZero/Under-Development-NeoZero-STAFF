/* NeoZero™ – cache sederhana agar tetap bisa dibuka saat offline */
const V = 'neozero-v2';
const FILES = ['./', 'index.html', 'riset.html', 'pesanan.html', 'style.css', 'fx.css', 'riset.css', 'pesanan.css',
  'config.js', 'script.js', 'fx.js', 'polish.js', 'riset.js', 'pesanan.js', 'data.js', 'manifest.webmanifest',
  'assets/neo-zero-product.jpg', 'assets/icon-192.png', 'assets/icon-512.png', 'assets/qr-neo-zero.png',
  'assets/bmc.jpg', 'assets/prototipe-merah.jpg', 'assets/prototipe-hitam.jpg'];
self.addEventListener('install', e => e.waitUntil(caches.open(V).then(c => Promise.allSettled(FILES.map(x => c.add(x)))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== V).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(fetch(e.request).then(res => {
    if (res.ok && new URL(e.request.url).origin === location.origin) { const cp = res.clone(); caches.open(V).then(c => c.put(e.request, cp)); }
    return res;
  }).catch(() => caches.match(e.request).then(r => r || caches.match('index.html'))));
});

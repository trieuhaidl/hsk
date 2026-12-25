// Trả bản đã lưu ngay, rồi tải bản mới ở nền: mở được khi mất mạng, lần mở sau tự có bản mới.
const CACHE = 'tiengtrung-1';
const FILES = ['./','style.css','lessons.js','app.js','manifest.webmanifest','assets/BeVietnamPro-Regular.woff2','assets/BeVietnamPro-Bold.woff2','assets/icon-192.png','assets/icon-512.png','assets/icon-maskable.png','assets/apple-touch-icon.png'];
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES))); });
self.addEventListener('activate', e => e.waitUntil(
  caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('tiengtrung-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  const key = r.mode === 'navigate' ? './' : r;
  const net = caches.open(CACHE).then(async c => {
    const res = await fetch(r.mode === 'navigate' ? './' : r.url, {cache: 'no-cache'});
    if (res.ok) await c.put(key, res.clone());
    return res;
  });
  e.waitUntil(net.catch(() => {}));
  e.respondWith(caches.match(key).then(hit => hit || net));
});

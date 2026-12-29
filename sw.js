// Có mạng thì lấy bản mới. Mất mạng, máy chủ lỗi hoặc quá 3 giây thì dùng bản đã lưu.
const CACHE = 'tiengtrung-4';
const FILES = ['./','style.css','lessons.js','app.js','nghe.html','nghe.css','nghe-chu.js','nghe-moc.js','nghe.js','manifest.webmanifest','assets/BeVietnamPro-Regular.woff2','assets/BeVietnamPro-Bold.woff2','assets/icon-192.png','assets/icon-512.png','assets/icon-maskable.png','assets/apple-touch-icon.png'];
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, {cache: 'reload'}))))); });
self.addEventListener('activate', e => e.waitUntil(
  caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('tiengtrung-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  const trang = r.mode !== 'navigate' ? null : new URL(r.url).pathname.endsWith('/nghe.html') ? 'nghe.html' : './', key = trang || r;
  const net = caches.open(CACHE).then(async c => {
    const res = await fetch(trang || r.url, {cache: 'no-cache'});
    if (res.ok) await c.put(key, res.clone());
    return res;
  });
  e.waitUntil(net.catch(() => {}));
  const luu = () => caches.match(key);
  const cham = new Promise(xong => setTimeout(xong, 3000)).then(luu).then(hit => hit || net);
  e.respondWith(Promise.race([net.then(async res => res.ok ? res : await luu() || res), cham]).catch(async () => await luu() || Response.error()));
});

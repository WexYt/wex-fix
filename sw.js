/* WEX FIX v1.3 · service worker: app disponible sin conexión */
const V = 'wex-fix-v1.3';
const CORE = ['./', 'index.html', 'manifest.webmanifest', 'favicon.svg', 'icon-192.png', 'icon-512.png', 'assets/app.css', 'assets/inventario.js', 'assets/diagnostico.js', 'assets/app.js', 'assets/branding/logo-circular.jpg', 'assets/branding/logo-horizontal.jpg', 'assets/branding/servicios-poster.jpg', 'assets/branding/qr-whatsapp.png', 'assets/branding/qr-app.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(V).then(c => c.addAll(CORE)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== V).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== 'GET' || u.origin !== location.origin) return;
  e.respondWith(caches.open(V).then(c => c.match(r, { ignoreSearch: true }).then(hit => {
    const net = fetch(r).then(res => { if (res.ok) c.put(r, res.clone()); return res; }).catch(() => null);
    if (hit) { e.waitUntil(net); return hit; }
    return net.then(res => res || (r.mode === 'navigate' ? c.match('index.html') : Response.error()));
  })));
});

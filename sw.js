// Service worker: permite instalar la app y abrirla rápido.
// Los datos se piden siempre en directo a Supabase (aquí no se guardan).
const VERSION = 'mi-progreso-v4';
const ARCHIVOS = ['./', 'index.html', 'manifest.webmanifest', 'body.txt',
  'vendor/supabase-2.119.0.js', 'vendor/three-0.149.0.min.js',
  'icons/icon-192.png', 'icons/icon-512.png', 'icons/favicon.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(ARCHIVOS)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
// Red primero (siempre la última versión); sin conexión, la copia guardada.
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;
  // La página principal siempre se pide sin caché para que las actualizaciones lleguen al momento.
  const principal = e.request.mode === 'navigate' || url.pathname.endsWith('/') || url.pathname.endsWith('index.html');
  e.respondWith(
    fetch(e.request, principal ? { cache: 'no-store' } : {}).then(r => { const copia = r.clone(); caches.open(VERSION).then(c => c.put(e.request, copia)); return r; })
      .catch(() => caches.match(e.request))
  );
});

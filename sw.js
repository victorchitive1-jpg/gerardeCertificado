const CACHE_NAME = 'chitsongo-v3.14'; // Altere apenas este valor a cada nova atualização

const ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './Emblema.svg',
  './xlsx.full.min.js'
];

// Ficheiros pesados que quase nunca mudam: servidos da cache primeiro
const CACHE_PRIMEIRO = ['xlsx.full.min.js', 'Emblema.svg'];

// Instalação: guarda cada ficheiro à parte e ignora o que faltar,
// para que um ficheiro em falta NUNCA impeça a nova versão de instalar.
self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE_NAME).then((cache) =>
      Promise.all(
        ASSETS.map((url) =>
          fetch(new Request(url, { cache: 'reload' }))
            .then((res) => { if (res && res.ok) return cache.put(url, res); })
            .catch(() => {})
        )
      )
    )
  );
  self.skipWaiting(); // Força a nova versão a ser instalada de imediato
});

// Ativação e eliminação automática de caches antigos
self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.map((key) => (key !== CACHE_NAME ? caches.delete(key) : null)))
    ).then(() => self.clients.claim())
  );
});

// Pedidos: REDE PRIMEIRO (versão mais recente); a cache só serve quando está sem internet.
self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  const cachePrimeiro = CACHE_PRIMEIRO.some((n) => url.pathname.endsWith(n));
  const ehPagina = req.mode === 'navigate' || url.pathname.endsWith('/') || url.pathname.endsWith('.html');

  if (cachePrimeiro) {
    e.respondWith(
      caches.match(req.url).then((res) => res || fetch(req).then((r) => {
        if (r && r.ok) { const c = r.clone(); caches.open(CACHE_NAME).then((cache) => cache.put(req.url, c)); }
        return r;
      }))
    );
    return;
  }

  e.respondWith(
    fetch(req.url, { cache: 'no-store' })
      .then((res) => {
        if (res && res.ok) {
          const c = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(ehPagina ? './index.html' : req.url, c));
        }
        return res;
      })
      .catch(() => caches.match(ehPagina ? './index.html' : req.url).then((r) => r || caches.match('./index.html')))
  );
});

const CACHE_NAME = 'chitsongo-v3.16'; // Altere apenas este valor a cada nova atualização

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
            .then((res) => { if (res && res.ok && !res.redirected) return cache.put(url, res); })
            .catch(() => {})
        )
      )
    )
  );
  self.skipWaiting();
});

// Ativação: apaga caches antigos
self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.map((key) => (key !== CACHE_NAME ? caches.delete(key) : null))))
      .then(() => self.clients.claim())
  );
});

// Pedidos: REDE PRIMEIRO (versão mais recente); a cache só serve quando está sem internet.
self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  // Abrir a aplicação (navegação): usa o pedido original (sem alterar redireccionamentos)
  if (req.mode === 'navigate') {
    const ehIndex = url.pathname.endsWith('/') || url.pathname.endsWith('/index.html');
    e.respondWith(
      fetch(req)
        .then((res) => {
          if (ehIndex && res && res.ok && res.type === 'basic' && !res.redirected) {
            const copia = res.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put('./index.html', copia));
          }
          return res;
        })
        .catch(() => caches.match('./index.html').then((r) => r || Response.error()))
    );
    return;
  }

  // Ficheiros pesados: cache primeiro
  if (CACHE_PRIMEIRO.some((n) => url.pathname.endsWith(n))) {
    e.respondWith(
      caches.match(req).then((res) => res || fetch(req).then((r) => {
        if (r && r.ok) { const c = r.clone(); caches.open(CACHE_NAME).then((cache) => cache.put(req, c)); }
        return r;
      }))
    );
    return;
  }

  // Restantes: rede primeiro, cache como reserva
  e.respondWith(
    fetch(req)
      .then((res) => {
        if (res && res.ok && res.type === 'basic') {
          const c = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(req, c));
        }
        return res;
      })
      .catch(() => caches.match(req).then((r) => r || Response.error()))
  );
});

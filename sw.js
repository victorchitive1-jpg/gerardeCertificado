const CACHE_NAME = 'chitsongo-v3.15'; // Altere apenas este valor a cada nova atualização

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
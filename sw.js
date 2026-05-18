const CACHE_NAME = 'rcr-inspecoes-v1';
const ASSETS = [
  './',
  './index.html',
  './manifest.json'
];

// Instalação do Worker e armazenamento dos arquivos base no cache
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(ASSETS))
  );
  self.skipWaiting();
});

// Intercepta as requisições de rede para devolver o cache se estiver sem sinal
self.addEventListener('fetch', event => {
  // Ignora requisições de POST (o nosso envio para o Google Sheets) 
  // pois a nossa lógica offline no HTML já cuida disso.
  if (event.request.method === 'POST') return;

  event.respondWith(
    caches.match(event.request).then(cachedResponse => {
      // Se encontrou no cache, retorna. Senão, tenta buscar na rede.
      return cachedResponse || fetch(event.request);
    })
  );
});
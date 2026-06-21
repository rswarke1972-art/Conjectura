const CACHE_NAME = 'conjectura-cache-v1';
const ASSETS_TO_CACHE = [
  'index.html',
  'index.css',
  'app.js',
  'manifest.json',
  'assets/icon-192.png',
  'assets/icon-512.png',
  'data/problems.js',
  'data/mathematicians.js',
  'data/roadmaps.js',
  'data/theorems.js',
  'data/timeline.js',
  
  // CDN files for offline capability
  'https://cdn.jsdelivr.net/npm/katex@0.16.8/dist/katex.min.css',
  'https://cdn.jsdelivr.net/npm/katex@0.16.8/dist/katex.min.js',
  'https://cdn.jsdelivr.net/npm/katex@0.16.8/dist/contrib/auto-render.min.js',
  'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css',
  
  // Visualizer scripts
  'components/visualizations/prime-visualizer.js',
  'components/visualizations/ulam-spiral.js',
  'components/visualizations/collatz-simulator.js',
  'components/visualizations/graph-coloring.js',
  'components/visualizations/riemann-zeta.js',
  'components/visualizations/fractal-explorer.js',
  'components/visualizations/topology-demo.js',
  'components/visualizations/fluid-dynamics.js',
  'components/visualizations/probability-lab.js',
  
  // Dashboard component
  'components/dashboard.js'
];

// Install Event: Cache resources
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      // We use cache.addAll but catch individual failures to avoid failing the whole cache
      return Promise.allSettled(
        ASSETS_TO_CACHE.map((url) => {
          return cache.add(url).catch((err) => {
            console.warn(`Failed to cache asset: ${url}`, err);
          });
        })
      );
    })
  );
  self.skipWaiting();
});

// Activate Event: Clean up old caches
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cache) => {
          if (cache !== CACHE_NAME) {
            return caches.delete(cache);
          }
        })
      );
    })
  );
  self.clients.claim();
});

// Fetch Event: Cache first with network fallback
self.addEventListener('fetch', (event) => {
  // Only handle HTTP/HTTPS protocols
  if (!event.request.url.startsWith('http')) return;

  event.respondWith(
    caches.match(event.request).then((cachedResponse) => {
      if (cachedResponse) {
        // Return cached version, and update in background if needed (stale-while-revalidate)
        fetch(event.request).then((networkResponse) => {
          if (networkResponse.status === 200) {
            caches.open(CACHE_NAME).then((cache) => {
              cache.put(event.request, networkResponse);
            });
          }
        }).catch(() => {/* Ignore network errors offline */});
        
        return cachedResponse;
      }
      
      return fetch(event.request).then((response) => {
        if (!response || response.status !== 200 || response.type !== 'basic') {
          return response;
        }
        
        const responseToCache = response.clone();
        caches.open(CACHE_NAME).then((cache) => {
          cache.put(event.request, responseToCache);
        });
        
        return response;
      }).catch(() => {
        // Fallback for document request when offline
        if (event.request.mode === 'navigate') {
          return caches.match('index.html');
        }
      });
    })
  );
});

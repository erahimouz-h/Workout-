const F=['./','index.html','manifest.json','mygym-192.png','mygym-512.png','mygym-mask-192.png','mygym-mask-512.png','hero.jpg','nutrition.html'];
self.addEventListener('install',e=>e.waitUntil(caches.open('gym6').then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(Promise.all([caches.delete('wk7'),caches.delete('gym1'),caches.delete('gym2'),caches.delete('gym3'),caches.delete('gym4'),caches.delete('gym5')])));
self.addEventListener('fetch',e=>e.respondWith(caches.open('gym6').then(c=>c.match(e.request)).then(r=>r||fetch(e.request))));

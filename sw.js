// Yupafinanzas · service worker (Yupasoft)
// Guarda la pantalla para que abra rápido. Los datos siempre se piden a la base: no se guardan aquí.
var V='yupa-finanzas-v10',ARCH=['./','index.html','../portal/pixel.js','../portal/pixel.webp','motor.js','manifest.webmanifest','icons/icon-192.png','icons/icon-512.png','icons/favicon.svg'];
self.addEventListener('install',function(e){e.waitUntil(caches.open(V).then(function(c){return c.addAll(ARCH)}));self.skipWaiting()});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(n){return n.indexOf('yupa-finanzas-')===0&&n!==V}).map(function(n){return caches.delete(n)}))}));self.clients.claim()});
self.addEventListener('fetch',function(e){
  if (/\/instrucciones\//.test(e.request.url)) return;      // los videos de instrucciones no se guardan
  if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
  e.respondWith(fetch(e.request).then(function(r){var c=r.clone();caches.open(V).then(function(h){h.put(e.request,c)});return r}).catch(function(){return caches.match(e.request)}));
});
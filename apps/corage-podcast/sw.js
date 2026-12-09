var CACHE="corage-podcast-v32";
self.addEventListener("install",function(e){e.waitUntil(caches.open(CACHE).then(function(c){return c.addAll(["./","index.html"]);}));self.skipWaiting();});
self.addEventListener("activate",function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(x){return x!==CACHE&&x!=="corage-audio";}).map(function(x){return caches.delete(x);}));}));self.clients.claim();});
self.addEventListener("fetch",function(e){if(e.request.method!=="GET"||/\.(mp3|m4a|mp4)(\?|$)/i.test(e.request.url))return;e.respondWith(fetch(e.request).then(function(r){var c=r.clone();caches.open(CACHE).then(function(ch){ch.put(e.request,c);});return r;}).catch(function(){return caches.match(e.request);}));});

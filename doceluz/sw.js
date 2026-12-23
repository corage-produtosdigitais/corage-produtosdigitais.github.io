var C="doceluz-v12";
self.addEventListener("install",function(e){self.skipWaiting();e.waitUntil(caches.open(C).then(function(c){return c.addAll(["./","index.html","som.js","pili1.mp3","pili2.mp3","pili3.mp3","pili4.mp3","pili5.mp3","app.js","brilho.js","tema.js","logo.jpg","manifest.webmanifest"])}))});
self.addEventListener("activate",function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(n){return n.indexOf("doceluz-")===0&&n!==C}).map(function(n){return caches.delete(n)}))}))});
self.addEventListener("fetch",function(e){if(e.request.method!=="GET")return;e.respondWith(fetch(e.request).then(function(r){var x=r.clone();caches.open(C).then(function(c){c.put(e.request,x)});return r}).catch(function(){return caches.match(e.request)}))});

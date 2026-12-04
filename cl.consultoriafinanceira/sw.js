var C="cibele-v4",F=["./","index.html","foto.png","icon-192.png","qr.png","arte-story.png"];
self.addEventListener("install",function(e){e.waitUntil(caches.open(C).then(function(c){return c.addAll(F)}));self.skipWaiting()});
self.addEventListener("activate",function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(x){return x.indexOf("cibele-")==0&&x!=C}).map(function(x){return caches.delete(x)}))}));self.clients.claim()});
self.addEventListener("fetch",function(e){if(e.request.method!="GET"||e.request.url.indexOf(self.location.origin)!=0)return;e.respondWith(fetch(e.request).then(function(r){var y=r.clone();caches.open(C).then(function(c){c.put(e.request,y)});return r}).catch(function(){return caches.match(e.request,{ignoreSearch:true})}))});

const K='be-nha-c304479a',F=['./','manifest.webmanifest','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(K).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!=K).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!='GET')return;const trang=q.mode=='navigate';
 const luu=r=>{if(r.ok||r.type=='opaque'){const b=r.clone();e.waitUntil(caches.open(K).then(c=>c.put(trang?'./':q,b)))}return r};
 if(trang)e.respondWith(fetch(q).then(luu).catch(()=>caches.match('./')));else e.respondWith(caches.match(q).then(c=>c||fetch(q).then(luu)))});

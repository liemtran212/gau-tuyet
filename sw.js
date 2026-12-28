const K='be-nha-147fab60',F=['./','manifest.webmanifest','icon-192.png','icon-512.png'];
const DAU=K.slice(0,K.lastIndexOf('-')+1);
self.addEventListener('install',e=>e.waitUntil(caches.open(K).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!=K&&x.startsWith(DAU)).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!='GET'||q.url.includes('ban.txt')||new URL(q.url).origin!=location.origin)return;const trang=q.mode=='navigate',khoa=trang?q.url.split('?')[0].split('#')[0]:q;
 const luu=r=>{if(r.ok||r.type=='opaque'){const b=r.clone();e.waitUntil(caches.open(K).then(c=>c.put(khoa,b)))}return r};
 if(trang)e.respondWith(fetch(q,{cache:'no-store'}).then(luu).catch(()=>caches.match(khoa).then(r=>r||caches.match('./'))));else e.respondWith(caches.match(q).then(c=>c||fetch(q).then(luu)))});

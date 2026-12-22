const C='jurnal-all-v1',F=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('jurnal-all-')&&n!==C).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
// buka dari cache dulu (cepat dan bisa offline), lalu perbarui di belakang
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET'||new URL(q.url).origin!==location.origin)return;
 const net=fetch(q).then(r=>{if(r.ok){const k=r.clone();return caches.open(C).then(c=>c.put(q,k)).then(()=>r)}return r});
 e.waitUntil(net.catch(()=>{}));
 e.respondWith(caches.match(q,{ignoreSearch:true}).then(h=>h||net))});

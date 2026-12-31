const C='rafiq-v13';
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(['./','index.html','manifest.webmanifest','icon.svg'])));self.skipWaiting()});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET'||q.destination==='audio')return;const own=new URL(q.url).origin===location.origin;
const net=()=>fetch(q).then(r=>{if(r.ok||r.type==='opaque'){const k=r.clone();caches.open(C).then(c=>c.put(q,k))}return r});
const stat=/mushaf\.json|\.woff2$/.test(q.url);e.respondWith(own&&!stat?net().catch(()=>caches.match(q).then(h=>h||caches.match('index.html'))):caches.match(q).then(h=>h||net()))});

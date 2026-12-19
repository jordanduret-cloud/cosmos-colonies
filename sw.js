/* Cosmos Colonies : met en cache les images et modèles pour un chargement rapide et un usage hors ligne */
const V='cc-v107';
self.addEventListener('install',e=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
 const asset=u.origin===location.origin&&/\/(art|models)\//.test(u.pathname)||/cdnjs|fonts\.(googleapis|gstatic)/.test(u.hostname);
 if(asset){e.respondWith(caches.open(V).then(c=>c.match(r).then(m=>m||fetch(r).then(n=>{if(n.ok||n.type==='opaque')c.put(r,n.clone());return n}))));return}
 if(u.origin===location.origin)e.respondWith(fetch(r).then(n=>{const cp=n.clone();caches.open(V).then(c=>c.put(r,cp));return n}).catch(()=>caches.match(r)));
});

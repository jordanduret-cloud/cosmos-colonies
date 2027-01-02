/* Cosmos Colonies : met en cache les images et modèles pour un chargement rapide et un usage hors ligne */
const V='cc-v238';
/* les images et modèles 3D gardent leur propre cache d'une version à l'autre : une mise à jour ne fait plus tout retélécharger.
   Chaque image servie depuis le cache est revérifiée en arrière-plan (requête conditionnelle), donc une image remplacée se met à jour au chargement suivant. */
const ART='cc-art-3';
self.addEventListener('install',e=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V&&k!==ART).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
const seen=new Set();
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
 const local=u.origin===location.origin&&/\/(art|models)\//.test(u.pathname),cdn=/cdnjs|fonts\.(googleapis|gstatic)/.test(u.hostname);
 if(local||cdn){e.respondWith(caches.open(ART).then(c=>c.match(r).then(m=>{
   const net=()=>fetch(r,local?{cache:'no-cache'}:undefined).then(n=>{if(n.ok||n.type==='opaque')c.put(r,n.clone());return n});
   if(m){if(local&&!seen.has(r.url)){seen.add(r.url);e.waitUntil(net().catch(()=>{}))}return m}
   return net()})));return}
 if(u.origin===location.origin)e.respondWith(fetch(r).then(n=>{const cp=n.clone();caches.open(V).then(c=>c.put(r,cp));return n}).catch(()=>caches.match(r).then(m=>m||caches.match('./index.html'))));
});

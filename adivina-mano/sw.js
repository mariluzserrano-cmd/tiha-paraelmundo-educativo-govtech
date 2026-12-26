const CACHE='adivina-mano-v6';
const ASSETS=['./','./index.html','./game.js?v=6','./install.js?v=6','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-maskable.png','./acierto.wav','./pase.wav','./tick.wav'];
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(ASSETS))));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('adivina-mano-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',event=>{
 const req=event.request;
 if(req.method!=='GET'||new URL(req.url).origin!==self.location.origin)return;
 if(req.mode==='navigate'){event.respondWith(fetch(req).catch(()=>caches.match('./')));return;}
 if(ASSETS.some(p=>new URL(p,self.location.href).href===req.url))event.respondWith(caches.match(req).then(hit=>hit||fetch(req)));
});

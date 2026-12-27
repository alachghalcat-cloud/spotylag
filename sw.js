// Garde l'application sur l'appareil pour qu'elle s'ouvre sans internet.
const V='spotylag-275e099aff',F=["./", "bg.jpg", "figtree.woff2", "figtree-ext.woff2", "apple-touch-icon.png", "icon-192.png", "icon-512.png", "manifest.webmanifest"];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('spotylag-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  const r=e.request;
  if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
  if(r.mode==='navigate')e.respondWith(fetch(r).catch(()=>caches.match('./')));
  else e.respondWith(caches.match(r).then(m=>m||fetch(r)));
});

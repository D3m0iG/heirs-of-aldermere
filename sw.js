/* Bump cache version whenever publishing a new build. */
const CACHE = 'hotw-geography-pilot-3', PREFIX = 'hotw-';
const FILES = ["./index.html", "./style.css", "./assets.js", "./core.js", "./v11-art.js", "./world-catalog.js", "./world-imported.js", "./world-geography.js", "./game.js", "./pwa.js", "./manifest.webmanifest", "./icon-192.png", "./icon-512.png"];
self.addEventListener('install', event => {event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(FILES.map(url=>new Request(url,{cache:'reload'})))));});
self.addEventListener('message', event=>{if(event.data && event.data.type==='ACTIVATE_UPDATE') self.skipWaiting();});
self.addEventListener('activate',event=>{event.waitUntil((async()=>{for(const key of await caches.keys()) if(key.startsWith(PREFIX)&&key!==CACHE) await caches.delete(key); await self.clients.claim();})());});
self.addEventListener('fetch',event=>{
 if(event.request.method!=='GET'||new URL(event.request.url).origin!==self.location.origin) return;
 if(event.request.mode==='navigate'){event.respondWith(caches.open(CACHE).then(cache=>cache.match('./index.html')).then(r=>r||fetch(event.request)));return;}
 const known=FILES.some(p=>new URL(p,self.registration.scope).href===event.request.url);
 if(known) event.respondWith(caches.open(CACHE).then(cache=>cache.match(event.request)).then(r=>r||fetch(event.request)));
});

const files=["app.js","everfield-192.png","everfield-512.png","everfield-maskable.png","everfield-touch.png","everfield.webmanifest","favicon.svg","hills.webp","index.html","pursuits.webp","style.css"]
const prefix='everfield-app:'+self.registration.scope+':'
const version=prefix+'a3b84d08755dbfa0'
const root=self.registration.scope
self.addEventListener('install',e=>e.waitUntil(caches.open(version).then(c=>c.addAll(files.map(f=>new Request(new URL(f,root),{cache:'reload'}))))))
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith(prefix)&&k!==version)await caches.delete(k);await self.clients.claim()})()))
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url)
 if(e.request.method!=='GET'||!u.href.startsWith(root))return
 const name=u.pathname.slice(new URL(root).pathname.length)||'index.html'
 if(files.includes(name))e.respondWith(caches.open(version).then(async c=>await c.match(new URL(name,root).href)||fetch(e.request)))
})

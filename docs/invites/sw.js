// Aahvanam only. Invitations, access links and API responses stay out of Cache Storage.
const scope=new URL(self.registration.scope),shell=new URL('index.html',scope).href,store='aahvanam-shell-v1';
async function latest(){
 const r=await fetch(shell,{cache:'no-store'});
 if(!r.ok||!r.headers.get('content-type')?.includes('text/html'))throw Error('No app shell');
 const copy=r.clone();
 try{await (await caches.open(store)).put(shell,copy)}catch{}
 return r
}
self.addEventListener('install',e=>e.waitUntil(latest().then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
 const url=new URL(e.request.url);
 if(e.request.mode!=='navigate'||url.origin!==scope.origin||![scope.pathname,scope.pathname+'index.html'].includes(url.pathname))return;
 e.respondWith(latest().catch(()=>caches.match(shell)))
});

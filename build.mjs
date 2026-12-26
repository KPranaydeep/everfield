import {build} from 'esbuild'
import {readFileSync,readdirSync,writeFileSync} from 'node:fs'
import {createHash} from 'node:crypto'
await build({entryPoints:['app/main.jsx'],bundle:true,minify:true,legalComments:'inline',outfile:'docs/app.js',define:{'process.env.NODE_ENV':'"production"'}})
writeFileSync('docs/style.css',readFileSync('app/globals.css'))
const items=readdirSync('docs').filter(f=>f!=='sw.js').sort()
const hash=createHash('sha256')
for(const f of items)hash.update(readFileSync('docs/'+f))
writeFileSync('docs/sw.js',`const files=${JSON.stringify(items)}
const prefix='everfield-app:'+self.registration.scope+':'
const version=prefix+'${hash.digest('hex').slice(0,16)}'
const root=self.registration.scope
self.addEventListener('install',e=>e.waitUntil(caches.open(version).then(c=>c.addAll(files.map(f=>new Request(new URL(f,root),{cache:'reload'}))))))
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith(prefix)&&k!==version)await caches.delete(k);await self.clients.claim()})()))
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url)
 if(e.request.method!=='GET'||!u.href.startsWith(root))return
 const name=u.pathname.slice(new URL(root).pathname.length)||'index.html'
 if(files.includes(name))e.respondWith(caches.open(version).then(async c=>await c.match(new URL(name,root).href)||fetch(e.request)))
})
`)

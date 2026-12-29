// Release tooling verifies this inventory against the export.
const files=["advanced.js", "assets.js", "assets/dawn.mp3", "assets/model1.png", "assets/model2.png", "assets/model3.png", "assets/portrait.webp", "assets/poses.webp", "assets/teaching.webp", "audio.js", "chapters.js", "cinema.js", "content.js", "crossing.js", "design.html", "entrance.js", "field.js", "finale-labs.js", "finale.js", "game.js", "hall.js", "index.html", "input.js", "languages.js", "monsoon.js", "motion.js", "offline.js", "profile-menu.js", "puzzles.js", "save.js", "sky-access.js", "spring.js", "storm-art.js", "storm.js", "style.css", "vault.js", "viewport.js", "wheel.js"]
const root=self.registration.scope
const prefix='dhruv-static-'+root+'::'
const cacheName=prefix+'1.0-rc2'
const paths=new Set(files.map(f=>new URL(f,root).pathname))
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const cache=await caches.open(cacheName)
 await cache.addAll(files.map(f=>new Request(new URL(f,root),{cache:'reload'})))
})()))
// No skipWaiting. Keep old clients on the same release until all tabs close.
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const name of await caches.keys())if(name.startsWith(prefix)&&name!==cacheName)await caches.delete(name)
 await self.clients.claim()
})()))
self.addEventListener('fetch',e=>{
 const req=e.request,url=new URL(req.url)
 if(req.method!=='GET'||url.origin!==self.location.origin)return
 if(url.pathname===new URL(root).pathname)url.pathname+='index.html'
 if(!paths.has(url.pathname))return
 url.search=''
 e.respondWith((async()=>{
  const cache=await caches.open(cacheName)
  const hit=await cache.match(url.href)
  if(!hit)return fetch(req)
  const range=req.headers.get('Range')
  if(!range)return hit
  const m=/^bytes=(\d+)-(\d*)$/.exec(range)
  if(!m)return fetch(req)
  const bytes=await hit.arrayBuffer(),start=Number(m[1]),end=Math.min(bytes.byteLength-1,m[2]?Number(m[2]):Infinity)
  if(start>end)return new Response(null,{status:416})
  return new Response(bytes.slice(start,end+1),{status:206,headers:{'Content-Type':hit.headers.get('Content-Type'),'Content-Range':'bytes '+start+'-'+end+'/'+bytes.byteLength,'Accept-Ranges':'bytes'}})
 })())
})

import assert from 'node:assert/strict'
const handlers={},cached=new Map(),scope='https://example.test/guardian/'
globalThis.self={registration:{scope},location:new URL(scope),clients:{claim(){}},addEventListener:(k,f)=>handlers[k]=f}
globalThis.caches={open:async()=>({
 async addAll(items){for(const req of items)cached.set(req.url,req.url)},
 async match(url){return cached.has(url)?new Response(url):null}
}),keys:async()=>[]}
globalThis.fetch=()=>{throw Error('Offline')}
await import('../guardian-worker.js')
let pending
handlers.install({waitUntil(p){pending=p}})
await pending
async function request(path,headers){
 let result
 handlers.fetch({request:new Request(new URL(path,scope),{headers}),respondWith(p){result=p}})
 return result
}
assert.equal(await (await request('?storm=play')).text(),scope+'index.html')
assert.equal(await (await request('storm.js?v=10')).text(),scope+'storm.js')
assert.equal((await request('assets/dawn.mp3',{Range:'bytes=0-6'})).status,206)
assert.equal(await request('../private'),undefined)
assert.equal(await request('scripts/preview.html'),undefined)

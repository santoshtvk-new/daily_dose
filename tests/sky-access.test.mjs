import assert from 'node:assert/strict'
import {freshCampaign} from '../save.js'
import {skyCard} from '../sky-access.js'

globalThis.document={createElement:tag=>({tag})}
for(let n=0;n<=7;n++){
 const c=freshCampaign()
 c.chapters.slice(0,n).forEach(ch=>ch.completed=true)
 const before=JSON.stringify(c)
 let entered=false
 const b=skyCard(c,()=>{entered=true})
 assert.equal(b.tag,'button')
 assert.equal(b.disabled,n<7)
 assert.equal((b.innerHTML.match(/class="lit"/g)||[]).length,n)
 assert.ok(b.innerHTML.includes(n+'/7'))
 assert.match(b.innerHTML,/Hard · Monsoon cape/)
 b.onclick()
 assert.equal(entered,n===7)
 assert.equal(JSON.stringify(c),before)
}

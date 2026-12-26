import assert from 'node:assert/strict'
import {cinema,scenes} from '../cinema.js'
import {animator} from '../motion.js'
globalThis.document={hidden:false}
const nodes={},$=id=>nodes[id]??={style:{},classList:{toggle(){}},children:[{},{}],getContext:()=>({clearRect(){}})}
let actions,count=0
const run=(id,quiet=false)=>cinema({id,quiet,$,sprites:{},exit:()=>count++,show:(t,k,h,a)=>actions=a})
const intro=run(-1)
intro.tick(4000);assert.match($('caption').innerHTML,/silent valley/)
actions[1][1]();intro.tick(32000);assert.equal(count,0)
actions[1][1]();intro.tick(28000);assert.equal(count,1)
for(let i=0;i<8;i++){
 const f=run(i);f.tick(6499);assert.equal(count,i+1);f.tick(1);assert.equal(count,i+2)
}
assert.match(scenes(5)[0][0],/Anima \+ Laghima/)
run(3,true).tick(99999);assert.equal(count,9);actions[0][1]();assert.equal(count,10)
const m=animator(),p=Object.freeze({ground:false})
m.trigger(4);assert.equal(m.frame(p,false,.2,false).pose,'meditate')
assert.equal(m.frame({ground:true},false,.5,true).squash,1)

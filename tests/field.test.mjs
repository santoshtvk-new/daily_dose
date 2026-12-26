import assert from 'node:assert/strict'
import {puzzle,award,experiment,stations} from '../field.js'
import {normalize,freshCampaign} from '../save.js'
import {crossing} from '../crossing.js'
import {art} from '../assets.js'
assert(art('poses.webp').endsWith('/assets/poses.webp'))
for(const guardian of [false,true]){
 const c=freshCampaign();c.guardian=guardian
 for(let i=0;i<stations.length;i++){
  const s=c.chapters[i]
  for(let seed=0;seed<1000;seed++){
   const q=puzzle(i,seed,guardian)
   assert(Number.isInteger(q.answer)&&q.answer>0&&q.answer<=q.max)
   const v=q.answer,a=2+seed%(guardian?7:4),b=2+Math.floor(seed/9)%5
   assert([a+b-v===b,b*v===a*b,v*5===5*(a+3),a+b-v===b,q.read(v).slice(6)===q.goal.slice(5),(a-v)*3===0,v+b===a+b][i])
   if(guardian)assert.notEqual(v,puzzle(i,seed+1,true).answer)
  }
  const nodes={},$=id=>nodes[id]??={children:[],append(b){this.children.push(b)}}
  globalThis.document={createElement:()=>({setAttribute(){}})}
  let actions,stored=0
  function show(title,tag,html,items){actions=items;nodes.bits=null}
  const mode=guardian?'Guardian':'Explorer'
  experiment({i,s,mode,show,close(){},$,save:()=>stored++,seed:23})
  for(let j=0;j<(guardian?2:1);j++){
   actions[0][1]();actions[0][1]();assert.equal(stored,0)
   const q=puzzle(i,23+j,guardian)
   if(q.n)$('bits').children.forEach((button,k)=>{if(q.answer&(1<<(q.n-1-k)))button.onclick()})
   else{$('adjust').value=q.answer;$('adjust').oninput()}
   actions[0][1]()
   if(guardian&&!j)actions[0][1]()
  }
  assert.equal(stored,1);assert.equal(s.kindness,1);assert(!award(s,mode));assert.equal(s.kindness,1)
  const ctx=new Proxy({}, {get:()=>()=>{}})
  nodes.riverTrial={getContext:()=>ctx}
  nodes.actions={children:[{}]}
  const trial=crossing({$,show,close(){},s,save(){},hard:guardian,quiet:true,sprites:{},stage:i})
  nodes.actions={children:[{}]}
  for(let n=0;n<4;n++){
   trial.tick(1)
   for(let j=0;j<5;j++)actions[1][1]()
   actions[0][1]()
  }
  assert(s.done.raft)
 }
 const restored=normalize(JSON.parse(JSON.stringify(c)))
 assert.equal(restored.guardian,guardian)
 assert(restored.chapters.every(s=>s.done.field&&s.done.raft))
}

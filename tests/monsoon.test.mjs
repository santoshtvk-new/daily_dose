import assert from 'node:assert/strict'
import {Run,checkpoint} from '../monsoon.js'
import {freshCampaign} from '../save.js'
import {skyUnlocked} from '../sky-access.js'

const campaign=freshCampaign()
campaign.chapters.slice(0,6).forEach(c=>c.completed=true)
assert.equal(skyUnlocked(campaign),false)
campaign.chapters[6].completed=true
assert.equal(skyUnlocked(campaign),true)
const before=JSON.stringify(campaign)
assert.equal(checkpoint('{').stage,0)
assert.equal(checkpoint('{"v":1,"stage":8}').stage,0)
assert.equal(checkpoint('{"v":1,"stage":4}').stage,4)
const gate=new Run()
gate.x=207;gate.use();assert.equal(gate.i,0)
gate.power=4;gate.use();assert.equal(gate.i,1)
const fail=new Run()
for(let i=0;i<4;i++)fail.hurt(true)
assert.ok(fail.dead)
const parry=new Run()
parry.shots.push({x:110,y:310,v:-100,life:1})
parry.use();parry.tick(1/60,0,false)
assert.ok(parry.shots[0].returned)
const required=new Set()
for(const storm of [false,true])for(const dt of [1/120,1/40]){
 for(let stage=0;stage<=6;stage++){
 const r=new Run(stage,storm)
 for(let frame=0;frame<25/dt&&!r.won&&!r.dead;frame++){
 const goal=r.diving&&r.target!==null?640:r.node??r.end
 const dir=Math.abs(r.x-goal)<4?0:Math.sign(goal-r.x)
 if(r.near&&!r.diving){
 const action=r.task[0]
 if(action>=0){required.add(action);r.power=action}
 if(action!==-5||r.tank>63)r.use()
 if(r.puzzle){
 const expected=stage===1?'36 teeth':stage===2?(r.i===1?'30°':'55°'):stage===3?'34 m':'40°'
 assert.equal(r.puzzle[1][r.puzzle[2]],expected)
 r.puzzle=null;r.complete()
 }
 }else if(!r.near&&r.shots.some(b=>Math.abs(b.x-r.x)<55))r.use()
 const jump=stage<4&&r.floor>=0&&r.floor<r.i&&r.x>r.decks[r.floor][0]+r.decks[r.floor][1]-26
 if(jump)r.power=1
 r.tick(dt,dir,jump)
 }
 assert.ok(r.won,JSON.stringify({stage,storm,dt,x:r.x,y:r.y,hp:r.hp,i:r.i}))
 }
}
assert.equal(required.size,8)
assert.equal(before,JSON.stringify(campaign))

let mask=0
for(let i=0;i<4;i++){
 const a=new Run(i)
 a.rescues=mask
 const passenger=a.survivor
 a.x=passenger.x;a.y=passenger.y+42;a.floor=-1
 a.use();assert.equal(a.rescues,mask)
 a.power=3;a.use();mask=a.rescues
 assert.equal(a.survivor,null)
 assert.equal(a.hp,5)
}
assert.equal(mask,15)
for(const power of [1,4]){
 const r=new Run(5)
 r.power=power;r.beam=4.099;r.strike=r.x;r.tick(.01,0,false)
 assert.equal(r.hp,power===4?4:3)
}

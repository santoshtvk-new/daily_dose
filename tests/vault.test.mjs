import assert from 'node:assert/strict'
import {freshCampaign,KEY,LEGACY} from '../save.js'
import {parseBackup,vault} from '../vault.js'
import {mastery} from '../hall.js'
import {translate} from '../languages.js'
const data=new Map()
let quota=false
const store={getItem:k=>data.get(k)??null,setItem(k,v){if(quota)throw Error('Quota');data.set(k,v)},removeItem:k=>data.delete(k)}
const first=vault(store)
store.setItem(LEGACY,JSON.stringify({...freshCampaign().chapters[0],version:1,done:{sage:true},x:500}))
assert.equal(first.read().chapters[0].x,500)
for(const n of [2,3,4,7]){
 const old=freshCampaign()
 old.chapters.length=n
 old.chapters[0].done={lab:true,shrink:true}
 old.chapters[0].wheelX=2490
 const restored=parseBackup(JSON.stringify(old))
 assert.equal(restored.chapters.length,7)
 assert.equal(restored.chapters[0].wheelX,2490)
}
for(const bad of ['{}','null','{','x'.repeat(1000001),'{"version":2,"chapters":[]}',JSON.stringify({...freshCampaign(),river:{v:1,stage:9}})])assert.throws(()=>parseBackup(bad))
const c=freshCampaign()
c.chapters[0].done.field=true
c.chapters[0].kindness=3
c.chapters[0].selected=1
c.river={v:1,stage:5,storm:true,won:true,emblem:true,rescues:15}
first.write(c)
assert.deepEqual(mastery(first.read()),mastery(c))
assert.equal(first.read().river.rescues,15)
assert.equal(first.read().chapters[0].selected,1)
c.chapters[0].x=214
first.write(c)
quota=true
c.chapters[0].x=400
assert.throws(()=>first.write(c))
assert.equal(first.read().chapters[0].x,214)
quota=false
first.select(2)
const second=vault(store)
assert.equal(second.id,2)
assert.equal(second.read().river,undefined)
second.write(freshCampaign())
second.select(1)
assert.equal(vault(store).read().river.stage,5)
data.set(KEY,'{')
const recovery=vault(store)
assert.equal(recovery.read().river.stage,5)
assert.ok(recovery.recovered)
recovery.write(freshCampaign(),true)
assert.equal(vault(store).read().river,undefined)
assert.throws(()=>recovery.write(c))
assert.equal(translate('hi','Rewards'),'पुरस्कार')
assert.equal(translate('te','Rewards'),'బహుమతులు')
assert.equal(translate('te','Untranslated'),'Untranslated')
const one=vault(store),two=vault(store)
const x=one.read(),y=two.read()
x.chapters[0].x=960
one.write(x)
assert.throws(()=>two.write(y))
assert.equal(vault(store).read().chapters[0].x,960)
assert.throws(()=>parseBackup(JSON.stringify({...freshCampaign(),chapters:[{done:{mentor:'bad'},shards:[]},{}]})))

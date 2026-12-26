import assert from 'node:assert/strict';
import {SPRING,collectGear,pushWheel,wheelReady,springObjective} from '../spring.js';
import {freshCampaign,normalize,complete,persist,load,KEY} from '../save.js';
const c=freshCampaign(),s=c.chapters[0],p={x:1150,y:540,small:false,glide:false,ground:true};
assert.equal(collectGear(s,p),false,'normal-sized hero cannot collect the gear');
p.small=true;assert.equal(collectGear(s,p),false,'mentor not visited');
s.done.sage=true;p.x=1210;assert.equal(collectGear(s,p,1080),true,'swept pickup across gear requires no dialogue');
assert.equal(collectGear(s,p),false,'no duplicate collection');assert.equal(s.checkpoint,1300);
p.small=false;p.x=SPRING.wheel.start-60;p.glide=true;
assert.equal(pushWheel(s,p,p.x+6.5,1).moved,false,'gate locked');assert.equal(s.wheelX,SPRING.wheel.start);
s.done.lab=true;p.glide=false;assert.equal(pushWheel(s,p,p.x+6.5,1).moved,false,'ordinary movement cannot push wheel');
p.glide=true;p.ground=false;assert.equal(pushWheel(s,p,p.x+6.5,1).moved,false,'must guide from ground');
p.ground=true;p.x=SPRING.wheel.start+50;assert.equal(pushWheel(s,p,p.x+6.5,1).moved,false,'must stand behind wheel');
p.x=SPRING.wheel.start-60;assert(wheelReady(s));
for(let i=0;i<40;i++){const r=pushWheel(s,p,p.x+6.5,1);p.x=r.x;assert(r.moved)}
const partial=s.wheelX;const data=new Map(),storage={getItem:k=>data.get(k)??null,setItem:(k,v)=>data.set(k,v)};s.x=p.x;persist(storage,c);let resumed=load(storage);assert.equal(resumed.chapters[0].wheelX,partial);assert(!resumed.chapters[0].done.transport);
const q=resumed.chapters[0];p.x=q.x;p.glide=false;assert.equal(pushWheel(q,p,p.x+6.5,1).moved,false,'pausing power leaves cargo in place');p.glide=true;
for(let i=0;i<300&&!q.done.transport;i++){const r=pushWheel(q,p,p.x+6.5,1);p.x=r.x}
assert(q.done.transport);assert.equal(q.wheelX,SPRING.wheel.mount);assert.equal(q.checkpoint,2885);
assert(!complete(resumed,0),'still need Mira and knowledge shards');q.done.child=true;q.shards=[0,1,2,3,4];assert(complete(resumed,0));assert(!complete(resumed,0));
const migrated=normalize({version:2,current:0,chapters:[{x:1500,done:{sage:true},shards:[2],energy:100}]});assert(migrated.chapters[0].done.shrink,'old overlap shard counts as gear');
const oldComplete=normalize({version:2,current:1,chapters:[{completed:true,done:{wheel:true},shards:[0,1,2,3,4]}]});assert(oldComplete.chapters[0].done.transport);assert.equal(oldComplete.chapters[0].wheelX,SPRING.wheel.mount);assert.equal(oldComplete.current,1);
console.log('PASS: automatic gear pickup, gate/Laghima locks, direction and ground checks, complete transport, save/resume, old saves, and completion gating');

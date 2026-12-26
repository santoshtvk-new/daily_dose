import assert from 'node:assert/strict';
import {fieldReady,gatePosition,fieldObjective,guideLens} from '../advanced.js';
import {chapters} from '../chapters.js';
import {freshCampaign,normalize,complete,canEnter,earned,unlocked} from '../save.js';
const c=freshCampaign();assert.equal(c.chapters.length,7);
let p=c.chapters[2];assert(!fieldReady(2,'lens',p,{x:980,ground:true},3));p.done.mentor=true;
assert(!fieldReady(2,'lens',p,{x:980,ground:false},3));assert(!fieldReady(2,'lens',p,{x:980,ground:true},4));assert(fieldReady(2,'lens',p,{x:980,ground:true},3));
assert.equal(gatePosition(2,p.done,1100,1130),1110);p.done.lens=true;assert.equal(gatePosition(2,p.done,1100,1130),1130);
assert.equal(gatePosition(2,p.done,1560,1600),1570);assert.equal(gatePosition(2,p.done,1600,1560),1560);assert.equal(fieldObjective(chapters[2],p),'Guide the lens into its cradle with Laghima');
p=c.chapters[3];p.done.mentor=true;assert(fieldReady(3,'spring',p,{x:910,ground:true},5));assert(!fieldReady(3,'spring',p,{x:910,ground:true},3));assert(!fieldReady(3,'spring',p,{x:1150,ground:true},5));p.done.spring=true;assert(!fieldReady(3,'spring',p,{x:910,ground:true},5));assert.equal(gatePosition(3,p.done,1050,1070),1070);assert.equal(gatePosition(3,p.done,1930,1980),1940);
const legacy=freshCampaign();legacy.chapters=legacy.chapters.slice(0,3);for(let i=0;i<3;i++){legacy.chapters[i].completed=true;legacy.chapters[i].done={mentor:true,restore:true};legacy.chapters[i].shards=[0,1,2,3,4]}legacy.current=2;
const migrated=normalize(legacy);assert(canEnter(migrated,3));assert.deepEqual(earned(migrated),['Padma','Mahapadma','Shankha']);assert(migrated.chapters[2].done.mount&&migrated.chapters[2].done.battery);assert(!migrated.chapters[3].completed);assert.equal(migrated.chapters[3].shards.length,0);assert.deepEqual(unlocked(migrated),[0,1,2,3,4]);
console.log('PASS: stage IV migration, power prerequisites, gates, checkpoints, legacy rewards');

const lens={done:{lens:true},lensX:980};assert(!guideLens(lens,{x:930,ground:true,glide:false},940));assert(guideLens(lens,{x:930,ground:true,glide:true},940));assert.equal(lens.lensX,990);assert(!guideLens(lens,{x:1300,ground:true,glide:true},1310));assert(!guideLens(lens,{x:940,ground:false,glide:true},950));

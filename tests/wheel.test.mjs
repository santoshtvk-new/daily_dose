import assert from 'node:assert/strict'
import {sector,radial} from '../wheel.js'
import {powers} from '../content.js'
for(let i=0;i<8;i++)assert.equal(sector(Math.sin(i*Math.PI/4),-Math.cos(i*Math.PI/4),.3),i)
assert.equal(sector(.1,-.1,.3),-1)
globalThis.document={createElement:()=>({style:{}})}
let picked=[],closed=false
const ring={append(){}},hub={style:{}}
function open(duct=false){return radial({$:id=>id==='hub'?hub:ring,powers,available:[0,1],selected:0,equip:i=>picked.push(i),close:()=>closed=true,show(){},duct})}
const w=open()
w.key('3');w.key('Escape');assert.equal(closed,true);assert.deepEqual(picked,[])
open(true).key('2');assert.deepEqual(picked,[])
const d=open();d.key('ArrowLeft');d.key('Enter');assert.deepEqual(picked,[1])
d.preview(0);d.key(' ');assert.deepEqual(picked,[1,0])

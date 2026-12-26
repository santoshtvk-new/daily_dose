// Run real game module with deterministic input, storage, and a minimal fake DOM/canvas.
// This verifies the gameplay path, not pixels or browser/device rendering.
import assert from 'node:assert/strict';
import {freshCampaign,KEY} from '../save.js';
const c=freshCampaign();c.current=2;for(let i=0;i<2;i++){c.chapters[i].completed=true;c.chapters[i].done={sage:true,mentor:true};}c.chapters[2].x=230;c.chapters[2].shards=[0,1,2,3,4,5];c.chapters[3].shards=[0,1,2,3,4,5];
const data=new Map([[KEY,JSON.stringify(c)]]),events=new Map(),elements=new Map();
const grad={addColorStop(){}};
const ctx=new Proxy({}, {get:(obj,k)=>obj[k]??(k==='createRadialGradient'||k==='createLinearGradient'?()=>grad:()=>{}),set:(obj,k,v)=>(obj[k]=v,true)});
function elem(id){let inner='';return {id,style:{},children:[],classList:{add(){},remove(){}},get innerHTML(){return inner},set innerHTML(v){inner=v;this.children=[];if(id==='overlay')for(const m of v.matchAll(/id="([^"]+)"[^>]*?(?:value="([^"]+)")?>/g)){const e=get(m[1]);e.children=[];if(m[2])e.value=m[2]}},append(b){this.children.push(b)},querySelector(){return this.children[0]},focus(){},getContext(){return ctx}}}
function get(id){if(!elements.has(id))elements.set(id,elem(id));return elements.get(id)}
globalThis.document={getElementById:get,createElement:()=>elem('new'),querySelectorAll:()=>[]};
globalThis.window={addEventListener:(k,fn)=>events.set(k,fn)};
globalThis.localStorage={getItem:k=>data.get(k)??null,setItem:(k,v)=>data.set(k,v)};
globalThis.Image=class {};
let raf,clock=0;Object.defineProperty(globalThis,'performance',{value:{now:()=>clock}});globalThis.requestAnimationFrame=fn=>{raf=fn};
await import('../game.js');
const campaign=()=>JSON.parse(data.get(KEY));const saved=()=>campaign().chapters[campaign().current];
function click(label,id='actions'){const b=get(id).children.find(e=>e.textContent===label);assert(b,'missing button: '+label);b.onclick()}
function tick(n=1){for(let i=0;i<n;i++){clock+=16.667;raf(clock)}}
function press(k){events.get('keydown')({key:k,preventDefault(){}});tick();events.get('keyup')({key:k})}
function move(k,n){events.get('keydown')({key:k,preventDefault(){}});tick(n);events.get('keyup')({key:k});events.get('blur')()}

function go(x){const d=x-saved().x;move(d>=0?'ArrowRight':'ArrowLeft',Math.round(Math.abs(d)/6.5));assert(Math.abs(saved().x-x)<20,'reached '+x+' actual '+saved().x)}
function select(name){get('powerBtn').onclick();const b=get('powerChoices').children.find(e=>!e.disabled&&e.textContent.includes(name+' ·'));assert(b,'missing '+name);b.onclick()}
click('Begin adventure');press('e');click('Accept the mission');assert(saved().done.mentor);
go(930);press('f');assert(saved().done.lens);assert.equal(saved().lensX,980);
select('Laghima');press('f');move('ArrowRight',72);assert.equal(saved().lensX,1440);press('e');assert(saved().done.mount);
go(1945);select('Garima');press('f');press('e');assert(saved().done.anchor);
go(2180);press('e');click('Listen, examine the evidence and repair the equipment together','ethical');click('Continue');assert(saved().done.apprentice);
go(2350);press('e');get('angle').value=45;click('Test beam');click('Return to observatory');assert(saved().done.light);
go(3320);press('e');get('beacon').value=6;get('village').value=4;click('Test energy plan');click('Return to observatory');assert(saved().done.battery);
go(3650);press('e');assert(saved().completed);assert(get('overlay').innerHTML.includes('Shankha Nidhi earned'));click('Enter Chapter IV · Forest of Kindness');assert.equal(campaign().current,3);
click('Begin adventure');go(250);press('e');click('Accept the mission');go(910);press('f');assert(saved().done.spring);
go(1330);press('e');click('Keep a safe distance and contact the trained wildlife caretaker','ethical');click('Continue');assert(saved().done.rescue);
go(1800);press('f');assert(saved().done.canopy);
go(2200);press('e');get('food').value=4;get('shelter').value=2;get('habWater').value=2;click('Test habitat');click('Return to grove');assert(saved().done.habitat);
go(2670);press('f');assert(saved().done.meadow);
go(3280);press('e');assert(saved().completed);assert(get('overlay').innerHTML.includes('Makara Nidhi earned'));click('Enter Chapter V · The Echoing Library');assert.equal(campaign().current,4);
console.log('PASS: actual runtime stage III to IV transitions, power delivery, labs, ethics, checkpoints, final reward (shards pre-seeded)');

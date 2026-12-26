// Run real game module with deterministic input, storage, and a minimal fake DOM/canvas.
// This verifies the gameplay path, not pixels or browser/device rendering.
import assert from 'node:assert/strict';
import {freshCampaign,KEY} from '../save.js';
const c=freshCampaign();c.chapters[0].x=230;c.chapters[0].shards=[0,1,3,4];
const data=new Map([[KEY,JSON.stringify(c)]]),events=new Map(),elements=new Map();
const grad={addColorStop(){}};
const ctx=new Proxy({}, {get:(obj,k)=>obj[k]??(k==='createRadialGradient'||k==='createLinearGradient'?()=>grad:()=>{}),set:(obj,k,v)=>(obj[k]=v,true)});
function elem(id){let inner='';return {id,style:{},children:[],classList:{add(){},remove(){},toggle(){}},get innerHTML(){return inner},set innerHTML(v){inner=v;this.children=[];if(id==='overlay')for(const m of v.matchAll(/id="([^"]+)"[^>]*?(?:value="([^"]+)")?>/g)){const e=get(m[1]);e.children=[];if(m[2])e.value=m[2]}},append(b){this.children.push(b)},querySelector(){return this.children[0]},focus(){},getContext(){return ctx}}}
function get(id){if(!elements.has(id))elements.set(id,elem(id));return elements.get(id)}
globalThis.document={getElementById:get,createElement:()=>elem('new'),querySelectorAll:()=>[]};
globalThis.window={addEventListener:(k,fn)=>events.set(k,fn)};
globalThis.localStorage={getItem:k=>data.get(k)??null,setItem:(k,v)=>data.set(k,v)};
globalThis.Image=class {};
let raf,clock=0;Object.defineProperty(globalThis,'performance',{value:{now:()=>clock}});globalThis.requestAnimationFrame=fn=>{raf=fn};
// Public preview URLs and incomplete direct entries must fall back to the campaign.
for(const mode of ['preview','play']){
 globalThis.location=new URL('https://example.test/welcome/welcome/vedichero/?lang=en&storm='+mode)
 let target
 globalThis.history={replaceState:(_,__,url)=>{target=url.href}}
 if(mode==='preview')await import('../entrance.js?preview')
 else await import('../entrance.js?play')
 assert.equal(target,'https://example.test/welcome/welcome/vedichero/?lang=en')
 assert.ok(get('overlay').innerHTML.includes('ADVENTURE'))
}

const saved=()=>JSON.parse(data.get(KEY)).chapters[0];
function click(label,id='actions'){const b=get(id).children.find(e=>e.textContent===label);assert(b,'missing button: '+label);b.onclick()}
function tick(n=1){for(let i=0;i<n;i++){clock+=16.667;raf(clock)}}
function press(k){events.get('keydown')({key:k,preventDefault(){}});tick();events.get('keyup')({key:k})}
function move(k,n){events.get('keydown')({key:k,preventDefault(){}});tick(n);events.get('keyup')({key:k});events.get('blur')()}
click('Watch opening');tick(15);click('Pause');tick(2);click('Resume');click('Skip');click('Begin adventure');press('e');click('I will help!');assert(saved().done.sage);
move('ArrowRight',114);press('f');move('ArrowRight',34);
press('t');click('Switch to Guardian');click('Return')
const original=Math.random;Math.random=()=>0
press('e');assert(get('overlay').innerHTML.includes('hidden sluice'))
for(const v of [2,3]){
 get('actions').children[0].onclick()
 get('adjust').value=v;get('adjust').oninput();click('Test setting')
 if(v===2)click('Next reading')
}
assert(saved().done.fieldGuardian);click('Return to trail')
Math.random=original;move('ArrowRight',21);assert(saved().done.shrink);assert(saved().shards.includes(2));assert(saved().x>=1245);
press('f');move('ArrowRight',27);press('e');click('Share your own water and help repair the spring','ethical');click('Continue');assert(saved().done.child);
move('ArrowRight',103);press('e');assert(get('overlay').innerHTML.includes('Build a floating gate'));get('density').value='0.6';click('Test mechanism');click('Continue');assert(saved().done.lab);
move('ArrowRight',12);press('e');assert(get('overlay').innerHTML.includes('stranded water wheel'));click('Activate Laghima');move('ArrowRight',220);assert(saved().done.transport,'wheel was delivered');assert.equal(saved().wheelX,2940);click('Repair with Mira');click('Open the channel first');click('Retry');click('Seat the brass gear');click('Signal Mira');assert(saved().done.teamRepair);assert(saved().completed,'spring restored');assert(get('overlay').innerHTML.includes('Padma Nidhi earned'));
click('Enter Chapter II · River of Reflection');assert.equal(JSON.parse(data.get(KEY)).current,1);console.log('PASS: Guardian lab, retry and team repair through Chapter II handoff');

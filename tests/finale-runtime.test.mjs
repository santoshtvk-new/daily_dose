// Run real game module with deterministic input, storage, and a minimal fake DOM/canvas.
// This verifies the gameplay path, not pixels or browser/device rendering.
import assert from 'node:assert/strict';
import {freshCampaign,KEY} from '../save.js';
const c=freshCampaign();c.current=4;for(let i=0;i<4;i++){c.chapters[i].completed=true;c.chapters[i].done={sage:true,mentor:true};}c.chapters[4].x=230;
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

function jumpShard(x){go(x);press(' ');tick(70);events.get('blur')()}
function stepOff(x){go(x);tick(70);events.get('blur')()}
function ethical(label){click(label,'ethical');click('Continue')}
click('Begin adventure');press('e');click('Accept the mission');jumpShard(565);stepOff(750);press('f');ethical('Listen to both and agree on supervised access and digital copies');assert(saved().done.dialogue);
go(1120);move('ArrowRight',20);assert.equal(saved().x,1120);select('Anima');press('f');move('ArrowRight',80);assert(saved().done.tunnel);press('f');go(1770);select('Prapti');press('f');assert(saved().done.record);
go(2220);press('e');get('freq').value=100;click('Test resonance');assert(!saved().done.sound);get('freq').value=170;click('Test resonance');click('Continue');assert(saved().done.sound);
go(2840);press('e');click('Long · 1','signalOptions');click('Transmit');assert(!saved().done.signal);click('Clear');for(const v of [1,0,1,1,0,0])click(v?'Long · 1':'Short · 0','signalOptions');click('Transmit');click('Continue');assert(saved().done.signal);
jumpShard(3155);stepOff(3480);press('e');ethical('Respect the story and label what evidence supports');assert(saved().done.archive);
go(4000);press('e');assert(saved().completed,'V shards '+saved().shards);assert(get('overlay').innerHTML.includes('Kachchhapa Nidhi earned'));click('Enter Chapter VI · The City Beneath');click('Begin adventure');
go(250);press('e');click('Accept the mission');jumpShard(565);stepOff(840);press('e');get('ballast').value=8;click('Test float');assert(!saved().done.float);get('ballast').value=4;click('Test float');click('Continue');assert(saved().done.float);
go(1190);move('ArrowRight',20);assert.equal(saved().x,1190);select('Laghima');press('f');press(' ');move('ArrowRight',74);tick(130);assert(saved().done.reef);press('f');go(1900);select('Garima');press('f');press('e');assert(saved().done.stabilize);
go(2440);select('Prapti');press('f');assert(saved().done.survey);
go(2990);press('e');click('It proves the city belonged to a named epic character','evidenceChoices');assert(!saved().done.layers);click('The lower layer was likely deposited earlier','evidenceChoices');click('Report the range and what material was dated','evidenceChoices');click('Record the story as a cultural clue; seek independent evidence','evidenceChoices');click('Continue');assert(saved().done.layers);
jumpShard(3445);stepOff(3680);press('e');ethical('Record its position and ask qualified researchers to assess it');go(4260);press('e');assert(saved().completed,'VI shards '+saved().shards);assert(get('overlay').innerHTML.includes('Mukunda & Nanda Nidhi earned'));click('Enter Chapter VII · The Bridge of Ages');click('Begin adventure');
go(250);press('e');click('Accept the mission');jumpShard(565);stepOff(870);select('Prapti');press('f');assert(saved().done.scrap);
go(1330);select('Anima');press('f');press('e');assert(saved().done.fastener);
go(1830);select('Kamavasayitva');press('f');assert(saved().done.craft);
go(2180);press('e');get('diagonal').value=6;click('Fit brace');assert(!saved().done.geometry);get('diagonal').value=5;click('Fit brace');get('diagonal').value=13;click('Fit brace');click('Continue');assert(saved().done.geometry);go(2390);select('Mahima');press('f');press('e');assert(saved().done.support);
go(2870);press('e');get('leftLoad').value=4;get('rightLoad').value=3;click('Test balance');assert(!saved().done.load);get('rightLoad').value=6;click('Test balance');click('Continue');assert(saved().done.load);
go(3500);press('e');for(const v of [3,1,1]){get('community').value=v;click('Run round')}assert(!saved().done.grid);click('Restart simulation');for(let i=0;i<3;i++){get('community').value=1;click('Run round')}click('Continue');assert(saved().done.grid);
jumpShard(3805);stepOff(4120);press('e');ethical('Prioritize essential services and agree on fair shared limits');go(4680);press('e');assert(saved().completed,'VII shards '+saved().shards);assert(get('overlay').innerHTML.includes('Guardian of Ancient Wisdom'));assert(get('overlay').innerHTML.includes('9/9 Nidhis'));
console.log('PASS: Chapters V–VII with actual movement, ALL shards, powers, labs, decisions, transitions and finale');

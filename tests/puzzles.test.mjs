import assert from 'node:assert/strict';
import {waterLab,lightLab,energyLab,habitatLab} from '../puzzles.js';
const nodes=new Map(),results=[];let actions=[];
const context=new Proxy({}, {get:()=>()=>{}});
const $=id=>{if(!nodes.has(id))nodes.set(id,{style:{},textContent:'',innerHTML:'',getContext:()=>context});return nodes.get(id)};
const show=(title,tag,html,buttons)=>{nodes.clear();actions=buttons;for(const m of html.matchAll(/id="([^"]+)"[^>]*?(?:value="([^"]+)")?>/g)){const n=$(m[1]);if(m[2])n.value=m[2]}};
const click=label=>actions.find(([l])=>l===label)[1]();
let opts=[];const choices=(id,options)=>{opts=options};const choose=label=>opts.find(([l])=>l===label)[1]();
const api={show,close:()=>{},done:id=>results.push(id),$,choices};
waterLab(api);choose('Collection');assert.equal(results.length,0);choose('Evaporation');choose('Condensation');choose('Precipitation');choose('Collection');$('homes').value=6;$('wet').value=4;click('Test allocation');assert.equal(results.length,0);$('homes').value=4;$('wet').value=3;click('Test allocation');assert.deepEqual(results,['water']);
lightLab(api);$('angle').value=15;click('Test beam');assert.deepEqual(results,['water']);$('angle').value=45;$('angle').oninput();click('Test beam');assert.deepEqual(results,['water','light']);console.log('PASS: wrong and correct water-cycle, allocation, and mirror lab outcomes');

energyLab(api);$('beacon').value=8;$('village').value=5;click('Test energy plan');assert.equal(results.length,2);$('beacon').value=6;$('village').value=4;click('Test energy plan');assert.equal(results.at(-1),'battery');
habitatLab(api);$('food').value=4;$('shelter').value=2;$('habWater').value=1;click('Test habitat');assert.equal(results.length,3);$('habWater').value=2;click('Test habitat');assert.equal(results.at(-1),'habitat');
console.log('PASS: energy allocation and habitat balance reject invalid states and accept valid plans');

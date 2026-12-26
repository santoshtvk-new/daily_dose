import {chapters} from './chapters.js';
import {normalizeAdvanced} from './advanced.js';
import {normalizeSpring} from './spring.js';
export const KEY='dhruv-guardians-v2',LEGACY='dhruv-guardians-v1';
export const freshChapter=()=>({x:100,energy:100,shards:[],kindness:0,done:{},selected:0,completed:false});
export function freshCampaign(){return {version:2,current:0,chapters:chapters.map((_,i)=>i===0?normalizeSpring(freshChapter()):freshChapter())}}
export function normalize(raw={}){
 const c=freshCampaign();
 if(raw.version===1){c.chapters[0]={...freshChapter(),...raw,done:{...raw.done},shards:Array.isArray(raw.shards)?raw.shards:[]};delete c.chapters[0].version;delete c.chapters[0].unlocked;normalizeSpring(c.chapters[0],true);return c}
 if(raw.version!==2)return c; c.guardian=raw.guardian===true;
 c.chapters=c.chapters.map((d,i)=>{const a=raw.chapters?.[i];if(!a||typeof a!=='object')return d;return {...d,...a,x:Math.min(chapters[i].length-45,Math.max(45,Number(a.x)||100)),energy:Math.max(0,Math.min(100,Number(a.energy)||0)),kindness:Math.max(0,Number(a.kindness)||0),done:a.done&&typeof a.done==='object'?a.done:{},shards:[...new Set((Array.isArray(a.shards)?a.shards:[]).filter(v=>Number.isInteger(v)&&v>=0&&v<chapters[i].gems.length))],completed:!!a.completed}});
 normalizeSpring(c.chapters[0],!raw.chapters?.[0]?.springVersion);c.chapters.forEach((p,i)=>normalizeAdvanced(p,i,chapters[i]));c.current=Number.isInteger(raw.current)&&canEnter(c,raw.current)?raw.current:0;return c;
}
export function canEnter(c,i){return Number.isInteger(i)&&i>=0&&i<chapters.length&&c.chapters.slice(0,i).every(p=>p.completed)}
export function unlocked(c){return chapters.flatMap((ch,i)=>c.chapters[i].done[ch.mentor]||c.chapters[i].completed?ch.unlock:[])}
export function earned(c){return chapters.filter((_,i)=>c.chapters[i].completed).flatMap(ch=>[ch.reward,...(ch.bonusReward?[ch.bonusReward]:[])])}
export function totalKindness(c){return c.chapters.reduce((sum,p)=>sum+p.kindness,0)}
export function complete(c,i){const s=c.chapters[i];if(s.completed||!canEnter(c,i))return false;const ch=chapters[i];if(ch.quests.slice(0,-1).some(([id])=>!s.done[id])||s.shards.length<ch.gems.length)return false;s.done[ch.quests.at(-1)[0]]=true;s.completed=true;s.kindness+=2;return true}
export function load(storage){try{let v=storage.getItem(KEY);if(v)return normalize(JSON.parse(v));v=storage.getItem(LEGACY);if(v)return normalize(JSON.parse(v))}catch{}return freshCampaign()}
export function persist(storage,c){storage.setItem(KEY,JSON.stringify(c))}

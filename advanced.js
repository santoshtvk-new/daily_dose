import {lateGates} from './finale.js';
// Chapter III/IV reusable field objectives, gates and legacy migration.
export const fieldTasks={
  2:{lens:{x:980,label:'Lens',power:3},mount:{x:1440,label:'Lens cradle',power:1},anchor:{x:1950,label:'Wind crank',power:4}},
  3:{spring:{x:910,label:'Dry channel',power:5},canopy:{x:1800,label:'Canopy channel',power:5},meadow:{x:2670,label:'Meadow channel',power:5}}
};
export const gates={
  1:[{x:1000,task:'bridge'},{x:2830,task:'water'}],
  2:[{x:1110,task:'lens'},{x:1570,task:'mount'},{x:2020,task:'anchor'},{x:2880,task:'light'},{x:3450,task:'battery'}],
  3:[{x:1060,task:'spring'},{x:1940,task:'canopy'},{x:2480,task:'habitat'},{x:2800,task:'meadow'}]
};
export function gatePosition(stage,done,x,next){
 for(const g of gates[stage]??lateGates[stage]??[])if(!done[g.task]&&x<=g.x&&next>g.x)next=g.x;
 return next;
}
export function fieldReady(stage,id,progress,player,power){
 const task=fieldTasks[stage]?.[id];
 return !!task&&!progress.done[id]&&progress.done.mentor&&power===task.power&&Math.abs(player.x-task.x)<= (id==='lens'?185:100)&&player.ground;
}
export function normalizeAdvanced(progress,stage,chapter){
 if(stage<2)return progress;
 // Never revoke a completed v0.3 Sun Engine or its earned reward.
 if(stage===2&&progress.completed)for(const [id] of chapter.quests)progress.done[id]=true;
 if(stage===2)progress.lensX=progress.done.mount?LENS.mount:Math.max(LENS.start,Math.min(LENS.mount,Number(progress.lensX)||LENS.start));
 progress.checkpoint=Math.min(chapter.length-45,Math.max(100,Number(progress.checkpoint)||100));
 return progress;
}
export function fieldObjective(ch,p){return ch.quests.find(([id])=>!p.done[id])?.[1]??'World restored · visit the portal'}
export const LENS={start:980,mount:1440};
export function guideLens(progress,player,next){
 if(!progress.done.lens||progress.done.mount||!player.glide||!player.ground||next<=player.x)return false;
 const x=Number(progress.lensX)||LENS.start;
 if(player.x<x-105||player.x>x+45)return false;
 progress.lensX=Math.min(LENS.mount,x+(next-player.x));
 return progress.lensX>x;
}

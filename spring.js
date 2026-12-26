// Chapter I item and transport rules. Pure functions; shared by runtime/tests.
export const SPRING={version:3,tunnel:{left:990,right:1245},gear:{x:1150,radius:52},wheel:{start:2240,mount:2940,reach:115},gate:2550};
export function normalizeSpring(s,legacy=false){
 const d=s.done??(s.done={});
 if((legacy||!s.springVersion)&&s.shards?.includes(2))d.shrink=true; // v1/v2 shard occupied the gear's location
 if(s.completed||d.wheel){d.shrink=true;d.lab=true;d.transport=true}
 let x=Number(s.wheelX);
 if(d.transport)x=SPRING.wheel.mount;else if(!d.lab||!d.shrink||!Number.isFinite(x))x=SPRING.wheel.start;else x=Math.max(SPRING.wheel.start,Math.min(SPRING.wheel.mount,x));
 if(x>=SPRING.wheel.mount&&d.lab&&d.shrink)d.transport=true;
 s.wheelX=x;s.springVersion=SPRING.version;
 s.checkpoint=Number.isFinite(s.checkpoint)?Math.max(100,Math.min(2940,s.checkpoint)):100;
 if(d.lab)s.checkpoint=Math.max(s.checkpoint,2140);else if(d.shrink)s.checkpoint=Math.max(s.checkpoint,1300);else if(d.sage)s.checkpoint=Math.max(s.checkpoint,250);
 return s;
}
export function collectGear(s,p,previousX=p.x){
 if(s.done.shrink||!s.done.sage||!p.small||p.y<490)return false;
 const lo=Math.min(previousX,p.x),hi=Math.max(previousX,p.x);
 if(hi<SPRING.gear.x-SPRING.gear.radius||lo>SPRING.gear.x+SPRING.gear.radius)return false;
 s.done.shrink=true;s.checkpoint=Math.max(s.checkpoint??100,1300);return true;
}
export function wheelReady(s){return !!(s.done.shrink&&s.done.lab&&!s.done.transport&&!s.completed)}
export function pushWheel(s,p,targetX,dt){
 const before=s.wheelX;
 if(!wheelReady(s)||!p.glide||!p.ground||p.y<500||targetX<=p.x||p.x<before-SPRING.wheel.reach||p.x>before-15)return {x:targetX,moved:false,mounted:false};
 const amount=Math.min(targetX-p.x,4.2*dt,SPRING.wheel.mount-before);
 s.wheelX=before+amount;
 if(s.wheelX>=SPRING.wheel.mount-0.001){s.wheelX=SPRING.wheel.mount;s.done.transport=true;s.checkpoint=2885;}
 return {x:Math.min(targetX,s.wheelX-57),moved:amount>0,mounted:!!s.done.transport};
}
export function springObjective(s){
 if(!s.done.sage)return 'Meet Acharya Dev near the entrance.';
 if(!s.done.shrink)return 'Select Anima, press F, and walk through the aqueduct. The brass gear is picked up automatically.';
 if(!s.done.child)return 'Speak to Mira beside the seedling.';
 if(!s.done.lab)return 'Open the floating gate at the water workshop.';
 if(!s.done.transport)return 'Choose Laghima, press F, and walk right from behind the wheel to float it to the shrine.';
 if(s.shards.length<5)return 'Collect the remaining glowing wisdom shards. You can revisit the path.';
 if(!s.completed)return 'Interact with the installed water wheel to release the spring.';
 return 'The spring is restored! Travel through the portal or use the world map.';
}

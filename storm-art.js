import {art} from './assets.js'
import {named} from './monsoon.js'
export function renderer(canvas){
 const c=canvas.getContext('2d'),atlas=new Image()
 atlas.onload=()=>canvas.dispatchEvent(new Event('artready'))
 atlas.src=art('poses.webp')
 const gold='#ffda81',ice='#72fff3',ink='#07152d',white='#fff7d2',fire='#ff6950'
 function box(x,y,w,h,color){c.fillStyle=color;c.fillRect(x,y,w,h)}
 function circle(x,y,r,color){c.fillStyle=color;c.beginPath();c.arc(x,y,r,0,7);c.fill()}
 function path(points,color,width=0){
 c.beginPath();for(let j=0;j<points.length;j+=2)c.lineTo(points[j],points[j+1])
 if(width){c.strokeStyle=color;c.lineWidth=width;c.stroke()}else{c.fillStyle=color;c.fill()}
 }
 function ring(x,y,r,col,w=1){c.beginPath();c.arc(x,y,r,0,7);c.strokeStyle=col;c.lineWidth=w;c.stroke()}
 function light(x,y,r,col){
 const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,col);g.addColorStop(1,'transparent');circle(x,y,r,g)
 }
 function label(txt,x,y,col=white,size=13){
 c.fillStyle=col;c.font='bold '+size+'px system-ui';c.textAlign='center';c.fillText(txt,x,y)
 }
 function wheel(x,y,r,t,col){
 c.save();c.translate(x,y);c.rotate(t)
 ring(0,0,r,col,r*.09);ring(0,0,r*.85,col,1.4);ring(0,0,r*.25,col,3)
 for(let j=0;j<20;j++){c.rotate(Math.PI/10);box(-r*.054,-r*1.13,r*.108,r*.13,col);if(j%2===0)box(-1.6,-r*.84,3.2,r*.6,col)}
 c.restore()
 }
 function temple(x,y,s,color){
 c.save();c.translate(x,y);c.scale(s,s)
 box(-34,-36,68,120,color)
 for(let j=0;j<6;j++){
 const w=45-j*6
 path([-w,-36-j*11,0,-57-j*11,w,-36-j*11],color)
 box(4-w,-44-j*11,w*2-8,10,color)
 }
 box(-1,-127,2,34,color);circle(0,-106,5,color);path([0,-127,27,-122,0,-116],'#ee8854')
 for(let j=-1;j<=1;j++)box(j*18-2,-25,4,14,'#ffc76e99')
 c.restore()
 }
 function guardian(x,y,t,s){
 c.save();c.translate(x,y);c.scale(s,s)
 wheel(0,0,60,t*.28,'#ce8342');ring(0,0,72,gold)
 for(const d of [-1,1]){
 c.save();c.scale(d,1)
 for(let j=0;j<4;j++){
 const Y=j*14+Math.sin(t*3+j)*4
 path([32,Y-23,130-j*14,Y-55,96-j*11,Y-14,45,Y+6],'#9b4e32')
 path([32,Y-23,130-j*14,Y-55,92-j*11,Y-32,45,Y-10],gold)
 }
 path([0,-36,48,-17,36,26,0,56],'#622939')
 path([0,-35,43,-20,29,12,0,49],'#ce7739')
 path([0,-15,39,-21,24,16,0,23],ink)
 path([6,5,32,-10,22,5],fire)
 path([0,-54,16,-29,0,-5],gold)
 c.restore()
 }
 light(0,-22,28,'#ff512c');circle(0,-22,6,white)
 path([-12,16,0,34,12,16],gold);c.restore()
 }
 function boat(x,y,w,t){
 const mid=x+w/2
 path([x-10,y-16,x+28,y+5,x+w-28,y+5,x+w+10,y-16,x+w-24,y+35,mid,y+54,x+24,y+35],'#341d36')
 path([x-10,y-16,x+24,y+35,mid,y+54,x+w-24,y+35,x+w+10,y-16],'#c37442',3)
 for(let i=0;i<3;i++)path([x+15+i*9,y+9+i*9,mid,y+20+i*10,x+w-15-i*9,y+9+i*9],'#975131',2)
 box(x,y-3,w,8,'#e79948');box(x,y-4,w,3,white)
 for(let j=10;j<w;j+=20)box(x+j,y,3,5,'#472640')
 for(const X of [x+14,x+w-14]){
 box(X,y-39,2,38,'#73463a');light(X,y-36,32,'#ff9428');box(X-4,y-43,9,13,gold)
 }
 for(let j=0;j<40;j++){
 const X=x+27+j*(w-54)/40
 path([X,y+45,X+Math.sin(t*4+j)*4,y+60+(j*37+t*100)%80],'#68f5ff55',2)
 }
 }
 return (r,dir,quiet)=>{
 const W=canvas.width/canvas.height*500,t=quiet?0:r.t,stage=r.stage
 const cam=stage>=4?(W>=960?(960-W)/2:Math.max(0,Math.min(960-W,r.x-W*.5))):Math.max(-30,r.x-W*.34)
 c.setTransform(canvas.height/500,0,0,canvas.height/500,0,0)
 const sky=c.createLinearGradient(0,0,0,500)
 const sunset=stage===2||stage===6
 sky.addColorStop(0,'#060d28');sky.addColorStop(.44,sunset?'#ae556c':'#324582');sky.addColorStop(.76,sunset?'#ffb263':'#56bdd1');sky.addColorStop(1,ink);box(0,0,W,500,sky)
 const sx=W*.69,sy=145
 light(sx,sy,193,'#ffd798bf');circle(sx,sy,55,'#ffdda2');circle(sx,sy,51,'#fff4c9')
 if(stage===5)circle(sx-9,sy-8,51,ink)
 for(let j=0;j<78;j++)circle((j*131.1+71)%W,(j*57.2)%204,.4+j%3*.33,'#fff8')
 for(let j=-1;j<W/176+3;j++){
 const x=j*176-cam*.13,y=290+Math.cos(j*9)*40
 path([x-150,385,x-68,y+24,x,y-18,x+70,y+17,x+185,385],'#274577')
 temple(x,y-4,.52+j%3*.09,'#2a4570')
 }
 for(let j=-2;j<W/251+5;j++){
 const x=j*251-cam*.32,y=266+Math.sin(j*9+1)*55
 path([x-62,y,x+74,y,x+35,y+32,x+15,y+83,x-22,y+43],'#132849')
 temple(x,y-44,.75,'#162c4f')
 for(let i=0;i<9;i++)path([x-32+i*5,y,x-36+i*5,y+154+Math.sin(t+i)*22],'#80fbff64',3)
 }
 if(stage===3){
 for(let i=0;i<5;i++)ring(W/2,180,25+(i*26+t*35)%130,'#78efef70',2)
 path([W/2-43,212,W/2-26,185,W/2-22,143,W/2,125,W/2+22,143,W/2+26,185,W/2+43,212],'#b0763e')
 box(W/2-46,210,92,5,gold);circle(W/2,221,6,gold)
 }
 if(stage===1||stage===3)wheel(W*.45,203,143,t*.11,'#0f2846aa')
 for(let j=0;j<6;j++){
 const y=389+j*19
 box(0,y,W,26,['#257b98','#17597f','#124566','#0f3556','#0d2444',ink][j])
 for(let i=0;i<W;i+=6)box(i,y+Math.sin(i*.045+t*2+j)*4,7,2,'#9af6ff66')
 }
 if(!quiet)for(let j=0;j<125;j++){
 const x=(j*97+W-(t*65)%W)%W,y=(j*79+t*317)%500
 path([x,y,x-4,y+13],'#c7faff40',1)
 }
 c.save();c.translate(-cam,0)
 if(stage>=4){
 const gx=r.target??(480+Math.sin(t*1.7)*180)
 if(r.target!==null){box(gx-65,120,130,217,'#ff524944');path([gx,145,gx,337],fire,4);label('DODGE',gx,260,white,18)}
 guardian(gx,148+Math.sin(t*4)*8+(r.target!==null?Math.max(0,r.attack-(r.storm?2.14:2.94))*310:0),t,1.04)
 }else if(stage===2){guardian(r.x+225,162,t,.56);guardian(r.x-185,178,t,.45)}
 for(let j=0;j<r.decks.length;j++){
 const [x,w]=r.decks[j],y=r.height(j)
 if(stage===0)boat(x,y,w,t)
 else{
 box(x,y,w,130,'#0c1b35');box(x,y,w,9,'#ac663a');box(x,y-3,w,4,gold)
 for(let i=10;i<w-20;i+=38){box(x+i,y+14,30,65,'#213456');path([x+i,y+19,x+i+15,y+35,x+i+30,y+19],'#af7651',2)}
 if(stage===1)wheel(x+w/2,y+62,46,t*(j%2?-1:1),'#b77443')
 }
 }
 if(stage===2&&r.i>0&&!r.clear){
 const X=r.node,Y=r.height(r.i)-30
 path([X-125,Y-115,X,Y,X+125,Y-115],gold,3)
 path([X,Y,X,Y-130],ice,1)
 }
 if(stage===1&&r.i===0){
 box(225,212,64,68,ink);wheel(257,246,28,t,gold)
 }
 if(stage===0&&r.i===2){
 for(let i=0;i<4;i++){
 const X=670+i*46,Y=342-(t*65+i*30)%102
 path([X-8,Y+8,X,Y,X+8,Y+8],ice,2)
 }
 }
 if(!r.clear){
 const x=r.node,y=r.height(stage>=4?0:r.i)
 light(x,y-36,63,'#18f7dcaa');ring(x,y-37,24,ice,2)
 wheel(x,y-37,18,-t,ice)
 const txt=r.task[0]>=0?named[r.task[0]].toUpperCase():['GEAR','AIM','ECHO','BAIT','VENT'][-r.task[0]-1]
 box(x-41,y-105,82,23,ink);label(txt,x,y-89,ice)
 path([x-7,y-76,x+7,y-76,x,y-67],gold)
 if(stage===0&&r.i===2){circle(x+39,y-49,11,'#fab97d');box(x+30,y-39,19,38,'#f98c4a')}
 }else if(stage<4){
 const y=r.height(r.i)
 light(r.end,y-45,86,'#ffcc55');wheel(r.end,y-52,44,t,gold);label('ENTER',r.end,y-111)
 }
 if(r.strike!==null){
 const x=r.strike,remaining=(r.storm?2.8:4.1)-r.beam
 box(x-48,0,96,338,remaining<.24?'#ff995aab':'#fd5a3740')
 for(const d of [-1,1])path([x+48*d,60,x+48*d,338],fire,3)
 path([x-18,183,x,201,x+18,183],white,5)
 box(x-69,129,138,25,ink);label('MOVE / ANCHOR',x,146,gold)
 }
 const passenger=r.survivor
 if(passenger){
 const {x,y}=passenger
 light(x,y,51,'#ffbd5c88')
 path([x-18,y-13,x,y-41,x+18,y-13],gold,2)
 ring(x,y,21,gold,2);circle(x,y-6,7,'#ffd9aa')
 path([x-10,y+12,x-6,y+2,x+6,y+2,x+10,y+12],ice)
 box(x-45,y-61,90,21,ink);label(passenger.name+' · Reach',x,y-46,gold,12)
 }
 for(const b of r.shots){
 const col=b.returned?ice:fire
 light(b.x,b.y,34,col);path([b.x,b.y,b.x-Math.sign(b.v)*48,b.y-2,b.x,b.y+6],col);circle(b.x,b.y,9,col);circle(b.x,b.y,5,white)
 }
 c.save();c.translate(r.x,r.y);c.scale(r.face,1)
 if(r.parry||r.flash)ring(0,-38,51,r.parry?ice:gold,4)
 const frame=r.flash||r.parry?4:r.floor<0?r.power===1?3:2:dir?1:0
 const [a,b]=[[164,365],[142,206],[143,173],[282,252],[210,266]][frame]
 const h=r.power===0?44:r.power===2?105:frame===3?65:79
 if(r.cool&&Math.sin(r.t*32)<0)c.globalAlpha=.5
 if(dir||r.storm||r.cape)path([-6,-h*.76,-72,-h*.41+Math.sin(t*17)*8,-34,-h*.32,-6,-h*.54],r.storm||r.cape?ice:'#ffa44b')
 if(atlas.naturalWidth)c.drawImage(atlas,frame%3*300,Math.floor(frame/3)*400,a,b,-h*a/b/2,-h+(dir&&r.floor>=0?Math.sin(t*18)*2:0),h*a/b,h)
 else box(-11,-h,22,h,gold)
 c.restore();c.restore()
 if(r.stage===6&&r.i===2){
 box(W/2-103,95,206,18,ink);box(W/2-20,97,60,14,'#288262');box(W/2-100+r.tank*2,93,4,22,gold)
 label(r.stable.toFixed(1)+' / 4 s',W/2,132)
 }
 }
}

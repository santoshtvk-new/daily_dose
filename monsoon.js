// All distances are world units. Time is in seconds.
export const scenes=[
 ['The rising river','Catch the ferryman before his boat leaves the valley.','Move away from the pivot to increase turning force.'],
 ['The brass labyrinth','The lift stalls under load. Find a gear that trades speed for torque.','A larger driven gear turns slower and delivers more torque.'],
 ['Mirror hunt','The watchmen track your last position. Turn their light against them.','Measure the two angles from the perpendicular to the mirror.'],
 ['The drowned bell','Find the hollow wall. The keeper knows who reversed the river.','An echo travels to the wall and back. Distance = speed × time ÷ 2.'],
 ['Pursuit','The guardian protects every drop. Lure its dive onto the cracked seal.','Wait for the target to lock, then move away.'],
 ['Eclipse','A second shield protects the pump. Deflect its sweep.','A mirror rotation of 10° turns a reflected beam by 20°.'],
 ['Cloudburst','Save the guardian and the valley. Release the river in pulses.','The tank rises when inflow exceeds outflow.']
]
export const named=['Shrink','Glide','Expand','Reach','Anchor','Guide','Listen','Build']
const tasks=[
 [[4,'Anchor the rocking deck'],[1,'Ride the updraft'],[3,'Pull the ferryman aboard']],
 [[0,'Slip into the gearbox'],[-1,'Set the driven gear'],[2,'Brace the passenger lift']],
 [[3,'Pull the mirror latch'],[-2,'Aim at the shield'],[-2,'Deflect the second ray']],
 [[5,'Drain the bell chamber'],[-3,'Locate the echo'],[6,'Hear the keeper'],[7,'Build a bypass valve']],
 [[-4,'Bait a dive onto the seal']],
 [[3,'Open the shutter'],[-2,'Reflect the sweep']],
 [[7,'Fit the bypass'],[2,'Brace the gate'],[-5,'Pulse the valve']]
]
export function checkpoint(raw){
 try{const a=JSON.parse(raw)
 if(a.v===1&&Number.isInteger(a.stage)&&a.stage>=0&&a.stage<=7)return {stage:a.stage,won:a.won===true,storm:a.storm===true,emblem:a.emblem===true,rescues:Number.isInteger(a.rescues)?a.rescues&15:0}
 }catch{}
 return {stage:0,won:false,storm:false}
}
export function question(stage,i){
 const k=tasks[stage][i][0]
 if(k===-1)return ['12-tooth driver • Lift needs at least double torque',['6 teeth','12 teeth','36 teeth'],2,'Compare driven teeth to the 12-tooth driver.']
 if(k===-2){
 const angle=[30,55,40][stage===5?2:i-1]
 return ['Incoming ray '+angle+'° from normal • Set outgoing angle',[30,40,55].map(a=>a+'°'),[30,40,55].indexOf(angle),'The outgoing angle equals the incoming angle.']
 }
 return ['Echo after 0.2 s in air • Sound speed 340 m/s',['68 m','34 m','17 m'],1,'340 × 0.2 gives the round trip. Halve it.']
}
export class Run{
 constructor(stage=0,storm=false){
 this.stage=stage;this.storm=storm;this.t=0;this.i=0;this.hp=4;this.power=1
 this.x=90;this.y=330;this.vy=0;this.face=1;this.floor=0;this.safe=0;this.cool=0;this.notice=0;this.attack=0;this.target=null;this.tank=32;this.stable=0;this.flash=0
 this.decks=stage>=4?[[0,960,338]]:[[0,310,330],[398,226,292],[stage===0?866:714,244,316],[stage===0?1194:1048,230,267],[1370,240,305]]
 this.nodes=stage>=4?[[480],[250,693],[185,480,758]][stage-4]:[208,510,this.decks[2][0]+122,1160]
 this.rescues=0;this.beam=0;this.strike=null;this.chain=0
 this.grace=0;this.buffer=0;this.hits=0;this.shots=[];this.parry=0;this.wait=stage===0?3:1
 }
 get survivor(){
 if(this.stage>3||this.rescues&(1<<this.stage))return null
 const j=[1,2,1,3][this.stage]
 return {x:this.decks[j][0]+[45,180,167,55][this.stage],y:this.height(j)-118,name:['Nila','Ravi','Tara','Mira'][this.stage]}
 }
 get canRescue(){
 const a=this.survivor
 return !!a&&this.floor===-1&&Math.hypot(this.x-a.x,this.y-42-a.y)<68
 }
 get task(){return tasks[this.stage][this.i]}
 get node(){return this.task?this.nodes[this.i]:undefined}
 get near(){return Math.abs(this.x-this.node)<62&&this.floor>=0}
 get end(){return this.stage<4?this.decks[tasks[this.stage].length][0]+148:0}
 get diving(){return this.stage===4&&!this.clear}
 height(j){return this.decks[j][2]+(this.stage===0&&j===0&&!this.i?Math.sin(this.t*3)*9:0)+(j&&this.stage<4?Math.sin(this.t*1.9+j)*11:0)}
 say(msg){this.msg=msg;this.notice=2.2}
 complete(){
 this.i++;this.flash=.55;this.notice=0
 if(!this.task){this.clear=true;if(this.stage>=4)this.won=true}
 else if(this.stage===6&&this.i===2)this.say('Keep the water between 40 and 70')
 }
 use(){
 if(this.won||this.puzzle||this.dead)return
 if(this.canRescue&&this.power===3){
  this.say(this.survivor.name+' is safe! +1 heart')
  this.rescues|=1<<this.stage;this.hp=Math.min(5,this.hp+1);this.flash=.65;return
 }
 if(!this.near||!this.task||this.diving){this.parry=.38;return}
 const k=this.task[0]
 if(k===-5){this.tank=Math.max(0,this.tank-17);return}
 if(k<0){this.puzzle=question(this.stage,this.i);return}
 if(this.power!==k){this.say('Wheel → '+named[k]+' • Then use');return}
 this.complete()
 if(k===6)this.say('Keeper: The pump is trapped in a loop!')
 if(k===3&&this.stage===0)this.say('Ferryman safe! Cross to the golden gate.')
 }
 hurt(fall=false){
 if(!fall&&this.cool>0)return
 this.chain=0;this.hp--;this.cool=1.5;this.dead=this.hp<=0
 if(fall){this.floor=this.safe;this.x=this.decks[this.floor][0]+65;this.y=this.height(this.floor);this.vy=0;this.buffer=0}
 }
 tick(dt,dir,jump){
 if(this.dead||this.won||this.puzzle)return
 this.t+=dt
 for(const key of ['cool','notice','flash','parry'])this[key]=Math.max(0,this[key]-dt)
 if(dir)this.face=dir
 this.grace=this.floor>=0?.095:Math.max(0,this.grace-dt)
 this.buffer=jump?.115:Math.max(0,this.buffer-dt)
 if(this.buffer&&this.grace){this.vy=-425;this.floor=-1;this.grace=this.buffer=0}
 const speed=this.power===4?174:244
 this.x=Math.max(22,Math.min(this.stage>=4?938:this.end+12,this.x+dir*dt*speed))
 const prev=this.y
 this.vy+=dt*960
 if(this.power===1)this.vy=Math.min(this.vy,102)
 this.y+=this.vy*dt
 const old=this.floor;this.floor=-1
 this.decks.forEach(([x,w],j)=>{
 const y=this.height(j)
 if(this.x>=x-5&&this.x<=x+w+5&&(j===old||prev<=y&&this.y>=y&&this.vy>=0)){
 this.floor=j;this.y=y;this.vy=0
 if(j<=this.i)this.safe=j
 }
 })
 if(this.y>500)this.hurt(true)
 if(this.stage<4){
 if(!this.clear&&this.x>this.decks[this.i][0]+this.decks[this.i][1]-5){
 this.x=this.decks[this.i][0]+this.decks[this.i][1]-5
 this.say('Activate the marked station first')
 }
 if(this.clear&&this.x>=this.end-28&&this.floor>=0)this.won=true
 }
 if(this.stage===6&&this.i===2&&!this.clear){
 this.tank+=dt*(this.storm?21:14)
 this.stable=this.tank>=40&&this.tank<=70?this.stable+dt:0
 if(this.tank>=100){this.hurt();this.tank=40}
 if(this.stable>=4)this.complete()
 }
 // The eclipse telegraphs a vertical strike. Cloudburst alternates safe lanes.
 if(this.stage>=5&&!this.clear){
  this.beam+=dt
  const period=this.storm?2.8:4.1
  if(this.beam>period-1.15&&this.strike===null)this.strike=this.x
  if(this.beam>=period){
   if(Math.abs(this.x-this.strike)<48){
    if(this.power===4&&this.floor===0)this.say('Garima held the line!')
    else this.hurt()
   }
   this.beam=0;this.strike=null
  }
 }
 if(this.diving){
 this.attack+=dt
 const cycle=this.storm?2.5:3.3
 if(this.attack>cycle-1&&this.target===null)this.target=this.x
 if(this.attack>=cycle){
 if(Math.abs(this.x-this.target)<65)this.hurt()
 else if(Math.abs(this.target-this.node)<65){
 if(++this.hits===2)this.complete();else this.say('Seal cracked! Bait one more dive')
 }
 this.attack=0;this.target=null
 }
 }else if(!this.clear){
 this.wait-=dt
 if(this.wait<=0){
 this.wait=(this.stage<2?4.6:3.1)*(this.storm?.67:1)
 const fromLeft=this.stage===2&&Math.floor(this.t/3)%2
 this.shots.push({x:this.x+(fromLeft?-490:490),y:this.y-31,v:fromLeft?172:-172,life:5})
 }
 }
 this.shots=this.shots.filter(b=>{
 b.x+=dt*b.v;b.life-=dt
 if(Math.abs(this.x-b.x)<(this.parry?68:27)&&b.y<this.y+7&&b.y>this.y-74){
 if(this.parry&&!b.returned){b.v*=-1.6;b.returned=true;this.flash=.25;this.chain++
 if(this.chain%3===0){this.hp=Math.min(5,this.hp+1);this.say('Three parries! +1 heart')}
 else this.say('Deflected × '+this.chain);b.x+=Math.sign(b.v)*68}
 else if(!b.returned){this.hurt();return false}
 }
 return b.life>0
 })
 }
}

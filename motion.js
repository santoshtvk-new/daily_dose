export function animator(){
 let ground=true,land=0,cast=0,power=0
 return {
  reset(){ground=true;land=cast=0},
  trigger(id){cast=.48;power=id},
  frame(p,moving,dt,quiet){
   if(!ground&&p.ground)land=.16
   ground=p.ground;land=Math.max(0,land-dt);cast=Math.max(0,cast-dt)
   const phase=cast>.38?'prepare':cast>.13?'cast':cast?'recover':land?'land':p.focus?'focus':!ground?p.glide?'fly':'jump':moving?'run':'idle'
   const pose=phase==='cast'?['idle','fly','power','power','meditate','power','meditate','power'][power]:p.focus?'meditate':!ground?p.glide?'fly':'jump':moving?'run':'idle'
   return {pose,phase,squash:quiet?1:phase==='land'?1-.1*Math.sin(land/.16*Math.PI):phase==='prepare'?.94:1,cast:quiet?0:cast}
  }
 }
}
export function atmosphere(ctx,i,x,time,color,restored){
 ctx.save()
 ctx.globalAlpha=restored?.52:.28
 ctx.fillStyle=color;ctx.strokeStyle=color
 for(let n=0;n<26;n++){
  const a=(n*193-x*(.08+n%3*.07)+time*(i===5?38:12)+24000)%1280-40
  const b=95+n*73%390+14*Math.sin(time+n)
  ctx.beginPath()
  if(i===5){ctx.arc(a,b,2+n%6,0,Math.PI*2);ctx.stroke()}
  else if(i===6){ctx.moveTo(a,b);ctx.lineTo(a+22,b);ctx.lineTo(a+34,b-12);ctx.stroke()}
  else{ctx.ellipse(a,b,i===3?6:2,2,time+n,0,Math.PI*2);ctx.fill()}
 }
 ctx.restore()
}

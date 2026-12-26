// A separate skill trial preserves the exact position, focus and quest state of the main level.
export function crossing({$,show,close,s,save,hard,quiet,sprites,stage}){
 let step=0,time=0,checkpoint=0,delay=0,miss=0,land=0
 const speeds=[1,1.1,1.35,1.18,1.4,1.6,1.5]
 const width=()=>Math.min(42,(hard?16:24)+5*miss)
 const position=()=>quiet?time:Math.sin(time*speeds[stage]*(hard?1.55:1.15)+step)*74
 const verbs=['Leap to the switch','Hold the pressure plate','Catch Mira’s rope','Carry the seeds home']
 const advice=['Wait for the first raft to align.','Land on the plate so Mira can open the gate.','Catch the rope as it passes the gold line.','Mira steadies the landing. Deliver the seed basket.']
 function update(){
  $('actions').children[0].textContent=verbs[step]
  $('trialHint').textContent=(miss?'Current swept you back. The landing zone widened. ':'')+advice[step]
 }
 function jump(){
  if(delay>0)return
  if(Math.abs(position())>width()){
   step=checkpoint;miss++;delay=.35;time=quiet?-70:0;land=0;update();return
  }
  step++;miss=0;time=quiet?-70:0;land=.32;delay=.32
  if(step===2)checkpoint=2
  if(step===4){
   const first=!s.done.raft
   s.done.raft=true;save()
   show('The floating garden','TEAM CHALLENGE','<p>Mira plants the seeds. '+(first?'A garden now marks your field station.':'The garden is thriving.')+'</p>',[['Back to the trail',close]])
  }else update()
 }
 time=quiet?-70:0
 show('Across the current','OPTIONAL · '+(hard?'GUARDIAN':'EXPLORER'),'<canvas id="riverTrial" width="600" height="194" aria-label="Align the moving raft with the highlighted landing zone"></canvas><p id="trialHint" role="status"></p><b id="trialStatus"></b>',[[verbs[0],jump],...(quiet?[['Move raft',()=>{time=time>=70?-70:time+14}]]:[]),['Leave',close]])
 const ctx=$('riverTrial').getContext('2d')
 update()
 return {tick(dt){
  if(document.hidden)return
  delay=Math.max(0,delay-dt)
  land=Math.max(0,land-dt)
  if(!quiet)time+=dt
  const x=68+step*115,target=x+115,y=100+position()
  ctx.fillStyle='#0c334a';ctx.fillRect(0,0,600,194)
  for(let j=0;j<22;j++){
   ctx.fillStyle='#27627b';ctx.fillRect(j*29,(j*71+time*45)%194,2,22)
  }
  ctx.fillStyle='#3f947e';ctx.fillRect(target-41,100-width(),82,width()*2)
  ctx.fillStyle='#ffda82';ctx.fillRect(16,99,570,2)
  for(let j=0;j<=step;j++){ctx.fillStyle='#b98750';ctx.fillRect(27+j*115,101,82,12)}
  ctx.fillStyle='#69dcff';ctx.fillRect(target-37,y,74,10)
  const h=quiet?0:land/.32
  if(sprites.idle)ctx.drawImage(sprites.idle,x-15-115*h,33-30*Math.sin(Math.PI*h),31,69)
  else ctx.fillRect(x-7,70,14,30)
  const status=(step+1)+' / 4 · '+(Math.abs(position())<=width()?'Aligned!':quiet?'Move the raft':'Wait for alignment')+(checkpoint?' · Gate open':'')
  if($("trialStatus").textContent!==status)$("trialStatus").textContent=status
 }}
}

// Optional field missions. Each chapter exposes a separate model of a measurable quantity.
export const stations=[
 [1150,'The hidden sluice','Anima','Mira holds the intake open. Divert the exact flow to the nursery and leave the rest for the wheel.','A steady inflow splits between two outlets. This model ignores storage and leaks.','Mira plants a new row beside the spring.'],
 [1520,'The seed crossing','Mahima','Mira brings seed crates. Balance the bridge about its central support so the baskets stay level.','Turning effect depends on force times perpendicular distance. This model ignores the beam’s own weight.','The seed carriers reach both banks.'],
 [2600,'Light for the clinic','Garima','Tara steadies the receiver. Reflect the incoming ray into the clinic window.','Angles are measured from the normal. An ideal flat mirror reflects at the incident angle.','Tara lights the reading room without drawing battery power.'],
 [1570,'The last rain','Ishitva','Mira opens two channels. Keep the grove alive while leaving enough water for the wetland.','Water sent to one channel is unavailable to the other. Plant demand here is a fictional daily budget.','A wetland path blooms beside the grove.'],
 [2500,'A message in pulses','Vashitva','Two archivists share a damaged code. Rebuild their message from short and long flashes.','A shared code can represent information visually. Bits here are symbols, independent of sound pitch.','Both caretakers receive a copy of the archive.'],
 [2160,'The drifting survey','Garima','Leela needs a repeatable observation. Counter the eastward current to keep the camera over a marked tile.','Opposing velocities subtract along one axis. A stationary scan records location, not the age of an object.','Leela logs the tile in place, leaving its origin open.'],
 [3830,'After sunset','Prapti','Tara reports a change in demand. Supply the clinic and the homes without exhausting the reserve.','Power is measured in kW. Over one hour, 1 kW uses 1 kWh. This model ignores losses.','Homes and the clinic keep their lights on.']
]
export function puzzle(i,seed,hard=false){
 const a=2+seed%(hard?7:4),b=2+Math.floor(seed/9)%5
 const make=(label,max,answer,goal,read,tip)=>({label,max,answer,goal,read,tip})
 switch(i){
 case 0:return make('Nursery valve · L/s',a+b,a,'Inlet '+(a+b)+' L/s · Wheel needs '+b+' L/s',v=>'Nursery '+v+' · Wheel '+(a+b-v)+' L/s','Subtract the wheel flow from the inlet.')
 case 1:return {...make('Right arm · m',10,a,'Left load '+a+' N at '+b+' m · Right load '+b+' N',v=>'Left '+a*b+' · Right '+b*v+' N·m','Match both turning effects. Multiply load by distance.'),arm:b}
 case 2:return make('Incident angle · 5° steps',16,a+3,'Receiver '+(a+3)*5+'° from the normal',v=>'Incident '+v*5+'° · Reflected '+v*5+'°','Match the receiver angle on the opposite side.')
 case 3:return make('Grove · L/day',a+b,a,'Supply '+(a+b)+' L/day · Wetland needs '+b+' · Grove needs '+a,v=>'Grove '+v+' · Wetland '+(a+b-v)+' · '+(v<a?'Dry roots':v>a?'Pond receding':'Both thriving'),'Adjust the grove share until both habitats thrive.')
 case 4:{
  const n=hard?6:4,max=2**n-1,answer=1+seed%(max-1)
  const bits=v=>v.toString(2).padStart(n,'0').split('').map(c=>c==='1'?'━':'•').join(' ')
  return {...make('Tap a flash to toggle',max,answer,'Copy '+bits(answer),v=>'Relay '+bits(v),'Match the dots and bars from left to right.'),n}
 }
 case 5:return make('Westward speed relative to water · m/s',10,a,'Eastward current '+a+' m/s · Hold still for 3 s',v=>'Drift after 3 s · '+Math.abs(a-v)*3+' m '+(a>v?'east':a<v?'west':'· stable'),'Cancel the current with equal speed in the other direction.')
 case 6:return make('Battery output · kW',10,a,'Solar '+b+' kW · Homes '+(a+b-2)+' kW · Clinic 2 kW · Keep '+(10-a)+' kWh of 10',v=>'Supply '+(b+v)+' kW · Remaining after 1 h · '+(10-v)+' kWh','Add both loads and subtract solar power.')
 }
}
export function award(s,mode){
 if(!['Explorer','Guardian'].includes(mode))return false
 const first=!s.done.field
 s.done.field=true;s.done['field'+mode]=true
 if(first)s.kindness++
 return first
}
function diagram(i,v,q,hard){
 let body=''
 if(i===2){
  const ray=(x,angle,color)=>'<path stroke="'+color+'" d="M160 94l'+x*82*Math.sin(angle*Math.PI/36)+' '+(-82*Math.cos(angle*Math.PI/36))+'"/>'
  body='<path d="M54 95H266M160 95V6" stroke="#789bb5"/>'+ray(1,q.answer,'#ff9966')+ray(-1,v,'#ffe69b')+ray(1,v,'#62e4eb')
 }else if(i===1){
  body='<path d="M160 55l-20 38h40Z" fill="#bb8660"/><g transform="rotate('+Math.max(-15,Math.min(15,(v-q.answer)*4))+' 160 55)"><path d="M35 55H285" stroke="#ffd884"/><rect x="'+(150-11*q.arm)+'" y="34" width="21" height="21" fill="#ee9472"/><rect x="'+(150+v*11)+'" y="34" width="21" height="21" fill="#66e5dc"/></g>'
 }else if(i===4){
  body=Array.from({length:q.n},(_,j)=>'<rect x="'+(160+(j-q.n/2)*46)+'" y="40" width="'+(v&(1<<(q.n-1-j))?38:11)+'" height="18" rx="6" fill="#93e9ff"/>').join('')
 }else if(i===5){
  body='<path d="M160 12V90" stroke="#ffc764" stroke-dasharray="4 4"/><path d="M160 55h'+(q.answer-v)*13+'" stroke="#71dfff"/><circle cx="'+(160+(q.answer-v)*13)+'" cy="55" r="10" fill="#9fffea"/>'
 }else{
  const w=270*v/q.max
  body='<rect x="25" y="30" width="270" height="37" rx="5" fill="#9a7655"/><rect x="25" y="30" width="'+w+'" height="37" rx="5" fill="#41cfde"/><path d="M'+(25+270*q.answer/q.max)+' 15v68" stroke="'+(hard?'none':'#ffdd8c')+'"/>'
 }
 return '<svg aria-hidden="true" viewBox="0 0 320 104" fill="none" stroke-width="3">'+body+'</svg>'
}
export function experiment({i,s,mode,show,close,$,save,seed=Math.floor(Math.random()*10000),round=1}){
 const [,title,,story,fact,result]=stations[i],hard=mode==='Guardian',q=puzzle(i,seed,hard)
 let value=0,miss=0,forecast
 function run(){
  const controls=q.n?'<div id="bits"></div>':'<label>'+q.label+' <input id="adjust" type="range" min="0" max="'+q.max+'" value="0"></label>'
  show(title,mode+' · '+round+' / '+(hard?2:1),'<div class="field"><b>'+q.goal+'</b><div id="gauge"></div>'+controls+'<p id="reading" role="status"></p><small id="help">'+(hard?'Test a setting to observe the result.':q.tip)+'</small></div>',[['Test setting',test],['Leave',close]])
  if(q.n){
   for(let j=0;j<q.n;j++){
    const b=document.createElement('button'),mask=1<<(q.n-1-j)
    b.textContent='•';b.setAttribute('aria-label','Pulse '+(j+1))
    b.onclick=()=>{value^=mask;b.textContent=value&mask?'━':'•';paint()}
    $('bits').append(b)
   }
  }else $('adjust').oninput=()=>{value=Number($('adjust').value);paint()}
  paint()
 }
 function paint(){$('gauge').innerHTML=diagram(i,value,q,hard);$('reading').textContent=q.read(value)}
 function test(){
  if(value!==q.answer){
   miss++
   $('help').textContent=(q.n?'Compare the first different flash. ':value<q.answer?'Increase the setting. ':'Decrease the setting. ')+(miss>1?q.tip:'')+(miss>2?' Try '+(q.n?q.goal.slice(5):q.answer)+'.':'')
   return
  }
  const more=hard&&round===1
  const first=!more&&award(s,mode)
  if(!more)save()
  show(more?'Conditions changed':first?'Field seal earned':'Field notes updated',title,'<p>'+q.read(value)+'</p><p>'+forecast+' '+fact+'</p><p>'+(more?'Mira sends a second reading. Adjust your plan.':result+(first?' +1 kindness.':''))+'</p>',more?[['Next reading',()=>experiment({i,s,mode,show,close,$,save,seed:seed+1,round:2})],['Leave',close]]:[['Return to trail',close],['New challenge',()=>experiment({i,s,mode,show,close,$,save})]])
 }
 const halfway=Math.floor(q.max/2)
 const up=i===4?'A long flash':'More than '+halfway,down=i===4?'A short flash':halfway+' or less'
 const high=i===4?Boolean(q.answer&(1<<(q.n-1))):q.answer>halfway
 function predict(choice){forecast=choice===high?'Your prediction held.':'Your observation changed your prediction.';run()}
 show(title,'MIRA’S FIELD NOTES · '+mode,'<p>'+story+'</p><p>'+q.goal+'</p><b>'+(i===4?'Predict the first flash.':'Predict the setting needed for '+q.label+'.')+'</b>',[[up,()=>predict(true)],[down,()=>predict(false)],['Leave',close]])
}

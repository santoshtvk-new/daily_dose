export function sector(x,y,dead){
 if(Math.hypot(x,y)<dead)return -1
 return (Math.round(Math.atan2(x,-y)*4/Math.PI)+8)%8
}
const symbols=['◇','≋','✦','➶','⚓︎','☼','♡','✧']
const colors=['#ff8677','#ffba60','#ffdf70','#8df6bf','#69dcff','#a3adff','#daa2ff','#ffd7fa']
export function radial({$,powers,available,selected,equip,close,show,duct}){
 show('Siddhi wheel','FICTIONAL POWERS',
 '<div class="dial"><div class="ring" id="powerChoices"></div><div id="hub" aria-live="polite"></div></div><div id="wheelDesc"></div><div class="wheelHelp">← → or scroll · Enter to equip<br>Stick + A · Tap a power</div>',[['Cancel',close]])
 const ring=$('powerChoices'),hub=$('hub'),buttons=[]
 let current=-1
 function preview(i){
  if(i===current)return
  current=i
  const [name,verb,desc,world]=powers[i]
  const status=!available.includes(i)?'Locked · Meet the Chapter '+(world+1)+' mentor':duct&&i!==0?'Exit the narrow passage first':i===selected?'Equipped':verb
  hub.innerHTML='<strong>'+name+'</strong><small>'+status+'</small>'
  $('wheelDesc').textContent=desc
  hub.style.color=colors[i]
  buttons.forEach((b,j)=>b.className='rune'+(j===i?' aimed':'')+(j===selected&&available.includes(j)?' equipped':''))
 }
 function choose(i){
  preview(i)
  if(available.includes(i)&&(!duct||i===0))equip(i)
 }
 powers.forEach(([name,verb,desc],i)=>{
  const b=document.createElement('button'),angle=i*Math.PI/4
  b.disabled=!available.includes(i)
  b.textContent=name+' · '+verb
  b.title=name+' · '+desc
  b.setAttribute?.('data-icon',b.disabled?'◇':symbols[i])
  b.setAttribute?.('data-label',b.disabled?'Ch. '+(powers[i][3]+1):["Shrink","Glide","Expand","Reach","Anchor","Guide","Empathy","Create"][i])
  b.setAttribute?.('aria-label',(i+1)+' '+name+' · '+verb+(b.disabled?' locked':''))
  b.style.left=50+38*Math.sin(angle)+'%'
  b.style.top=50-38*Math.cos(angle)+'%'
  b.style.setProperty?.('--tone',colors[i])
  b.onpointerenter=b.onfocus=()=>preview(i)
  b.onclick=()=>choose(i)
  buttons.push(b);ring.append(b)
 })
 preview(selected)
 function step(delta){
  for(let n=1;n<=8;n++){
   const i=(current+delta*n+8)%8
   if(!buttons[i].disabled){preview(i);return}
  }
 }
 let last=-Infinity
 ring.onwheel=e=>{e.preventDefault();if(e.deltaY&&e.timeStamp-last>110){step(Math.sign(e.deltaY));last=e.timeStamp}}
 return {preview,key(k){
  if(['Escape','r','pause','powers','f'].includes(k))close()
  else if(['ArrowLeft','ArrowUp','up','prev','[','a','w'].includes(k))step(-1)
  else if(['ArrowRight','ArrowDown','down','next',']','d','s'].includes(k))step(1)
  else if(['Enter',' ','e'].includes(k))choose(current)
  else if(/^[1-8]$/.test(k))choose(Number(k)-1)
  else return false
  return true
 }}
}

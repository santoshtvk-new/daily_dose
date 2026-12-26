import {sector} from './wheel.js'
// Each physical source owns its hold until it releases.
export function actions(keys,pressed){
 const owners=new Map()
 function up(source){
  const key=owners.get(source)
  owners.delete(source)
  if(![...owners.values()].includes(key))keys.delete(key)
 }
 return {up,down(source,key){
  if(owners.get(source)===key)return
  up(source)
  if(!keys.has(key))pressed.add(key)
  keys.add(key);owners.set(source,key)
 },clear(){owners.clear();keys.clear();pressed.clear()}}
}
export function padKeys(p,d){
 const b=i=>p.buttons[i]?.pressed,x=p.axes[0]||0,y=p.axes[1]||0
 return [b(14)||x< -d,b(15)||x>d,b(0),b(2),b(1),b(7),b(3),b(4),b(5),b(9),b(8),b(12)||y< -d,b(13)||y>d,b(6)]
}
const padMap=['ArrowLeft','ArrowRight',' ','e','f','q','powers','prev','next','pause','map','up','down','journal']
const defaults={dead:0.28,left:false,stick:false,quiet:false,bindings:{}}
const names={'ArrowLeft':'Left','ArrowRight':'Right',' ':'Jump',e:'Interact',f:'Power',q:'Focus',powers:'Choose power',next:'Next power',prev:'Previous power',map:'Map',journal:'Journal',pause:'Pause'}
const base={ArrowLeft:'ArrowLeft',a:'ArrowLeft',ArrowRight:'ArrowRight',d:'ArrowRight',' ':' ',ArrowUp:' ',w:' ',e:'e',f:'f',q:'q',r:'powers',']':'next','[':'prev',m:'map',t:'trail',j:'journal',Escape:'pause'}
export function setup({wheel=()=>null,keys,pressed,modal,command,save,$,show,close}){
 const state=actions(keys,pressed),prefs={...defaults}
 try{Object.assign(prefs,JSON.parse(localStorage.getItem('dhruv-input-v1')||'{}'))}catch{}
 let previous=[],connected=false,bind='',stickId=null
 const touch=[...document.querySelectorAll('[data-key]')]
 const clear=()=>{state.clear();stickId=null;for(const b of touch)b.classList.remove?.('held');$('stick').style.setProperty?.('--dx','0px')}
 function apply(){
  document.body?.classList.toggle('southpaw',!!prefs.left)
  document.body?.classList.toggle('analog',!!prefs.stick)
  document.body?.classList.toggle('quiet',!!prefs.quiet)
  try{localStorage.setItem('dhruv-input-v1',JSON.stringify(prefs))}catch{}
 }
 apply()
 function fire(src,k){
  if(!k)return
  if(['pause','map','trail','journal','powers','next','prev'].includes(k))command(k)
  else state.down(src,k)
 }
 const norm=k=>k.length===1?k.toLowerCase():k
 window.addEventListener('keydown',e=>{
  const key=norm(e.key)
  if(bind&&modal()){
   e.preventDefault()
   if(key!=='Escape'&&key.length===1&&!e.ctrlKey&&!e.metaKey){
    const prev=prefs.bindings[key]||base[key]
    if(prev&&prev!==bind){$('binding').textContent='Key already used. Try another letter.';return}
    prefs.bindings={...prefs.bindings,[key]:bind};apply()
   }
   bind='';settings();return
  }
  if(wheel()&&!e.metaKey&&!e.ctrlKey&&!e.altKey){
   if(e.target?.tagName==='BUTTON'&&['Enter',' '].includes(key))return
   if(e.repeat||wheel().key(prefs.bindings[key]==="powers"?"powers":key))e.preventDefault()
   return
  }
  if(modal()){if(key==='Escape')close();return}
  if(e.ctrlKey||e.metaKey||e.altKey)return
  if(key===' '&&e.target?.tagName==='BUTTON')return
  const k=prefs.bindings[key]||base[key]
  if(k){e.preventDefault();if(!e.repeat)fire('k'+key,k)}
 })
 window.addEventListener('keyup',e=>state.up('k'+norm(e.key)))
 window.addEventListener('blur',()=>{clear();save()})
 document.addEventListener?.('visibilitychange',()=>{if(document.hidden){clear();save();if(!modal())command('pause')}})
 for(const b of touch){
  b.onpointerdown=e=>{if(modal())return;e.preventDefault();b.setPointerCapture(e.pointerId);b.classList.add('held');fire('t'+e.pointerId,b.dataset.key)}
  b.onpointerup=b.onpointercancel=b.onlostpointercapture=e=>{state.up('t'+e.pointerId);b.classList.remove('held')}
  b.onclick=e=>{if(!e.detail&&!modal()){fire('tap',b.dataset.key);state.up('tap')}}
 }
 const stick=$('stick')
 stick.onpointerdown=e=>{if(modal()||stickId!==null)return;e.preventDefault();stickId=e.pointerId;stick.setPointerCapture(stickId);stick.onpointermove(e)}
 stick.onpointermove=e=>{if(e.pointerId!==stickId)return;const r=stick.getBoundingClientRect(),x=Math.max(-1,Math.min(1,2*(e.clientX-r.left)/r.width-1));stick.style.setProperty('--dx',x*32+'px');if(Math.abs(x)<prefs.dead)state.up('stick');else state.down('stick',x>0?'ArrowRight':'ArrowLeft')}
 stick.onpointerup=stick.onlostpointercapture=stick.onpointercancel=e=>{if(e.pointerId===stickId){stickId=null;state.up('stick');stick.style.setProperty('--dx','0px')}}
 function navigate(k){
  const list=[...$('overlay').querySelectorAll('button:enabled,input:not([disabled]),select,a[href]')],el=document.activeElement,i=list.indexOf(el)
  if(k==='f'||k==='pause'){close();return}
  if(k===' '||k==='e'){if(i>=0)el.click();else list[0]?.focus();return}
  if(!['up','down','ArrowLeft','ArrowRight','next','prev'].includes(k))return
  const delta=['up','ArrowLeft','prev'].includes(k)?-1:1
  if(el?.type==='range'&&k.startsWith('Arrow')){delta>0?el.stepUp():el.stepDown();el.dispatchEvent(new Event('input'));return}
  list[(i+delta+list.length)%list.length]?.focus()
 }
 function poll(){
  if(!globalThis.navigator?.getGamepads)return
  let pad
  try{pad=Array.from(navigator.getGamepads()).find(p=>p?.mapping==='standard')}catch{return}
  if(!pad){if(connected){clear();previous=[];connected=false;$('device').textContent='Controller disconnected';if(!modal())command('pause')}return}
  if(!connected){connected=true;$('device').textContent='Gamepad · A jump · X talk · B power · Y choose'}
  const now=padKeys(pad,prefs.dead)
  const dial=wheel()
  if(dial){
   const i=sector(pad.axes[0]||0,pad.axes[1]||0,prefs.dead)
   if(i>=0)dial.preview(i)
   const edge=now.findIndex((v,j)=>v&&!previous[j]&&(![0,1,11,12].includes(j)||i<0))
   if(edge>=0)dial.key(padMap[edge])
   previous=now
   return
  }
  now.forEach((v,i)=>{const src='g'+i,k=padMap[i];if(!v)state.up(src);else if(!previous[i]){if(modal())navigate(k);else if(k!=='up'&&k!=='down')fire(src,k)}})
  previous=now
 }
 function settings(){
  bind=''
  show('Controls','INPUT & DISPLAY','<p>Move with arrows or A/D. Jump with Space. E interacts, F activates and Q restores focus. R opens the Siddhi wheel. Use arrows then Enter, or numbers 1–8. Esc cancels, [ ] cycle, M map, T trail, J journal.</p><p>Gamepad · D-pad or stick moves. South jumps or confirms, west interacts, east activates or closes, north opens the wheel. Aim with the left stick and confirm with south. Shoulders cycle, RT focuses, LT opens the journal. Start pauses, View opens the map. In dialogs use up/down and left/right for sliders.</p><label>Stick dead zone <input type="range" id="dead" min="10" max="70" value="'+Math.round(prefs.dead*100)+'"></label><div class="choices" id="settingsList"></div><p id="binding" role="status">Add a keyboard shortcut by selecting an action.</p><div id="bindList"></div>',[['Done',close],['Reset controls',()=>{Object.assign(prefs,defaults);apply();settings()}]])
  $('dead').oninput=()=>{prefs.dead=+$('dead').value/100;apply()}
  function button(id,label,fn){const b=document.createElement('button');b.textContent=label;b.onclick=fn;$(id).append(b)}
  for(const [id,label] of [['left','Left-handed layout'],['stick','Touch joystick'],['quiet','Reduced motion']])button('settingsList',label+(prefs[id]?' · On':' · Off'),()=>{prefs[id]=!prefs[id];apply();settings()})
  for(const [k,label] of Object.entries(names))button('bindList',label+' '+Object.keys(prefs.bindings).filter(a=>prefs.bindings[a]===k).join(' '),()=>{bind=k;$('binding').textContent='Press an unused letter for '+label+' or Esc to cancel.'})
 }
 $('settings').onclick=settings
 return {clear(){bind='';clear()},poll,prefs}
}

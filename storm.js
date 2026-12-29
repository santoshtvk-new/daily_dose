import {vault} from './vault.js'
import {prefs} from './languages.js'
import {Run,checkpoint,scenes,named} from './monsoon.js'
import {renderer} from './storm-art.js'
import {powers} from './content.js'
import {sector} from './wheel.js'

export function start(preview){
 const root=document.createElement('div')
 document.body.replaceChildren(root)
 document.body.style.cssText='margin:0;padding:0;overflow:hidden;display:block'
 const host=root.attachShadow({mode:'open'})
 host.innerHTML=`<style>
 *{box-sizing:border-box}main{position:fixed;inset:0;background:#070e22;color:#fff5d9;font:600 clamp(12px,1.6vw,16px) system-ui;touch-action:pan-y;user-select:none;display:grid;align-content:center;--edge:max(12px,env(safe-area-inset-left),env(safe-area-inset-right))}
 canvas{width:100%;height:100dvh;display:block}
 header,footer{position:absolute;left:var(--edge);right:var(--edge);display:flex;gap:8px;align-items:center;justify-content:space-between;pointer-events:none}
 header{top:max(9px,env(safe-area-inset-top))}footer{bottom:max(10px,env(safe-area-inset-bottom))}
 button,.badge{font:inherit;pointer-events:auto;background:#0a1935e8;border:1px solid #9ec5e777;color:inherit;border-radius:15px;padding:10px 15px;min-height:44px;cursor:pointer}
 button:active,button:focus-visible,.chosen{outline:2px solid #75ffed;background:#245079}
 .gold{background:linear-gradient(#ffe39b,#ffad48);color:#301f21;border-color:#ffecba}
 .badge{padding:7px 12px;min-height:0;cursor:auto}
 #goal{flex:1;text-align:center;color:#8bfff4}
 #life{color:#ff9680;white-space:nowrap}
 footer div{display:flex;gap:7px}footer button{touch-action:none;height:clamp(50px,14vh,80px);min-width:clamp(46px,8vw,90px);padding:5px 10px;border-radius:28px;font-weight:750;box-shadow:inset 0 0 14px #77ccff26}
 #wheel{color:#86fff2;max-width:150px}small{display:block;font-size:.79em;letter-spacing:.1em;color:#ffcc7c;text-transform:uppercase}
 aside{position:absolute;inset:0;display:grid;place-items:center;background:#040b20a6;overflow:auto;padding:10px;touch-action:pan-y}
 [hidden]{display:none!important}
 article{width:min(500px,95vw);padding:clamp(14px,3vh,30px);border-radius:24px;background:linear-gradient(145deg,#183456f7,#08142bfa);border:1px solid #e8b87499;box-shadow:0 25px 70px #03061999;text-align:center}
 h1{font:700 clamp(25px,4vw,40px)/1.08 Georgia;margin:.32em 0;color:#ffdd95}p{font-weight:450;line-height:1.45;margin:.8em auto;max-width:42ch}article button{margin:4px}
 .dial{position:relative;height:min(68dvh,370px);width:min(80vw,420px);margin:0 auto}
 .dial button{position:absolute;transform:translate(-50%,-50%);padding:4px 8px;font-size:13px;min-width:62px;margin:0}
 .dial b{position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);color:#76fff4}
 #dialPanel{padding:10px}#dialPanel small{margin-bottom:4px}
 @media(max-aspect-ratio: 7/5){canvas{height:57vw}main{background:radial-gradient(#203455,#060e22)}header{flex-wrap:wrap}#goal{order:4;flex-basis:100%}footer{flex-wrap:wrap;justify-content:center}footer div{justify-content:center}footer button{min-width:49px}footer{bottom:max(14px,env(safe-area-inset-bottom))}}
 @media(max-height:430px){article{padding:10px}p{margin:.4em auto}header{gap:4px}.badge{padding:5px 7px}footer button{height:46px}#dialPanel{padding:5px}#dialPanel button{min-height:38px}#dialPanel .dial{height:64dvh}}
 </style><main>
 <canvas></canvas>
 <header><div class="badge" id="title"></div><div class="badge" id="goal"></div><div class="badge" id="life"></div><button id="pause" aria-label="Pause">Ⅱ</button></header>
 <footer><div><button id="left" aria-label="Left">◀</button><button id="right" aria-label="Right">▶</button></div><div><button id="wheel"></button><button id="action">Parry</button><button id="jump" class="gold">Jump</button></div></footer>
 <aside><article></article></aside></main>`
 const $=id=>host.getElementById(id),canvas=host.querySelector('canvas'),panel=host.querySelector('aside'),card=host.querySelector('article')
 if(prefs.large)host.querySelector('main').style.fontSize='18px'
 const draw=renderer(canvas),key='dhruv-sky-river-v1'+(preview?'-preview':'')
 const v=vault(),profile=preview?null:v.read()
 let saved=checkpoint(),storage=true
 try{saved=checkpoint(preview?localStorage.getItem(key):JSON.stringify(profile.river))}catch{storage=false}
 let r=new Run(Math.min(saved.stage,6),saved.storm),jump=false,dial=false,prev=[],quiet=matchMedia('(prefers-reduced-motion: reduce)').matches
 try{if(JSON.parse(localStorage.getItem('dhruv-input-v1'))?.quiet)quiet=true}catch{}
 const held=new Set()
 function resize(){
 const scale=Math.min(2,devicePixelRatio,1800/canvas.clientWidth)
 canvas.width=Math.round(canvas.clientWidth*scale);canvas.height=Math.round(canvas.clientHeight*scale)
 draw(r,0,quiet)
 }
 canvas.addEventListener('artready',resize)
 addEventListener('resize',resize);resize()
 function save(stage){
 saved={v:1,stage,storm:r.storm,won:saved.won||stage===7,rescues:r.rescues,emblem:!!saved.emblem||stage===7&&r.rescues===15}
 try{if(preview)localStorage.setItem(key,JSON.stringify(saved));else{profile.river=saved;v.write(profile)}storage=true}catch{storage=false}
 }
 function exit(){
  const url=new URL(location.href);url.searchParams.delete('storm')
  location.assign(preview?new URL('../',url):url)
 }
 function resume(){panel.hidden=true;dial=false;held.clear();jump=false}
 function menu(tag,title,body,items){
 held.clear();jump=false;dial=false;panel.hidden=false
 card.id='';card.innerHTML='<small>'+tag+'</small><h1>'+title+'</h1><p>'+body+'</p>'
 for(const [i,[name,fn]] of items.entries()){
 const b=document.createElement('button');b.textContent=name;b.onclick=fn;if(!i)b.className='gold';card.append(b)
 }
 card.querySelector('button').focus({preventScroll:true})
 }
 let audio
 function cue(hz,to,duration=.14){
 if(!audio||audio.state!=='running')return
 const osc=audio.createOscillator(),vol=audio.createGain(),t=audio.currentTime
 osc.frequency.setValueAtTime(hz,t);osc.frequency.exponentialRampToValueAtTime(to,t+duration)
 vol.gain.setValueAtTime(.05,t);vol.gain.exponentialRampToValueAtTime(.0001,t+duration)
 osc.connect(vol).connect(audio.destination);osc.start(t);osc.stop(t+duration)
 }
 function begin(stage,storm=false,restart=false){
 r=new Run(stage,storm);r.rescues=restart?0:saved.rescues||0;r.cape=saved.won;save(stage);resume();draw(r,0,quiet)
 r.say(storage?scenes[stage][1]:'Storage unavailable • Session only')
 }
 function opening(){
 const items=[]
 if((saved.stage>0||saved.rescues||saved.storm)&&saved.stage<7)items.push(['Resume · '+scenes[saved.stage][0],()=>begin(saved.stage,saved.storm)])
 items.push([saved.stage||saved.rescues||saved.storm?'Restart river':'Catch the boat',()=>begin(0,false,true)])
 if(saved.emblem)items.push(['✦ Lifeline',()=>menu('RESCUE HONOUR','Four lives saved','Nila, Ravi, Tara and Mira are home. Your Lifeline medal is also in the Guardian Hall.',[['Back',opening]])])
 if(saved.won)items.push(['Storm replay',()=>begin(0,true,true)])
 if(preview)items.push(['Try any section',selectSection])
 items.push(['Campaign',exit])
 menu(preview?'Playtest • Separate preview save':'Advanced Adventures • All eight Siddhis','The Night the River Climbed the Sky',
 'The spring wheel is turning backwards. A boat rises past the temple roof. Dhruv jumps aboard.<br><br>“Good news. The wheel works. Slight problem with the sky.”<br><br>Move with ◀ ▶ or A D · Space to jump · R for powers · E to use or parry. Match each station, then jump from the edge. Optional rescue: equip Reach, jump near a gold lifeline and tap Use. Save all four for the Lifeline emblem.',items)
 }
 function selectSection(){
 menu('Playtest only','Choose a checkpoint','Selecting a section replaces your preview checkpoint. Your campaign stays untouched.',
 scenes.map(([name],i)=>[(i+1)+' · '+name,()=>begin(i,false,true)]).concat([['Back',opening]]))
 }
 function pause(){
 menu('Paused • '+(storage?'Section checkpoint':'Storage unavailable'),scenes[r.stage][0],scenes[r.stage][1]+'<br><br>Use near a beacon. Elsewhere, time a parry as a red bolt reaches you. On a gamepad use A to jump, X to act and Y for powers.',
 [['Resume',resume],['Retry section',()=>begin(r.stage,r.storm)],[audio?'Mute effects':'Enable effects',()=>{
 if(audio){audio.close();audio=null}else if(window.AudioContext){audio=new AudioContext();cue(340,700)}
 pause()
 }],[quiet?'Enable motion':'Reduce motion',()=>{quiet=!quiet;pause()}],...(preview?[['Sections',selectSection]]:[]),['Campaign',exit]])
 }
 function equip(i){r.power=i;r.say(powers[i][0]+' · '+named[i]);resume()}
 function wheel(){
 if(!panel.hidden)return
 dial=true;held.clear();jump=false;panel.hidden=false;card.id='dialPanel'
 card.innerHTML='<small>Fictional Siddhis • 1–8</small><div class="dial"><b>✦</b></div><button>Cancel</button>'
 card.querySelector('button').onclick=resume
 for(let i=0;i<8;i++){
 const b=document.createElement('button'),a=i*Math.PI/4
 b.textContent=named[i];b.title=powers[i][0];b.style.left=50+38*Math.sin(a)+'%';b.style.top=50-38*Math.cos(a)+'%'
 b.onfocus=()=>card.querySelector('b').textContent=powers[i][0]
 if(i===r.power)b.className='chosen'
 b.onclick=()=>equip(i);card.querySelector('.dial').append(b)
 }
 card.querySelector('.chosen').focus({preventScroll:true})
 }
 function puzzle(hint=false,selected=-1){
 // Draw actual distances, gear ratios or rays for the selected experiment.

 const [q,answers,correct,h]=r.puzzle
 const pick=selected<0?0:selected
 const value=parseInt(answers[pick])
 const angle=value*Math.PI/180
 const beam=a=>[150+100*Math.sin(a),120-100*Math.cos(a)].join(',')
 const incoming=parseInt(answers[correct])*Math.PI/180
 const gauge=r.stage===1?
 '<circle cx="105" cy="72" r="20"/><circle cx="'+(125+value*5/3)+'" cy="72" r="'+value*5/3+'"/><path d="M105 72v-20 M'+(125+value*5/3)+' 72v'+value*5/3+'"/>':
 r.stage===3?'<path d="M15 45h'+value*3.8+'v40H15 M'+(15+value*3.8)+' 18v95"/><circle cx="15" cy="65" r="6"/>':
 '<path d="M40 120h220 M150 120V10" stroke="#8dc2d5"/><path d="M'+beam(-incoming)+' L150 120 '+beam(angle)+'"/><circle cx="'+beam(incoming).split(',')[0]+'" cy="'+beam(incoming).split(',')[1]+'" r="7" stroke="#ffbe68"/>'
 const readout=r.stage===1?'Ideal torque × '+(value/12).toFixed(1)+' · Speed × '+(12/value).toFixed(2):r.stage===3?'Return time '+(value*2/340).toFixed(2)+' s':'Aim the beam at the gold ring'
 menu('Field experiment',q,'<svg viewBox="0 0 300 140" style="display:block;margin:auto;height:min(17vh,120px);max-width:100%" stroke="#76fff4" stroke-width="3" fill="none">'+gauge+'</svg>'+readout+'<br>'+(hint?h:'Try a setting and test it.'),
 answers.map((a,i)=>[a,()=>puzzle(false,i)]).concat([['Test',()=>{
 if(pick!==correct)return puzzle(true,pick)
 r.puzzle=null;r.complete();resume()
 }],['Back',()=>{r.puzzle=null;resume()}]]))
 const all=card.querySelectorAll('button')
 all[0].className='';all[pick].className='chosen';all[answers.length].className='gold';all[pick].focus()
 }
 function act(){const was=r.rescues;r.use();if(was!==r.rescues)save(r.stage);cue(260,r.flash?820:390);if(r.puzzle)puzzle()}
 function finish(){
 cue(180,r.dead?50:950,.5)
 if(r.dead)return menu('Try again',scenes[r.stage][0],scenes[r.stage][2],[['Retry section',()=>begin(r.stage,r.storm)],...(preview?[['Sections',selectSection]]:[]),['Campaign',exit]])
 const n=r.stage+1;save(n)
 if(n===7)return menu('Monsoon cape unlocked • Storm replay available' + (saved.emblem?' • Lifeline ✦':''),'The river comes home','The guardian opens its hands. Rain falls downwards for the first time all night. Below, the ferryman waves as the spring wheel turns forward.'+(storage?'':' Progress lasts only this session.'),[['Storm replay',()=>begin(0,true,true)],...(preview?[['Sections',selectSection]]:[]),['Campaign',exit]])
 const lines=['The ferryman steers into a cloud. Inside it, the wheel turns backwards.','The lift rises. Two bronze sentries wake in the last light.','The shields go dark. A bell rings somewhere beneath the water.','The keeper whispers, “It was told to save every drop. It forgot who needs the water.”','The seal breaks. The guardian unfolds a second pair of wings.','Dhruv lowers his fists. “You can save the river by letting it go.”']
 menu('Cleared • '+scenes[r.stage][0],scenes[n][0],lines[r.stage]+'<br><br>'+scenes[n][1]+'<br><br>'+scenes[n][2]+(storage?'':'<br>Storage unavailable.'),[['Continue',()=>begin(n,r.storm)],...(preview?[['Sections',selectSection]]:[]),['Campaign',exit]])
 }
 function moveFocus(d){
 const list=[...card.querySelectorAll('button')]
 list[(list.indexOf(host.activeElement)+d+list.length)%list.length].focus()
 }
 function press(k){
 if(!panel.hidden){
 if(k==='Escape'){if(dial)resume();else if(r.puzzle){r.puzzle=null;resume()}else if(!r.dead&&!r.won&&card.querySelector('button').textContent==='Resume')resume()}
 else if(dial&&/^[1-8]$/.test(k))equip(+k-1)
 else if(['ArrowRight','ArrowDown'].includes(k))moveFocus(1)
 else if(['ArrowLeft','ArrowUp'].includes(k))moveFocus(-1)
 else if(k==='Enter'||k===' ')host.activeElement?.click()
 return
 }
 if(k==='Escape')pause()
 if(k==='r')wheel()
 if(k==='e'||k==='f')act()
 if(k===' '||k==='ArrowUp'||k==='w')jump=true
 if(/^[1-8]$/.test(k))equip(+k-1)
 if(['a','d','ArrowLeft','ArrowRight'].includes(k))held.add(k)
 }
 const keyName=e=>e.key.length===1?e.key.toLowerCase():e.key
 addEventListener('keydown',e=>{if(e.ctrlKey||e.metaKey||e.altKey||e.key==='Tab')return;e.preventDefault();if(!e.repeat)press(keyName(e))})
 addEventListener('keyup',e=>held.delete(keyName(e)))
 for(const [id,k] of Object.entries({left:'a',right:'d',jump:' ',action:'e',pause:'Escape',wheel:'r'})){
 const b=$(id)
 b.onpointerdown=e=>{e.preventDefault();b.setPointerCapture(e.pointerId);press(k)}
 b.onlostpointercapture=b.onpointercancel=b.onpointerup=()=>held.delete(k)
 }
 addEventListener('blur',()=>{held.clear();if(panel.hidden)pause()})
 function pad(){
 let g;try{g=navigator.getGamepads?.()?.[0]}catch{return 0}
 if(!g){prev=[];return 0}
 const x=g.axes[0]||0,y=g.axes[1]||0
 if(dial){const i=sector(x,y,.55);if(i>=0)card.querySelectorAll('.dial button')[i].focus()}
 const now=g.buttons.map(b=>b.pressed)
 for(const [j,k] of [[0,panel.hidden?' ':'Enter'],[2,'e'],[3,'r'],[9,'Escape'],[1,'Escape'],[12,'ArrowUp'],[13,'ArrowDown'],[14,'ArrowLeft'],[15,'ArrowRight']]){
 if(now[j]&&!prev[j]&&(!panel.hidden||j<12))press(k)
 }
 prev=now
 return x>.35||now[15]?1:x<-.35||now[14]?-1:0
 }
 let last=performance.now()
 function frame(now){
 const dt=Math.max(0,Math.min(.05,(now-last)/1000))*(prefs.slow?.7:1);last=now
 const stick=pad()
 if(panel.hidden){
 const dir=stick||Number(held.has('d')||held.has('ArrowRight'))-Number(held.has('a')||held.has('ArrowLeft'))
 const hp=r.hp,target=r.target
 if(jump&&r.floor>=0)cue(145,350)
 r.tick(dt/2,dir,jump);jump=false;r.tick(dt/2,dir,false)
 if(hp!==r.hp)cue(148,35,.32)
 if(target===null&&r.target!==null)cue(710,125,.6)
 draw(r,dir,quiet)
 if(r.dead||r.won)finish()
 }
 const put=(id,str)=>{if($(id).textContent!==str)$(id).textContent=str}
 put('title',(r.stage+1)+'/7 · '+scenes[r.stage][0])
 put('life','♥ '+Math.max(0,r.hp)+' · ✧ '+(r.rescues.toString(2).split('1').length-1)+'/4')
 put('goal',r.strike!==null?'Move out of the beam or anchor!':r.canRescue?'Reach + Use to rescue':r.notice?r.msg:r.clear?'Jump to the golden wheel →':r.stage===6&&r.i===2?'Use to vent • Stay in green for 4s':r.diving?'Stand on BAIT, dodge red • '+r.hits+'/2':r.task[1]+(r.near?' · Use':r.x<r.node?' →':' ←'))
 put('wheel','✦ '+named[r.power]);put('action',r.canRescue&&r.power===3?'Rescue':r.near&&!r.diving?'Use':'Parry')
 requestAnimationFrame(frame)
 }
 opening();requestAnimationFrame(frame)
}

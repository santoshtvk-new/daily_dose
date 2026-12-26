import {chakras} from './content.js'
export const opening=[
 ['The seven seals','Wisdom begins with a question. Why has the spring fallen silent?',0,'idle','ॐ'],
 ['The silent valley','Mira’s pot is empty. Dhruv stops to listen.',0,'idle','◒'],
 ['Anima · Laghima','Shrink to find the gear. Release the gate, then lift the wheel.',0,'fly','⚙'],
 ['Mahima · Prapti · Garima','Brace the bridge. Retrieve the lens. Steady the crank.',2,'power','☀'],
 ['Ishitva · Vashitva','Guide water to the grove. Help two neighbours hear each other.',3,'meditate','❧'],
 ['The sunken archive','A story is a clue. What can we measure beneath the waves?',5,'fly','≈'],
 ['Kamavasayitva','Build with recovered parts. Can every home share the power?',6,'power','✧'],
 ['DHRUV · The VedicHero','Seven symbolic chakras. Eight fictional powers. One promise to help.',6,'idle','✦']
]
const routes=[
 ['Anima + Laghima','What floats? Open the gate and return the wheel.','fly','⚙'],
 ['Mahima','Trace the water cycle. Brace the bridge for a crossing.','power','≈'],
 ['Prapti + Garima','Reach the lens. Aim reflected light at the receiver.','power','☀'],
 ['Ishitva','Divide limited water between the grove and the village.','meditate','❧'],
 ['Vashitva','Compare frequencies and listen to both caretakers.','idle','♫'],
 ['Anima + Laghima','Survey the reef. Test buoyancy and record the evidence.','fly','≈'],
 ['Kamavasayitva','Salvage parts. Balance the city’s electrical load.','power','✧'],
 ['Guardians of Ancient Wisdom','Seven seals shine again. Whose problem will you investigate next?','idle','✦']
]
export function scenes(id){
 if(id===-1)return opening
 const [name,task,pose,mark]=routes[id],i=Math.min(id,6)
 return [[chakras[i][0]+' · '+name,task,i,pose,mark]]
}
export function cinema({id,show,$,exit,quiet,sprites}){
 const frames=scenes(id),duration=id===-1?4000:6500
 let elapsed=0,index=-1,paused=quiet
 const finish=()=>exit()
 show(id===-1?'DHRUV · Prologue':id===7?'Epilogue':'Beyond the gate','STORY · FICTIONAL POWERS',
 '<div class="film" id="film"><div class="halo"></div><div class="sigil" id="mark"></div><canvas width="300" height="400" id="actor" aria-hidden="true"></canvas><div class="seals">'+chakras.map(c=>'<i style="background:'+c[3]+'"></i>').join('')+'</div></div><div id="caption" aria-live="polite"></div><progress id="timeline" max="1"></progress>',
 [['Skip',finish],[paused?'Next frame':'Pause',()=>{
 if(quiet){elapsed=(index+1)*duration;tick(0);return}
 paused=!paused;$('film').classList.toggle('still',paused);$('actions').children[1].textContent=paused?'Resume':'Pause'
 }],['Transcript',()=>show('Story transcript','STORY',frames.map(([title,line])=>'<p><b>'+title+'</b> · '+line+'</p>').join(''),[['Continue',finish]])]])
 function tick(ms){
  if(document.hidden)return
  if(!paused)elapsed+=ms
  const n=Math.floor(elapsed/duration)
  if(n>=frames.length){finish();return}
  $('timeline').value=elapsed/(duration*frames.length)
  if(!quiet&&!paused)$('film').style.setProperty?.('--phase',String((elapsed%duration)/duration))
  if(index===n&&sprites[frames[n][3]]===painted)return
  index=n
  const [title,line,i,pose,mark]=frames[n],film=$('film')
  film.style.setProperty?.('--light',chakras[i][3])
  film.className='film scene'+n+(quiet?' static':paused?' still':'')
  $('caption').innerHTML='<b>'+title+'</b><br>'+line
  $('mark').textContent=mark
  // Local science motifs keep the caption readable even when artwork fails.
  const shapes=[
   '<circle r="31"/><circle r="5"/>'+Array.from({length:8},(_,j)=>'<path transform="rotate('+j*45+')" d="M0 -5V-36h7"/>').join(''),
   '<path d="M-36 18Q-20 -12 0 18T36 18M-36 28Q-20 -2 0 28T36 28M-16 -9Q-32 -22 -12 -24Q0 -46 12 -23Q34 -19 18 -9Z"/>',
   '<path d="M-33 -24L0 19L33 -24M-25 20H25M0 12V-26" /><circle cx="33" cy="-24" r="5"/>',
   '<path d="M0 35V0Q-30 0 -30 -26Q0 -26 0 0Q0 -30 34 -30Q34 0 0 0M-23 35Q0 25 23 35"/>',
   '<path d="M-36 0Q-27 -46 -18 0T0 0T18 0T36 0M-36 0H36"/>',
   '<path d="M-36 19L-18 -5L-7 10L9 -12L36 19ZM-36 28H36"/><circle cy="-22" cx="-11" r="6"/><circle cy="-32" cx="2" r="3"/>',
   '<path d="M-30 0H-5L4 -28L10 22L18 0H32M-30 -10V10M32 -10V10"/><circle r="36"/>'
  ]
  if(id!==7&&(id>=0||n>0&&n<7)){
   const motif=id<0?[0,1,0,2,3,5,6][n]:id
   $('mark').innerHTML='<svg viewBox="-45 -45 90 90" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" class="motif m'+motif+'">'+shapes[motif]+'</svg>'
  }
  const c=$('actor').getContext('2d'),sprite=painted=sprites[pose]
  c.clearRect(0,0,300,400)
  if(sprite){const scale=Math.min(285/sprite.width,375/sprite.height),w=sprite.width*scale,h=sprite.height*scale;c.drawImage(sprite,(300-w)/2,390-h,w,h)}
 }
 let painted
 tick(0)
 return {tick,finish}
}

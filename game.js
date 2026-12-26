import {skyUnlocked} from './sky-access.js'
import {phoneQuery,viewport,follow} from './viewport.js'
import {crossing} from './crossing.js'
let trial=null
import {stations,experiment} from './field.js'
import {art,resource} from './assets.js'
import {cinema} from './cinema.js'
import {mixer} from './audio.js'
import {animator,atmosphere} from './motion.js'
const motion=animator()
let redraw=true,film=null,auto=false,visual={pose:'idle',squash:1,cast:0}
import {radial} from './wheel.js';
let wheel=null
import {setup} from './input.js';
import {chakras,powers,worlds,treasures,journal,questList} from './content.js';
import {chapters,romans,requirements} from './chapters.js';
import {load,persist,freshCampaign,normalize,canEnter,unlocked,earned,totalKindness,complete} from './save.js';
import {SPRING,collectGear,pushWheel,wheelReady,springObjective} from './spring.js';
import {gatePosition,fieldReady,fieldObjective,guideLens,LENS} from './advanced.js';
import {lateGates,lateActions,lateReady,lateMentors,lateInventory,passages,passageMove} from './finale.js';
import {finalLabs} from './finale-labs.js';
import {waterLab,lightLab,energyLab,habitatLab} from './puzzles.js';
const $=id=>document.getElementById(id),canvas=$('world'),ctx=canvas.getContext('2d'),H=650,GROUND=540;
let labelScale=1,W=1200,view=viewport(1200,H,false),lift=0
const compact=window.matchMedia?.(phoneQuery)
const targetCamera=()=>follow(view,LENGTH,p.x)
let campaign=load(localStorage),stage=campaign.current,ch=chapters[stage],s=campaign.chapters[stage],LENGTH=ch.length,platforms=ch.platforms,gems=ch.gems,npcs=ch.npcs;
function makePlayer(){return {x:s.x,y:GROUND,vy:0,face:1,ground:true,small:stage===0&&s.x>990&&s.x<1245,glide:false,big:false,anchor:false,focus:false,beam:0,pulse:0}}
let wheelMoving=false,p=makePlayer(),camera=0,keys=new Set(),pressed=new Set(),modal=false,started=false,frame=0,t=0,near=null,lastSave=0,notice='',noticeUntil=0;
function switchStage(id){combo=0;sparks=[];grace=buffer=0;if(!canEnter(campaign,id))return;save();campaign.current=id;stage=id;ch=chapters[id];s=campaign.chapters[id];LENGTH=ch.length;platforms=ch.platforms;gems=ch.gems;npcs=ch.npcs;p=makePlayer();if(!unlocked(campaign).includes(s.selected))s.selected=unlocked(campaign)[0]??0;camera=targetCamera();near=null;noticeUntil=0;started=true;save();updateHUD();motion.reset();if(auto&&!reduced())playScene(stage,intro);else intro()}
const sprites={};
const atlas=new Image()
atlas.onload=()=>{
 redraw=true
 const frames=[['idle',164,365],['run',142,206],['jump',143,173],['fly',282,252],['power',210,266],['meditate',184,192]]
 frames.forEach(([key,w,h],i)=>{
  const tile=document.createElement('canvas');tile.width=w;tile.height=h
  tile.getContext('2d').drawImage(atlas,i%3*300,Math.floor(i/3)*400,w,h,0,0,w,h)
  sprites[key]=tile
 })
}
atlas.onerror=()=>{
 console.warn('Dhruv atlas unavailable',atlas.src)
 const backup=new Image()
 backup.onload=()=>{
  if(sprites.idle)return
  const tile=document.createElement('canvas')
  tile.width=164;tile.height=365
  tile.getContext('2d').drawImage(backup,432,94,164,365,0,0,164,365)
  sprites.idle=tile;redraw=true
 }
 backup.src=art('model1.png')
}
atlas.src=art('poses.webp?v=080')
$('heroPortrait').src=art('portrait.webp')
$('pocketFace').src=art('portrait.webp')
const sound=mixer($,show,close)
function playScene(id,exit){
 sound.cue('travel')
 film=cinema({id,show,$,exit,quiet:reduced(),sprites})
}
function reduced(){return input.prefs.quiet||!!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches}
function stories(){
 show('Story theatre','SEVEN SYMBOLIC CHAKRAS','<p>Play a scene or enable automatic previews for this session. Your adventure stays paused.</p><div class="choices" id="clips"></div>',[['Return',close],['Auto previews · '+(auto?'On':'Off'),()=>{auto=!auto;stories()}]])
 choices('clips',[['Opening',()=>playScene(-1,stories)],...chapters.map((c,i)=>[romans[i]+' · '+c.title,()=>playScene(i,stories)]).filter((_,i)=>canEnter(campaign,i)),...(campaign.chapters[6].completed?[['Finale',()=>playScene(7,stories)]]:[])])
}
$('stories').onclick=stories;$('audioBtn').onclick=sound.menu
function save(){s.x=Math.round(p.x);try{persist(localStorage,campaign);$('saveStatus').textContent='◉ Saved locally'}catch{$('saveStatus').textContent='Save unavailable'}}
function updateHUD(){document.body?.style?.setProperty('--seal',chakras[stage][3]);
 $('trailBtn').textContent=(s.done.field?'✓ ':'✧ ')+'Trail'
 const equipped=unlocked(campaign).includes(s.selected)?powers[s.selected][0]:'Siddhis'
 if($('pocketPower').textContent!==equipped)$('pocketPower').textContent=equipped
 $('pocketPower').classList.toggle?.('active',p.small||p.glide||p.big||p.anchor)
 $('talkTouch').classList.toggle?.('ready',!!near)
 $('distance').style.width=(100*p.x/LENGTH)+'%'
 $('distance').style.background=chakras[stage][3]
 
 $('chapterName').textContent='CHAPTER '+romans[stage]+' · '+chakras[stage][0].toUpperCase();$('chapterTitle').textContent=ch.title;$('questTitle').textContent=ch.goal;$('questSummary').textContent=ch.summary;
 $('energyBar').style.width=s.energy+'%';$('energyText').textContent=Math.round(s.energy)+'%';$('shards').textContent=s.shards.length;$('shardMax').textContent=ch.gems.length;$('kindness').textContent=totalKindness(campaign);$('treasureCount').textContent=earned(campaign).length;
 $('quests').innerHTML=ch.quests.map(([k,label])=>'<div class="quest '+(s.done[k]?'done':'')+'"><span class="dot">'+(s.done[k]?'✓':'')+'</span>'+label+'</div>').join('');$('chakras').innerHTML=chakras.map(([n,,sound,color],i)=>'<div title="'+n+' · '+sound+'" class="chakra '+(campaign.chapters[i]?.completed?'active restored':i===stage&&s.done[ch.mentor]?'active':'')+'" style="color:'+color+'">'+(campaign.chapters[i]?.completed?'✓':i+1)+'</div>').join('');
 $('springItems').hidden=stage!==0;if(stage===0){$('gearState').textContent=s.done.shrink?'Collected':'Hidden';$('gateState').textContent=s.done.lab?'Open':'Locked';$('wheelState').textContent=s.done.transport?'Installed':s.done.lab&&s.done.shrink?Math.round((s.wheelX-SPRING.wheel.start)/(SPRING.wheel.mount-SPRING.wheel.start)*100)+'% delivered':'Waiting';$('objective').textContent=springObjective(s);$('wheelProgress').style.width=Math.round((s.wheelX-SPRING.wheel.start)/(SPRING.wheel.mount-SPRING.wheel.start)*100)+'%';}$('advancedItems').hidden=stage<2;if(stage>=2){$('fieldObjective').textContent=fieldObjective(ch,s);$('fieldItems').innerHTML=(stage===2?[['◉','Lens',s.done.mount?'Installed':s.done.lens?'Delivery '+Math.round(((s.lensX||LENS.start)-LENS.start)/(LENS.mount-LENS.start)*100)+'%':'At tower'],['⚖','Wind crank',s.done.anchor?'Stable':'Unstable'],['☀','Mirror',s.done.light?'Aligned':'Unaligned'],['⚡','Battery',s.done.battery?'Charged':'Needs energy']]:stage===3?[['≈','Stream',s.done.spring?'Flowing':'Dry'],['♧','Canopy',s.done.canopy?'Watered':'Dry'],['🌼','Habitat',s.done.habitat?'Balanced':'Pending'],['≈','Meadow',s.done.meadow?'Flowing':'Dry']]:lateInventory[stage].map(([icon,n,k])=>[icon,n,s.done[k]?'Ready':'Pending'])).map(([icon,name,state])=>'<div class="item-row"><span class="item-icon">'+icon+'</span><div><b>'+name+'</b><small>'+state+'</small></div></div>').join('')}const power=powers[s.selected]??powers[0];$('powerName').textContent=power[0]+' · '+(p.glide||p.small||p.big||p.anchor?'Active':power[1]);$('powerDesc').textContent=unlocked(campaign).includes(s.selected)?power[2]:'Meet the mentor to unlock a Siddhi.';$('nextBtn').hidden=!s.completed||stage>=chapters.length-1;
}
function toast(msg){notice=msg;noticeUntil=performance.now()+3500}
function show(title,tag,html,buttons=[['Continue',close]]){trial=null;wheel=null;redraw=true;film=null;modal=true;input.clear();$('overlay').classList.add('open');$('overlay').innerHTML='<div class="modal" role="dialog" aria-modal="true" aria-label="'+title+'"><span class="tag">'+tag+'</span><h2>'+title+'</h2>'+html+'<div class="actions" id="actions"></div></div>';for(const [label,fn] of buttons){const b=document.createElement('button');b.textContent=label;b.className=$('actions').children.length?'':'primary';b.onclick=fn;$('actions').append(b)}$('actions').querySelector('button')?.focus({preventScroll:true})}
function close(){trial=null;if(film){const current=film;film=null;current.finish();return}wheel=null;input.clear();started=true;modal=false;$('overlay').classList.remove('open');canvas.focus?.();updateHUD();save()}
function intro(){show(ch.title,'CHAPTER '+romans[stage]+' · ADVENTURE','<div class="intro"><div><p>'+ch.story+'</p><p>Dhruv remembers: power is for helping others.</p><p><b>Find the optional ✧ Field Lab on your Trail. Explore, jump, talk and collect '+ch.gems.length+' knowledge shards.</b> '+(stage===0?'First meet Acharya Dev. Shrink to retrieve the lost brass gear, solve the gate, then use Laghima to float the wheel to its mount. Your progress is saved automatically.':'Meet the mentor to learn the mission and available powers.')+'</p></div><img src="'+art('teaching.webp')+'" alt="Dhruv explaining the adventure"></div>',[[s.done[ch.mentor]?'Resume adventure':'Begin adventure',()=>{started=true;close()}],[stage===0?'Watch opening':'Watch preview',()=>playScene(stage===0?-1:stage,intro)],...(s.completed&&stage<chapters.length-1?[['Travel to Chapter '+romans[stage+1],()=>switchStage(stage+1)]]:[])])}
function done(id){sound.cue("task");s.done[id]=true;if(stage>=2){s.checkpoint=Math.max(s.checkpoint||100,Math.round(p.x));}updateHUD();save()}
const mode=()=>campaign.guardian?'Guardian':'Explorer'
function fieldReadyHere(){
 return s.done[ch.mentor]&&(stage!==0||s.done.shrink)
}
function station(){
 return {id:'observatory',x:stations[stage][0],label:'FIELD LAB · '+stations[stage][2].toUpperCase()}
}
function findNear(){
 const all=npcs.filter(n=>n.id!=='gear'||!s.done.shrink)
 if(fieldReadyHere())all.push(station())
 if(stage===0&&!s.done.transport)all.push({id:'cargo',x:s.wheelX,label:'WATER WHEEL'})
 if(s.completed)all.push({id:'portal',x:ch.length-160,label:stage<6?'NEXT WORLD PORTAL':'CAMPAIGN COMPLETE'})
 return all.filter(n=>Math.abs(n.x-p.x)<(n.id==='lens'?185:90)&&p.y>GROUND-100).sort((a,b)=>Math.abs(a.x-p.x)-Math.abs(b.x-p.x))[0]??null
}
function investigate(){
 const [,title,power]=stations[stage]
 if(powers[s.selected]?.[0]!==power||!unlocked(campaign).includes(s.selected)||stage===0&&!p.small||power==='Garima'&&!p.anchor||power==='Mahima'&&!p.big)
  return show(title,'OPTIONAL · '+mode(),'<p>Equip '+power+' with the Siddhi wheel. '+(stage===0?'Stay small inside the aqueduct.':['Garima','Mahima'].includes(power)?'Activate with F or Power before using the lab.':'Mira needs your help.')+'</p>',[['Choose power',powerMenu],['Leave',close]])
 experiment({i:stage,s,mode:mode(),show,close,$,save:()=>{save();updateHUD();sound.cue('reward')}})
}
function practice(index=0){
 const ids=unlocked(campaign)
 if(!ids.length)return show('Practice chamber','FICTIONAL POWERS','<p>Meet Acharya Dev to unlock your first powers.</p>',[['Trail',fieldGuide]])
 const tasks=['Inspect a latch inside a narrow drain','Glide with the wheel after releasing the gate','Support a bridge from below','Retrieve a distant lens','Steady a frame against a current','Guide water into a dry channel','Invite two caretakers to listen','Build a tool from recovered materials']
 const target=ids[index%ids.length]
 show('Practice chamber','FICTIONAL POWERS · '+(index%ids.length+1)+' / '+ids.length,'<p>'+tasks[target]+'. Which power would you try?</p><div class="choices" id="training"></div><p id="coach" role="status">Practise without spending Focus.</p>',[['Trail',fieldGuide]])
 choices('training',ids.map(i=>[powers[i][0],()=>{
  if(i!==target){$('coach').textContent=powers[i][1]+' · '+powers[i][2]+' Try again.';return}
  show(powers[i][0],'POWER MATCH','<p>'+powers[i][2]+'</p>',[['Next situation',()=>practice(index+1)],['Trail',fieldGuide]])
 }]))
}
function fieldGuide(){
 const [x,title,power,,,result]=stations[stage],delta=x-p.x
 const mark=(pos,icon,tip)=>'<span style="left:'+Math.max(2,Math.min(98,100*pos/LENGTH))+'%" title="'+tip+'">'+icon+'</span>'
 const map='<div class="trail">'+npcs.map(n=>mark(n.x,s.done[n.id]?'✓':'·',n.label)).join('')+mark(s.checkpoint||100,'⚑','Checkpoint')+mark(x,'✧',title)+mark(p.x,'▲','Dhruv')+'</div>'
 const guide=!s.done[ch.mentor]?'Meet the mentor first.':Math.abs(delta)<85?'At the seal · equip '+power+' and press Talk.':(delta>0?'Go right → ':'← Go left ')+Math.round(Math.abs(delta))+' steps to the seal.'
 const history=ch.quests.map(([id,label])=>'<div>'+(s.done[id]?'✓ ':'○ ')+label+'</div>').join('')
 const notes=campaign.chapters.map((entry,i)=>entry.done.field?'<p>✧ '+stations[i][1]+' · '+stations[i][4]+'</p>':'').join('')
 show('The field trail',mode()+' · '+campaign.chapters.filter(c=>c.done.field).length+' / 7 SEALS',map+'<small>▲ You · ⚑ Checkpoint · ✧ Optional lab</small><h3>'+title+'</h3><p>'+guide+' '+(stage===0?'Collect the gear inside the aqueduct first.':'')+'</p><p>'+['Explorer','Guardian'].map(k=>(s.done['field'+k]?'✓ ':'○ ')+k).join(' · ')+'</p><p>'+(s.done.field?result:'Help Mira earn a seal and +1 kindness.')+'</p><p>Guardian adds a second reading and fewer clues. Main missions stay the same.</p><h3>Mission log</h3>'+history+'<h3>Field notes</h3>'+notes,[['Return',close],['Practice',()=>practice()],['Raft challenge'+(s.done.raft?' ✓':''),()=>{trial=crossing({$,show,close,s,save,hard:!!campaign.guardian,quiet:reduced(),sprites,stage})}],['Switch to '+(campaign.guardian?'Explorer':'Guardian'),()=>{campaign.guardian=!campaign.guardian;save();fieldGuide()}]])
}
$('trailBtn').onclick=fieldGuide
function drawStation(){
 if(!fieldReadyHere())return
 const x=station().x-camera,y=GROUND-(stage===0?19:50)
 if(x< -90||x>W+90)return
 if(s.done.raft)for(let j=0;j<4;j++){
  const u=x-64+j*36
  line(u,GROUND,u+4,GROUND-19,'#52b780',3)
  ellipse(u+5,GROUND-21,6,4,j%2?'#ffe4ab':'#f89291')
 }
 const hue=s.done.field?'#87ffcd':'#ffdd80'
 ellipse(x,y,17,17,'#0c2436')
 label(s.done.field?'✓':'✧',x,y+7,hue,22)
 label('FIELD LAB',x,stage===0?GROUND-162:y-28,hue,12)
 if(stage===0&&s.done.field)for(let k=0;k<6;k++)ellipse(x-75+(k*24+(reduced()?0:t*40))%144,GROUND-3,7,2,'#6edffe')
}
function interact(){if(near?.id==="observatory")return investigate();if(near)sound.cue("talk");if(!near)return toast('Move closer to a marked person or object.');if(stage>0){interactNew(near.id);return}if(near.id==='portal'){if(s.completed&&stage<chapters.length-1)switchStage(stage+1);else toast('Finish this chapter to unlock the portal.');return}switch(near.id){
case 'sage':show('Welcome, young guardian!','ACHARYA DEV · TRADITION + FICTION','<p>“Namaste, Dhruv! Listen closely. Our spring has fallen silent and the village is waiting for water. Will you help us?”</p><div class="siddhi-guide"><div><b>Anima · become tiny</b><p>Press F to shrink and walk through the aqueduct. The brass gear goes into your inventory automatically.</p></div><div><b>Laghima · become light</b><p>Choose Laghima, press F, then walk behind the wheel after the gate opens. Your power makes it float along the path.</p></div></div><p>Muladhara is the traditional root chakra, associated here with stability. These Siddhis are fictional abilities in this game.</p>',[['I will help!',()=>{if(!s.done.sage){s.selected=0;s.checkpoint=250;done('sage')}close();toast('Anima and Laghima unlocked!') }]]);break;
case 'gear':if(s.done.shrink)toast('Brass gear is already in your inventory!');else if(!p.small)toast('Activate Anima to enter the narrow aqueduct.');else if(collectGear(s,p)){updateHUD();save();toast('Brass gear collected!');}break;
case 'cargo':if(!s.done.lab)toast('The wheel is held by the gate mechanism. Open the floating gate first.');else if(!s.done.shrink)toast('Recover the brass gear from the aqueduct before transporting the wheel.');else if(!p.glide){show('The stranded water wheel','LAGHIMA CHALLENGE','<p>This wheel is too heavy to push normally. After opening the gate, use Laghima to lift it slightly. Stand on its left side and hold Right to guide it to the shrine.</p><p>Switching powers or stopping movement leaves the wheel in place. Its position is saved.</p>',[['Activate Laghima',()=>{s.selected=1;clearPowers();if(s.energy>=8)p.glide=true;close();toast(p.glide?'Laghima active · guide the wheel right':'Rest to recover focus, then press F.')}],['Not yet',close]])}else toast('Stand just behind the wheel and hold Right to guide it to the shrine.');break;
case 'child':if(s.done.child){toast('Mira: Thank you, Dhruv!');break}show('Mira needs a hand','ETHICAL MISSION','<p>“My seedling needs water. But the village spring has stopped. Can you help without taking water from another family?”</p><div class="choices" id="ethical"></div>',[['Keep exploring',close]]);choices('ethical',[['Share your own water and help repair the spring',()=>{s.kindness++;s.checkpoint=Math.max(s.checkpoint,1440);done('child');show('A small act, a big difference','SERVICE','<p>Mira smiles. “We can help everyone by fixing the water wheel together!”</p>',[['Continue',close]])}],['Take a neighbour’s water without asking',()=>{show('Think about everyone','REFLECTION','<p>That might solve one problem but create another. What could you do with consent and cooperation?</p>',[['Try again',interact],['Explore',close]])}]]);break;
case 'lab':if(s.done.lab){toast('Gate is open! Guide the wheel to the shrine using Laghima.');break}lab();break;
case 'wheel':restoreSpring();break;}}
function restoreSpring(){if(s.completed){ending();return}if(!s.done.transport){toast('The wheel must reach its mount. Guide it here with Laghima.');return}const missing=requirements(ch,s);if(missing.length){show('One last act of service','QUEST CHECK','<p>Complete these tasks before turning the wheel:</p><ul>'+missing.map(x=>'<li>'+x+'</li>').join('')+'</ul>',[['Continue exploring',close]]);return}finishChapter()}
function repairTogether(){
 if(!s.done.child||!s.done.transport||!s.done.lab||!s.done.shrink)return restoreSpring()
 show('Two hands on the wheel','MIRA · TEAM REPAIR','<p>Mira holds the water back. Fit the gear before you release the flow.</p>',[
  ['Seat the brass gear',()=>show('The axle locks','TEAM REPAIR','<p>Dhruv holds the axle steady. Signal Mira to open the channel.</p>',[['Signal Mira',()=>{done('teamRepair');restoreSpring()}],['Leave',close]])],
  ['Open the channel first',()=>show('The gear slips','TRY AGAIN','<p>The shaft is spinning. Mira closes the channel so you can fit the gear.</p>',[['Retry',repairTogether]])],['Leave',close]])
}
function wheelArrival(){show('The wheel reaches its mount!','LAGHIMA · DELIVERY COMPLETE','<div class="reward"><span class="reward-icon">⚙</span><div><b>Wheel delivered</b><p>The brass gear is ready to fit.</p></div></div><p>Dhruv gently lowers the wheel. The villagers gather nearby and Mira holds up her empty watering pot. One final turn will send water flowing through the valley.</p>',[['Fit the gear and turn the wheel',restoreSpring],['Repair with Mira',repairTogether],['Look for missing shards',close]])}
function choices(id,options){for(const [label,fn] of options){const b=document.createElement('button');b.textContent=label;b.onclick=fn;$(id).append(b)}}
function lab(){show('Build a floating gate','SCIENCE LAB · BUOYANCY','<p>Adjust the average density of a hollow float. Make it float above water so the gate can rise. Water density is approximately 1 g/cm³.</p><div class="lab"><div class="labtank"><i id="float" style="top:75px"></i></div><div style="flex:1"><label for="density">Float density: <b id="densityVal">1.4</b> g/cm³</label><input id="density" type="range" min="0.2" max="1.8" step="0.1" value="1.4"><p id="labResult">The float sinks.</p></div></div><p>Try a density below water density.</p>',[['Test mechanism',()=>{if(+$( 'density').value<1){s.checkpoint=Math.max(s.checkpoint,2140);done('lab');show('Gate released!','ESTABLISHED SCIENCE','<p>The float rises because it displaces water and its average density is lower than water. The gate is now open. The water wheel can finally move. Select Laghima, stand behind the brass wheel and guide it to the shrine.</p>',[['Continue',close]])}else{$('labResult').textContent='Not yet. Lower the density below 1.'}}],['Leave lab',close]]);$('density').oninput=()=>{const v=+$('density').value;$('densityVal').textContent=v.toFixed(1);$('float').style.top=v<1?Math.round(15+v*24)+'px':'75px';$('labResult').textContent=v<1?'The float rises!':v===1?'Approximately neutral buoyancy.':'The float sinks.'}}
function finishChapter(){if(complete(campaign,stage)){save();updateHUD();sound.cue('reward');if(stage===6&&auto&&!reduced())return playScene(7,ending)}ending()}
function ending(){const next=stage+1;show('Guardian of '+(['the Spring','the River','the Sun','the Grove','the Library','the Coast','the Ages'][stage]),'CHAPTER '+romans[stage]+' COMPLETE','<div class="reward"><span class="reward-icon">✦</span><div><b>'+ch.reward+(ch.bonusReward?' & '+ch.bonusReward:'')+' Nidhi earned</b><p>'+ch.virtue+' · '+chakras[stage][0]+' seal restored</p></div></div><p>'+ch.ending+'</p>'+(stage===6?'<div class="reward"><span class="reward-icon">ॐ</span><div><b>Guardian of Ancient Wisdom</b><p>Seven worlds · '+earned(campaign).length+'/9 Nidhis · '+unlocked(campaign).length+'/8 Siddhis</p></div></div>':'')+'<p>Knowledge shards: '+s.shards.length+'/'+ch.gems.length+' · Total kindness: '+totalKindness(campaign)+'</p>',[...(next<chapters.length?[['Enter Chapter '+romans[next]+' · '+chapters[next].title,()=>switchStage(next)]]:[]),[next<7?'Preview next chapter':'Watch finale',()=>playScene(next,ending)],['Explore this world',close],['World map',worldMap]])}
function powerMenu(){
 const duct=stage===0&&p.x>990&&p.x<1245
 wheel=radial({$,powers,available:unlocked(campaign),selected:s.selected,show,close,duct,equip(i){
  if(i!==s.selected){s.selected=i;clearPowers()}
  if(duct)p.small=true
  close();toast(powers[i][0]+' equipped')
 }})
 canvas.blur?.()
 $('powerChoices').tabIndex=-1
 $('powerChoices').focus()
}
function stormCard(id){
 const n=campaign.chapters.filter(c=>c.completed).length
 const b=document.createElement('button')
 b.className='world-entry'
 b.textContent='✦ Sky River · '+(n===7?'Enter special adventure':n+'/7 chapters restored')
 b.disabled=!skyUnlocked(campaign)
 b.onclick=()=>{location.search='?storm=play'}
 $(id).append(b)
}
function worldMap(){show('The path of seven chakras','WORLD MAP','<p>Completed chapters can be revisited. New worlds unlock when their previous chapter is restored.</p><div id="worldChoices" class="worldlist"></div>',[['Return to adventure',close]]);worlds.forEach((w,i)=>{const b=document.createElement('button');b.className='world-entry';const allowed=canEnter(campaign,i),finished=campaign.chapters[i]?.completed;b.disabled=!allowed;b.innerHTML='<span class="map-orb" style="color:'+chakras[i][3]+'">'+(finished?'✓':i+1)+'</span><span><b>'+w[0]+'</b><small>'+w[1]+' · '+(i>=chapters.length?'Planned':finished?'Restored':i===stage?'Current chapter':allowed?'Unlocked':'Locked')+'</small></span>';b.onclick=()=>i===stage?close():switchStage(i);$('worldChoices').append(b)});stormCard('worldChoices')}
function interactNew(id){
 if(id==='portal'){if(s.completed&&stage<chapters.length-1)switchStage(stage+1);else if(s.completed)ending();else toast('Restore this world before taking the portal.');return}
 if(stage>=4&&id===ch.mentor){const [title,body]=lateMentors[stage];show(title,'TRADITION + FICTION','<p>'+body+'</p><p>'+chakras[stage][0]+' is a traditional symbolic chakra. '+(ch.unlock.length?'New fictional ability: '+ch.unlock.map(i=>powers[i][0]).join(', '):'Use the powers already earned; no new Siddhi is required.')+'</p>',[['Accept the mission',()=>{if(!s.done.mentor){if(ch.unlock.length)s.selected=ch.unlock[0];done('mentor')}close();toast('Mission accepted!')}]]);return}
 if(id===ch.mentor){const mentorLines=['','Kavya: “A strong guardian helps others cross, just as Hanuman’s courage inspires service in the epic tradition.”','Arjun: “Observe carefully. An open question is the beginning of knowledge.”','Vanika: “Compassion is action that protects life. The grove needs water, shelter and patience.”'];const guide=['','Use Mahima (F) at the broken bridge, then interact to support it.','Use Prapti (F) at the high lens. Select Laghima, stand just left of the lens and hold Right to guide it to the cradle, then Garima to stabilize the crank. Help Rohan, align the mirror and balance the energy budget.','Select Ishitva and press F while standing near each dry channel. Help Tara, then design a habitat that provides food, shelter and water.'];show(['','The wisdom of water','The wisdom of light','The wisdom of compassion'][stage],'TRADITION + FICTION','<p>'+mentorLines[stage]+'</p><p>'+chakras[stage][0]+' is a traditional symbolic chakra. Dhruv unlocks '+ch.unlock.map(i=>powers[i][0]).join(' and ')+' as fictional game abilities.</p><p>'+guide[stage]+'</p>',[['Accept the mission',()=>{if(!s.done.mentor){s.selected=ch.unlock[0];done('mentor')}close();toast('New Siddhis unlocked!')}]]);return}

 if(s.done[id]&&id!=='restore'){toast('Already completed!');return}
 if(stage>=4&&interactLate(id))return;
 if(id==='bridge'){if(!p.big){toast('Choose Mahima and press F to expand first.');return}done('bridge');p.big=false;toast('Bridge secured. The path is open!');return}
 if(stage===3&&id==='rescue'){ethicalTask('Tara and the injured bird','Tara found an injured wild bird. What is the safest way to help?','Keep a safe distance and contact the trained wildlife caretaker','Pick it up and try to treat its injury yourself','Tara alerts the caretaker and keeps the trail quiet. Trained wildlife rescuers can assess and care for the bird.','rescue');return}
 if(stage===2&&id==='apprentice'){ethicalTask('Rohan and the missing lens','Rohan worries the other apprentices will blame him for the storm damage. How should Dhruv respond?','Listen, examine the evidence and repair the equipment together','Blame Rohan without checking what happened','Rohan feels safe to explain what he observed. Testing ideas and sharing evidence helps everyone learn.','apprentice');return}
 if(id==='rescue'){show('Anvi and the nesting birds','ETHICAL MISSION','<p>Anvi: “The water is rising near the nests. Should we move the birds ourselves or get help from the wetland caretaker?”</p><div class="choices" id="ethical"></div>',[['Keep exploring',close]]);choices('ethical',[['Alert the caretaker, mark a safe route and keep a respectful distance',()=>{s.kindness++;done('rescue');show('Care without harm','SERVICE','<p>The caretaker protects the nesting area. Anvi helps the villagers reach higher ground. Wild animals are safest when trained people manage rescues.</p>',[['Continue',close]])}],['Grab the birds and carry them away',()=>show('Pause and reconsider','REFLECTION','<p>Handling wildlife without training can harm animals. How could we protect them without disturbing them?</p>',[['Try again',()=>interactNew('rescue')],['Explore',close]])]]);return}
 if(id==='water'){waterLab({show,close,done,$,choices});return}
 if(id==='lens'){toast('Choose Prapti and activate F while standing near the lens tower.');return}
 if(id==='mount'){if(!s.done.lens){toast('Retrieve the lens first.');return}if((s.lensX||LENS.start)<LENS.mount){toast('Guide the lens here from the tower using Laghima.');return}if(!p.glide||!p.ground){toast('Select Laghima, press F, stand at the cradle and interact.');return}done('mount');p.glide=false;toast('Lens installed safely!');return}
 if(stage===3&&['spring','canopy','meadow'].includes(id)){toast('Select Ishitva and press F while standing at this channel.');return}
 if(id==='battery'){energyLab({show,close,done,$});return}
 if(id==='habitat'){habitatLab({show,close,done,$});return}
 if(id==='anchor'){if(!p.anchor){toast('Activate Garima to anchor the crank first.');return}done('anchor');p.anchor=false;toast('Crank stabilized!');return}
 if(id==='light'){lightLab({show,close,done,$});return}
 if(id==='restore'){if(s.completed){ending();return}const missing=requirements(ch,s);if(missing.length){show('More work to finish','QUEST CHECK','<p>Complete the following before restoring the world:</p><ul>'+missing.map(x=>'<li>'+x+'</li>').join('')+'</ul>',[['Continue exploring',close]]);return}finishChapter()}
}
const lateMessages={record:'Manuscript recovered safely!',survey:'Remote scan recorded without touching the ruins!',scrap:'Reclaimed beam collected!',fastener:'Tiny fastener recovered!',craft:'Beam + fastener became a repair tool!',support:'Span temporarily supported!',stabilize:'Survey frame anchored!'};
function latePowerTask(id){if(!lateReady(stage,id,s,p,s.selected))return false; if(s.energy<8){toast('Rest to recover focus first.');return true}
 if(id==='dialogue'){ethicalTask('Listen to both caretakers','One caretaker wants access for children; another worries fragile manuscripts could be damaged. What should Dhruv do?','Listen to both and agree on supervised access and digital copies','Force the caretakers to agree','The caretakers choose a shared plan voluntarily. Vashitva is fictional empathy in this game, never mind control.','dialogue');return true}
 s.energy=Math.max(0,s.energy-8);p.pulse=performance.now()+1000;done(id);toast(lateMessages[id]||'Task completed!');if(id==='support')p.big=false;if(id==='stabilize')p.anchor=false;if(id==='fastener')p.small=false;return true
}
function interactLate(id){
 if(finalLabs[id]){if(!s.done.mentor){toast('Meet the mentor first.');return true}finalLabs[id]({show,close,done,$,choices});return true}
 if(id==='archive'){ethicalTask('The archive claim','A visitor says every story in the library is proven history. How can we share it responsibly?','Respect the story and label what evidence supports','Present every story as a verified experiment','The archive distinguishes tradition, interpretation and tested evidence. Respect does not require certainty.','archive');return true}
 if(id==='protect'){ethicalTask('Protect the site','Leela finds a fragile object on the seabed. What should the team do?','Record its position and ask qualified researchers to assess it','Take it as a souvenir','Context is important evidence. Authorized specialists decide whether recovery is appropriate.','protect');return true}
 if(id==='fair'){ethicalTask('A fair emergency plan','One neighborhood asks for all the electricity. The clinic, water pump and other homes also need power. What should Dhruv do?','Prioritize essential services and agree on fair shared limits','Give all energy to the loudest group','The council agrees to transparent priorities and equal dignity. The microgrid supports essential services first.','fair');return true}
 if(passages[stage]?.id===id){toast('Select '+passages[stage].name+', activate F, then hold Right through the crossing.');return true}
 const a=lateActions[stage]?.[id];if(a){if(a.active&&latePowerTask(id))return true;toast('Select '+powers[a.power][0]+' and '+(a.active?'activate F, then interact here.':'activate F near this station.'));return true}return false
}
function ethicalTask(title,question,good,bad,result,id){show(title,'ETHICAL MISSION','<p>'+question+'</p><div class="choices" id="ethical"></div>',[['Keep exploring',close]]);choices('ethical',[[good,()=>{s.kindness++;done(id);show('Compassion in action','SERVICE','<p>'+result+'</p>',[['Continue',close]])}],[bad,()=>show('Pause and reconsider','REFLECTION','<p>Consider how your choice could affect others. Try a safer, kinder approach.</p>',[['Try again',()=>ethicalTask(title,question,good,bad,result,id)],['Explore',close]])]])}
function wisdom(){show('Wisdom journal','DISCOVERY & EVIDENCE','<p><b>Treasures:</b> '+treasures.map((v,i)=>(earned(campaign).includes(v)?'✓ ':'◇ ')+v).join(' · ')+'</p>'+journal.map(j=>'<article><span class="tag">'+j.type+'</span><h3>'+j.title+'</h3><p>'+j.body+'</p>'+(j.url?'<a href="'+j.url+'" target="_blank" rel="noopener noreferrer">'+j.source+'</a>':'')+'</article>').join('')+'<article><h3>Character reference</h3><p>Original Dhruv model sheets supply the in-game idle, running, jumping, flying and focus poses.</p><a href="'+art('model1.png')+'" target="_blank">Model sheet 1</a> · <a href="'+art('model2.png')+'" target="_blank">Sheet 2</a> · <a href="'+art('model3.png')+'" target="_blank">Sheet 3</a></article>',[['Back to adventure',close]])}
$('mapBtn').onclick=worldMap;$('journalBtn').onclick=wisdom;$('powerBtn').onclick=powerMenu;$('nextBtn').onclick=()=>switchStage(stage+1);$('planBtn').onclick=()=>window.open(resource('design.html'),'_blank');$('pauseBtn').onclick=()=>show('Adventure paused','CHECKPOINT','<p>All chapter progress is saved on this browser. You can revisit finished worlds from the world map.</p>',[['Resume',close],['Field trail',fieldGuide],['Story theatre',stories],['Sound',sound.menu],['Save backup',backupSave],['Restore backup',restoreSave],['Return to checkpoint',()=>{p=makePlayer();p.x=s.checkpoint||100;clearPowers();camera=targetCamera();close()}],['Return to chapter start',()=>{p=makePlayer();p.x=100;clearPowers();camera=0;close()}],['Reset all progress',()=>show('Start fresh?','RESET','<p>This removes all saved chapters and rewards on this device.</p>',[['Reset',()=>{campaign=freshCampaign();stage=0;ch=chapters[0];s=campaign.chapters[0];LENGTH=ch.length;platforms=ch.platforms;gems=ch.gems;npcs=ch.npcs;p=makePlayer();camera=0;near=null;save();updateHUD();intro()}],['Cancel',close]])]]);
function backupSave(){save();const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(campaign,null,2)],{type:'application/json'}));a.download='dhruv-progress.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000);close()}
function restoreSave(){show('Restore a save backup','LOCAL STORAGE','<p>Choose a game backup JSON from this browser or another device. Restoring replaces the current campaign only after confirmation.</p><input id="backupFile" type="file" accept=".json,application/json"><p id="backupMessage" aria-live="polite"></p>',[['Load backup',async()=>{try{const file=$('backupFile').files[0];if(!file||file.size>1000000)throw new Error('Select a valid save JSON under 1 MB.');const raw=JSON.parse(await file.text());if(![1,2].includes(raw.version)||(raw.version===2&&!Array.isArray(raw.chapters))||(raw.version===1&&!raw.done))throw new Error('This is not a recognized Dhruv save.');const next=normalize(raw);show('Replace current progress?','CONFIRM RESTORE','<p>The selected backup has '+earned(next).length+' earned treasures. Your current local progress will be replaced.</p>',[['Restore',()=>{campaign=next;stage=campaign.current;ch=chapters[stage];s=campaign.chapters[stage];LENGTH=ch.length;platforms=ch.platforms;gems=ch.gems;npcs=ch.npcs;p=makePlayer();camera=targetCamera();near=null;noticeUntil=0;save();updateHUD();intro()}],['Cancel',close]])}catch(e){$('backupMessage').textContent=e.message||'Could not read backup.'}}],['Cancel',close]])}
function clearPowers(){p.small=false;p.glide=false;p.big=false;p.anchor=false}
function usePower(){
 if(!unlocked(campaign).includes(s.selected)){toast('Meet the mentor to unlock your powers.');return}
 if(stage===0&&p.x>990&&p.x<1245){toast('Exit the narrow passage before changing size.');return}
 if(s.energy<8&&!p.small&&!p.glide&&!p.big&&!p.anchor){toast('Rest to recover focus.');return}
 motion.trigger(s.selected);sound.cue('power')
 if(fieldReadyHere()&&Math.abs(p.x-station().x)<90&&p.ground&&[3,4,6].includes(stage)&&powers[s.selected][0]===stations[stage][2])return investigate()
 switch(s.selected){
 case 0:{let v=!p.small;clearPowers();p.small=v;toast(v?'Anima active · narrow passages unlocked':'Anima released');break}
 case 1:{let v=!p.glide;clearPowers();p.glide=v;toast(v?'Laghima active · glide or guide the wheel':'Laghima released');break}
 case 2:{let v=!p.big;clearPowers();p.big=v;toast(v?'Mahima active · support heavy structures':'Mahima released');break}
 case 3:clearPowers();if(stage>=4){const id=Object.keys(lateActions[stage]||{}).find(k=>lateReady(stage,k,s,p,3));if(id){latePowerTask(id);break}toast('Prapti · stand near a marked remote object.');break}p.beam=performance.now()+600;if(fieldReady(stage,'lens',s,p,3)){s.energy=Math.max(0,s.energy-12);s.lensX=LENS.start;done('lens');toast('Prapti lowered the lens! Select Laghima and guide it right.')}else toast('Prapti reaches distant objects · approach the lens tower');break;
 case 4:{let v=!p.anchor;clearPowers();p.anchor=v;toast(v?'Garima active · anchored against the wind':'Garima released');break}
 case 5:{clearPowers();const id=['spring','canopy','meadow'].find(id=>fieldReady(stage,id,s,p,5));if(!id){toast('Ishitva · approach a dry channel and stand on the ground.');break}p.pulse=performance.now()+1500;s.energy=Math.max(0,s.energy-8);done(id);toast('Water flows again! The channel is restored.');break}
 case 6:{clearPowers();if(!latePowerTask('dialogue'))toast('Vashitva · approach the caretakers to invite dialogue.');break}
 case 7:{clearPowers();if(!latePowerTask('craft'))toast('Kamavasayitva · recover both materials and reach the fabrication bench.');break}
 }}
function command(k){
 if(k==='pause')return $('pauseBtn').onclick()
 if(k==='trail')return fieldGuide()
 if(k==='map')return worldMap()
 if(k==='journal')return wisdom()
 if(k==='powers')return powerMenu()
 if(stage===0&&p.x>990&&p.x<1245)return toast('Exit the duct first.')
 const list=unlocked(campaign)
 if(!list.length)return toast('Meet the mentor first.')
 s.selected=list[(list.indexOf(s.selected)+(k==='next'?1:-1)+list.length)%list.length]
 clearPowers();updateHUD();save();toast(powers[s.selected][0]+' selected')
}
const input=setup({wheel:()=>wheel,keys,pressed,modal:()=>modal,command,save,$,show,close})
$('questsToggle').onclick=()=>document.body.classList.toggle('collapsed')
$('full').hidden=!document.fullscreenEnabled
$('full').onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{toast('Fullscreen unavailable')}}
document.addEventListener?.('fullscreenchange',()=>{$('full').textContent=document.fullscreenElement?'Exit fullscreen':'Fullscreen'})
function mobileMenu(){
 const items=['trailBtn','mapBtn','journalBtn','stories','audioBtn','settings','full','planBtn','pauseBtn']
 show('Adventure menu',ch.title,'<div class="pocketGrid" id="pocketGrid"></div><small>'+$('area').textContent+' · '+$('saveStatus').textContent+'</small>',[['Resume',close],['Quests',questSheet]])
 choices('pocketGrid',items.filter(id=>!$(id).hidden).map(id=>[id==='pauseBtn'?'Pause & saves':$(id).textContent,()=>{
  if(id==='full'||id==='planBtn')close()
  $(id).onclick()
 }]))
 stormCard('pocketGrid')
}
function questSheet(){
 updateHUD()
 const bag=stage===0?$('springItems'):stage>=2?$('advancedItems'):null
 const inventory=bag?bag.innerHTML.replace(/ id="[^"]*"/g,''):''
 const buttons=[['Resume',close],['Siddhi wheel',powerMenu],['Trail',fieldGuide]]
 if(!$('nextBtn').hidden)buttons.push(['Next world',()=>switchStage(stage+1)])
 show(ch.goal,ch.title,'<p>'+ch.summary+'</p><div class="quests">'+$('quests').innerHTML+'</div><div class="satchel">'+inventory+'</div><h3>'+$('powerName').textContent+'</h3><p>'+$('powerDesc').textContent+'</p>',buttons)
}
$('pocketMenu').onclick=mobileMenu
$('pocketQuest').onclick=questSheet
$('pocketPause').onclick=()=>$('pauseBtn').onclick()
function resize(){
 redraw=true
 const mobile=!!compact?.matches
 document.body?.classList.toggle('mobilePlay',mobile)
 const box=canvas.getBoundingClientRect?.()
 const w=box?.width||1200,h=box?.height||650
 view=viewport(w,h,mobile,window.innerHeight>window.innerWidth)
 labelScale=view.height/h
 W=view.width
 const scale=Math.min(2,Math.max(1,w*(window.devicePixelRatio||1)/W))
 canvas.width=Math.round(W*scale);canvas.height=Math.round(view.height*scale)
 camera=targetCamera();lift=0
}
if(globalThis.ResizeObserver)new ResizeObserver(resize).observe(canvas)
compact?.addEventListener?.('change',resize)
window.addEventListener('resize',resize)
resize()
let sparks=[],combo=0,lastShard=-100,grace=0,buffer=0
function burst(x,y){
 combo=t-lastShard<7?combo+1:1;lastShard=t
 for(let i=0;i<18;i++)sparks.push({x,y,a:i*2.4,born:t})
}
function effects(){
 if(input.prefs.quiet||window.matchMedia?.('(prefers-reduced-motion: reduce)').matches){sparks=[];return}
 sparks=sparks.filter(q=>t-q.born<.7)
 for(const q of sparks){const d=t-q.born;ellipse(q.x-camera+Math.cos(q.a)*d*120,q.y+Math.sin(q.a)*d*100-60*d,4-5*d,4-5*d,'#ffe58a')}
 if(combo>1&&t-lastShard<2)label('✦ '+combo+' shard streak',p.x-camera,p.y-155,'#fff1ab',20)
 if(p.glide||p.small||p.big||p.anchor)for(let i=0;i<8;i++){const a=t*3+i*.785;ellipse(p.x-camera+Math.cos(a)*42,p.y-8+Math.sin(a)*9,3,2,'#96fff0')}
}
function update(dt){if(modal||!started)return;let dir=(keys.has('ArrowRight')||keys.has('d')||pressed.has('ArrowRight')||pressed.has('d')?1:0)-(keys.has('ArrowLeft')||keys.has('a')||pressed.has('ArrowLeft')||pressed.has('a')?1:0);p.focus=keys.has('q')&&p.ground&&!dir&&!(stage===0&&p.x>990&&p.x<1245);if(pressed.has('f'))usePower();if(modal){pressed.clear();return}if(pressed.has('e')){near=findNear();interact();}if(modal){pressed.clear();return}if(dir)p.face=dir;let speed=p.anchor?2.3:p.big?4.5:p.small?5.3:6.5;if(dir&&!keys.has('ArrowRight')&&!keys.has('ArrowLeft')&&!keys.has('a')&&!keys.has('d'))speed=26;if(p.focus)speed=0;let nx=Math.max(45,Math.min(LENGTH-45,p.x+dir*speed*dt));if(stage===0&&!p.small&&((p.x<990&&nx>=990)||(p.x>1245&&nx<=1245)))nx=p.x<990?988:1247;if(stage===0&&!s.done.lab&&nx>2550)nx=2550;if(stage>0)nx=gatePosition(stage,s.done,p.x,nx);if(stage>=4){const crossing=passageMove(stage,s,p,nx);nx=crossing.x;if(crossing.blocked)toast(stage===5?'Jump with Laghima to glide across the reef.':'Activate '+crossing.blocked+' to cross safely.');if(crossing.done){p.x=nx;done(crossing.done);toast('Crossing complete!')}}const previousX=p.x;wheelMoving=false;if(stage===0){const delivery=pushWheel(s,p,nx,dt);nx=delivery.x;wheelMoving=delivery.moved;if(delivery.mounted&&delivery.moved){p.x=nx;save();updateHUD();wheelMoving=false;wheelArrival();return}}if(stage===2&&guideLens(s,p,nx)&&s.lensX===LENS.mount){save();toast('Lens delivered! Interact with the cradle.')}p.x=nx;
if(p.ground)grace=5;else grace=Math.max(0,grace-dt);buffer=pressed.has(' ')?6:Math.max(0,buffer-dt);if(buffer&&grace&&!(stage===0&&p.x>990&&p.x<1245)&&!(stage===4&&!s.done.tunnel&&p.x>1120&&p.x<1510)){buffer=grace=0;p.vy=p.anchor?-7:p.big?-11:-13.5;p.ground=false}
const oldY=p.y;p.vy+= (p.glide?.23:.56)*dt;if(p.glide&&p.vy>2.5)p.vy=2.5;p.y+=p.vy*dt;p.ground=false;
for(const plat of platforms){if(p.x>plat.x-10&&p.x<plat.x+plat.w+10&&p.vy>=0&&oldY<=plat.y+4&&p.y>=plat.y){p.y=plat.y;p.vy=0;p.ground=true}}
if(p.y>=GROUND||(stage===0&&p.x>990&&p.x<1245)){p.y=GROUND;p.vy=0;p.ground=true}if(stage===0&&collectGear(s,p,previousX)){toast('Gear collected! E / Talk here for the hidden sluice.');save();updateHUD()}
if(p.focus){clearPowers();s.energy=Math.min(100,s.energy+.65*dt)}else if(wheelMoving)s.energy=Math.max(5,s.energy-.045*dt);else if(p.glide&&!p.ground)s.energy=Math.max(0,s.energy-.14*dt);else if(p.small)s.energy=Math.max(5,s.energy-.018*dt);else if(p.big||p.anchor)s.energy=Math.max(5,s.energy-.06*dt);else s.energy=Math.min(100,s.energy+(p.focus?.65:.065)*dt);if(s.energy<=0)p.glide=false;
near=findNear();if(near?.id==='gear'&&!p.small)near=null;
gems.forEach((g,i)=>{if(!s.shards.includes(i)&&Math.abs(g.x-p.x)<42&&Math.abs(g.y-(p.y-(p.small?19:p.big?85:55)))<50){s.shards.push(i);sound.cue("shard");burst(g.x,g.y);toast(stage===0?['Wisdom shard · Curiosity','Wisdom shard · Patience','Wisdom shard · Ingenuity','Wisdom shard · Compassion','Wisdom shard · Stewardship'][i]:'Knowledge shard collected!');save();updateHUD()}});
if(performance.now()-lastSave>1800){lastSave=performance.now();save()}
pressed.clear();camera+=(targetCamera()-camera)*(view.mobile?.19:.11)
 if(view.mobile){
  camera=Math.max(p.x-W*.60,Math.min(p.x-W*.33,camera))
  const head=p.y-(p.big?210:p.small?34:125)
  const rise=Math.max(0,view.top+view.height*.18-head)
  lift=reduced()?Math.max(0,view.top+20-head):Math.max(view.top+15-head,lift+(rise-lift)*.18)
 }
$('hint').textContent=performance.now()<noticeUntil?notice:wheelMoving?'Laghima · floating wheel '+Math.round((s.wheelX-SPRING.wheel.start)/(SPRING.wheel.mount-SPRING.wheel.start)*100)+'%':near?(near.id==='cargo'?(s.done.lab?'Laghima + Right · move wheel':'Wheel locked · release the gate'):stage>=4&&lateActions[stage]?.[near.id]?(lateActions[stage][near.id].active?'F then E · ':'F · ')+powers[lateActions[stage][near.id].power][0]+' · '+near.label:stage>=4&&passages[stage]?.id===near.id?(stage===5?'F + Jump + Right · Laghima':'F + Right · Anima'):'E / Talk · '+near.label):stage===0&&p.x>920&&p.x<990&&!p.small?'Use Anima to enter the narrow passage':stage===0&&p.x>=2520&&!s.done.lab?'Solve the floating gate at the lab':stage===0?springObjective(s):stage>=2?fieldObjective(ch,s):'Explore · collect glowing wisdom shards';
$('area').textContent=stage>0?(ch.areas.find(([x])=>p.x<x)?.[1]??ch.region):p.x<900?'GURUKUL VALLEY':p.x<1550?'ANCIENT AQUEDUCT':p.x<2550?'RIVER WORKSHOP':'THE SPRING SHRINE';if(frame++%10===0)updateHUD()}
const rnd=n=>((Math.sin(n*127.1+311.7)*43758.5453)%1+1)%1;
function poly(points,fill){ctx.fillStyle=fill;ctx.beginPath();points.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.closePath();ctx.fill()}
function rect(x,y,w,h,fill){ctx.fillStyle=fill;ctx.fillRect(x,y,w,h)}
function ellipse(x,y,rx,ry,fill){ctx.fillStyle=fill;ctx.beginPath();ctx.ellipse(x,y,rx,ry,0,0,Math.PI*2);ctx.fill()}
function line(x,y,x2,y2,stroke,w=2){ctx.strokeStyle=stroke;ctx.lineWidth=w;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x2,y2);ctx.stroke()}
function label(text,x,y,color='#ffedc5',size=15){if(view.mobile&&size<=15)size=Math.max(size,Math.min(21,11*labelScale))
 ctx.font='600 '+size+'px system-ui';ctx.textAlign='center';ctx.fillStyle=color;if(view.mobile){ctx.save();ctx.lineWidth=3;ctx.strokeStyle='#122335ba';ctx.strokeText(text,x,y);ctx.restore()}ctx.fillText(text,x,y)}
function mountain(layer,base,amplitude,color){const pts=[[0,H]];for(let x=-30;x<=W+30;x+=30){const q=(x+camera*layer)/1000;pts.push([x,base+Math.sin(q*6)*amplitude+Math.sin(q*11+2)*amplitude*.52+Math.sin(q*25)*amplitude*.12])}pts.push([W+30,H]);poly(pts,color)}
function temple(x,y,scale=1,shade='#8e725a'){ctx.save();ctx.translate(x,y);ctx.scale(scale,scale);rect(-88,-12,176,18,'#b39771');rect(-75,-104,150,92,shade);rect(-50,-93,100,83,'#9a7e61');for(let i=-60;i<=60;i+=30){rect(i-5,-102,10,90,'#c2a47c');rect(i-8,-105,16,6,'#e2bb83')}rect(-20,-65,40,53,'#354a4b');for(let j=0;j<6;j++){const w=150-j*22;rect(-w/2,-123-j*16,w,16,j%2?'#a68b6e':'#b99b70');line(-w/2,-123-j*16,w/2,-123-j*16,'#e8c38e',2)}poly([[-14,-219],[0,-246],[14,-219]],'#c59049');ellipse(0,-249,4,4,'#fce8a8');ctx.restore()}
function tree(x,y,size){ctx.save();ctx.translate(x,y);ctx.scale(size,size);rect(-6,-105,12,105,'#5f5742');line(0,-46,-34,-85,'#6a6046',7);line(2,-63,36,-109,'#6a6046',7);for(let i=0;i<9;i++){const a=i*2.4,dx=Math.cos(a)*42,dy=-112+Math.sin(a)*25;ellipse(dx,dy,43,35,['#4f715c','#567b60','#63876a'][i%3])}ctx.restore()}
function background(){let sky=ctx.createLinearGradient(0,0,0,H);sky.addColorStop(0,'#365a75');sky.addColorStop(.55,'#9db0a2');sky.addColorStop(1,'#efd3a1');rect(0,0,W,H,sky);const sunX=view.mobile?W*.61-camera*.014:900-camera*.07;const skyY=view.mobile?view.top+view.height*.25:155;let sun=ctx.createRadialGradient(sunX,skyY,0,sunX,skyY,165);sun.addColorStop(0,'#fff6c4');sun.addColorStop(.35,'#ffe4a0aa');sun.addColorStop(1,'#ffd58c00');rect(sunX-350,0,650,390,sun);ellipse(sunX,skyY,52,52,'#ffe8ad');mountain(.12,315,65,'#658597');mountain(.23,395,52,'#718e8c');mountain(.4,462,45,'#52756e');for(let i=0;i<11;i++){const x=i*390-camera*.45;if(x>-230&&x<W+250){temple(x+100,469,.65+(i%3)*.1,'#827d69');for(let j=0;j<3;j++)tree(x+200+j*50,510,.55+rnd(i*3+j)*.35)}}rect(0,500,W,40,'#71906b');for(let i=0;i<55;i++){const x=i*80-camera*.72;if(x>-80&&x<W+80){ellipse(x,516,40,20,i%2?'#64825c':'#749269')}}}
function stonePlatform(x,y,w){rect(x,y,w,15,'#c3a478');rect(x,y+14,w,16,'#77664e');rect(x,y,w,4,'#e7ca8d');for(let j=13;j<w;j+=35)line(x+j,y+15,x+j,y+30,'#514a3d',1);for(let j=0;j<w;j+=14)line(x+j,y,x+j+4,y-7,'#78a05d',3)}
function drawNPC(n){let x=n.x-camera,y=GROUND;if(x<-130||x>W+130)return;if(n.id==='gear'){if(!s.done.shrink){ellipse(x,y-25,24,24,'#d4ad58');label('⚙',x,y-16,'#243447',33);label('GEAR · AUTO PICKUP',x,y-42,'#ffe9ac',11)}return}if(n.id==='lab'){rect(x-35,y-70,70,70,'#685d4b');rect(x-30,y-65,60,32,'#253e53');label('⚗',x,y-39,'#b5f0de',28);rect(x-42,y-15,84,10,'#c39f62')}else if(n.id==='wheel'){rect(x-40,y-105,80,105,'#786d59');rect(x-58,y-14,116,14,'#b49665');ellipse(x,y-65,26,26,'#4a4b4d');if(s.done.transport)drawWaterWheel(x,y-65,s.completed?t*.6:0,false);if(s.completed){for(let i=0;i<24;i++)ellipse(x+68+i*8,(y-16)+Math.sin(t*3+i)*6,7,3,'#a9e4e9')}else if(!s.done.transport)label('EMPTY AXLE',x,y-39,'#fff0bc',12)}else{ellipse(x,y-2,24,7,'#23332955');rect(x-18,y-52,36,49,n.id==='sage'?'#d6a55a':'#a65b57');ellipse(x,y-70,19,21,'#ae754a');ellipse(x,y-81,20,16,n.id==='sage'?'#d3c8a5':'#422d2c');if(n.id==='sage'){poly([[x-16,y-61],[x,y-42],[x+16,y-61]],'#d6c9b1');line(x+25,y-68,x+25,y,'#7b542e',4)}else{ellipse(x+16,y-31,14,10,'#8b683c');line(x+16,y-41,x+18,y-58,'#3e7853',4);ellipse(x+10,y-52,8,4,'#72c56a')}ellipse(x-6,y-72,2,2,'#322b29');ellipse(x+6,y-72,2,2,'#322b29')}
if(view.mobile&&Math.abs(n.x-p.x)<108)y=Math.min(y,p.y-(p.big?139:65))
let status=(n.id==='gear'?s.done.shrink:s.done[n.id]);label(status?'✓':n.icon,x,y-(n.id==='wheel'?147:115),status?'#bdf7c4':'#ffe5a2',23);label(n.label,x,y-(n.id==='wheel'?123:92),'#fff0d6',12)}
function newBackground(){
 const wet=stage===1,forest=stage===3,sky=ctx.createLinearGradient(0,0,0,H);sky.addColorStop(0,forest?'#183e43':wet?'#285e79':'#4e456f');sky.addColorStop(.58,forest?'#679b72':wet?'#89c1bd':'#c9846d');sky.addColorStop(1,forest?'#e5d5a2':wet?'#e1e7bf':'#ffd79a');rect(0,0,W,H,sky);
 const sx=view.mobile?W*.61-camera*.014:920-camera*.07,sy=view.mobile?view.top+view.height*.25:140;const glow=ctx.createRadialGradient(sx,sy,0,sx,sy,185);glow.addColorStop(0,'#fff6b7');glow.addColorStop(1,'#ffdd8a00');rect(sx-185,sy-185,370,370,glow);ellipse(sx,sy,55,55,wet?'#fff1b4':'#fbd67c');
 mountain(.12,306,65,wet?'#6a9aa3':'#8c7184');mountain(.25,395,45,wet?'#438d89':'#a58273');mountain(.4,460,32,wet?'#44756a':'#977a60');
 if(wet){rect(0,455,W,86,'#438a94');for(let i=0;i<82;i++){let x=(i*69-camera*.35)%(W+110);if(x<-70)x+=W+110;let y=464+rnd(i)*73;line(x,y,x+26+rnd(i+1)*25,y,'#aee4d080',2)}for(let i=0;i<18;i++){let x=i*255-camera*.52;if(x>-100&&x<W+100){tree(x,505,.55+rnd(i)*.5);for(let j=0;j<5;j++){let a=x+40+j*12;line(a,533,a-8,504-rnd(j)*17,'#638753',3);ellipse(a,509,8,4,'#e4a26d')}}}for(let i=0;i<8;i++){let x=i*210-camera*.25,y=285+Math.sin(t+i)*7;if(x>-50&&x<W+50){line(x,y,x+14,y-6,'#284955',2);line(x+14,y-6,x+26,y,'#284955',2)}}}
 else if(forest){rect(0,500,W,40,'#688350');for(let i=0;i<22;i++){const x=i*195-camera*.48;if(x<-130||x>W+130)continue;tree(x,523,.85+rnd(i)*.65);for(let j=0;j<4;j++){let a=x+35+j*14;line(a,540,a-3,515-rnd(j+i)*15,'#3b7453',3);ellipse(a,517-rnd(j+i)*15,6,5,s.done.habitat?'#f5c775':'#a5ab6a')}}for(let i=0;i<10;i++){const x=(i*137-camera*.25+Math.sin(t+i)*18)%W,y=330+rnd(i)*160;ellipse(x,y,2.5,2.5,'#f8eaa5')}}
 else{rect(0,500,W,40,'#bd9671');for(let i=0;i<14;i++){const x=i*320-camera*.48;if(x<-160||x>W+160)continue;rect(x-70,420,141,95,'#a27860');poly([[x-70,420],[x,354],[x+71,420]],'#d1a16f');rect(x-12,402,24,113,'#614e52');for(let j=0;j<4;j++)line(x-58+j*35,425,x-58+j*35,508,'#d9ac78',5);if(i%3===0){ctx.strokeStyle='#f2c98e';ctx.lineWidth=12;ctx.beginPath();ctx.arc(x+130,440,55,Math.PI,0);ctx.stroke();line(x+130,440,x+162,394,'#f5d69a',4)}}}
}
function lateBackground(){
 const palettes={4:['#202e4e','#705f89','#259798'],5:['#102a46','#256c87','#66aeb5'],6:['#26374f','#538da4','#d1b482']},pal=palettes[stage],sky=ctx.createLinearGradient(0,0,0,H);sky.addColorStop(0,pal[0]);sky.addColorStop(.65,pal[1]);sky.addColorStop(1,pal[2]);rect(0,0,W,H,sky);
 mountain(.08,320,54,pal[1]);mountain(.22,410,35,pal[0]+'88');mountain(.36,480,24,pal[2]+'88');
 for(let i=0;i<Math.ceil(LENGTH/170);i++){const x=i*210-camera*.43;if(x<-170||x>W+170)continue;
 if(stage===4){rect(x-70,390,140,150,'#786b78');rect(x-55,405,110,13,'#c7a577');for(let j=0;j<5;j++){rect(x-60+j*28,414,8,126,'#b99874');for(let k=0;k<5;k++)rect(x-52+j*28,432+k*19,15,6,k%2?'#af713d':'#d8b471')}poly([[x-80,390],[x,328],[x+80,390]],'#a79185');ellipse(x,380,10,10,'#f3cf7c')}
 else if(stage===5){rect(x-53,439,106,100,'#507d82');poly([[x-65,439],[x,390],[x+65,439]],'#719a94');rect(x-13,466,26,74,'#173c54');for(let j=0;j<4;j++)ellipse(x-55+j*33,530,14,18,'#668e7d');for(let j=0;j<3;j++)ellipse(x+20*j,340+((t*15+j*43)%100),3,3,'#b7e7ef88')}
 else{const h=85+rnd(i)*150;rect(x-53,540-h,106,h,'#6e8790');rect(x-56,535-h,112,6,'#d7c796');for(let j=0;j<6;j++)for(let k=0;k<3;k++)rect(x-42+k*27,548-h+j*20,17,10,'#c7eac4');poly([[x-65,540-h],[x-25,515-h],[x+65,515-h],[x+25,540-h]],'#36657e');if(i%2===0)tree(x+94,540,.65)}
 }
 if(stage===5){for(let i=0;i<12;i++){const x=(i*119+t*22-camera*.2)%(W+110);ellipse(x,190+Math.sin(t+i)*19,12,5,'#94d3de99');poly([[x-10,190+Math.sin(t+i)*19],[x-23,183+Math.sin(t+i)*19],[x-23,197+Math.sin(t+i)*19]],'#94d3de99')}}
}
function drawLateObjects(){
 for(const g of lateGates[stage]??[])drawBarrier(g.x+12-camera,s.done[g.task],g.task.toUpperCase()+' LOCK');
 const a=passages[stage];if(a){const x=a.start-camera,w=a.end-a.start;if(stage===4&&!s.done.tunnel){rect(x,GROUND-142,w,106,'#786b67');rect(x,GROUND-142,w,10,'#ceb38d');for(let z=x;z<x+w;z+=31)line(z,GROUND-137,z,GROUND-37,'#ab9986',2);label('NARROW DUCT · ANIMA',x+w/2,GROUND-155)}else if(stage===5){rect(x,GROUND-4,w,65,'#227a91');for(let i=0;i<17;i++)line(x+i*26,GROUND+14+Math.sin(t*4+i)*4,x+i*26+18,GROUND+14,'#9ad8df',3);if(s.done.reef){rect(x,GROUND-8,w,12,'#c3b18c');label('SURVEY WALKWAY OPEN',x+w/2,GROUND-30)}else label('REEF CHANNEL · JUMP + LAGHIMA',x+w/2,GROUND-30)}}
 const shrine=ch.npcs.at(-1).x-camera;rect(shrine-57,GROUND-13,114,13,'#b89b66');rect(shrine-30,GROUND-140,60,126,'#759298');ellipse(shrine,GROUND-120,31,31,s.completed?'#ffeb90':'#244e67');if(s.completed)for(let i=0;i<9;i++)ellipse(shrine+Math.sin(t+i)*72,GROUND-115+Math.cos(t+i)*62,4,4,'#fff5b4');
 for(const n of npcs){if(!s.done[n.id])continue;const x=n.x-camera;if(x<-80||x>W+80)continue;for(let i=0;i<3;i++)ellipse(x+Math.cos(t*2+i*2)*34,GROUND-54+Math.sin(t*2+i*2)*17,2,2,'#a5ffde')}
}
function drawChapterObjects(){
 let x;
 if(stage===1){
   x=1000-camera;rect(x,GROUND-12,370,60,'#397b8e');for(let i=0;i<12;i++){const q=x+i*30;line(q,GROUND+8+Math.sin(t*3+i)*4,q+19,GROUND+8,'#c4e9d9',3)}
   if(s.done.bridge){rect(x,GROUND-11,370,15,'#ccab75');for(let i=0;i<7;i++){rect(x+i*57,GROUND-50,7,48,'#8b6040');line(x+i*57,GROUND-47,x+(i+1)*57,GROUND-47,'#e4bf86',4)}}else{rect(x,GROUND-10,80,13,'#bba079');poly([[x+80,GROUND-10],[x+130,GROUND+17],[x+124,GROUND+26],[x+75,GROUND+2]],'#8e6646');rect(x+260,GROUND-10,110,13,'#bba079');label('BRIDGE BLOCKED',x+165,GROUND-45,'#fff0cb',15)}
   x=2850-camera;drawBarrier(x,s.done.water,'WATER GATE');
   x=3040-camera;if(s.completed){for(let i=0;i<18;i++)ellipse(x+40+i*10,GROUND-5+Math.sin(t*3+i)*5,8,3,'#c4f3dc')}
 }else if(stage===2){
   x=980-camera;rect(x-24,245,48,295,'#886f60');rect(x-34,220,68,24,'#d4b384');if(!s.done.lens){ellipse(x,201,35,31,'#5b8bba');ellipse(x-8,193,12,10,'#f7e8a9');label('PRAPTI REACH',x,177,'#ffecb8',13)}
   drawBarrier(1130-camera,s.done.lens,'LENS LOCK');drawBarrier(1590-camera,s.done.mount,'CRADLE LOCK');drawBarrier(3470-camera,s.done.battery,'ENERGY GATE');drawBarrier(2040-camera,s.done.anchor,'WIND LOCK');drawBarrier(2900-camera,s.done.light,'LIGHT GATE');
   x=3650-camera;rect(x-58,GROUND-18,116,18,'#86694b');rect(x-31,GROUND-146,62,130,'#b49a6a');poly([[x-62,GROUND-146],[x,GROUND-196],[x+62,GROUND-146]],'#d8b278');ellipse(x,GROUND-115,26,26,s.completed?'#fffac4':'#34455c');if(s.completed){const g=ctx.createRadialGradient(x,GROUND-115,0,x,GROUND-115,140);g.addColorStop(0,'#ffeeb0bb');g.addColorStop(1,'#ffcc7700');rect(x-140,GROUND-255,280,280,g)}
 }else if(stage===3){
  for(const [id,pos,gate] of [['spring',910,1060],['canopy',1800,1940],['meadow',2670,2800]]){x=pos-camera;rect(x-70,GROUND-14,140,20,s.done[id]?'#4eacb5':'#99764b');rect(x-31,GROUND-65,62,50,'#6f866e');ellipse(x,GROUND-50,19,19,s.done[id]?'#a9e8dc':'#6e5347');if(s.done[id])for(let i=0;i<7;i++)line(x-62+i*18,GROUND-8+Math.sin(t*4+i)*3,x-48+i*18,GROUND-8,'#c0eddb',2);drawBarrier(gate+20-camera,s.done[id],id.toUpperCase()+' LOCK')}
  drawBarrier(2500-camera,s.done.habitat,'HABITAT LOCK');x=3280-camera;tree(x,GROUND,1.5);ellipse(x,GROUND-104,24,24,s.completed?'#e0ffc1':'#8e9261');if(s.completed)for(let i=0;i<12;i++)ellipse(x+Math.cos(t+i)*90,GROUND-100+Math.sin(t+i)*65,4,4,'#efff9c')
 }
}
function drawBarrier(x,open,name){if(x<-100||x>W+100)return;rect(x-8,GROUND-126,14,126,'#c9aa72');rect(x+54,GROUND-126,14,126,'#c9aa72');rect(x-8,GROUND-135,76,13,'#f2cf8e');for(let i=0;i<5;i++)rect(x+6+i*10,GROUND-120,5,open?18:120,'#715c4b');label(open?'OPEN':name,x+29,GROUND-145,'#fff2c8',13)}
function drawNewNPC(n){let x=n.x-camera,y=GROUND;if(x<-150||x>W+150)return;
 if(['mentor','rescue','apprentice','dialogue','protect','fair'].includes(n.id)){line(x+10,y-48,x+33,y-63+(reduced()?0:6*Math.sin(t*3)), '#bf8858',8);ellipse(x,y-2,25,7,'#172d3d55');rect(x-21,y-58,42,57,n.id==='mentor'?'#d4a15c':'#c56d87');ellipse(x,y-79,20,21,'#bf8858');ellipse(x,y-90,20,11,'#493329');if(n.id==='mentor')line(x+25,y-72,x+25,y,'#75502c',5);else{ellipse(x+19,y-26,14,18,'#416c58');line(x+19,y-42,x+19,y-64,'#84c17b',3)}}
 else if(n.id==='bridge'){rect(x-27,y-32,54,32,'#98704a');line(x-15,y-40,x+16,y-65,'#f0bc66',8)}
 else if(n.id==='anchor'){rect(x-34,y-69,68,69,'#92775d');ellipse(x,y-57,27,27,'#52493f');line(x-25,y-57,x+25,y-57,'#e9b777',7);line(x,y-82,x,y-32,'#e9b777',7)}
 else if(['geometry','water','light','battery','habitat','mount','sound','signal','archive','record','float','stabilize','survey','layers','scrap','fastener','craft','support','load','grid'].includes(n.id)){rect(x-36,y-68,72,68,'#a18a69');rect(x-30,y-61,60,43,'#28495c');label(n.icon,x,y-35,'#c6f5dd',28)}
 else if(n.id==='restore'&&stage===1){rect(x-52,y-105,104,105,'#86714b');rect(x-35,y-85,70,85,s.completed?'#4b9c8d':'#384e50');ellipse(x,y-62,19,19,s.completed?'#b7f3be':'#ba9166')}
 if(view.mobile&&Math.abs(n.x-p.x)<110)y=Math.min(y,p.y-(p.big?133:58))
 const status=s.done[n.id];label(status?'✓':n.icon,x,y-122,status?'#bdf7c4':'#ffe6a1',25);label(n.label,x,y-103,'#fff0d6',13)
}
function drawPortal(){const x=ch.length-160-camera,y=GROUND-65;ctx.save();let g=ctx.createRadialGradient(x,y,4,x,y,70);g.addColorStop(0,'#e8b4ff44');g.addColorStop(.6,'#e8b4ff55');g.addColorStop(1,'#e8b4ff00');rect(x-75,y-85,150,170,g);ctx.strokeStyle='#e8c8ff';ctx.lineWidth=4;ctx.beginPath();ctx.ellipse(x,y,39+Math.sin(t*3)*3,63,0,0,Math.PI*2);ctx.stroke();label('✧',x,y+8,'#fff2cc',38);label(stage<chapters.length-1?'NEXT WORLD':'ADVENTURE COMPLETE',x,y-78,'#fff0d1',14);ctx.restore()}

function drawWaterWheel(x,y,angle,lifted){
 if(lifted){const g=ctx.createRadialGradient(x,y,0,x,y,89);g.addColorStop(0,'#eaf6ff30');g.addColorStop(.65,'#9adfff55');g.addColorStop(1,'#9adfff00');rect(x-90,y-90,180,180,g);for(let i=0;i<6;i++){const xx=x+Math.cos(t*4+i)*66,yy=y+Math.sin(t*3+i)*57;ellipse(xx,yy,3,3,'#e5fbff')}}
 ellipse(x,GROUND+2,57,7,'#25394a66');ellipse(x,y,60,60,'#573c32');ellipse(x,y,55,55,'#c09358');ellipse(x,y,43,43,'#435c5a');ctx.save();ctx.translate(x,y);ctx.rotate(angle);for(let i=0;i<8;i++){ctx.rotate(Math.PI/4);line(0,0,0,51,'#966540',8);rect(-13,-59,26,10,'#d0a569');line(-13,-59,13,-59,'#f3d08e',2)}ctx.restore();ellipse(x,y,15,15,'#e7ba6b');ellipse(x,y,6,6,'#524034')
}
function drawSpringDetails(){
 // Village's handmade pottery, festival ribbons, watering station, and downstream channels.
 for(const [worldX,scale] of [[70,1],[185,.8],[1390,1],[1465,.8],[2080,.85],[3000,1]]){
 const x=worldX-camera;if(x<-60||x>W+60)continue;ellipse(x,GROUND-6,20*scale,6*scale,'#26373955');ellipse(x,GROUND-22*scale,16*scale,23*scale,'#b6734d');ellipse(x,GROUND-44*scale,9*scale,4*scale,'#d49a68');line(x-12*scale,GROUND-25*scale,x+12*scale,GROUND-25*scale,'#e0ad71',3)
 }
 for(const start of [55,1380,2140,3050]){let x=start-camera;if(x<-300||x>W+100)continue;line(x,GROUND,x,GROUND-190,'#765c43',5);line(x+170,GROUND,x+170,GROUND-190,'#765c43',5);line(x,GROUND-184,x+170,GROUND-184,'#b49b72',2);for(let i=0;i<6;i++){let xx=x+9+i*27;poly([[xx,GROUND-184],[xx+20,GROUND-184],[xx+10+Math.sin(t*2+i)*3,GROUND-164]],['#eaa861','#ad6954','#e7d49b'][i%3])}}
 for(let i=0;i<8;i++){const x=110+i*220-camera*.22,y=248+Math.sin(t+i)*8;if(x>-30&&x<W+30){line(x,y,x+10,y-5,'#263f4b88',2);line(x+10,y-5,x+20,y,'#263f4b88',2)}}
 for(let i=0;i<20;i++){const x=2690+i*35-camera;if(x>-40&&x<W+40){if(s.completed){ellipse(x,GROUND+15,25,8,'#75c6c3');line(x-9,GROUND+15+Math.sin(t*2+i)*3,x+9,GROUND+15,'#c4f0df',2)}else{line(x-12,GROUND+17,x,GROUND+28,'#594838',2);line(x,GROUND+28,x+12,GROUND+17,'#594838',2)}}}
 const lx=1360-camera;if(lx>0&&lx<W){rect(lx-6,GROUND-41,12,39,'#7e7057');ellipse(lx,GROUND-49,15,10,s.done.child?'#75bd70':'#a69a54');if(s.done.child){ellipse(lx-10,GROUND-64,12,7,'#95ce78');ellipse(lx+11,GROUND-62,12,7,'#78b578')}}
 if(!s.done.transport&&s.done.lab){const dest=SPRING.wheel.mount-camera;if(dest>-100&&dest<W+100){ctx.strokeStyle='#cfedfa';ctx.lineWidth=2;ctx.setLineDash([7,6]);ctx.beginPath();ctx.ellipse(dest,GROUND-65,64,64,0,0,Math.PI*2);ctx.stroke();ctx.setLineDash([])}}
}
function draw(){
 const top=view.top-lift
 ctx.setTransform(canvas.width/W,0,0,canvas.height/view.height,0,-top*canvas.height/view.height)
 ctx.clearRect(0,top,W,view.height)
 if(view.mobile){
  rect(0,top,W,view.height,['#365a75','#285e79','#4e456f','#183e43','#202e4e','#102a46','#26374f'][stage])
 }
 if(stage===0)background();else if(stage>=4)lateBackground();else newBackground();if(!reduced())atmosphere(ctx,stage,camera,t,chakras[stage][3],s.completed);
if(view.mobile){
 const soil=ctx.createLinearGradient(0,540,0,top+view.height)
 soil.addColorStop(0,'#604834');soil.addColorStop(1,'#101a29')
 rect(0,540,W,Math.max(1,top+view.height-540),soil)
 }
 for(let i=view.mobile?Math.floor(camera/130):0;i<Math.ceil((view.mobile?camera+W:LENGTH)/130)+1;i++){let x=i*130-camera;if(x>-160&&x<W+160){rect(x,GROUND+11,127,67,i%2?'#76614e':'#685748');line(x+4,GROUND+21,x+124,GROUND+21,'#8e775d',1);line(x+55,GROUND+23,x+55,GROUND+66,'#594b40',2)}}rect(0,GROUND,W,12,'#b6aa77');rect(0,GROUND,W,4,'#d5c98e');for(let i=0;i<Math.ceil(LENGTH/80)+1;i++){const x=i*80-camera;if(x>-80&&x<W+80){line(x,GROUND,x+5,GROUND-8,'#617d50',3);line(x+14,GROUND,x+9,GROUND-5,'#879a5d',2)}}
if(view.mobile){
  // Continue the landscape below the path, past the visible edges of the level.
  for(let j=Math.floor(camera/79)-2;j<(camera+W)/79+2;j++){
   const x=j*79-camera
   if(x+camera<0||x+camera>=LENGTH)line(x,544,x+6,535,'#81a766',3)
   const depth=615+rnd(j)*48
   ellipse(x,depth,12+rnd(j)*19,3+rnd(j)*3,'#1c1b2480')
   for(let k=-1;k<=1;k++)line(x,depth,x+12*k,depth-6-rnd(j+k)*16,'#384633',4)
  }
 }
platforms.forEach(q=>stonePlatform(q.x-camera,q.y,q.w));
if(stage===0){drawSpringDetails();
 if(s.done.teamRepair&&s.completed)for(let n=0;n<15;n++)ellipse(2940-camera+(n*19+(reduced()?0:t*100))%274,GROUND+9+Math.sin(n)*4,12,4,'#73ebff')
 const bx=990-camera;if(bx<W&&bx+255>0){rect(bx,GROUND-150,255,114,'#7e7865');rect(bx,GROUND-150,255,9,'#c9b789');for(let y=GROUND-135;y<GROUND-40;y+=25){line(bx,y,bx+255,y,'#b0a48a',2);for(let x=bx+(y%2)*20;x<bx+255;x+=45)line(x,y,x,y+25,'#5c584f',1)}rect(bx,GROUND-36,255,36,'#283a3c70');label('NARROW AQUEDUCT',bx+127,GROUND-160,'#fff0c3',14)}
const gateX=2570-camera;if(gateX> -100&&gateX<W+100){rect(gateX-8,GROUND-130,15,130,'#8e7650');rect(gateX+48,GROUND-130,15,130,'#8e7650');rect(gateX-10,GROUND-138,75,12,'#c6a56b');if(!s.done.lab)for(let i=0;i<5;i++)rect(gateX+i*10,GROUND-120,5,120,'#655442');else rect(gateX,GROUND-120,50,18,'#8e7650');label(s.done.lab?'GATE OPEN':'GATE LOCKED',gateX+25,GROUND-151,'#fff1cd',13)}
}else if(stage>=4)drawLateObjects();else drawChapterObjects();
gems.forEach((g,i)=>{if(s.shards.includes(i))return;const x=g.x-camera,y=g.y+Math.sin(t*2+i)*6;if(x>0&&x<W){let gr=ctx.createRadialGradient(x,y,0,x,y,28);gr.addColorStop(0,'#ffeea5aa');gr.addColorStop(1,'#ffd46b00');rect(x-30,y-30,60,60,gr);poly([[x,y-16],[x+10,y],[x,y+16],[x-10,y]],'#ffe8a0');poly([[x,y-16],[x+10,y],[x,y+5]],'#fffbd7');line(x,y+5,x,y+16,'#fff5d5',2)}});
npcs.forEach(stage===0?drawNPC:drawNewNPC);drawStation();if(stage===0&&!s.done.transport){const wx=s.wheelX-camera;if(wx>-100&&wx<W+100){drawWaterWheel(wx,GROUND-55-(wheelMoving?15:0),(s.wheelX-SPRING.wheel.start)/55,wheelMoving);label(s.done.lab?'WATER WHEEL':'WHEEL LOCKED',wx,GROUND-132,'#ffe9ac',14)}}if(s.completed)drawPortal();
const px=p.x-camera,py=p.y;ellipse(px,py+3,p.small?14:30,6,'#14233366');const moving=keys.has('ArrowLeft')||keys.has('ArrowRight')||keys.has('a')||keys.has('d');const pose=visual.pose;const sprite=sprites[pose]||sprites.idle;let h=p.small?34:p.big?210:p.anchor?135:(pose==='fly'?94:pose==='meditate'?90:125),w=sprite?h*sprite.width/sprite.height:60;if(p.small||p.glide||p.big||p.anchor){let g=ctx.createRadialGradient(px,py-h/2,0,px,py-h/2,h);g.addColorStop(0,'#fcd45c55');g.addColorStop(1,'#fcd45c00');rect(px-h,py-1.5*h,2*h,2*h,g)}ctx.save();if(visual.cast){ctx.strokeStyle=chakras[stage][3];ctx.lineWidth=3;ctx.globalAlpha=visual.cast*2;ctx.beginPath();ctx.arc(px,py-h*.48,16+(.48-visual.cast)*155,0,Math.PI*2);ctx.stroke();ctx.globalAlpha=1}
ctx.translate(px,py);if(!reduced()&&moving&&!p.small&&p.ground&&pose==='run'){
 const wave=Math.sin(t*14)*5
 poly([[-12*p.face,-h*.82],[-42*p.face,-h*.74+wave],[-72*p.face,-h*.5-wave],[-52*p.face,-h*.5-wave],[-18*p.face,-h*.64]],'#e99429')
 line(-42*p.face,-h*.74+wave,-72*p.face,-h*.5-wave,'#ffdc80',2)
}
ctx.scale(p.face,visual.squash*(moving&&p.ground&&!reduced()?1+.022*Math.sin(t*15):1));if(sprite){ctx.shadowColor="#09182c90";ctx.shadowBlur=5;ctx.shadowOffsetY=2;ctx.drawImage(sprite,-w/2,-h,w,h);}else{rect(-17,-h,34,h,'#1455a0');ellipse(0,-h,14,14,'#f1b77d');label('ॐ',0,-h/2,'#ffd363',23)}ctx.restore();if(p.focus){for(let i=0;i<3;i++){ctx.strokeStyle='rgba(255,216,130,'+(.32-i*.07)+')';ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(px,py-45,50+i*18,60+i*14,0,0,Math.PI*2);ctx.stroke()}}
if(stage===2&&s.done.lens&&!s.done.mount){const lx=(s.lensX||LENS.start)-camera,ly=GROUND-(p.glide?48:25);ellipse(lx,ly,24,24,'#a8e8ff');ellipse(lx-6,ly-8,9,9,'#fff8d3');label('LENS · LAGHIMA',lx,ly-38,'#fff3c4',12)}if(stage>=3&&p.pulse>performance.now()){ctx.strokeStyle='#8cebdc';ctx.lineWidth=5;ctx.beginPath();ctx.ellipse(px,py-55,65+Math.sin(t*8)*14,72,0,0,Math.PI*2);ctx.stroke()}if(stage===2&&p.beam>performance.now()){line(px,py-70,980-camera,230,'#ffe6a2',5);ellipse(980-camera,230,12,12,'#fff6ce')}if(s.completed)label('WORLD RESTORED',ch.npcs.at(-1).x-camera,310,'#ffecb8',18);
}
let last=performance.now()
document.addEventListener?.('visibilitychange',()=>{last=performance.now()})
function loop(now){
 const elapsed=Math.max(0,now-last),dt=Math.min(2,elapsed/16.667)
 last=now
 const playing=film,activeTrial=trial
 input.poll()
 if(activeTrial&&trial===activeTrial)trial.tick(dt/60)
 if(playing&&film===playing)film.tick(elapsed)
 if(!modal)t+=dt/60
 update(dt)
 if(!modal||redraw){
  visual=motion.frame(p,keys.has('ArrowLeft')||keys.has('ArrowRight'),modal?0:dt/60,reduced())
  draw();effects();redraw=false
 }
 requestAnimationFrame(loop)
}
updateHUD();camera=targetCamera();intro();requestAnimationFrame(loop);

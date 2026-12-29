import {unlocked,earned,totalKindness} from './save.js'
import {chakras,powers,treasures} from './content.js'
import {chapters} from './chapters.js'
import {stations} from './field.js'
import {tr,prefs,applyReading} from './languages.js'

export function mastery(c){
 const count=fn=>c.chapters.filter(fn).length
 const labs=count(s=>s.done.field),shards=c.chapters.reduce((n,s)=>n+s.shards.length,0)
 const deeds=c.chapters.reduce((n,s,i)=>n+chapters[i].quests.filter(([k])=>s.done[k]).length,0)
 const badges=[
  ['Helping hand','Earn three kindness points',totalKindness(c)>=3,'jade'],
  ['Pathfinder','Collect ten different shards',shards>=10,'violet'],
  ['Investigator','Solve a field experiment',labs>0],
  ['Navigator','Complete a raft crossing',count(s=>s.done.raft)>0],
  ['Seven skies','Restore all seven worlds',count(s=>s.completed)===7],
  ['Master observer','Complete all seven Guardian labs',count(s=>s.done.fieldGuardian)===7],
  ['Monsoon keeper','Restore the river in Sky River',!!c.river?.won,'monsoon'],
  ['Lifeline','Rescue all four sky passengers in one run',!!c.river?.emblem]
 ]
 return {labs,shards,deeds,badges}
}
export const colors={gold:'#e99429',jade:'#5ef6be',violet:'#ce93ff',monsoon:'#70e9ff'}
export function hall({campaign:c,show,close,save,sound,stories}){
 const {labs,shards,deeds,badges}=mastery(c)
 const rows=(list)=>list.map(([name,desc,on])=>'<div class="medal '+(on?'won':'')+'"><b>'+(on?'✦ ':'◇ ')+name+'</b><small>'+(on?tr('Earned'):tr('Locked'))+' · '+desc+'</small></div>').join('')
 const owned=earned(c),skills=unlocked(c)
 function open(){
  const seals=c.chapters.map((s,i)=>'<span style="color:'+chakras[i][3]+'">'+(s.completed?'✦':'◇')+' '+chakras[i][0]+'</span>').join(' ')
  show(tr('Rewards'),'GUARDIAN HALL · '+badges.filter(b=>b[2]).length+' / '+badges.length,
   '<div class="sealRow">'+seals+'</div><p>'+deeds+' '+tr('Quests')+' · '+shards+' shards · '+labs+'/7 field discoveries</p><h3>Mastery badges</h3><div class="medals">'+rows(badges)+'</div>',
   [[tr('Back'),close],['Collection',collection],[tr('Choose a cape'),wardrobe],['Replay medals',()=>{
    sound.cue('reward')
    show('Your journey','MASTERY','<div class="medals reveal">'+(rows(badges.filter(b=>b[2]))||'Earn a badge to light up this hall.')+'</div>',[[tr('Back'),open],['Story theatre',stories]])
   }]])
 }
 function wardrobe(){
  show(tr('Choose a cape'),'RUNNING TRAIL','<p>Earn jade through kindness, violet through exploration and monsoon by restoring Sky River. Run on solid ground to see your trail.</p><div class="capeSwatch" style="--cape:'+colors[c.cape||'gold']+'"></div>',
  [[tr('Back'),open],...['gold',...badges.filter(b=>b[2]&&b[3]).map(b=>b[3])].map(k=>[((c.cape||'gold')===k?'✓ ':'')+k,()=>{c.cape=k;save();wardrobe()}])])
 }
 function collection(){
  const items=powers.map(([name,verb,desc],i)=>[name,desc,skills.includes(i)])
  for(const [i,name] of treasures.entries()){
   const ch=chapters.find(x=>x.reward===name||x.bonusReward===name)
   items.push([name,'Nidhi · '+(ch?.title||'Complete the campaign'),owned.includes(name)])
  }
  const notes=stations.map((a,i)=>[a[1],c.chapters[i].done.field?a[4]:'Find the field station in '+chapters[i].title,c.chapters[i].done.field])
  show('Collection',skills.length+'/8 SIDDHIS · '+owned.length+'/9 NIDHIS','<h3>'+tr('Field notes')+'</h3>'+rows(notes)+'<h3>Fictional powers & traditional treasures</h3>'+rows(items),[[tr('Back'),open]])
 }
 open()
}
export function reading(show,close,refresh){
 const change=patch=>{
  Object.assign(prefs,patch);applyReading();refresh()
  try{localStorage.setItem('dhruv-reading',JSON.stringify(prefs))}catch{}
  reading(show,close,refresh)
 }
 show(tr('Reading & pace'),tr('Language'),'<p>Menu translations are in review. Stories and experiments remain in English. Slow mode runs movement and timed challenges at 70% speed.</p>',
 [[tr('Back'),close],...[['en','English'],['hi','हिन्दी'],['te','తెలుగు']].map(([lang,label])=>[(lang===prefs.lang?'✓ ':'')+label,()=>change({lang})]),
 [(prefs.large?'✓ ':'')+tr('Large text'),()=>change({large:!prefs.large})],[(prefs.slow?'✓ ':'')+tr('Slow mode'),()=>change({slow:!prefs.slow})]])
}

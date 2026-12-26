import {art} from "./assets.js"
// Optional local mix. No audio is created until the player opts in.
export function mixer($,show,close){
 let music,context
 const levels={music:30,effects:55}
 try{Object.assign(levels,JSON.parse(localStorage.getItem('dhruv-mix')||'{}'))}catch{}
 function apply(){
  if(music)music.volume=levels.music/100
  try{localStorage.setItem('dhruv-mix',JSON.stringify(levels))}catch{}
 }
 function cue(type){
  if(!context||context.state!=='running'||!levels.effects)return
  const t=context.currentTime,o=context.createOscillator(),g=context.createGain()
  const [a,b,d]={power:[160,680,.32],shard:[760,1500,.16],talk:[380,490,.08],reward:[330,1320,.55],task:[520,810,.22],travel:[190,740,.6]}[type]
  o.frequency.setValueAtTime(a,t);o.frequency.exponentialRampToValueAtTime(b,t+d)
  g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(.1*levels.effects/100,t+.015);g.gain.exponentialRampToValueAtTime(.0001,t+d)
  o.connect(g).connect(context.destination);o.start(t);o.stop(t+d)
 }
 function mute(){music?.pause();context?.suspend?.()}
 function menu(){
  show('Sound','ORIGINAL SCORE · DAWN',Object.keys(levels).map(k=>'<p><label>'+k+' <input type="range" min="0" max="100" id="'+k+'" value="'+levels[k]+'"></label></p>').join('')+'<p role="status" id="audioStatus">Sound starts off each visit.</p>',[['Enable sound',()=>{
   try{
    music??=new Audio(art('dawn.mp3'));music.loop=true;apply()
    music.play().catch(()=>{if($('audioStatus'))$('audioStatus').textContent='Music unavailable. You can still play.'})
    context??=new AudioContext();context.resume();$('audioStatus').textContent='Sound enabled'
   }catch{$('audioStatus').textContent='Audio support limited on this device.'}
  }],['Mute',()=>{mute();$('audioStatus').textContent='Muted'}],['Done',close]])
  for(const k of Object.keys(levels))$(k).oninput=()=>{levels[k]=+$(k).value;apply();if(k==='effects')cue('shard')}
 }
 document.addEventListener?.('visibilitychange',()=>{if(document.hidden)mute()})
 return {menu,cue}
}

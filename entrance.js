import {skyUnlocked} from './sky-access.js'
// Keep the campaign and the special run in separate document lifetimes.
const mode=new URL(location.href).searchParams.get('storm')
if(mode==='preview'||mode==='play'){
 document.body.style.visibility="hidden"
 const {load}=await import('./save.js')
 let eligible=false
 try{eligible=skyUnlocked(load(localStorage))}catch{}
 if(mode==='preview'||eligible){
  const {start}=await import('./storm.js')
  start(mode==='preview')
 }else location.replace(location.pathname)
}else await import('./game.js?v=082')

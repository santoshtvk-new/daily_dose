import {skyUnlocked} from './sky-access.js?v=083'
import {load} from './save.js'

// Production has only one route into Sky River. Never trust a URL as proof of progress.
const url=new URL(location.href)
const requested=url.searchParams.get('storm')
let eligible=false
if(requested==='play'){
 try{eligible=skyUnlocked(load(localStorage))}catch{}
}
if(eligible){
 const {start}=await import('./storm.js?v=083')
 start(false)
}else{
 if(requested!==null){
  url.searchParams.delete('storm')
  history.replaceState(null,'',url)
 }
 await import('./game.js?v=083')
}

import {skyUnlocked} from './sky-access.js?v=100rc'
import {vault} from './vault.js'

// Production has only one route into Sky River. Never trust a URL as proof of progress.
const url=new URL(location.href)
const requested=url.searchParams.get('storm')
let eligible=false
if(requested==='play'){
 try{eligible=skyUnlocked(vault().read())}catch{}
}
if(eligible){
 const {start}=await import('./storm.js?v=100rc')
 start(false)
}else{
 if(requested!==null){
  url.searchParams.delete('storm')
  history.replaceState(null,'',url)
 }
 await import('./game.js?v=100rc')
}

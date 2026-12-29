// Slot 1 keeps the original key. A single replacement commits campaign and Sky River together.
import {KEY,LEGACY,freshCampaign,normalize} from './save.js'
import {chapters} from './chapters.js'
const active='dhruv-active-slot',oldRiver='dhruv-sky-river-v1'
const slotKey=n=>n===1?KEY:KEY+'-'+n
export function browserStore(){try{return globalThis.localStorage}catch{return null}}
const validSlot=n=>Number.isInteger(n)&&n>=1&&n<=3
const record=x=>x&&typeof x==='object'&&!Array.isArray(x)
export function parseBackup(text){
 if(typeof text!=='string'||text.length>1000000)throw Error('Choose a backup under 1 MB.')
 const raw=JSON.parse(text)
 const fail=()=>{throw Error('Invalid or incomplete Guardian backup.')}
 if(!record(raw)||![1,2].includes(raw.version))fail()
 const rows=raw.version===1?[raw]:raw.chapters
 if(!Array.isArray(rows)||raw.version===2&&![2,3,4,7].includes(rows.length))fail()
 if(raw.version===2&&(!Number.isInteger(raw.current)||!rows[raw.current]))fail()
 const safe=rows.map((s,i)=>{
  if(!record(s)||!record(s.done)||!Array.isArray(s.shards))fail()
  const row={done:{},shards:[]}
  for(const [k,v] of Object.entries(s.done)){
   if(!/^[a-z][a-z0-9_]{0,48}$/i.test(k)||['constructor','prototype'].includes(k)||typeof v!=='boolean')fail()
   row.done[k]=v
  }
  if(s.shards.some(n=>!Number.isInteger(n)||n<0||n>=chapters[i].gems.length))fail()
  row.shards=[...new Set(s.shards)]
  for(const k of ['x','energy','selected','checkpoint','wheelX','lensX','springVersion','kindness']){
   if(s[k]===undefined)continue
   if(!Number.isFinite(s[k])||Math.abs(s[k])>1000000)fail()
   row[k]=s[k]
  }
  if(row.selected!==undefined&&(!Number.isInteger(row.selected)||row.selected<0||row.selected>7))fail()
  if(s.completed!==undefined&&typeof s.completed!=='boolean')fail()
  row.completed=!!s.completed
  return row
 })
 const c=normalize({version:2,current:raw.current??0,guardian:raw.guardian,chapters:safe})
 if(raw.river!==undefined){
  const a=raw.river
  if(!record(a)||a.v!==1||!Number.isInteger(a.stage)||a.stage<0||a.stage>7)fail()
  c.river={v:1,stage:a.stage,storm:a.storm===true,won:a.won===true,rescues:mask(a.rescues),emblem:a.emblem===true}
 }
 const allowed={jade:c.chapters.reduce((a,x)=>a+x.kindness,0)>=3,violet:c.chapters.reduce((a,x)=>a+x.shards.length,0)>=10,monsoon:c.river?.won}
 c.cape=typeof raw.cape==='string'&&Object.hasOwn(allowed,raw.cape)&&allowed[raw.cape]?raw.cape:'gold'
 c.savedAt=Number.isSafeInteger(raw.savedAt)&&raw.savedAt>0&&raw.savedAt<9e15?raw.savedAt:0
 return c
}
const mask=n=>Number.isInteger(n)&&n>=0&&n<=15?n:0
let database
function archive(){
 return database??=new Promise((resolve,reject)=>{
  const req=indexedDB.open('dhruv-local-snapshots',1)
  req.onupgradeneeded=()=>req.result.createObjectStore('slots')
  req.onsuccess=()=>resolve(req.result)
  req.onerror=req.onblocked=()=>reject(Error('Archive unavailable'))
 })
}
async function mirror(key,text){
 const db=await archive()
 return new Promise((resolve,reject)=>{
  const tx=db.transaction('slots',text?'readwrite':'readonly'),s=tx.objectStore('slots')
  const req=text?s.put(text,key):s.get(key)
  tx.oncomplete=()=>resolve(req.result)
  tx.onabort=tx.onerror=()=>reject(Error('Archive unavailable'))
 })
}
export function vault(store=browserStore()){
 let observed,retired=false,id=1,last='',timer,recovered=false,unreadable=false
 try{const n=Number(store.getItem(active));if(validSlot(n))id=n}catch{}
 const key=slotKey(id)
 function read(n=id){
  const k=slotKey(n)
  let damaged=false
  for(const source of [k,k+'.previous',...(n===1?[LEGACY]:[])]){
   try{
    const text=store?.getItem(source)
    if(source===key&&observed===undefined)observed=text
    if(!text)continue
    const c=parseBackup(text)
    if(n===id&&damaged)recovered=true
    if(n===1&&!c.river){
     try{const a=JSON.parse(store.getItem(oldRiver));if(a)c.river=parseBackup(JSON.stringify({...c,river:a})).river}catch{}
    }
    return c
   }catch{damaged=true}
  }
  if(n===id&&damaged)unreadable=true
  return freshCampaign()
 }
 function write(c,replace=false){
  if(retired)throw Error("Slot closed")
  if(!store||unreadable&&!replace)throw Error('Storage unavailable. Export a backup.')
  const old=store.getItem(key)
  if(!replace&&observed!==undefined&&old!==observed)throw Error('Slot changed in another tab')
  const plain=JSON.stringify({...c,savedAt:0})
  if(!replace&&plain===last)return
  const text=JSON.stringify({...c,savedAt:Date.now()})
  if(old&&!replace){
   try{parseBackup(old);store.setItem(key+'.previous',old)}catch{}
  }
  store.setItem(key,text)
  observed=text
  if(replace){
   retired=true
   try{store.removeItem(key+'.previous');if(id===1){store.removeItem(LEGACY);store.removeItem(oldRiver)}}catch{}
  }
  unreadable=false;last=plain
  if(globalThis.indexedDB){
   clearTimeout(timer)
   const flush=()=>mirror(key,text).catch(()=>{})
   if(replace)flush();else timer=setTimeout(()=>{try{if(store.getItem(key)===text)flush()}catch{}},600)
  }
 }
 return {id,read,write,get recovered(){return recovered},get unreadable(){return unreadable},
  async archived(){return parseBackup(await mirror(key))},
  select(n){if(!validSlot(n))throw Error('Invalid slot');store.setItem(active,String(n));retired=true;clearTimeout(timer)}
 }
}

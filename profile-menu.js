import {offlineStatus} from './offline.js'
import {freshCampaign,earned} from './save.js'
import {parseBackup} from './vault.js'
import {tr} from './languages.js'
export function profiles({v,show,close,save,$,get,stats}){
 const date=c=>c.savedAt?new Date(c.savedAt).toLocaleString():'—'
 const describe=c=>c.chapters.filter(x=>x.completed).length+'/7 worlds · '+earned(c).length+' treasures · '+date(c)
 function error(msg){show('Save unavailable','DEVICE STORAGE','<p>'+msg+'</p>',[['Back',open],['Save backup',backup]])}
 function replace(c){
  try{v.write(c,true)}catch{return error('No changes applied. Free device storage and try again.')}
  location.reload()
 }
 function confirm(c){
  show('Replace slot '+v.id+'?','CONFIRM RESTORE','<p>'+describe(c)+'</p><p>This replaces the current slot including Sky River. Other slots stay unchanged.</p>',[['Cancel',open],['Restore',()=>replace(c)]])
 }
 async function recover(){
  try{const c=await v.archived();if($('snapshotInfo'))confirm(c)}
  catch{if($('snapshotInfo'))$('snapshotInfo').textContent='No readable archive on this device.'}
 }
 async function offline(){
  const status=$('snapshotInfo')
  status.textContent='Preparing offline files…'
  try{status.textContent=await offlineStatus()}catch{status.textContent='Could not cache the game. Stay online and retry.'}
 }
 function open(){
  const slots=[1,2,3]
  show(tr('Profiles'),'LOCAL · '+tr('Slot')+' '+v.id,slots.map(i=>'<p><b>'+(i===v.id?'✦ ':'')+tr('Slot')+' '+i+'</b> · '+describe(v.read(i))+'</p>').join('')+'<p id="snapshotInfo" role="status">'+(v.unreadable?'Damaged slot. Restore a backup or reset to enable saving.':v.recovered?'Recovered the previous readable snapshot.':'Back up before clearing browser data. Settings are shared across slots.')+'</p><small>'+stats()+'</small>',
  [[tr('Back'),close],...slots.filter(i=>i!==v.id).map(i=>[tr('Switch')+' → '+i,()=>{
   if(!v.unreadable&&!save())return error('Export a backup before switching slots.')
   try{v.select(i);location.reload()}catch{error('Profile switching needs local browser storage.')}
  }]),['Save backup',backup],['Restore backup',restore],[tr('Recovery'),recover],['Enable offline',offline],['Reset slot',()=>show('Reset slot '+v.id+'?','LOCAL RESET','<p>Remove this campaign, rewards and Sky River checkpoints. Export a backup first.</p>',[['Cancel',open],['Reset',()=>replace(freshCampaign())]])]])
 }
 function backup(){
  save()
  const a=document.createElement('a')
  a.href=URL.createObjectURL(new Blob([JSON.stringify(get(),null,2)],{type:'application/json'}))
  a.download='dhruv-slot-'+v.id+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)
 }
 function restore(){
  show('Restore a save backup','LOCAL STORAGE','<input id="backupFile" type="file" accept=".json,application/json"><p id="backupMessage" role="alert">Choose a Dhruv JSON file up to 1 MB.</p>',[['Cancel',open],['Load backup',async()=>{
   const field=$('backupFile'),file=field.files[0]
   try{
    if(!file||file.size>1000000)throw Error()
    const data=parseBackup(await file.text())
    if(field===$('backupFile'))confirm(data)
   }catch{if($('backupMessage'))$('backupMessage').textContent='Invalid or incomplete backup. No changes made.'}
  }]])
 }
 return {open,backup,restore}
}

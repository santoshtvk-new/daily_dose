// Only enable from a dedicated static game path. A Flask template may live outside its scope.
export async function offlineStatus(){
 const scope=new URL('./',import.meta.url)
 if(!navigator.serviceWorker||!window.isSecureContext)return 'Offline play requires a supported browser and HTTPS.'
 if(![scope.pathname,scope.pathname+'index.html'].includes(location.pathname))return 'For offline play, open the exported static game directory on HTTPS.'
 const prior=await navigator.serviceWorker.getRegistration(scope.href)
 if(prior&&prior.scope!==scope.href)return 'Another app manages offline storage at this address.'
 const worker=new URL('guardian-worker.js',scope).href
 if(prior?.active&&prior.active.scriptURL!==worker)return 'Another app manages offline storage at this address.'
 const reg=await navigator.serviceWorker.register(worker,{scope:scope.href,updateViaCache:'none'})
 const installing=reg.installing
 if(installing)await new Promise((resolve,reject)=>{
  const check=()=>{
   if(['installed','activating','activated'].includes(installing.state))resolve()
   if(installing.state==='redundant')reject(Error('Cache unavailable'))
  }
  installing.onstatechange=check;check()
 })
 if(reg.active&&reg.waiting)return 'Update downloaded. Close all game tabs and reopen to update.'
 return 'Game files cached. Reopen this address to play offline. Browser cleanup may remove them.'
}

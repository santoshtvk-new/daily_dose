export function skyUnlocked(campaign){
 return campaign.chapters.length===7&&campaign.chapters.every(c=>c.completed===true)
}

// Render without loading the adventure engine or touching either save.
export function skyCard(campaign,enter){
 const n=campaign.chapters.filter(c=>c.completed===true).length
 const b=document.createElement('button')
 b.className='skyCard'
 b.disabled=!skyUnlocked(campaign)
 b.innerHTML=`<svg viewBox="0 0 120 100" aria-hidden="true">
  <circle cx="60" cy="46" r="40" fill="#182b51" stroke="#bc885c"/>
  <circle cx="60" cy="46" r="34" fill="none" stroke="#ffd792" stroke-dasharray="2 5" stroke-width="5"/>
  <path fill="#e79750" d="M60 40 2 18l15 17 24 12-29-7 19 15 29 10 29-10 19-15-29 7 24-12 15-17Z"/>
  <path fill="#ffdd94" d="M60 11 69 30 86 24 80 57 60 78 40 57 34 24 51 30Z"/>
  <path fill="#502b40" d="M38 34 60 46 82 34 76 55 60 67 44 55Z"/>
  <path fill="#78fff1" d="M45 43 56 51 47 50ZM75 43 64 51 73 50ZM60 24l5 9-5 8-5-8Z"/>
  <path stroke="#6fe5e5" stroke-width="3" fill="none" d="M7 84q20-10 53 0t53 0M20 91q16-8 40 0t40 0"/>
 </svg><span><small>Advanced Adventures</small>
 <strong>Sky River</strong><span>Hard · Monsoon cape reward</span>
 <span class="skySteps" aria-hidden="true">${campaign.chapters.map(c=>c.completed?'<i class="lit"></i>':'<i></i>').join('')}</span>
 <b>${b.disabled?'Locked · '+n+'/7 chapters restored':'7/7 restored · Enter Sky River →'}</b></span>`
 b.onclick=()=>{if(skyUnlocked(campaign))enter()}
 return b
}

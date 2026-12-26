export function skyUnlocked(campaign){
 return campaign.chapters.length===7&&campaign.chapters.every(c=>c.completed===true)
}

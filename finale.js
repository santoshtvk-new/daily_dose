// Late-campaign data. Reusable zones, field interactions, lab and satchel metadata.
const npc=(id,x,label,icon)=>({id,x,label,icon});
const platforms=(xs)=>xs.flatMap(x=>[{x,y:440,w:150},{x:x+180,y:365,w:150},{x:x+360,y:440,w:150}]);
const gems=(xs)=>xs.map((x,i)=>({x,y:i===1||i===4?330:480}));
export const finaleChapters=[
{id:4,title:'The Echoing Library',region:'Temple Town',goal:'Restore the library of voices',summary:'Decode sound waves, recover lost records and unite the caretakers through listening.',story:'A message from Tara leads Dhruv to a library where two communities disagree about a damaged sound archive. Acharya Shruti asks him to listen before acting. The library’s doors respond to vibration, but its stories need human understanding.',reward:'Kachchhapa',virtue:'Truthful communication',ending:'The library opens to both communities. A restored map points to a submerged, legend-inspired city. Dhruv carries curiosity rather than certainty into the next journey.',mentor:'mentor',unlock:[6],length:4350,
quests:[['mentor','Meet Acharya Shruti'],['dialogue','Mediate the dispute using Vashitva'],['tunnel','Cross the manuscript duct using Anima'],['record','Reach the fallen manuscript with Prapti'],['sound','Tune the resonant chamber'],['signal','Decode the visual pulse message'],['archive','Verify the archive claim'],['restore','Reopen the library']],
platforms:platforms([330,1710,2920]),gems:gems([400,565,1410,1900,3155,3550,3970]),
npcs:[npc('mentor',250,'ACHARYA SHRUTI','ॐ'),npc('dialogue',750,'TWO CARETAKERS','♥'),npc('tunnel',1040,'MANUSCRIPT DUCT','▥'),npc('record',1770,'LOST RECORD','▤'),npc('sound',2220,'RESONANCE LAB','♫'),npc('signal',2840,'SIGNAL STATION','◈'),npc('archive',3480,'ARCHIVE DESK','▤'),npc('restore',4000,'LIBRARY SEAL','✦')],
areas:[[950,'TOWN OF VOICES'],[1550,'MANUSCRIPT DUCT'],[2100,'PALM-LEAF ARCHIVE'],[2650,'RESONANCE CHAMBER'],[3250,'SIGNAL GALLERY'],[3800,'EVIDENCE DESK'],[4350,'LIBRARY OF VOICES']]},
{id:5,title:'The City Beneath',region:'Legend-inspired Dwarka',goal:'Recover knowledge without disturbing the past',summary:'Navigate a simulated underwater survey, stabilize equipment and compare archaeological evidence.',story:'The library map leads to a fictional coastal research station inspired by stories of Dwarka. Marine researcher Acharya Neer asks Dhruv to survey submerged ruins, protect artifacts and distinguish stories from testable evidence. No real historical identification is assumed.',reward:'Mukunda',bonusReward:'Nanda',virtue:'Discernment',ending:'The survey preserves the site and records observations honestly. The community celebrates both storytelling and scientific inquiry. The recovered knowledge will guide a future resilient city.',mentor:'mentor',unlock:[],length:4610,
quests:[['mentor','Meet Acharya Neer'],['float','Calibrate the survey float'],['reef','Glide across the reef channel with Laghima'],['stabilize','Anchor the survey frame with Garima'],['survey','Retrieve a remote scan with Prapti'],['layers','Compare layers and evidence'],['protect','Protect the archaeological site'],['restore','Complete the coastal survey']],
platforms:platforms([330,1860,3210]),gems:gems([400,565,1280,2000,3445,3890,4250]).map((g,i)=>i===2?{...g,y:330}:g),
npcs:[npc('mentor',250,'ACHARYA NEER','ॐ'),npc('float',840,'FLOAT WORKSHOP','≈'),npc('reef',1090,'REEF CROSSING','≈'),npc('stabilize',1900,'SURVEY FRAME','⚖'),npc('survey',2440,'SCAN BEACON','◉'),npc('layers',2990,'EVIDENCE LAB','▤'),npc('protect',3680,'RESEARCHER LEELA','♥'),npc('restore',4260,'COASTAL ARCHIVE','✦')],
areas:[[1000,'COASTAL STATION'],[1680,'REEF CHANNEL'],[2330,'SURVEY FRAME'],[2850,'SCAN CORRIDOR'],[3500,'STRATIGRAPHY LAB'],[4080,'PROTECTED RUINS'],[4610,'COASTAL ARCHIVE']]},
{id:6,title:'The Bridge of Ages',region:'Future India',goal:'Build a resilient city for everyone',summary:'Combine earlier skills, create a tool from reclaimed materials and balance a three-round city simulation.',story:'All six restored worlds send Dhruv to a future city facing a storm. Its water supply, bridge and electricity are interconnected. Acharya Maitri asks him to combine ancient-inspired values with practical engineering. The final power can make a helpful tool, but cannot create resources from nothing.',reward:'Nila',bonusReward:'Kharva',virtue:'Shared responsibility',ending:'The bridge and microgrid work, the city shares its resources, and every guardian seal shines. Dhruv returns to the seven worlds, knowing that wisdom grows through practice, evidence and kindness.',mentor:'mentor',unlock:[7],length:5000,
quests:[['mentor','Meet Acharya Maitri'],['scrap','Recover a reclaimed beam with Prapti'],['fastener','Inspect the tiny mechanism with Anima'],['craft','Manifest the repair tool from recovered materials'],['geometry','Measure two right-angle supports'],['support','Support the damaged span using Mahima'],['load','Balance bridge loads'],['grid','Operate the three-round microgrid'],['fair','Choose an inclusive emergency plan'],['restore','Activate the city guardian network']],
platforms:platforms([330,1900,3570]),gems:gems([400,565,1390,2070,3805,4240,4670]),
npcs:[npc('mentor',250,'ACHARYA MAITRI','ॐ'),npc('scrap',870,'RECLAIMED BEAM','▤'),npc('fastener',1330,'TINY MECHANISM','⚙'),npc('craft',1830,'FABRICATION BENCH','⚒'),npc('geometry',2180,'GEOMETRY BENCH','△'),npc('support',2390,'DAMAGED SPAN','⚖'),npc('load',2870,'BRIDGE LAB','⚖'),npc('grid',3500,'MICROGRID CONTROL','⚡'),npc('fair',4120,'CITY COUNCIL','♥'),npc('restore',4680,'GUARDIAN NETWORK','✦')],
areas:[[980,'REPAIR STATION'],[1590,'RECLAIMED MATERIALS'],[2130,'FABRICATION BAY'],[2720,'BRIDGE SPAN'],[3300,'LOAD TEST FACILITY'],[3990,'CITY MICROGRID'],[4490,'CITY COUNCIL'],[5000,'GUARDIAN NETWORK']]}
];
export const lateGates={
4:[{x:920,task:'dialogue'},{x:1600,task:'tunnel'},{x:1970,task:'record'},{x:2490,task:'sound'},{x:3230,task:'signal'},{x:3750,task:'archive'}],
5:[{x:1010,task:'float'},{x:1710,task:'reef'},{x:2110,task:'stabilize'},{x:2660,task:'survey'},{x:3370,task:'layers'},{x:4020,task:'protect'}],
6:[{x:1060,task:'scrap'},{x:1560,task:'fastener'},{x:2030,task:'craft'},{x:2310,task:'geometry'},{x:2640,task:'support'},{x:3170,task:'load'},{x:3900,task:'grid'},{x:4460,task:'fair'}]};
export const passages={4:{id:'tunnel',start:1120,end:1510,power:'small',name:'Anima'},5:{id:'reef',start:1190,end:1640,power:'glide',name:'Laghima'}};
export function passageMove(stage,progress,player,next){
 const a=passages[stage];if(!a||progress.done[a.id])return {x:next};
 const active=player[a.power]&&(stage!==5||!player.ground);
 if(player.x<=a.start&&next>a.start&&!active)return {x:a.start,blocked:a.name};
 if(player.x>=a.start&&player.x<a.end&&next>player.x&&!active)return {x:player.x,blocked:a.name};
 if(player.x<a.end&&next>=a.end&&active)return {x:next,done:a.id};
 return {x:next};
}
export const lateActions={
4:{dialogue:{x:750,power:6},record:{x:1770,power:3}},
5:{stabilize:{x:1900,power:4,active:'anchor'},survey:{x:2440,power:3}},
6:{scrap:{x:870,power:3},fastener:{x:1330,power:0,active:'small'},craft:{x:1830,power:7,requires:['scrap','fastener']},support:{x:2390,power:2,active:'big',requires:['craft','geometry']}}
};
export function lateReady(stage,id,progress,p,power){
 const a=lateActions[stage]?.[id];
 return !!a&&progress.done.mentor&&!progress.done[id]&&power===a.power&&p.ground&&Math.abs(p.x-a.x)<=(power===3?150:100)&&(!a.active||p[a.active])&&(a.requires??[]).every(k=>progress.done[k]);
}
export const lateMentors={
4:['The wisdom of listening','Shruti: “Vashitva in this game means inviting cooperation, not controlling minds. Listen to both caretakers. Then use Anima and Prapti to recover the archive. Sound and signals can be measured.”'],
5:['The wisdom of discernment','Neer: “Traditional stories of Dwarka inspire this fictional expedition. Our research relies on observations, not assumptions. Calibrate a float, glide through the reef and use Garima and Prapti to survey without touching artifacts.”'],
6:['The wisdom of connection','Maitri: “No power replaces teamwork. Recover two materials with Prapti and Anima, then use Kamavasayitva to fabricate a tool. Support the span with Mahima, balance loads, and keep the city powered across three changing rounds.”']};
export const lateInventory={
4:[['♥','Cooperation','dialogue'],['▤','Manuscript','record'],['♫','Resonance','sound'],['◈','Signal','signal']],
5:[['≈','Survey float','float'],['⚖','Frame','stabilize'],['◉','Scan','survey'],['▤','Evidence','layers']],
6:[['▤','Beam','scrap'],['⚙','Fastener','fastener'],['⚒','Fabricated tool','craft'],['⚡','Microgrid','grid']]};

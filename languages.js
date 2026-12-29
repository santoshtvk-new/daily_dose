// UI translations are provisional. Missing labels and story text fall back to English.
const keys=['Rewards','Profiles','World map','Wisdom journal','Story','Sound','Controls','Quests','Jump','Power','Focus','Talk','Wheel','Resume','Begin adventure','Resume adventure','Watch opening','Save backup','Restore backup','Trail','Reading & pace','Large text','Slow mode','Back','Adventure paused','Slot','Switch','Recovery','Language','Selected','Locked','Earned','Choose a cape','Field notes','Enter the adventure','Meet the mentor','Complete the mission','Collect the shards','Restore the world','Go to the portal']
const hi=['पुरस्कार','प्रोफ़ाइल','विश्व मानचित्र','ज्ञान डायरी','कहानी','ध्वनि','नियंत्रण','कार्य','कूदें','शक्ति','ध्यान','बात करें','चक्र','जारी रखें','यात्रा शुरू करें','यात्रा जारी रखें','परिचय देखें','बैकअप सहेजें','बैकअप से लौटाएँ','मार्ग','पठन और गति','बड़े अक्षर','धीमी गति','वापस','खेल रुका है','स्थान','बदलें','पुनर्प्राप्ति','भाषा','चुना गया','बंद','प्राप्त','चोगा चुनें','प्रयोग के नोट्स','यात्रा में प्रवेश करें','गुरु से मिलें','कार्य पूरा करें','सभी कण इकट्ठा करें','संसार को पुनर्स्थापित करें','द्वार पर जाएँ']
const te=['బహుమతులు','ప్రొఫైళ్లు','ప్రపంచ పటం','జ్ఞాన పుస్తకం','కథ','శబ్దం','నియంత్రణలు','పనులు','దూకు','శక్తి','ఏకాగ్రత','మాట్లాడు','చక్రం','కొనసాగించు','యాత్ర మొదలుపెట్టు','యాత్ర కొనసాగించు','పరిచయం చూడు','బ్యాకప్ దాచు','బ్యాకప్ తెరువు','దారి','పఠనం, వేగం','పెద్ద అక్షరాలు','నెమ్మదిగా','వెనక్కి','ఆట ఆగింది','స్థానం','మార్చు','పునరుద్ధరణ','భాష','ఎంపిక','తాళం వేసి ఉంది','సాధించారు','అంగీ ఎంచుకోండి','ప్రయోగ గమనికలు','యాత్రలో ప్రవేశించు','గురువును కలవండి','పని పూర్తి చేయండి','శకలాలు సేకరించండి','ప్రపంచాన్ని పునరుద్ధరించండి','ద్వారం వద్దకు వెళ్లండి']
export function translate(lang,key){return ({hi,te})[lang]?.[keys.indexOf(key)]||key}
export const prefs={lang:'en',large:false,slow:false}
try{
 const p=JSON.parse(localStorage.getItem('dhruv-reading'))
 if(['hi','te'].includes(p?.lang))prefs.lang=p.lang
 prefs.large=p?.large===true;prefs.slow=p?.slow===true
}catch{}
export const tr=k=>translate(prefs.lang,k)
export function applyReading(){
 document.body?.classList.toggle('largePrint',prefs.large)
 document.documentElement?.setAttribute('lang',prefs.lang)
 const labels={mapBtn:'World map',journalBtn:'Wisdom journal',stories:'Story',audioBtn:'Sound',settings:'Controls',questsToggle:'Quests',pocketPower:'Power',talkTouch:'Talk',rewardsBtn:'Rewards'}
 for(const [id,key] of Object.entries(labels)){
  const el=document.getElementById(id)
  if(el)el.textContent=tr(key)
 }
 for(const b of document.querySelectorAll('.moves button')){
  const k=({' ':'Jump',f:'Power',q:'Focus',powers:'Wheel'})[b.dataset?.key]
  if(k)b.textContent=tr(k)
 }
}

const goals={
 hi:['जलगेट खोलें। लघिमा से पहिया उसके स्थान तक पहुँचाएँ।','जल चक्र समझें और बस्ती को बाढ़ से बचाएँ।','लेंस लगाएँ और प्रकाश को सही दिशा में मोड़ें।','जलधाराएँ खोलें और वन की रक्षा करें।','ध्वनि के संकेत पहचानें और संदेश जाँचें।','समुद्र के भीतर सर्वेक्षण करें और पुरातात्त्विक स्थल को सुरक्षित रखें।','पुल को सहारा दें और बिजली का उचित बँटवारा करें।'],
 te:['నీటి గేటు తెరిచి లఘిమతో చక్రాన్ని దాని స్థానానికి చేర్చండి.','జలచక్రాన్ని అర్థం చేసుకొని గ్రామాన్ని వరద నుంచి కాపాడండి.','కటకాన్ని అమర్చి కాంతిని సరైన దిశలోకి మళ్లించండి.','నీటి ప్రవాహాలను పునరుద్ధరించి అడవిని కాపాడండి.','శబ్ద సంకేతాలను గుర్తించి సందేశాన్ని తనిఖీ చేయండి.','సముద్రంలో పరిశీలన జరిపి పురావస్తు ప్రదేశాన్ని కాపాడండి.','వంతెనకు మద్దతు ఇచ్చి విద్యుత్తును న్యాయంగా పంచండి.']
}
export function chapterGuide(i){return goals[prefs.lang]?.[i]||''}

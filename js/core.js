"use strict";
/* Myna BD core data + pure logic. No DOM, no network. */
const SPECIES=[
{id:"common",en:"Common Myna",bn:"ভাত শালিক",sci:"Acridotheres tristis",kind:"myna",cm:25,marks:{en:"Brown body, black hood, bare yellow patch behind the eye, yellow bill and legs.",bn:"বাদামি গা, কালো মাথা, চোখের পেছনে খালি হলুদ ছোপ, হলুদ ঠোঁট ও পা।"},where:{en:"Everywhere — yards, markets, fields, rooftops. Very common and widespread in Bangladesh.",bn:"সবখানে — উঠান, বাজার, মাঠ, ছাদ। বাংলাদেশে খুবই সাধারণ ও বিস্তৃত।"}},
{id:"jungle",en:"Jungle Myna",bn:"ঝুঁটি শালিক",sci:"Acridotheres fuscus",kind:"myna",cm:23,marks:{en:"Grey-brown, small crest on the forehead, no yellow eye-patch, orange-yellow bill base.",bn:"ধূসর-বাদামি, কপালে ছোট ঝুঁটি, চোখে হলুদ ছোপ নেই, ঠোঁটের গোড়া কমলা-হলুদ।"},where:{en:"Villages and farmland across the country, forest edges and scrub.",bn:"সারাদেশের গ্রাম ও কৃষিজমি, বনের কিনারা ও ঝোপঝাড়।"}},
{id:"bank",en:"Bank Myna",bn:"গাঙ শালিক",sci:"Acridotheres ginginianus",kind:"myna",cm:23,marks:{en:"Paler blue-grey, brick-red bare skin behind the eye, orange bill.",bn:"ফিকে নীলচে-ধূসর, চোখের পেছনে ইট-লাল খালি চামড়া, কমলা ঠোঁট।"},where:{en:"Villages and riverbanks — south-west, north-west and central regions; nests in holes in sandy banks.",bn:"গ্রাম ও নদীর পাড় — দক্ষিণ-পশ্চিম, উত্তর-পশ্চিম ও মধ্যাঞ্চল; বালির পাড়ের গর্তে বাসা।"}},
{id:"pied",en:"Asian Pied Starling",bn:"গো-শালিক",sci:"Gracupica contra",kind:"starling",cm:23,marks:{en:"Bold black-and-white pied pattern, orange-red skin around the eye, yellow-and-black bill.",bn:"স্পষ্ট সাদা-কালো ছোপ, চোখের চারপাশে কমলা-লাল চামড়া, হলুদ-কালো ঠোঁট।"},where:{en:"Open country, wet fields and village edges; often in noisy flocks.",bn:"খোলা জায়গা, ভেজা মাঠ ও গ্রামের কিনারা; প্রায়ই কোলাহলপূর্ণ ঝাঁকে।"}},
{id:"chestnut",en:"Chestnut-tailed Starling",bn:"কাঠ শালিক",sci:"Sturnia malabarica",kind:"starling",cm:20,marks:{en:"Silvery-grey head, chestnut undertail, pale yellow bill with a blue base.",bn:"রুপালি-ধূসর মাথা, লেজের নিচে খয়েরি রং, ফিকে হলুদ ঠোঁট যার গোড়া নীল।"},where:{en:"Trees in villages, gardens and light forest; feeds on fruit and nectar.",bn:"গ্রাম, বাগান ও হালকা বনের গাছে; ফল ও ফুলের মধু খায়।"}},
{id:"brahminy",en:"Brahminy Starling",bn:"বামন শালিক",sci:"Sturnia pagodarum",kind:"starling",cm:20,marks:{en:"Warm buff-orange underparts, black cap with a loose crest, yellow bill.",bn:"গরম হালকা কমলা পেট, ঢিলা ঝুঁটিসহ কালো টুপি, হলুদ ঠোঁট।"},where:{en:"Open woodland and village trees; less common than the common myna.",bn:"খোলা বন ও গ্রামের গাছ; ভাত শালিকের চেয়ে কম দেখা যায়।"}},
{id:"hill",en:"Common Hill Myna",bn:"পাহাড়ি ময়না",sci:"Gracula religiosa",kind:"myna",cm:27,marks:{en:"Glossy black, bright yellow-orange wattles on the head, strong orange bill. Famous mimic.",bn:"চকচকে কালো, মাথায় উজ্জ্বল হলুদ-কমলা লতি, শক্ত কমলা ঠোঁট। বিখ্যাত নকলবাজ।"},where:{en:"Hill forests, e.g. Satchari and the Chittagong Hill Tracts. Keep it wild — never cage it.",bn:"পাহাড়ি বন, যেমন সাতছড়ি ও পার্বত্য চট্টগ্রাম। বুনো থাকতে দিন — খাঁচায় নয়।"}},
{id:"glossy",en:"Asian Glossy Starling",bn:"কালো শালিক",sci:"Aplonis panayensis",kind:"starling",cm:19,marks:{en:"Glossy green-black all over, red eyes, slim build.",bn:"সারা গায়ে চকচকে সবুজ-কালো, লাল চোখ, ছিপছিপে গড়ন।"},where:{en:"Coastal and southern trees, fruiting trees in towns and villages.",bn:"উপকূল ও দক্ষিণের গাছ, শহর-গ্রামের ফলধরা গাছ।"}},
{id:"pale",en:"Pale-bellied Myna",bn:"সাদা-পেট শালিক",sci:"Acridotheres cinereus",kind:"myna",cm:23,marks:{en:"Dark grey head and back with a clean pale belly; yellow bill and eye skin.",bn:"গাঢ় ধূসর মাথা ও পিঠ, পরিষ্কার ফিকে পেট; হলুদ ঠোঁট ও চোখের চামড়া।"},where:{en:"Local and uncommon in Bangladesh; check carefully before claiming one.",bn:"বাংলাদেশে স্থানীয় ও বিরল; দাবি করার আগে ভালো করে যাচাই করুন।"}}
];
const FACTS=[
{n:"12",en:"myna & starling species recorded in Bangladesh — 9 residents and 3 migratory, per Banglapedia.",bn:"বাংলাদেশে নথিভুক্ত শালিক-গোত্রের প্রজাতি — বাংলাপিডিয়া অনুযায়ী ৯টি আবাসিক ও ৩টি পরিযায়ী।",src:"Banglapedia / Red List of Bangladesh 2015"},
{n:"23–26 cm",en:"length of the common myna (ভাত শালিক), weighing 82–143 g.",bn:"ভাত শালিকের দৈর্ঘ্য, ওজন ৮২–১৪৩ গ্রাম।",src:"IUCN Global Invasive Species Database"},
{n:"4",en:"eggs in a typical common-myna clutch (up to six pale greenish-blue eggs), usually two broods a season.",bn:"ভাত শালিকের সাধারণ ডিমের সংখ্যা (সর্বোচ্চ ছয়টি ফিকে সবুজ-নীল ডিম), সাধারণত মৌসুমে দুইবার বাচ্চা।",src:"IUCN GISD"},
{n:"13–14 days",en:"incubation by the female common myna; young leave the nest after 20–32 days and are fed for up to three more weeks.",bn:"মেয়ে ভাত শালিকের ডিমে তা দেওয়ার সময়; বাচ্চারা ২০–৩২ দিনে বাসা ছাড়ে, আরও তিন সপ্তাহ পর্যন্ত খাওয়ানো হয়।",src:"IUCN GISD"},
{n:"~4 years",en:"average wild lifespan of a common myna, possibly up to 12 years for some individuals.",bn:"বুনো ভাত শালিকের গড় আয়ু, কারো কারো ক্ষেত্রে ১২ বছর পর্যন্ত হতে পারে।",src:"IUCN GISD"},
{n:"Pair for life",en:"common mynas keep the same mate and territory each year, nesting in holes in trees or buildings.",bn:"ভাত শালিক প্রতি বছর একই সঙ্গী ও এলাকা ধরে রাখে, গাছ বা দালানের গর্তে বাসা বাঁধে।",src:"IUCN GISD / Red List 2015"}
];
const QUIZ=[
{q:{en:"Which myna has a bare yellow patch behind the eye?",bn:"কোন শালিকের চোখের পেছনে খালি হলুদ ছোপ আছে?"},opts:[{en:"Common Myna (ভাত শালিক)",bn:"ভাত শালিক"},{en:"Bank Myna (গাঙ শালিক)",bn:"গাঙ শালিক"},{en:"Jungle Myna (ঝুঁটি শালিক)",bn:"ঝুঁটি শালিক"},{en:"Asian Glossy Starling",bn:"কালো শালিক"}],a:0,why:{en:"The yellow eye-patch is the common myna's signature.",bn:"হলুদ ছোপটাই ভাত শালিকের চেনার চিহ্ন।"}},
{q:{en:"How many myna/starling species does Banglapedia list for Bangladesh?",bn:"বাংলাপিডিয়া বাংলাদেশের জন্য কয়টি শালিক-গোত্রের প্রজাতি তালিকাভুক্ত করেছে?"},opts:[{en:"6",bn:"৬"},{en:"9",bn:"৯"},{en:"12",bn:"১২"},{en:"20",bn:"২০"}],a:2,why:{en:"12 in total — 9 residents and 3 migratory.",bn:"মোট ১২টি — ৯টি আবাসিক, ৩টি পরিযায়ী।"}},
{q:{en:"The bank myna (গাঙ শালিক) is named for nesting in…",bn:"গাঙ শালিক নামটা এসেছে কোথায় বাসা বাঁধা থেকে?"},opts:[{en:"Tree tops",bn:"গাছের মাথায়"},{en:"Holes in sandy riverbanks",bn:"বালুময় নদীর পাড়ের গর্তে"},{en:"Roofs",bn:"ছাদে"},{en:"Reed beds",bn:"নলখাগড়ার ঝোপে"}],a:1,why:{en:"It digs nest holes in sandy banks — hence 'bank' and গাঙ (river).",bn:"বালির পাড়ে গর্ত খুঁড়ে বাসা বাঁধে — তাই 'bank' আর গাঙ।"}},
{q:{en:"A typical common-myna clutch is about…",bn:"ভাত শালিকের সাধারণ ডিমের সংখ্যা প্রায়…"},opts:[{en:"1 egg",bn:"১টি"},{en:"4 eggs",bn:"৪টি"},{en:"9 eggs",bn:"৯টি"},{en:"15 eggs",bn:"১৫টি"}],a:1,why:{en:"Up to six, four on average.",bn:"সর্বোচ্চ ছয়টি, গড়ে চারটি।"}},
{q:{en:"Which one is black-and-white pied?",bn:"কোনটি সাদা-কালো ছোপছোপ?"},opts:[{en:"Asian Pied Starling (গো-শালিক)",bn:"গো-শালিক"},{en:"Hill Myna",bn:"পাহাড়ি ময়না"},{en:"Chestnut-tailed Starling",bn:"কাঠ শালিক"},{en:"Brahminy Starling",bn:"বামন শালিক"}],a:0,why:{en:"The pied pattern gives the গো-শালিক away at a glance.",bn:"ছোপছোপ রং দেখেই গো-শালিক চেনা যায়।"}},
{q:{en:"The famous talking mimic of the hill forests is the…",bn:"পাহাড়ি বনের বিখ্যাত কথা-নকলকারী পাখি হলো…"},opts:[{en:"Common Myna",bn:"ভাত শালিক"},{en:"Jungle Myna",bn:"ঝুঁটি শালিক"},{en:"Common Hill Myna (পাহাড়ি ময়না)",bn:"পাহাড়ি ময়না"},{en:"Bank Myna",bn:"গাঙ শালিক"}],a:2,why:{en:"Gracula religiosa — keep it wild, never in a cage.",bn:"Gracula religiosa — বুনো থাকুক, খাঁচায় নয়।"}},
{q:{en:"Common myna incubation takes about…",bn:"ভাত শালিকের ডিম ফুটতে সময় লাগে প্রায়…"},opts:[{en:"3 days",bn:"৩ দিন"},{en:"13–14 days",bn:"১৩–১৪ দিন"},{en:"30 days",bn:"৩০ দিন"},{en:"60 days",bn:"৬০ দিন"}],a:1,why:{en:"13–14 days, per IUCN GISD.",bn:"আইইউসিএন জিআইএসডি অনুযায়ী ১৩–১৪ দিন।"}},
{q:{en:"You find a healthy fledgling myna on the ground. Best action?",bn:"মাটিতে সুস্থ উড়তে-শেখা শালিকছানা পেলে সেরা কাজ কোনটি?"},opts:[{en:"Take it home as a pet",bn:"বাসায় পোষা হিসেবে নেওয়া"},{en:"Leave it — parents are nearby feeding it",bn:"ছেড়ে দেওয়া — বাবা-মা কাছেই খাওয়াচ্ছে"},{en:"Feed it rice and milk",bn:"ভাত-দুধ খাওয়ানো"},{en:"Put it in a cage outside",bn:"বাইরে খাঁচায় রাখা"}],a:1,why:{en:"Fledglings spend days on the ground while parents feed them. Only help if injured or in immediate danger.",bn:"বাচ্চারা কয়েকদিন মাটিতে থাকে, বাবা-মা খাওয়ায়। আহত বা বিপদে না থাকলে হাত দেবেন না।"}}
];
const CHECKS=[
{id:"cavity",en:"A safe nest hole or box away from cats",bn:"বিড়াল থেকে দূরে নিরাপদ বাসার গর্ত বা বাক্স",fix:{en:"Put a nest box high on a wall or tree, entrance facing away from midday sun.",bn:"দেয়াল বা গাছে উঁচুতে বাসার বাক্স লাগান, মুখ দুপুরের রোদ থেকে উল্টো দিকে।"}},
{id:"water",en:"Clean shallow water, refreshed daily",bn:"প্রতিদিন বদলানো পরিষ্কার অগভীর পানি",fix:{en:"A shallow dish, rinsed daily, stops disease spreading at the bath.",bn:"অগভীর পাত্র প্রতিদিন ধুয়ে দিলে রোগ ছড়ায় না।"}},
{id:"trees",en:"Fruiting or flowering trees nearby",bn:"কাছে ফল বা ফুলধরা গাছ",fix:{en:"Plant a native fruit tree — mynas repay it by eating crop insects.",bn:"দেশি ফলগাছ লাগান — শালিক ফসলের পোকা খেয়ে শোধ করে।"}},
{id:"spray",en:"No insecticide sprayed where they feed",bn:"যেখানে খায় সেখানে কীটনাশক ছিটানো হয় না",fix:{en:"Skip spraying lawns and field edges; mynas are free pest control.",bn:"লন ও মাঠের কিনারায় ছিটানো বাদ দিন; শালিক বিনামূল্যের পোকা-নিয়ন্ত্রণ।"}},
{id:"nocage",en:"Nobody cages or traps mynas here",bn:"এখানে কেউ শালিক খাঁচায় রাখে বা ফাঁদে ধরে না",fix:{en:"Wild birds belong wild — report trapping to the Forest Department.",bn:"বুনো পাখি বুনোই থাকুক — ফাঁদ দেখলে বন বিভাগকে জানান।"}}
];
function bnDigits(s){return String(s).replace(/[0-9]/g,d=>"০১২৩৪৫৬৭৮৯"[+d]);}
function searchSpecies(q,kind,favsOnly,favs){
 q=(q||"").trim().toLowerCase();
 return SPECIES.filter(s=>{
  if(kind&&kind!=="all"&&s.kind!==kind)return false;
  if(favsOnly&&!(favs||[]).includes(s.id))return false;
  if(!q)return true;
  return (s.en+" "+s.bn+" "+s.sci).toLowerCase().includes(q);
 });
}
/* Identify: answers {patch,pattern,place} -> ranked [{id,score}] */
function identify(a){
 const score={};SPECIES.forEach(s=>score[s.id]=0);
 const add=(id,n)=>{score[id]+=n;};
 if(a.patch==="yellow"){add("common",3);add("pale",2);}
 if(a.patch==="red"){add("bank",3);add("pied",2);}
 if(a.patch==="none"){add("jungle",3);add("chestnut",1);add("brahminy",1);}
 if(a.patch==="wattle"){add("hill",4);}
 if(a.pattern==="brown"){add("common",2);add("jungle",2);}
 if(a.pattern==="pied"){add("pied",4);}
 if(a.pattern==="glossy"){add("glossy",4);add("hill",2);}
 if(a.pattern==="pale"){add("chestnut",2);add("brahminy",2);add("pale",2);add("bank",1);}
 if(a.place==="town"){add("common",2);add("jungle",1);add("pied",1);}
 if(a.place==="river"){add("bank",3);add("pied",1);}
 if(a.place==="hill"){add("hill",3);add("glossy",1);}
 if(a.place==="trees"){add("chestnut",2);add("brahminy",1);add("glossy",1);}
 return SPECIES.map(s=>({id:s.id,score:score[s.id]})).sort((x,y)=>y.score-x.score);
}
function checklistScore(checked){
 const ids=CHECKS.map(c=>c.id);
 const done=ids.filter(id=>(checked||[]).includes(id));
 return {score:Math.round(done.length/ids.length*100),missing:CHECKS.filter(c=>!done.includes(c.id))};
}
function isRealDate(s){
 if(!/^\d{4}-\d{2}-\d{2}$/.test(s||""))return false;
 const [y,m,d]=s.split("-").map(Number);
 const dt=new Date(Date.UTC(y,m-1,d));
 return dt.getUTCFullYear()===y&&dt.getUTCMonth()===m-1&&dt.getUTCDate()===d;
}
function validateSighting(v,today){
 if(!v||typeof v!=="object")return "invalid";
 if(!SPECIES.some(s=>s.id===v.species))return "species";
 if(!isRealDate(v.date))return "date";
 if(v.date>today)return "future";
 if(typeof v.place!=="string"||!v.place.trim()||v.place.trim().length>80)return "place";
 if(!Number.isInteger(v.count)||v.count<1||v.count>10000)return "count";
 if(v.note!=null&&(typeof v.note!=="string"||v.note.length>200))return "note";
 return null;
}
function parseImport(text,today){
 let data;try{data=JSON.parse(text);}catch(e){return {error:"json"};}
 if(!Array.isArray(data)||data.length>5000)return {error:"shape"};
 for(const v of data){const e=validateSighting(v,today);if(e)return {error:e};}
 return {items:data.map(v=>({species:v.species,date:v.date,place:v.place.trim(),count:v.count,note:(v.note||"").trim()}))};
}
function quizScore(answers){
 let n=0;QUIZ.forEach((q,i)=>{if(answers[i]===q.a)n++;});return n;
}
const Core={SPECIES,FACTS,QUIZ,CHECKS,bnDigits,searchSpecies,identify,checklistScore,isRealDate,validateSighting,parseImport,quizScore};
if(typeof module!=="undefined"&&module.exports)module.exports=Core;
if(typeof window!=="undefined")window.MynaCore=Core;

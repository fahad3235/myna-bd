"use strict";
const C=window.MynaCore;
const $=id=>document.getElementById(id);
const store={
 get(k,d){try{const v=localStorage.getItem("myna-bd:"+k);return v==null?d:JSON.parse(v);}catch(e){return d;}},
 set(k,v){try{localStorage.setItem("myna-bd:"+k,JSON.stringify(v));}catch(e){}}
};
let lang=store.get("lang","en")==="bn"?"bn":"en";
let favs=store.get("favs",[]); if(!Array.isArray(favs))favs=[];
let sightings=store.get("sightings",[]); if(!Array.isArray(sightings))sightings=[];
let checks=store.get("checks",[]); if(!Array.isArray(checks))checks=[];
let tab="guide";
const T={
 en:{tag:"Mynas & starlings of Bangladesh — offline, bilingual, no account.",tabs:{guide:"Guide",species:"Species",identify:"Identify",help:"Help them",sightings:"Sightings",quiz:"Quiz"},
 guideH:"Why শালিক matter",guideSub:"The loud neighbour on your roof is a free pest-control crew. Every number below shows its source.",
 spH:"9 resident species",spSub:"Banglapedia lists 12 for Bangladesh (9 residents + 3 migratory). These are the 9 residents — search in English, বাংলা or scientific name.",
 search:"Search… e.g. ভাত, bank, Acridotheres",all:"All",myna:"Mynas",starling:"Starlings",favsOnly:"★ Favourites only",none:"No species match. Try clearing the search.",
 cm:"cm",idH:"Which শালিক is it?",idSub:"Answer three questions. This is a shortlist, not a certainty — check the marks before you claim a rare one.",
 patch:"Skin around the eye?",pattern:"Overall pattern?",place:"Where is it?",run:"Identify",
 patchOpts:[["yellow","Bare yellow patch"],["red","Red / orange-red skin"],["none","No bare patch"],["wattle","Big yellow-orange wattles"]],
 patternOpts:[["brown","Brown / grey-brown"],["pied","Black-and-white pied"],["glossy","Glossy black"],["pale","Pale / buff underparts"]],
 placeOpts:[["town","Town, yard, market"],["river","Riverbank / char"],["trees","Trees, garden, orchard"],["hill","Hill forest"]],
 top:"Best match",also:"Also consider",score:"score",
 helpH:"Help them thrive",helpSub:"Tick what your home, school or farm already does. Score is a simple checklist, not a survey.",
 sightH:"My sightings",sightSub:"Stored only in this browser (localStorage). Nothing is uploaded.",
 species:"Species",date:"Date",placeL:"Place",count:"Count",note:"Note (optional)",add:"Add sighting",total:"sightings",birds:"birds counted",
 exp:"Export JSON",imp:"Import JSON",erase:"Erase all",eraseHint:'Type DELETE to erase everything',del:"Delete",
 errSpecies:"Pick a species.",errDate:"Enter a real date.",errFuture:"Date cannot be in the future.",errPlace:"Place is required (max 80 characters).",errCount:"Count must be 1–10,000.",errNote:"Note is too long (max 200).",added:"Sighting added.",imported:"Imported.",errImport:"Import failed: file is not a valid sightings list.",erased:"All sightings erased.",empty:"No sightings yet — add your first শালিক above.",
 quizH:"শালিক quiz",quizSub:"8 questions from the verified facts above.",submit:"Check answers",best:"Best score",you:"You scored",
 foot:"Myna BD · Factory run #640 · Facts: Banglapedia, Red List of Bangladesh 2015, IUCN GISD. Sizes are typical adult lengths. Never cage a wild myna."},
 bn:{tag:"বাংলাদেশের শালিক — অফলাইন, দ্বিভাষিক, অ্যাকাউন্ট ছাড়াই।",tabs:{guide:"পরিচিতি",species:"প্রজাতি",identify:"শনাক্তকরণ",help:"সাহায্য করুন",sightings:"দেখার তালিকা",quiz:"কুইজ"},
 guideH:"শালিক কেন গুরুত্বপূর্ণ",guideSub:"ছাদের কোলাহলপূর্ণ প্রতিবেশীটি বিনামূল্যের পোকা-নিয়ন্ত্রণ দল। নিচের প্রতিটি সংখ্যার উৎস দেওয়া আছে।",
 spH:"৯টি আবাসিক প্রজাতি",spSub:"বাংলাপিডিয়া বাংলাদেশের জন্য ১২টি তালিকাভুক্ত করেছে (৯টি আবাসিক + ৩টি পরিযায়ী)। এগুলো ৯টি আবাসিক — ইংরেজি, বাংলা বা বৈজ্ঞানিক নামে খুঁজুন।",
 search:"খুঁজুন… যেমন ভাত, bank, Acridotheres",all:"সব",myna:"শালিক",starling:"তারকা-শালিক",favsOnly:"★ শুধু প্রিয়",none:"কোনো প্রজাতি মিলল না। খোঁজ মুছে দেখুন।",
 cm:"সেমি",idH:"কোন শালিক এটি?",idSub:"তিনটি প্রশ্নের উত্তর দিন। এটি সংক্ষিপ্ত তালিকা, নিশ্চয়তা নয় — বিরল দাবির আগে চিহ্ন মিলিয়ে নিন।",
 patch:"চোখের চারপাশের চামড়া?",pattern:"সার্বিক রং?",place:"কোথায় আছে?",run:"শনাক্ত করুন",
 patchOpts:[["yellow","খালি হলুদ ছোপ"],["red","লাল / কমলা-লাল চামড়া"],["none","খালি ছোপ নেই"],["wattle","বড় হলুদ-কমলা লতি"]],
 patternOpts:[["brown","বাদামি / ধূসর-বাদামি"],["pied","সাদা-কালো ছোপ"],["glossy","চকচকে কালো"],["pale","ফিকে / হালকা পেট"]],
 placeOpts:[["town","শহর, উঠান, বাজার"],["river","নদীর পাড় / চর"],["trees","গাছ, বাগান"],["hill","পাহাড়ি বন"]],
 top:"সেরা মিল",also:"আরও ভাবুন",score:"স্কোর",
 helpH:"ওদের ভালো থাকতে সাহায্য করুন",helpSub:"আপনার বাসা, স্কুল বা খামার যা ইতিমধ্যে করে তা টিক দিন। স্কোরটি সাধারণ চেকলিস্ট, জরিপ নয়।",
 sightH:"আমার দেখার তালিকা",sightSub:"শুধু এই ব্রাউজারেই সংরক্ষিত (localStorage)। কিছুই আপলোড হয় না।",
 species:"প্রজাতি",date:"তারিখ",placeL:"জায়গা",count:"সংখ্যা",note:"নোট (ঐচ্ছিক)",add:"যোগ করুন",total:"টি দেখা",birds:"টি পাখি গণনা",
 exp:"JSON রপ্তানি",imp:"JSON আমদানি",erase:"সব মুছুন",eraseHint:"সব মুছতে DELETE লিখুন",del:"মুছুন",
 errSpecies:"প্রজাতি বাছুন।",errDate:"সঠিক তারিখ দিন।",errFuture:"তারিখ ভবিষ্যতের হতে পারে না।",errPlace:"জায়গা আবশ্যক (সর্বোচ্চ ৮০ অক্ষর)।",errCount:"সংখ্যা ১–১০,০০০ হতে হবে।",errNote:"নোট বেশি লম্বা (সর্বোচ্চ ২০০)।",added:"যোগ হয়েছে।",imported:"আমদানি হয়েছে।",errImport:"আমদানি ব্যর্থ: ফাইলটি বৈধ তালিকা নয়।",erased:"সব মুছে গেছে।",empty:"এখনো কিছু নেই — উপরে প্রথম শালিক যোগ করুন।",
 quizH:"শালিক কুইজ",quizSub:"উপরের যাচাইকৃত তথ্য থেকে ৮টি প্রশ্ন।",submit:"উত্তর যাচাই",best:"সেরা স্কোর",you:"আপনার স্কোর",
 foot:"Myna BD · ফ্যাক্টরি রান #৬৪০ · তথ্য: বাংলাপিডিয়া, বাংলাদেশের রেড লিস্ট ২০১৫, আইইউসিএন জিআইএসডি। আকার প্রাপ্তবয়স্কের সাধারণ দৈর্ঘ্য। বুনো শালিক কখনো খাঁচায় নয়।"}
};
const t=()=>T[lang];
const num=n=>lang==="bn"?C.bnDigits(n):String(n);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const spName=s=>lang==="bn"?s.bn+" ("+s.en+")":s.en+" ("+s.bn+")";
function today(){const d=new Date();return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");}

function renderTabs(){
 $("tabs").innerHTML=Object.keys(t().tabs).map(k=>`<button type="button" data-tab="${k}" aria-selected="${tab===k}">${t().tabs[k]}</button>`).join("");
 document.querySelectorAll("#tabs button").forEach(b=>b.onclick=()=>{tab=b.dataset.tab;render();});
}
function renderGuide(){
 $("tab-guide").innerHTML=`<h2>${t().guideH}</h2><p class="sub">${t().guideSub}</p><div class="grid">`+
  C.FACTS.map(f=>`<article class="card"><div class="big">${num(f.n)}</div><p>${f[lang]}</p><p class="src">${esc(f.src)}</p></article>`).join("")+"</div>";
}
function renderSpecies(){
 const el=$("tab-species");
 if(!el.dataset.built){
  el.innerHTML=`<h2></h2><p class="sub"></p><div class="row">
   <div><label for="q"></label><input id="q" type="search"></div>
   <div><label for="kind"></label><select id="kind"></select></div>
   <div><label for="favOnly">&nbsp;</label><button id="favOnly" class="ghost" type="button" aria-pressed="false"></button></div></div>
   <div id="spList" class="grid"></div>`;
  el.dataset.built="1";
  $("q").oninput=drawSpecies;$("kind").onchange=drawSpecies;
  $("favOnly").onclick=()=>{const b=$("favOnly");b.setAttribute("aria-pressed",b.getAttribute("aria-pressed")!=="true");drawSpecies();};
 }
 el.querySelector("h2").textContent=t().spH;el.querySelector(".sub").textContent=t().spSub;
 el.querySelector('label[for="q"]').textContent=t().search;$("q").placeholder=t().search;
 el.querySelector('label[for="kind"]').textContent=t().all;
 const kind=$("kind").value||"all";
 $("kind").innerHTML=[["all",t().all],["myna",t().myna],["starling",t().starling]].map(o=>`<option value="${o[0]}">${o[1]}</option>`).join("");
 $("kind").value=kind;$("favOnly").textContent=t().favsOnly;
 drawSpecies();
}
function drawSpecies(){
 const list=C.searchSpecies($("q").value,$("kind").value,$("favOnly").getAttribute("aria-pressed")==="true",favs);
 $("spList").innerHTML=list.length?list.map(s=>`<article class="card">
  <button class="fav ${favs.includes(s.id)?"on":""}" data-fav="${s.id}" type="button" aria-label="favourite">★</button>
  <h3>${spName(s)}</h3><p class="sci">${s.sci}</p>
  <span class="badge">${s.kind==="myna"?t().myna:t().starling}</span><span class="badge">~${num(s.cm)} ${t().cm}</span>
  <div class="bar"><i style="width:${Math.round(s.cm/30*100)}%"></i></div>
  <p>${s.marks[lang]}</p><p class="why">${s.where[lang]}</p></article>`).join("")
  :`<p class="sub">${t().none}</p>`;
 document.querySelectorAll("[data-fav]").forEach(b=>b.onclick=()=>{
  const id=b.dataset.fav;favs=favs.includes(id)?favs.filter(x=>x!==id):[...favs,id];
  store.set("favs",favs);drawSpecies();});
}
function opts(list){return list.map(o=>`<option value="${o[0]}">${o[1]}</option>`).join("");}
function renderIdentify(){
 const el=$("tab-identify");
 el.innerHTML=`<h2>${t().idH}</h2><p class="sub">${t().idSub}</p>
 <div class="row">
  <div><label for="iPatch">${t().patch}</label><select id="iPatch">${opts(t().patchOpts)}</select></div>
  <div><label for="iPattern">${t().pattern}</label><select id="iPattern">${opts(t().patternOpts)}</select></div>
  <div><label for="iPlace">${t().place}</label><select id="iPlace">${opts(t().placeOpts)}</select></div>
 </div><button id="iBtn" class="act" type="button">${t().run}</button><div id="iOut" class="out"></div>`;
 $("iBtn").onclick=()=>{
  const r=C.identify({patch:$("iPatch").value,pattern:$("iPattern").value,place:$("iPlace").value});
  const top=r[0],rest=r.slice(1,4).filter(x=>x.score>0);
  const byId=id=>C.SPECIES.find(s=>s.id===id);
  $("iOut").innerHTML=`<article class="card"><p class="src">${t().top} · ${t().score} ${num(top.score)}</p>
   <h3>${spName(byId(top.id))}</h3><p class="sci">${byId(top.id).sci}</p><p>${byId(top.id).marks[lang]}</p>
   ${rest.length?`<p class="why">${t().also}: ${rest.map(x=>spName(byId(x.id))+" ("+num(x.score)+")").join(" · ")}</p>`:""}</article>`;
 };
}
function renderHelp(){
 const el=$("tab-help");
 const res=C.checklistScore(checks);
 el.innerHTML=`<h2>${t().helpH}</h2><p class="sub">${t().helpSub}</p>
 <article class="card"><div class="big" id="helpScore">${num(res.score)}/100</div>
 ${C.CHECKS.map(c=>`<div class="check"><input type="checkbox" id="chk-${c.id}" ${checks.includes(c.id)?"checked":""}>
   <label for="chk-${c.id}">${c[lang]}</label></div>`).join("")}
 <div id="helpFixes">${res.missing.map(c=>`<p class="why">→ ${c.fix[lang]}</p>`).join("")}</div></article>`;
 C.CHECKS.forEach(c=>{$("chk-"+c.id).onchange=e=>{
  checks=e.target.checked?[...new Set([...checks,c.id])]:checks.filter(x=>x!==c.id);
  store.set("checks",checks);renderHelp();};});
}
function renderSightings(){
 const el=$("tab-sightings");
 const totalBirds=sightings.reduce((a,s)=>a+s.count,0);
 el.innerHTML=`<h2>${t().sightH}</h2><p class="sub">${t().sightSub}</p>
 <div class="row">
  <div><label for="sSpecies">${t().species}</label><select id="sSpecies">${C.SPECIES.map(s=>`<option value="${s.id}">${spName(s)}</option>`).join("")}</select></div>
  <div><label for="sDate">${t().date}</label><input id="sDate" type="date" value="${today()}" max="${today()}"></div>
  <div><label for="sPlace">${t().placeL}</label><input id="sPlace" maxlength="80"></div>
  <div><label for="sCount">${t().count}</label><input id="sCount" type="number" min="1" max="10000" value="2"></div>
  <div><label for="sNote">${t().note}</label><input id="sNote" maxlength="200"></div>
 </div>
 <button id="sAdd" class="act" type="button">${t().add}</button>
 <p id="sMsg" class="msg" role="status"></p>
 <p><strong>${num(sightings.length)}</strong> ${t().total} · <strong>${num(totalBirds)}</strong> ${t().birds}</p>
 ${sightings.length?`<table><thead><tr><th>${t().species}</th><th>${t().date}</th><th>${t().placeL}</th><th>${t().count}</th><th>${t().note}</th><th></th></tr></thead>
 <tbody>${sightings.map((s,i)=>{const sp=C.SPECIES.find(x=>x.id===s.species);return `<tr><td>${sp?spName(sp):esc(s.species)}</td><td>${num(s.date)}</td><td>${esc(s.place)}</td><td>${num(s.count)}</td><td>${esc(s.note||"")}</td><td><button class="ghost" data-del="${i}" type="button">${t().del}</button></td></tr>`;}).join("")}</tbody></table>`
 :`<p class="sub">${t().empty}</p>`}
 <div class="row" style="margin-top:16px">
  <button id="sExport" class="ghost" type="button">${t().exp}</button>
  <div><label for="sFile">${t().imp}</label><input id="sFile" type="file" accept="application/json,.json"></div>
  <div><label for="sEraseText">${t().eraseHint}</label><input id="sEraseText"></div>
  <button id="sErase" class="danger" type="button">${t().erase}</button>
 </div>`;
 const msg=(m,ok)=>{const e=$("sMsg");e.textContent=m;e.className="msg "+(ok?"ok":"err");};
 $("sAdd").onclick=()=>{
  const v={species:$("sSpecies").value,date:$("sDate").value,place:$("sPlace").value,count:Number($("sCount").value),note:$("sNote").value};
  const err=C.validateSighting(v,today());
  if(err){msg({species:t().errSpecies,date:t().errDate,future:t().errFuture,place:t().errPlace,count:t().errCount,note:t().errNote}[err]||err,false);return;}
  sightings.push({species:v.species,date:v.date,place:v.place.trim(),count:v.count,note:v.note.trim()});
  store.set("sightings",sightings);renderSightings();msg(t().added,true);
 };
 document.querySelectorAll("[data-del]").forEach(b=>b.onclick=()=>{
  sightings.splice(+b.dataset.del,1);store.set("sightings",sightings);renderSightings();});
 $("sExport").onclick=()=>{
  const blob=new Blob([JSON.stringify(sightings,null,2)],{type:"application/json"});
  const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download="myna-bd-sightings.json";a.click();
  setTimeout(()=>URL.revokeObjectURL(a.href),1000);};
 $("sFile").onchange=async e=>{
  const f=e.target.files[0];if(!f)return;
  const r=C.parseImport(await f.text(),today());
  if(r.error){msg(t().errImport,false);return;}
  sightings=r.items;store.set("sightings",sightings);renderSightings();msg(t().imported,true);};
 $("sErase").onclick=()=>{
  if($("sEraseText").value!=="DELETE")return;
  sightings=[];store.set("sightings",sightings);renderSightings();msg(t().erased,true);};
}
function renderQuiz(){
 const el=$("tab-quiz");const best=store.get("best",null);
 el.innerHTML=`<h2>${t().quizH}</h2><p class="sub">${t().quizSub}${best!=null?" "+t().best+": "+num(best)+"/"+num(C.QUIZ.length)+".":""}</p>`+
  C.QUIZ.map((q,i)=>`<fieldset class="q"><legend>${num(i+1)}. ${q.q[lang]}</legend>`+
   q.opts.map((o,j)=>`<label><input type="radio" name="q${i}" value="${j}"> ${o[lang]}</label>`).join("")+
   `<p class="why" id="why${i}" hidden>${q.why[lang]}</p></fieldset>`).join("")+
  `<button id="qBtn" class="act" type="button">${t().submit}</button><p id="qOut" class="msg"></p>`;
 $("qBtn").onclick=()=>{
  const answers=C.QUIZ.map((q,i)=>{const s=document.querySelector(`input[name=q${i}]:checked`);return s?+s.value:-1;});
  const score=C.quizScore(answers);
  C.QUIZ.forEach((q,i)=>{$("why"+i).hidden=false;});
  if(best==null||score>best)store.set("best",score);
  $("qOut").textContent=t().you+" "+num(score)+"/"+num(C.QUIZ.length)+".";
 };
}
function render(){
 document.documentElement.lang=lang==="bn"?"bn":"en";
 $("tagline").textContent=t().tag;
 $("langBtn").textContent=lang==="bn"?"English":"বাংলা";
 $("foot").textContent=t().foot;
 renderTabs();
 ["guide","species","identify","help","sightings","quiz"].forEach(k=>{$("tab-"+k).hidden=tab!==k;});
 renderGuide();renderSpecies();renderIdentify();renderHelp();renderSightings();renderQuiz();
}
$("langBtn").onclick=()=>{lang=lang==="bn"?"en":"bn";store.set("lang",lang);render();};
render();

/* Tema Seducente — Alfaseduzione. App statica, dati salvati in localStorage. */
(function(){
"use strict";
const KEY="tema-seducente-v1";
const $=s=>document.querySelector(s);
const esc=s=>String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const today=()=>{const d=new Date();return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0")};
const fmtDate=s=>{try{return new Date(s+(s.length===10?"T12:00:00":"")).toLocaleDateString("it-IT",{day:"numeric",month:"long",year:"numeric"})}catch(e){return s}};

/* ---------- Icone (Lucide) ---------- */
const P={
home:'<path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M9 22V12h6v10"/>',
target:'<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',
book:'<path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/>',
dumbbell:'<path d="m6.5 6.5 11 11"/><path d="m21 21-1-1"/><path d="m3 3 1 1"/><path d="m18 22 4-4"/><path d="m2 6 4-4"/><path d="m3 10 7-7"/><path d="m14 21 7-7"/>',
user:'<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
users:'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
flame:'<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.07-2.14-.22-4.05 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.15.43-2.29 1-3a2.5 2.5 0 0 0 2.5 2.5z"/>',
zap:'<path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z"/>',
trophy:'<path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/>',
check:'<path d="M20 6 9 17l-5-5"/>',
lock:'<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
right:'<path d="m9 18 6-6-6-6"/>',left:'<path d="m15 18-6-6 6-6"/>',
arrow:'<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
bookmark:'<path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/>',
clock:'<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
message:'<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/>',
mic:'<path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><path d="M12 19v3"/>',
pen:'<path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/>',
bulb:'<path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"/><path d="M9 18h6"/><path d="M10 22h4"/>',
chart:'<path d="M3 3v18h18"/><path d="M18 17V9"/><path d="M13 17V5"/><path d="M8 17v-3"/>',
brain:'<path d="M12 5a3 3 0 1 0-6 .13 4 4 0 0 0-2.52 5.77 4 4 0 0 0 .55 6.59A4 4 0 1 0 12 18Z"/><path d="M12 5a3 3 0 1 1 6 .13 4 4 0 0 1 2.52 5.77 4 4 0 0 1-.55 6.59A4 4 0 1 1 12 18Z"/><path d="M12 5v13"/>',
shield:'<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/>',
compass:'<circle cx="12" cy="12" r="10"/><path d="m16.24 7.76-2.12 6.36-6.36 2.12 2.12-6.36z"/>',
sparkles:'<path d="M12 3l1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2z"/><path d="M19 3v4"/><path d="M21 5h-4"/>',
link:'<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',
smile:'<circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><path d="M9 9h.01"/><path d="M15 9h.01"/>',
eye:'<path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/>',
footprints:'<path d="M4 16v-2.38C4 11.5 2.97 10.5 3 8c.03-2.72 1.49-6 4.5-6C9.37 2 10 3.8 10 5.5c0 3.11-2 5.66-2 8.68V16a2 2 0 1 1-4 0Z"/><path d="M20 20v-2.38c0-2.12 1.03-3.12 1-5.62-.03-2.72-1.49-6-4.5-6C14.63 6 14 7.8 14 9.5c0 3.11 2 5.66 2 8.68V20a2 2 0 1 0 4 0Z"/>',
crown:'<path d="m2 4 3 12h14l3-12-6 7-4-7-4 7-6-7z"/><path d="M5 20h14"/>',
play:'<path d="M6 3l14 9-14 9z"/>',pause:'<rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/>',
reset:'<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>',
refresh:'<path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/><path d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16"/><path d="M16 16h5v5"/>',
plus:'<path d="M5 12h14"/><path d="M12 5v14"/>',
trash:'<path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/>',
x:'<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
calendar:'<rect width="18" height="18" x="3" y="4" rx="2"/><path d="M16 2v4"/><path d="M8 2v4"/><path d="M3 10h18"/>',
star:'<path d="m12 2 3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01z"/>',
download:'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5"/><path d="M12 15V3"/>',
award:'<circle cx="12" cy="8" r="6"/><path d="M15.48 12.89 17 22l-5-3-5 3 1.52-9.11"/>',
};
const I=(n,cls)=>`<svg class="i ${cls||""}" viewBox="0 0 24 24">${P[n]||P.star}</svg>`;

/* ---------- Stato ---------- */
const blank=()=>({name:"",onb:null,test:{initial:null,final:null},lessons:{},quiz:{},favs:[],days:{},checks:{},scen:{},voice:{},journal:[],act:[],xp:{},ach:{},created:today()});
let S;
try{S=Object.assign(blank(),JSON.parse(localStorage.getItem(KEY)||"{}"))}catch(e){S=blank()}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};

const ALL_LESSONS=[];MODULES.forEach(m=>m.lessons.forEach(l=>{l.mod=m;ALL_LESSONS.push(l)}));
const lessonById=id=>ALL_LESSONS.find(l=>l.id===id);
const readMin=l=>Math.max(2,Math.round((l.o.join(" ").split(/\s+/).length+ (l.ex.join(" ")+l.task).split(/\s+/).length)/180)+1);

const xpTotal=()=>Object.values(S.xp).reduce((a,b)=>a+b,0);
const levelOf=xp=>{let L=LEVELS[0];LEVELS.forEach(l=>{if(xp>=l.min)L=l});return L};
const nextLevel=L=>LEVELS.find(l=>l.n===L.n+1);
const lessonsDone=()=>Object.keys(S.lessons).length;
const daysDone=()=>Object.keys(S.days).length;
const dayDone=i=>!!S.days[i];
const dayAvail=i=>i===0||dayDone(i-1);
const nextDay=()=>{for(let i=0;i<21;i++)if(!dayDone(i))return i;return -1};
const nextLesson=()=>ALL_LESSONS.find(l=>!S.lessons[l.id]);
const scenOptimal=()=>Object.entries(S.scen).filter(([i,c])=>SCENARIOS[i]&&SCENARIOS[i].o[c][1]===2).length;
function streak(){
  const set=new Set(S.act);let n=0;const d=new Date();
  if(!set.has(today())){d.setDate(d.getDate()-1)}
  for(;;){const k=d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");if(set.has(k)){n++;d.setDate(d.getDate()-1)}else break}
  return n;
}
function bestStreak(){
  const ds=[...new Set(S.act)].sort();let best=0,cur=0,prev=null;
  ds.forEach(s=>{const t=new Date(s+"T12:00:00").getTime();cur=(prev&&Math.round((t-prev)/864e5)===1)?cur+1:1;best=Math.max(best,cur);prev=t});
  return best;
}
const overall=()=>Math.round((lessonsDone()+daysDone())/(ALL_LESSONS.length+21)*100);
function markActive(){if(!S.act.includes(today()))S.act.push(today())}

/* ---------- XP, traguardi, celebrazioni ---------- */
const queue=[];let showing=false;
function award(key,xp){
  if(S.xp[key]!=null)return false;
  const before=levelOf(xpTotal());
  S.xp[key]=xp;markActive();
  const after=levelOf(xpTotal());
  save();toast("+"+xp+" XP");
  if(after.n>before.n)celebrate({icon:"crown",kicker:"Nuovo livello",title:"Livello "+after.n+" — "+after.t,text:"Hai raggiunto "+xpTotal()+" XP. La pratica costante ti sta trasformando."});
  checkAch();return true;
}
function checkAch(){
  const cond={first:lessonsDone()+daysDone()>=1,mind:[0,1,2,3,4,5,6].every(dayDone),comm:lessonsDone()>=10,streak:Math.max(streak(),bestStreak())>=7,master:scenOptimal()>=20,done:daysDone()>=21};
  ACHIEVEMENTS.forEach(a=>{if(cond[a.id]&&!S.ach[a.id]){S.ach[a.id]=today();save();celebrate({icon:a.icon,kicker:"Traguardo sbloccato",title:a.t,text:a.d+"."})}});
}
function celebrate(o){queue.push(o);if(!showing)nextCelebration()}
function nextCelebration(){
  const o=queue.shift();if(!o){showing=false;return}
  showing=true;confetti();
  openModal(`<div class="badge-big">${I(o.icon)}</div><div class="tiny" style="color:#ff8095">${esc(o.kicker)}</div><h2 class="mt-s">${esc(o.title)}</h2><p class="muted mt-s">${esc(o.text)}</p>${o.extra||""}<button class="btn btn-p mt" onclick="A.closeCelebration()">Continua</button>`);
}
function confetti(){
  const cols=["#C41E3A","#F5F5F5","#7a1225","#A0A0A0"];
  for(let i=0;i<46;i++){const c=document.createElement("i");c.className="confetti";c.style.left=Math.random()*100+"vw";c.style.background=cols[i%4];c.style.animationDuration=(1.6+Math.random()*1.8)+"s";c.style.animationDelay=Math.random()*.4+"s";c.style.borderRadius=i%3?"2px":"50%";document.body.appendChild(c);setTimeout(()=>c.remove(),4200)}
}
function openModal(html){const o=$("#overlay");o.innerHTML=`<div class="modal">${html}</div>`;o.classList.add("on")}
function closeModal(){$("#overlay").classList.remove("on");$("#overlay").innerHTML=""}
let tt;function toast(t){const e=$("#toast");e.textContent=t;e.classList.add("on");clearTimeout(tt);tt=setTimeout(()=>e.classList.remove("on"),1800)}

/* ---------- Componenti ---------- */
const bar=(p,thin)=>`<div class="bar ${thin?"thin":""}"><i data-w="${Math.max(0,Math.min(100,p))}"></i></div>`;
function ring(p,size){size=size||86;const r=size/2-6,c=2*Math.PI*r;return `<div class="ring" style="width:${size}px;height:${size}px"><svg width="${size}" height="${size}"><circle cx="${size/2}" cy="${size/2}" r="${r}" stroke="#262626" stroke-width="6" fill="none"/><circle cx="${size/2}" cy="${size/2}" r="${r}" stroke="#C41E3A" stroke-width="6" fill="none" stroke-linecap="round" stroke-dasharray="${c}" stroke-dashoffset="${c}" data-off="${c*(1-p/100)}"/></svg><b>${p}%</b></div>`}
const top=(title,back,right)=>`<div class="top">${back?`<button class="icon-btn" onclick="A.go('${back}')" aria-label="Indietro">${I("left")}</button>`:""}<h2>${title}</h2>${right||""}</div>`;
function animate(){requestAnimationFrame(()=>requestAnimationFrame(()=>{document.querySelectorAll("[data-w]").forEach(e=>e.style.width=e.dataset.w+"%");document.querySelectorAll("[data-off]").forEach(e=>e.setAttribute("stroke-dashoffset",e.dataset.off))}))}

/* ---------- Onboarding ---------- */
const OB={step:0,name:"",conf:null,diff:null,goal:null,ans:[],qi:0,mode:"initial"};
const CONF=["Molto bassa: evito spesso le situazioni sociali","Bassa: mi blocco con gli sconosciuti","Media: me la cavo, ma non mi sento sicuro","Buona: voglio portarla al livello successivo"];
const DIFF=["Iniziare una conversazione","Non sapere cosa dire / restare senza argomenti","Ansia e paura del giudizio","Creare attrazione e uscire dalla friendzone","Linguaggio del corpo e voce"];
const GOAL=["Sentirmi più sicuro di me","Conoscere nuove persone e ampliare la vita sociale","Conquistare la persona che mi piace","Diventare un comunicatore carismatico","Migliorare nella comunicazione sul lavoro"];
function onbView(){
  const s=OB.step,dots=`<div class="dots">${[0,1,2,3,4].map(i=>`<i class="${i<=s?"on":""}"></i>`).join("")}</div>`;
  const opts=(arr,key)=>arr.map((t,i)=>`<button class="opt ${OB[key]===i?"sel":""}" onclick="A.ob('${key}',${i})"><span class="dot"></span><span>${t}</span></button>`).join("");
  let body="",cta="",dis=false;
  if(s===0){return `<div class="onb screen"><div class="grow" style="display:flex;flex-direction:column;justify-content:center"><div class="logo">${I("flame")}</div><div class="brand">Alfaseduzione</div><h1 class="serif" style="font-size:42px;margin:10px 0 14px">Tema Seducente</h1><p class="muted" style="font-size:17px">Sicurezza, carisma e conversazione. Un percorso pratico per diventare un maestro della comunicazione, una lezione e una sfida alla volta.</p><div class="stack-s mt">${[["book","13 moduli della guida originale"],["target","Sfida pratica di 21 giorni"],["message","Simulatore con oltre 30 scenari"]].map(([i,t])=>`<div class="row muted">${I(i,"red")}<span>${t}</span></div>`).join("")}</div></div><button class="btn btn-p mt" onclick="A.obNext()">Inizia il percorso ${I("arrow")}</button><p class="small muted mt-s" style="text-align:center">Nessuna registrazione. I tuoi dati restano su questo dispositivo.</p></div>`}
  if(s===1){body=`<div class="tiny">Passo 1 di 4</div><h1 class="mt-s">Come ti chiami?</h1><p class="muted mt-s">Lo useremo per personalizzare il tuo percorso.</p><input id="obname" class="inp mt" maxlength="30" placeholder="Il tuo nome" value="${esc(OB.name)}" oninput="A.obName(this.value)" onkeydown="if(event.key==='Enter')A.obNext()" autofocus>`;dis=!OB.name.trim()}
  if(s===2){body=`<div class="tiny">Passo 2 di 4</div><h1 class="mt-s">Il tuo livello di sicurezza sociale</h1><p class="muted mt-s">Rispondi con sincerità: nessuno ti giudica.</p>${opts(CONF,"conf")}`;dis=OB.conf==null}
  if(s===3){body=`<div class="tiny">Passo 3 di 4</div><h1 class="mt-s">La tua principale difficoltà</h1><p class="muted mt-s">Su cosa vuoi lavorare per primo?</p>${opts(DIFF,"diff")}`;dis=OB.diff==null}
  if(s===4){body=`<div class="tiny">Passo 4 di 4</div><h1 class="mt-s">Il tuo obiettivo personale</h1><p class="muted mt-s">Cosa vuoi ottenere con questo percorso?</p>${opts(GOAL,"goal")}`;dis=OB.goal==null}
  if(s===5){body=`<div class="logo">${I("chart")}</div><h1>Autovalutazione iniziale</h1><p class="muted mt-s">12 affermazioni sulle tue capacità comunicative e sociali. Indica quanto ti rappresentano.</p><div class="card mt small muted">Questo test è un'autovalutazione personale e indicativa: misura la percezione che hai oggi di te, non un giudizio oggettivo. Lo ripeterai alla fine della sfida per confrontare i risultati.</div>`;cta="Inizia il test"}
  return `<div class="onb screen">${s<5?dots:""}<div class="grow">${body}</div><div class="row mt">${s>1?`<button class="btn btn-s auto" onclick="A.obBack()">${I("left")}</button>`:""}<button class="btn btn-p" ${dis?"disabled":""} onclick="A.obNext()">${cta||"Continua"}</button></div></div>`;
}
function testView(){
  const q=TEST[OB.qi],v=OB.ans[OB.qi];
  return `<div class="onb screen"><div class="row between"><div class="tiny">${OB.mode==="final"?"Test finale":"Autovalutazione"} · ${OB.qi+1} / ${TEST.length}</div><span class="pill">${esc(AREAS[q.a])}</span></div><div class="mt-s">${bar((OB.qi)/TEST.length*100,true)}</div><div class="grow" style="display:flex;flex-direction:column;justify-content:center"><h1 class="serif" style="font-size:28px;line-height:1.3">«${esc(q.q)}»</h1><div class="mt">${SCALE.map((t,i)=>`<button class="opt ${v===i?"sel":""}" onclick="A.ans(${i})"><span class="dot"></span><span>${t}</span></button>`).join("")}</div></div><div class="row mt">${OB.qi>0?`<button class="btn btn-s auto" onclick="A.qBack()">${I("left")}</button>`:`<button class="btn btn-s auto" onclick="A.qExit()">${I("x")}</button>`}<button class="btn btn-p" ${v==null?"disabled":""} onclick="A.qNext()">${OB.qi===TEST.length-1?"Vedi il risultato":"Avanti"}</button></div></div>`;
}
function scoreTest(ans){
  const areas={};Object.keys(AREAS).forEach(k=>areas[k]=[]);
  TEST.forEach((q,i)=>areas[q.a].push(ans[i]/4*100));
  const out={};Object.keys(areas).forEach(k=>out[k]=Math.round(areas[k].reduce((a,b)=>a+b,0)/areas[k].length));
  return {score:Math.round(ans.reduce((a,b)=>a+b,0)/(TEST.length*4)*100),areas:out,date:today(),ans:ans.slice()};
}
const weakAreas=t=>Object.entries(t.areas).sort((a,b)=>a[1]-b[1]).slice(0,3);
const AREA_TIP={mind:"Moduli 01 e 02: smetti di mettere gli altri sul piedistallo.",fear:"Modulo 02: abitua il cervello con richieste di informazioni.",talk:"Modulo 06: ramificazione, associazione e FORD.",conn:"Moduli 04 e 05: generosità sociale e connessione interna.",body:"Moduli 09 e 10: postura aperta, sguardo e voce modulata.",attr:"Moduli 07, 11 e 12: umorismo, segnali e intenzione."};
function resultView(t,isFinal){
  const label=t.score>=80?"Comunicatore avanzato":t.score>=60?"Buona base sociale":t.score>=40?"Potenziale da sbloccare":"All'inizio del percorso";
  return `<div class="screen stack"><div class="tiny">${isFinal?"Risultato del test finale":"Il tuo punto di partenza"}</div><div class="card hero row" style="gap:20px">${ring(t.score,104)}<div><div class="tiny">Punteggio indicativo</div><h2 class="mt-s">${label}</h2><p class="small muted mt-s">Autovalutazione del ${fmtDate(t.date)}</p></div></div>
  <div class="card"><h3>Profilo per area</h3><div class="cmp mt">${Object.entries(t.areas).map(([k,v])=>`<div><div class="lab"><span>${AREAS[k]}</span><b>${v}</b></div>${bar(v)}</div>`).join("")}</div></div>
  <div class="card"><h3>Principali aree di miglioramento</h3><div class="stack-s mt">${weakAreas(t).map(([k,v])=>`<div class="row" style="align-items:flex-start">${I("target","red")}<div><b>${AREAS[k]}</b> <span class="muted small">· ${v}/100</span><div class="small muted">${AREA_TIP[k]}</div></div></div>`).join("")}</div></div>
  <button class="btn btn-p" onclick="A.finishTest()">${isFinal?"Confronta i risultati":"Entra nella tua dashboard"} ${I("arrow")}</button></div>`;
}

/* ---------- HOME ---------- */
const QUOTES=["Il disagio è il tuo migliore amico: oggi cercalo di proposito.","Vai anche con la paura. L'importante è andare.","Non è quello che dici, è come lo dici.","Più ripeti qualcosa, più diventi bravo a farlo.","Nessuno è sopra di te. Tratta tutti da pari a pari.","Le persone si connettono con persone simili.","Più impari a divertirti, più impari a divertire gli altri.","La seduzione è un gioco: più lo giochi, più diventi bravo.","Resta presente: più pensi a cosa dire, meno argomenti hai.","Il silenzio non è un nemico: chi sa di avere valore non ha fretta."];
function home(){
  const xp=xpTotal(),L=levelOf(xp),N=nextLevel(L),nd=nextDay(),nl=nextLesson(),h=new Date().getHours();
  const greet=h<12?"Buongiorno":h<18?"Buon pomeriggio":"Buonasera";
  const doy=Math.floor((Date.now()-new Date(new Date().getFullYear(),0,0))/864e5);
  const lvlP=N?Math.round((xp-L.min)/(N.min-L.min)*100):100;
  const mission=nd>=0?CHALLENGE[nd]:null;
  return `<div class="screen stack">
  <div class="row between"><div><div class="tiny">${greet}</div><h1 class="mt-s">${esc(S.name)}</h1></div><button class="av" onclick="A.go('#/profilo')" aria-label="Profilo">${esc(initials(S.name))}</button></div>
  <p class="muted serif" style="font-size:18px;font-style:italic">«${QUOTES[doy%QUOTES.length]}»</p>
  <div class="card hero"><div class="row" style="gap:18px">${ring(overall())}<div style="flex:1"><div class="tiny">Avanzamento generale</div><div class="mt-s small muted">${lessonsDone()} di ${ALL_LESSONS.length} lezioni · ${daysDone()} di 21 missioni</div><div class="mt-s">${bar(overall(),true)}</div></div></div>
  <button class="btn btn-p mt" onclick="A.continuePath()">Continua il tuo percorso ${I("arrow")}</button></div>
  <div class="grid2">
   <div class="stat">${I("zap")}<b>${xp}</b><span>Punti XP</span></div>
   <div class="stat">${I("flame")}<b>${streak()}</b><span>Giorni consecutivi</span></div>
   <div class="stat">${I("crown")}<b>Liv. ${L.n}</b><span>${L.t}</span></div>
   <div class="stat">${I("book")}<b>${lessonsDone()}</b><span>Lezioni completate</span></div>
  </div>
  <div class="card"><div class="row between"><h3>Livello ${L.n} · ${L.t}</h3><span class="small muted">${N?(N.min-xp)+" XP al prossimo":"Livello massimo"}</span></div><div class="mt-s">${bar(lvlP)}</div></div>
  ${mission?`<div class="card tap" onclick="A.go('#/sfida/${nd}')"><div class="row between"><span class="pill red">${I("target")} Missione del giorno</span><span class="small muted">${I("clock")} ${mission.time}</span></div><h2 class="mt">Giorno ${nd+1} — ${esc(mission.t)}</h2><p class="muted mt-s">${esc(mission.goal)}</p><div class="row between mt"><span class="small muted">+100 XP</span><span class="row small" style="color:#ff8095;gap:4px">Apri la missione ${I("right")}</span></div></div>`
   :`<div class="card tap hero" onclick="A.go('#/certificato')"><span class="pill red">${I("trophy")} Sfida completata</span><h2 class="mt">Hai completato i 21 giorni</h2><p class="muted mt-s">Visualizza il tuo certificato digitale.</p></div>`}
  <div class="card"><div class="row between"><h3>Sfida dei 21 giorni</h3><span class="small muted">${daysDone()}/21</span></div><div class="mt-s">${bar(daysDone()/21*100)}</div><div class="row mt" style="gap:5px">${CHALLENGE.map((c,i)=>`<i style="flex:1;height:22px;border-radius:5px;background:${dayDone(i)?"var(--red)":dayAvail(i)?"#3a1a20":"#222"}"></i>`).join("")}</div></div>
  <div class="row between mt"><h3>Strumenti di allenamento</h3><button class="btn-g small" onclick="A.go('#/pratica')">Tutti</button></div>
  <div class="grid2">${TOOLS.slice(0,4).map(t=>`<div class="card tap" style="padding:15px" onclick="A.go('${t.r}')">${I(t.i,"red")}<h3 class="mt-s" style="font-size:14.5px">${t.t}</h3></div>`).join("")}</div>
  <div class="row between mt"><h3>Traguardi</h3><span class="small muted">${Object.keys(S.ach).length}/${ACHIEVEMENTS.length}</span></div>
  <div class="grid3">${ACHIEVEMENTS.map(medal).join("")}</div>
  </div>`;
}
const medal=a=>`<div class="medal ${S.ach[a.id]?"on":""}" title="${esc(a.d)}"><div class="m">${I(S.ach[a.id]?a.icon:"lock")}</div><b>${a.t}</b><span>${S.ach[a.id]?fmtDate(S.ach[a.id]):a.d}</span></div>`;
const initials=n=>(n||"?").trim().split(/\s+/).slice(0,2).map(w=>w[0]).join("").toUpperCase();

/* ---------- GUIDA ---------- */
function guide(){
  const favs=S.favs.map(lessonById).filter(Boolean);
  return `<div class="screen">${top("Guida completa")}<p class="muted" style="margin-top:-8px">Tema Seducente · 13 moduli · ${ALL_LESSONS.length} lezioni</p>
  ${favs.length?`<div class="mt"><div class="tiny">Preferiti</div><div class="card list mt-s">${favs.map(l=>`<div class="li" onclick="A.go('#/lezione/${l.id}')"><div class="num">${I("bookmark")}</div><div class="grow"><b>${esc(l.title)}</b><div class="small muted">Modulo ${l.mod.n}</div></div>${I("right","chev")}</div>`).join("")}</div></div>`:""}
  <div class="stack mt">${MODULES.map(m=>{const d=m.lessons.filter(l=>S.lessons[l.id]).length,p=Math.round(d/m.lessons.length*100);return `<div class="card tap" onclick="A.go('#/guida/${m.id}')"><div class="row"><div class="num" style="width:46px;height:46px;border-radius:13px;background:${p===100?"var(--red)":"var(--card2)"};display:grid;place-items:center;color:${p===100?"#fff":"var(--red)"}">${p===100?I("check"):I(m.icon)}</div><div style="flex:1;min-width:0"><div class="tiny">Modulo ${m.n}</div><h3>${esc(m.title)}</h3></div><span class="small muted">${d}/${m.lessons.length}</span></div><div class="mt-s">${bar(p,true)}</div></div>`}).join("")}</div></div>`;
}
function moduleView(id){
  const m=MODULES.find(x=>x.id===id);if(!m)return guide();
  return `<div class="screen">${top("Modulo "+m.n,"#/guida")}<h1 class="serif">${esc(m.title)}</h1><p class="muted mt-s">${m.lessons.length} lezioni · ${m.lessons.reduce((a,l)=>a+readMin(l),0)} min totali</p>
  <div class="card list mt">${m.lessons.map((l,i)=>`<div class="li" onclick="A.go('#/lezione/${l.id}')"><div class="num ${S.lessons[l.id]?"done":""}">${S.lessons[l.id]?I("check"):i+1}</div><div class="grow"><b>${esc(l.title)}</b><div class="small muted">${readMin(l)} min di lettura${S.favs.includes(l.id)?" · Preferito":""}</div></div>${I("right","chev")}</div>`).join("")}</div></div>`;
}
function lessonView(id){
  const l=lessonById(id);if(!l)return guide();
  const m=l.mod,idx=m.lessons.indexOf(l),gi=ALL_LESSONS.indexOf(l),prev=ALL_LESSONS[gi-1],next=ALL_LESSONS[gi+1],done=!!S.lessons[id],fav=S.favs.includes(id);
  const qz=S.quiz[id]||{};
  return `<div class="screen">${top("Modulo "+m.n,"#/guida/"+m.id,`<button class="icon-btn ${fav?"on":""}" onclick="A.fav('${id}')" aria-label="Preferiti">${I("bookmark")}</button>`)}
  <div class="row between small muted"><span>Lezione ${idx+1} di ${m.lessons.length}</span><span class="row" style="gap:5px">${I("clock")} ${readMin(l)} min</span></div>
  <div class="mt-s">${bar((idx+(done?1:0))/m.lessons.length*100,true)}</div>
  <h1 class="serif mt">${esc(l.title)}</h1>
  <div class="mt"><span class="tag o">${I("book")} Contenuto originale</span></div>
  <div class="orig mt">${l.o.map(p=>`<p>${esc(p)}</p>`).join("")}</div>
  <div class="card mt"><span class="tag x">${I("bulb")} Concetti fondamentali</span><ul class="k mt-s">${l.key.map(k=>`<li>${esc(k)}</li>`).join("")}</ul></div>
  <div class="card mt"><span class="tag x">${I("message")} Esempi pratici aggiuntivi</span><div class="stack-s mt-s">${l.ex.map(e=>`<p style="color:#ddd">${esc(e)}</p>`).join("<hr style='margin:10px 0'>")}</div></div>
  <div class="card mt" style="border-color:#3a1a20"><span class="tag x">${I("target")} Esercizio di applicazione</span><p class="mt-s" style="color:#ddd">${esc(l.task)}</p><button class="btn btn-s mt-s" onclick="A.go('#/pratica/diario/new')">${I("pen")} Annota nel diario</button></div>
  <div class="card mt"><span class="tag x">${I("brain")} Domande di ripasso</span>${l.q.map((q,qi)=>`<div class="mt"><b>${esc(q.q)}</b>${q.a.map((a,ai)=>{let c="";if(qz[qi]!=null){if(ai===q.c)c="right";else if(ai===qz[qi])c="wrong"}return `<button class="quiz-o ${c}" ${qz[qi]!=null?"disabled":""} onclick="A.quiz('${id}',${qi},${ai})">${esc(a)}</button>`}).join("")}${qz[qi]!=null?`<p class="small mt-s ${qz[qi]===q.c?"":"red"}">${qz[qi]===q.c?"Corretto.":"Non esatto: la risposta corretta è evidenziata in verde."}</p>`:""}</div>`).join("")}</div>
  <button class="btn ${done?"btn-s":"btn-p"} mt" ${done?"disabled":""} onclick="A.complete('${id}')">${done?I("check")+" Lezione completata":"Completa lezione · +50 XP"}</button>
  <div class="row mt">${prev?`<button class="btn btn-s" onclick="A.go('#/lezione/${prev.id}')">${I("left")} Precedente</button>`:""}${next?`<button class="btn btn-s" onclick="A.go('#/lezione/${next.id}')">Successiva ${I("right")}</button>`:""}</div></div>`;
}

/* ---------- SFIDA ---------- */
function challenge(){
  return `<div class="screen">${top("Sfida dei 21 giorni")}
  <div class="card hero"><div class="row between"><div><div class="tiny">Il tuo percorso</div><h2 class="mt-s">${daysDone()} di 21 missioni</h2></div>${ring(Math.round(daysDone()/21*100),72)}</div><p class="small muted mt-s">Ogni missione si sblocca completando la precedente. Puoi recuperare i giorni persi in qualsiasi momento: i progressi non si perdono.</p></div>
  ${PHASES.map((ph,pi)=>`<div class="phase-h"><span class="tiny red">${ph.n}</span><h3>${ph.t}</h3></div><div class="path">${CHALLENGE.slice(ph.from,ph.to+1).map((c,k)=>{const i=ph.from+k,st=dayDone(i)?"done":dayAvail(i)?"avail":"lock";return `<div class="node ${st}" ${st!=="lock"?`onclick="A.go('#/sfida/${i}')"`:`onclick="A.locked()"`}><div class="c">${st==="done"?I("check"):st==="lock"?I("lock"):i+1}</div><div style="flex:1;min-width:0"><div class="small muted">Giorno ${i+1}${st==="done"?" · completata":st==="avail"?" · disponibile":""}</div><div class="t" style="font-weight:600">${esc(c.t)}</div></div>${st!=="lock"?I("right","chev"):""}</div>`}).join("")}</div>`).join("")}
  ${daysDone()>=21?`<button class="btn btn-p mt" onclick="A.go('#/certificato')">${I("award")} Il tuo certificato</button>`:""}</div>`;
}
function dayView(i){
  i=+i;const c=CHALLENGE[i];if(!c)return challenge();
  if(!dayAvail(i))return challenge();
  const done=dayDone(i),ck=S.checks[i]||[],d=S.days[i]||{},l=lessonById(c.ref),draft=S["draft"+i]||{};
  const allChecked=c.check.every((_,k)=>ck[k]);
  const needFinal=i===20&&!S.test.final;
  const diffSel=done?d.diff:draft.diff;
  const ph=PHASES.find(p=>i>=p.from&&i<=p.to);
  return `<div class="screen">${top("Giorno "+(i+1)+" di 21","#/sfida")}
  <div class="row wrap" style="gap:8px"><span class="pill red">${ph.n} · ${ph.t}</span><span class="pill">${I("clock")} ${c.time}</span><span class="pill">${I("zap")} 100 XP</span>${done?`<span class="pill ok">${I("check")} Completata</span>`:""}</div>
  <h1 class="serif mt">${esc(c.t)}</h1><p class="muted mt-s serif" style="font-size:18px;font-style:italic">${esc(c.intro)}</p>
  <div class="card mt"><div class="tiny">Obiettivo della giornata</div><p class="mt-s"><b>${esc(c.goal)}</b></p></div>
  <div class="card mt"><span class="tag x">${I("bulb")} Spiegazione</span><p class="mt-s" style="color:#ddd">${esc(c.theory)}</p>
   ${l?`<div class="card mt-s tap" style="background:var(--card2);padding:13px" onclick="A.go('#/lezione/${l.id}')"><div class="row"><span class="tag o">${I("book")} Tema Seducente</span></div><div class="row between mt-s"><span class="small"><b>Modulo ${l.mod.n}</b> · ${esc(l.title)}</span>${I("right","chev")}</div></div>`:""}</div>
  <div class="card mt" style="border-color:#3a1a20"><span class="tag x">${I("target")} Missione pratica</span><p class="mt-s"><b>${esc(c.mission)}</b></p>
   <div class="mt-s">${c.check.map((t,k)=>`<div class="check ${ck[k]?"on":""}" onclick="A.check(${i},${k})"><div class="box">${I("check")}</div><span>${esc(t)}</span></div>`).join("")}</div>
   ${i===20?`<button class="btn btn-s mt-s" onclick="A.startTest('final')">${I("chart")} ${S.test.final?"Rifai il test finale":"Fai il test finale"}</button>`:""}
   ${i===0&&S.test.initial?`<button class="btn btn-s mt-s" onclick="A.go('#/pratica/test')">${I("chart")} Rivedi il test iniziale (${S.test.initial.score}/100)</button>`:""}</div>
  <div class="card mt"><span class="tag x">${I("message")} Esempio concreto</span><p class="mt-s" style="color:#ddd">${esc(c.example)}</p></div>
  <div class="card mt"><label class="lbl">La tua riflessione personale</label><textarea id="refl" class="inp" rows="4" placeholder="Com'è andata? Cosa hai provato? Cosa hai imparato?" ${done?"":`oninput="A.draft(${i},'refl',this.value)"`} ${done?"readonly":""}>${esc(done?d.refl:draft.refl||"")}</textarea>
   <label class="lbl mt">Quanto è stata difficile?</label><div class="scale">${[1,2,3,4,5].map(n=>`<button class="${diffSel===n?"sel":""}" ${done?"disabled":""} onclick="A.diff(${i},${n})">${n}</button>`).join("")}</div><div class="row between small muted mt-s"><span>Facile</span><span>Molto difficile</span></div></div>
  ${done?`<p class="small muted mt" style="text-align:center">Completata il ${fmtDate(d.date)}</p>`:`<button class="btn btn-p mt" ${allChecked&&!needFinal?"":"disabled"} onclick="A.completeDay(${i})">Completa missione · +100 XP</button><p class="small muted mt-s" style="text-align:center">${needFinal?"Completa prima il test finale.":allChecked?"Tutto pronto.":"Spunta tutti i punti della checklist per completare la missione."}</p>`}
  <div class="row mt">${i>0?`<button class="btn btn-s" onclick="A.go('#/sfida/${i-1}')">${I("left")} Giorno ${i}</button>`:""}${i<20&&dayAvail(i+1)?`<button class="btn btn-s" onclick="A.go('#/sfida/${i+1}')">Giorno ${i+2} ${I("right")}</button>`:""}</div></div>`;
}

/* ---------- PRATICA ---------- */
const TOOLS=[
 {t:"Simulatore di conversazione",d:"Oltre 30 scenari con feedback",i:"message",r:"#/pratica/sim"},
 {t:"Generatore di argomenti",d:"Spunti per ogni contesto",i:"bulb",r:"#/pratica/argomenti"},
 {t:"Diario sociale",d:"Registra esperienze e progressi",i:"pen",r:"#/pratica/diario"},
 {t:"Allenamento vocale",d:"Dizione, ritmo, pause e cronometro",i:"mic",r:"#/pratica/voce"},
 {t:"Test del carisma",d:"Confronta iniziale e finale",i:"chart",r:"#/pratica/test"}];
function practice(){
  const stats={"#/pratica/sim":Object.keys(S.scen).length+"/"+SCENARIOS.length,"#/pratica/argomenti":"5 contesti","#/pratica/diario":S.journal.length+" note","#/pratica/voce":Object.keys(S.voice).length+"/"+VOICE.length,"#/pratica/test":S.test.final?"Completato":"In corso"};
  return `<div class="screen">${top("Pratica")}<p class="muted" style="margin-top:-8px">Allena ogni giorno le abilità che impari nella guida.</p><div class="stack mt">${TOOLS.map(t=>`<div class="card tap row" onclick="A.go('${t.r}')"><div class="num" style="width:48px;height:48px;border-radius:14px;background:var(--redbg);color:var(--red);display:grid;place-items:center">${I(t.i)}</div><div style="flex:1;min-width:0"><h3>${t.t}</h3><div class="small muted">${t.d}</div></div><span class="small muted">${stats[t.r]}</span></div>`).join("")}</div></div>`;
}
let simCat=-1;
function simList(){
  const list=SCENARIOS.map((s,i)=>({s,i})).filter(x=>simCat<0||x.s.c===simCat);
  return `<div class="screen">${top("Simulatore","#/pratica")}
  <div class="card row" style="gap:16px"><div style="flex:1"><div class="tiny">Risposte ottimali</div><h2 class="mt-s">${scenOptimal()} / ${SCENARIOS.length}</h2></div><div class="small muted" style="text-align:right">${Object.keys(S.scen).length} scenari affrontati<br>+10 XP per risposta ottimale</div></div>
  <div class="chips mt"><button class="chip ${simCat<0?"on":""}" onclick="A.simCat(-1)">Tutti</button>${SCEN_CATS.map((c,i)=>`<button class="chip ${simCat===i?"on":""}" onclick="A.simCat(${i})">${c}</button>`).join("")}</div>
  <div class="card list mt">${list.map(({s,i})=>{const a=S.scen[i],sc=a!=null?s.o[a][1]:null;return `<div class="li" onclick="A.go('#/pratica/sim/${i}')"><div class="num ${sc===2?"done":""}">${sc===2?I("check"):sc!=null?I("refresh"):i+1}</div><div class="grow"><div class="small muted">${SCEN_CATS[s.c]}</div><div style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(s.s)}</div></div>${I("right","chev")}</div>`}).join("")}</div></div>`;
}
let simPick=null;
function simView(i){
  i=+i;const s=SCENARIOS[i];if(!s)return simList();
  const pick=simPick&&simPick.i===i?simPick.c:null;
  const first=S.scen[i];
  let fb="";
  if(pick!=null){const o=s.o[pick],best=s.o.findIndex(x=>x[1]===2);const cls=o[1]===2?"good":o[1]===1?"mid":"bad";
    fb=`<div class="fb ${cls} mt"><b>${o[1]===2?"Risposta efficace":o[1]===1?"Risposta migliorabile":"Risposta poco efficace"}</b><p class="mt-s small" style="color:#ddd">${esc(o[2])}</p>${o[1]!==2?`<hr style="margin:12px 0"><p class="small"><b>La risposta più adatta:</b> «${esc(s.o[best][0])}»</p><p class="small muted mt-s">${esc(s.o[best][2])}</p>`:""}</div>
    <div class="row mt"><button class="btn btn-s" onclick="A.simRetry(${i})">${I("refresh")} Riprova</button><button class="btn btn-p" onclick="A.simNext(${i})">Prossimo ${I("right")}</button></div>`}
  return `<div class="screen">${top(SCEN_CATS[s.c],"#/pratica/sim",`<span class="small muted">${i+1}/${SCENARIOS.length}</span>`)}
  <div class="card"><div class="chat-head"><div class="av">${I("user")}</div><div><b>Lei</b><div class="small muted">${pick!=null?"ha letto":"in linea"}</div></div></div>
  <div class="chat"><div class="bub sys">${esc(s.s)}</div><div class="bub her">${esc(s.m)}</div>${pick!=null?`<div class="bub me">${esc(s.o[pick][0])}</div>`:""}</div></div>
  ${pick==null?`<div class="tiny mt">Scegli la tua risposta</div>${s.o.map((o,k)=>`<button class="opt" onclick="A.simAns(${i},${k})"><span class="pill" style="min-width:28px;justify-content:center">${"ABC"[k]}</span><span>${esc(o[0])}</span></button>`).join("")}${first!=null?`<p class="small muted mt-s">Hai già affrontato questo scenario: la prima risposta è quella che conta per gli XP.</p>`:""}`:fb}</div>`;
}
let topicCtx=Object.keys(TOPICS)[0],topicIdx=0;
function topicsView(){
  const arr=TOPICS[topicCtx],t=arr[topicIdx%arr.length];
  return `<div class="screen">${top("Generatore di argomenti","#/pratica")}
  <div class="tiny">Contesto</div><div class="chips mt-s">${Object.keys(TOPICS).map(k=>`<button class="chip ${k===topicCtx?"on":""}" onclick="A.topicCtx('${k.replace(/'/g,"\\'")}')">${k}</button>`).join("")}</div>
  <div class="card hero mt" style="min-height:240px;display:flex;flex-direction:column" id="topiccard"><span class="pill red" style="align-self:flex-start">${I("bulb")} ${esc(t[0])}</span><h2 class="serif mt" style="font-size:24px;line-height:1.35;flex:1">${esc(t[1])}</h2><hr><div class="tiny">Come svilupparlo</div><p class="mt-s small" style="color:#ddd">${esc(t[2])}</p></div>
  <button class="btn btn-p mt" onclick="A.topicNew()">${I("refresh")} Nuovo suggerimento</button>
  <div class="card mt small muted"><b style="color:var(--w)">Tecniche dalla guida</b><p class="mt-s"><b>Ramificazione:</b> approfondisci un tema in sottotemi con domande aperte. <b>Associazione:</b> «A cosa mi fa pensare questa parola?». <b>FORD:</b> Famiglia, Occupazione, Ricreazione, Sogni.</p></div></div>`;
}
/* Diario */
const JF=[["exp","Esperienza sociale","Cosa è successo? Descrivi la situazione (senza nomi o dati di altre persone)."],["diff","Difficoltà incontrate","Cosa ti ha messo in difficoltà?"],["result","Risultati ottenuti","Cosa è andato bene?"],["learn","Lezioni apprese","Cosa hai imparato?"],["improve","Aspetti da migliorare","Cosa farai diversamente la prossima volta?"]];
function journal(){
  const js=S.journal.slice().sort((a,b)=>b.id-a.id);
  return `<div class="screen">${top("Diario sociale","#/pratica",`<button class="icon-btn" onclick="A.go('#/pratica/diario/new')" aria-label="Nuova nota">${I("plus")}</button>`)}
  ${js.length?`<div class="stack">${js.map(j=>`<div class="card tap" onclick="A.go('#/pratica/diario/${j.id}')"><div class="row between"><span class="small muted">${fmtDate(j.date)}</span><span class="pill">Sicurezza ${j.conf}/10</span></div><h3 class="mt-s">${esc(j.title||"Esperienza")}</h3><p class="small muted mt-s" style="display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden">${esc(j.exp)}</p></div>`).join("")}</div>`
  :`<div class="card empty">${I("pen")}<h3 style="color:var(--w)">Il tuo diario è vuoto</h3><p class="small mt-s">Registra le tue esperienze sociali per vedere i progressi nel tempo.</p><button class="btn btn-p mt" onclick="A.go('#/pratica/diario/new')">${I("plus")} Nuova annotazione</button></div>`}
  <p class="small muted mt" style="text-align:center">Prima annotazione di ogni giorno: +15 XP</p></div>`;
}
function journalEdit(id){
  const j=id==="new"?{id:0,date:today(),title:"",conf:5,exp:"",diff:"",result:"",learn:"",improve:""}:S.journal.find(x=>String(x.id)===String(id));
  if(!j)return journal();
  return `<div class="screen">${top(id==="new"?"Nuova annotazione":"Modifica annotazione","#/pratica/diario",id!=="new"?`<button class="icon-btn" onclick="A.jDel(${j.id})" aria-label="Elimina">${I("trash")}</button>`:"")}
  <div class="stack"><div><label class="lbl">Titolo</label><input id="j_title" class="inp" maxlength="80" placeholder="Es. Conversazione in palestra" value="${esc(j.title)}"></div>
  <div><label class="lbl">Data</label><input id="j_date" type="date" class="inp" value="${esc(j.date)}"></div>
  <div><label class="lbl">Livello di sicurezza percepito: <b id="confv" style="color:var(--w)">${j.conf}</b>/10</label><input id="j_conf" type="range" min="1" max="10" value="${j.conf}" style="width:100%;accent-color:#C41E3A" oninput="document.getElementById('confv').textContent=this.value"></div>
  ${JF.map(([k,l,p])=>`<div><label class="lbl">${l}</label><textarea id="j_${k}" class="inp" rows="3" placeholder="${esc(p)}">${esc(j[k])}</textarea></div>`).join("")}
  <button class="btn btn-p" onclick="A.jSave('${id}')">${I("check")} Salva annotazione</button></div></div>`;
}
/* Voce */
let timer={id:null,left:0,total:0,run:false,h:null};
function voiceList(){
  return `<div class="screen">${top("Allenamento vocale","#/pratica")}<p class="muted" style="margin-top:-8px">Esercizi guidati con cronometro. Leggi sempre ad alta voce.</p>
  <div class="card list mt">${VOICE.map(v=>`<div class="li" onclick="A.go('#/pratica/voce/${v.id}')"><div class="num ${S.voice[v.id]?"done":""}">${S.voice[v.id]?I("check"):I("mic")}</div><div class="grow"><div class="small muted">${v.cat} · ${Math.round(v.sec/60*10)/10} min</div><b>${esc(v.t)}</b></div>${I("right","chev")}</div>`).join("")}</div>
  <div class="card mt"><h3>Cronometro libero</h3><p class="small muted mt-s">Per allenare storie, apripista o letture personali.</p><button class="btn btn-s mt-s" onclick="A.go('#/pratica/voce/free')">${I("clock")} Apri il cronometro</button></div></div>`;
}
const fmtT=s=>String(Math.floor(s/60)).padStart(2,"0")+":"+String(s%60).padStart(2,"0");
function voiceView(id){
  const free=id==="free",v=free?{id:"free",cat:"Cronometro",t:"Cronometro libero",sec:0,steps:[],text:""}:VOICE.find(x=>x.id===id);
  if(!v)return voiceList();
  if(timer.id!==id){stopTimer();timer={id,left:v.sec,total:v.sec,run:false,el:0}}
  const disp=free?fmtT(timer.el||0):fmtT(timer.left);
  return `<div class="screen">${top(v.cat,"#/pratica/voce")}<h1 class="serif">${esc(v.t)}</h1>
  ${v.steps.length?`<div class="card mt"><div class="tiny">Istruzioni</div><ol class="mt-s" style="padding-left:20px;color:#ddd">${v.steps.map(s=>`<li style="margin:6px 0">${esc(s)}</li>`).join("")}</ol></div><div class="card mt" style="border-color:#3a1a20"><div class="tiny">Testo da leggere</div><p class="serif mt-s" style="font-size:20px;line-height:1.5">${esc(v.text)}</p></div>`:""}
  <div class="card mt"><div class="timer" id="tdisp">${disp}</div>${free?"":`<div class="mt-s">${bar(timer.total?(timer.total-timer.left)/timer.total*100:0,true)}</div>`}
  <div class="row mt"><button class="btn btn-s auto" onclick="A.tReset()" aria-label="Azzera">${I("reset")}</button><button class="btn btn-p" id="tbtn" onclick="A.tToggle()">${timer.run?I("pause")+" Pausa":I("play")+" "+(free?"Avvia":"Avvia esercizio")}</button></div></div>
  ${free?"":`<button class="btn ${S.voice[v.id]?"btn-s":"btn-s"} mt" ${S.voice[v.id]?"disabled":""} onclick="A.vDone('${v.id}')">${S.voice[v.id]?I("check")+" Esercizio completato":"Segna come completato · +20 XP"}</button>`}</div>`;
}
function stopTimer(){clearInterval(timer.h);timer.run=false}
function tick(){
  if(timer.id==="free"){timer.el=(timer.el||0)+1}else{timer.left=Math.max(0,timer.left-1)}
  const d=document.getElementById("tdisp");if(!d){stopTimer();return}
  d.textContent=timer.id==="free"?fmtT(timer.el):fmtT(timer.left);
  const b=document.querySelector(".card .bar i");if(b&&timer.total)b.style.width=((timer.total-timer.left)/timer.total*100)+"%";
  if(timer.id!=="free"&&timer.left===0){stopTimer();toast("Tempo scaduto");const id=timer.id;if(!S.voice[id]){S.voice[id]=today();award("V:"+id,20)}render()}
}
/* Test del carisma */
function testHub(){
  const a=S.test.initial,f=S.test.final,canFinal=daysDone()>=20;
  let chart="";
  if(a){chart=`<div class="card mt"><div class="row between"><h3>Confronto per area</h3><div class="legend"><span><i style="background:#5a5a5a"></i>Iniziale</span>${f?`<span><i style="background:var(--red)"></i>Finale</span>`:""}</div></div><div class="cmp mt">${Object.keys(AREAS).map(k=>`<div><div class="lab"><span>${AREAS[k]}</span><span class="muted">${a.areas[k]}${f?` → <b style="color:var(--w)">${f.areas[k]}</b>`:""}</span></div><div class="bars"><div class="bar thin"><i class="b" data-w="${a.areas[k]}" style="background:#5a5a5a"></i></div>${f?`<div class="bar thin"><i data-w="${f.areas[k]}"></i></div>`:""}</div></div>`).join("")}</div></div>`}
  const diff=f&&a?f.score-a.score:null;
  return `<div class="screen">${top("Test del carisma","#/pratica")}
  <div class="grid2"><div class="card" style="text-align:center"><div class="tiny">Iniziale</div><div style="display:grid;place-items:center" class="mt-s">${ring(a?a.score:0,90)}</div><div class="small muted mt-s">${a?fmtDate(a.date):"—"}</div></div>
  <div class="card" style="text-align:center"><div class="tiny">Finale</div><div style="display:grid;place-items:center" class="mt-s">${f?ring(f.score,90):`<div class="ring" style="display:grid;place-items:center;width:90px;height:90px;border-radius:50%;border:6px solid #262626;color:var(--g2)">${I("lock")}</div>`}</div><div class="small muted mt-s">${f?fmtDate(f.date):"Dopo la sfida"}</div></div></div>
  ${diff!=null?`<div class="card hero mt row"><div style="flex:1"><div class="tiny">La tua evoluzione</div><h2 class="mt-s">${diff>=0?"+":""}${diff} punti</h2><p class="small muted mt-s">${diff>0?"La percezione delle tue capacità è cresciuta. Continua ad allenarti.":"Il confronto onesto è il primo passo: rivedi le aree più basse e ripeti le missioni chiave."}</p></div>${I("chart","red")}</div>`:""}
  ${chart}
  <div class="card mt">${f?`<p class="small muted">Puoi ripetere il test finale quando vuoi per aggiornare il confronto.</p><button class="btn btn-s mt-s" onclick="A.startTest('final')">${I("refresh")} Ripeti il test finale</button>`:canFinal?`<p class="small muted">Hai raggiunto il giorno 21: è il momento del test finale.</p><button class="btn btn-p mt-s" onclick="A.startTest('final')">Fai il test finale</button>`:`<p class="small muted">Il test finale si sblocca al Giorno 21 della sfida (${daysDone()}/20 missioni completate).</p>`}</div>
  ${a?`<button class="btn btn-g mt" style="width:100%" onclick="A.viewInitial()">Rivedi le aree di miglioramento iniziali</button>`:""}</div>`;
}

/* ---------- PROFILO ---------- */
function profile(){
  const xp=xpTotal(),L=levelOf(xp),favs=S.favs.map(lessonById).filter(Boolean),o=S.onb||{};
  const scens=Object.keys(S.scen).length;
  return `<div class="screen">${top("Profilo")}
  <div class="card hero" style="text-align:center"><div class="av lg" style="margin:0 auto">${esc(initials(S.name))}</div><h1 class="mt">${esc(S.name)}</h1><p class="muted">Livello ${L.n} · ${L.t}</p><button class="btn btn-g small" onclick="A.editName()">${I("pen")} Modifica nome</button></div>
  <div class="grid3 mt">
   <div class="stat">${I("zap")}<b>${xp}</b><span>XP totali</span></div>
   <div class="stat">${I("flame")}<b>${streak()}</b><span>Giorni di fila</span></div>
   <div class="stat">${I("calendar")}<b>${S.act.length}</b><span>Giorni attivi</span></div>
   <div class="stat">${I("book")}<b>${lessonsDone()}</b><span>Lezioni</span></div>
   <div class="stat">${I("target")}<b>${daysDone()}</b><span>Missioni</span></div>
   <div class="stat">${I("award")}<b>${Object.keys(S.ach).length}</b><span>Medaglie</span></div></div>
  <div class="row between mt"><h3>Medaglie</h3></div><div class="grid3 mt-s">${ACHIEVEMENTS.map(medal).join("")}</div>
  <div class="card mt"><h3>Risultati dei test</h3><div class="row mt-s between"><span class="muted">Autovalutazione iniziale</span><b>${S.test.initial?S.test.initial.score+"/100":"—"}</b></div><div class="row mt-s between"><span class="muted">Test finale</span><b>${S.test.final?S.test.final.score+"/100":"Non ancora"}</b></div><button class="btn btn-s mt" onclick="A.go('#/pratica/test')">${I("chart")} Vedi il confronto</button></div>
  <div class="card mt"><h3>Statistiche personali</h3>${[["Record di giorni consecutivi",bestStreak()],["Scenari affrontati",scens+"/"+SCENARIOS.length],["Risposte ottimali nel simulatore",scenOptimal()],["Esercizi vocali completati",Object.keys(S.voice).length+"/"+VOICE.length],["Annotazioni nel diario",S.journal.length],["Avanzamento generale",overall()+"%"],["Sicurezza sociale dichiarata",o.conf!=null?CONF[o.conf].split(":")[0]:"—"],["Difficoltà principale",o.diff!=null?DIFF[o.diff]:"—"],["Obiettivo",o.goal!=null?GOAL[o.goal]:"—"],["Membro dal",fmtDate(S.created)]].map(([k,v])=>`<div class="row between mt-s" style="align-items:flex-start"><span class="muted small">${k}</span><b class="small" style="text-align:right;max-width:55%">${esc(v)}</b></div>`).join("")}</div>
  <div class="card mt"><h3>Lezioni preferite</h3>${favs.length?`<div class="mt-s">${favs.map(l=>`<div class="row between" style="padding:9px 0;cursor:pointer" onclick="A.go('#/lezione/${l.id}')"><span>${esc(l.title)}</span>${I("right","chev")}</div>`).join("")}</div>`:`<p class="small muted mt-s">Tocca l'icona del segnalibro in una lezione per salvarla qui.</p>`}</div>
  ${daysDone()>=21?`<button class="btn btn-p mt" onclick="A.go('#/certificato')">${I("award")} Certificato digitale</button>`:""}
  <button class="btn btn-g mt" style="width:100%;color:#ff8095" onclick="A.resetAsk()">${I("trash")} Azzera i progressi</button>
  <p class="small muted" style="text-align:center;margin-top:8px">Tema Seducente · Alfaseduzione</p></div>`;
}
function certificate(){
  if(daysDone()<21)return challenge();
  const d=S.days[20]&&S.days[20].date;
  return `<div class="screen">${top("Certificato","#/profilo")}
  <div class="cert"><div class="brand">Alfaseduzione</div><div style="display:grid;place-items:center" class="mt">${I("award","red")}</div><div class="tiny mt">Certificato di completamento</div><h1>${esc(S.name)}</h1><p class="muted">ha completato con successo la</p><h2 class="mt-s">Sfida dei 21 giorni — Tema Seducente</h2><p class="muted mt small">Mentalità e sicurezza · Conversazione e connessione · Carisma e attrazione</p><div class="row mt" style="justify-content:center;gap:28px"><div><b>${xpTotal()}</b><div class="small muted">XP</div></div><div><b>Liv. ${levelOf(xpTotal()).n}</b><div class="small muted">${levelOf(xpTotal()).t}</div></div>${S.test.final&&S.test.initial?`<div><b>${S.test.initial.score} → ${S.test.final.score}</b><div class="small muted">Test</div></div>`:""}</div><p class="small muted mt">${fmtDate(d||today())}</p></div>
  <button class="btn btn-p mt noprint" onclick="window.print()">${I("download")} Stampa o salva in PDF</button></div>`;
}

/* ---------- Router ---------- */
let inTest=false,showResult=null;
function render(){
  const app=$("#app"),nav=$("#nav");
  if(inTest){nav.classList.add("hidden");app.innerHTML=showResult?resultView(showResult,OB.mode==="final"):testView();animate();return}
  if(!S.name||!S.test.initial){nav.classList.add("hidden");app.innerHTML=onbView();animate();const n=$("#obname");if(n){n.focus();n.setSelectionRange(n.value.length,n.value.length)}return}
  const h=location.hash||"#/home",p=h.slice(2).split("/");
  let html="",tab=p[0];
  switch(p[0]){
    case "sfida":html=p[1]!=null?dayView(p[1]):challenge();break;
    case "guida":html=p[1]?moduleView(p[1]):guide();break;
    case "lezione":html=lessonView(p[1]);tab="guida";break;
    case "pratica":
      if(p[1]==="sim")html=p[2]!=null?simView(p[2]):simList();
      else if(p[1]==="argomenti")html=topicsView();
      else if(p[1]==="diario")html=p[2]?journalEdit(p[2]):journal();
      else if(p[1]==="voce")html=p[2]?voiceView(p[2]):voiceList();
      else if(p[1]==="test")html=testHub();
      else html=practice();break;
    case "profilo":html=profile();break;
    case "certificato":html=certificate();tab="profilo";break;
    default:html=home();tab="home";
  }
  if(!(p[0]==="pratica"&&p[1]==="voce"&&p[2]))stopTimer();
  app.innerHTML=html;
  nav.classList.remove("hidden");
  nav.innerHTML=`<div class="nav-in">${[["home","home","Home"],["sfida","target","Sfida"],["guida","book","Guida"],["pratica","dumbbell","Pratica"],["profilo","user","Profilo"]].map(([r,i,t])=>`<button class="${tab===r?"on":""}" onclick="A.go('#/${r}')">${I(i)}<span>${t}</span></button>`).join("")}</div>`;
  animate();
}
let lastHash=location.hash;
window.addEventListener("hashchange",()=>{const same=location.hash.split("/").slice(0,2).join("/")===lastHash.split("/").slice(0,2).join("/")&&location.hash.length===lastHash.length;lastHash=location.hash;simPick=null;render();if(!same||true)window.scrollTo(0,0)});

/* ---------- Azioni ---------- */
window.A={
  go(h){if(location.hash===h){render();window.scrollTo(0,0)}else location.hash=h},
  ob(k,i){OB[k]=i;render()},
  obName(v){OB.name=v;const b=document.querySelector(".onb .btn-p");if(b)b.disabled=!v.trim()},
  obNext(){if(OB.step===1&&!OB.name.trim())return;if(OB.step===5){A.startTest("initial");return}OB.step++;render();window.scrollTo(0,0)},
  obBack(){OB.step=Math.max(0,OB.step-1);render()},
  startTest(mode){OB.mode=mode;OB.ans=[];OB.qi=0;inTest=true;showResult=null;render();window.scrollTo(0,0)},
  ans(i){OB.ans[OB.qi]=i;render();setTimeout(()=>{if(inTest&&!showResult&&OB.ans[OB.qi]===i&&OB.qi<TEST.length-1){OB.qi++;render()}},260)},
  qNext(){if(OB.ans[OB.qi]==null)return;if(OB.qi<TEST.length-1){OB.qi++;render()}else{const r=scoreTest(OB.ans);
    if(OB.mode==="initial"){S.name=OB.name.trim()||S.name;S.onb={conf:OB.conf,diff:OB.diff,goal:OB.goal};S.test.initial=r;markActive();save()}
    else{S.test.final=r;save();award("T:final",50)}
    showResult=r;render();window.scrollTo(0,0)}},
  qBack(){OB.qi=Math.max(0,OB.qi-1);render()},
  qExit(){if(OB.mode==="initial"){inTest=false;OB.step=5;render()}else{inTest=false;render()}},
  finishTest(){const m=OB.mode;inTest=false;showResult=null;if(m==="initial"){if(!S.xp["T:initial"]){award("T:initial",50)}location.hash="#/home";render()}else{location.hash=S.days[20]||daysDone()<20?"#/pratica/test":"#/sfida/20";render()}window.scrollTo(0,0)},
  viewInitial(){OB.mode="initial";inTest=true;showResult=S.test.initial;render();A.finishTest=function(){inTest=false;showResult=null;A.finishTest=FT;render()}},
  continuePath(){const l=nextLesson();if(l)A.go("#/lezione/"+l.id);else{const d=nextDay();A.go(d>=0?"#/sfida/"+d:"#/certificato")}},
  fav(id){const i=S.favs.indexOf(id);if(i>=0){S.favs.splice(i,1);toast("Rimossa dai preferiti")}else{S.favs.push(id);toast("Aggiunta ai preferiti")}save();render()},
  quiz(id,qi,ai){S.quiz[id]=S.quiz[id]||{};if(S.quiz[id][qi]!=null)return;S.quiz[id][qi]=ai;save();const l=lessonById(id);if(l.q[qi].c===ai)award("Q:"+id+":"+qi,10);else markActive(),save();render()},
  complete(id){if(S.lessons[id])return;S.lessons[id]=today();award("L:"+id,50);
    const l=lessonById(id),m=l.mod;if(m.lessons.every(x=>S.lessons[x.id]))celebrate({icon:m.icon,kicker:"Modulo completato",title:"Modulo "+m.n+" — "+m.title,text:"Hai completato tutte le lezioni di questo modulo."});
    render()},
  check(i,k){if(S.days[i])return;S.checks[i]=S.checks[i]||[];S.checks[i][k]=!S.checks[i][k];save();render()},
  draft(i,k,v){S["draft"+i]=S["draft"+i]||{};S["draft"+i][k]=v;save()},
  diff(i,n){if(S.days[i])return;S["draft"+i]=S["draft"+i]||{};S["draft"+i].diff=n;save();render()},
  completeDay(i){if(S.days[i]||!dayAvail(i))return;const c=CHALLENGE[i];if(!c.check.every((_,k)=>(S.checks[i]||[])[k]))return;
    const dr=S["draft"+i]||{};S.days[i]={date:today(),refl:(document.getElementById("refl")||{}).value||dr.refl||"",diff:dr.diff||null};delete S["draft"+i];save();
    award("D:"+i,100);
    const ph=PHASES.find(p=>p.to===i);
    if(ph)celebrate({icon:i===20?"trophy":"star",kicker:ph.n+" completata",title:ph.t,text:i===20?"Hai completato la Sfida dei 21 giorni. Il tuo certificato digitale è pronto.":"Hai superato un'intera fase del percorso. La prossima è già sbloccata.",extra:i===20?`<button class="btn btn-s mt" onclick="A.closeCelebration();A.go('#/certificato')">Vedi il certificato</button>`:""});
    else celebrate({icon:"check",kicker:"Missione completata",title:"Giorno "+(i+1)+" — "+c.t,text:"+100 XP. "+(i<20?"Il giorno "+(i+2)+" è ora disponibile.":"")});
    render()},
  closeCelebration(){closeModal();setTimeout(nextCelebration,150)},
  locked(){toast("Completa prima la missione precedente")},
  simCat(c){simCat=c;render()},
  simAns(i,k){simPick={i,c:k};if(S.scen[i]==null){S.scen[i]=k;save();if(SCENARIOS[i].o[k][1]===2)award("S:"+i,10);else{markActive();save()}}render()},
  simRetry(i){simPick=null;render()},
  simNext(i){simPick=null;A.go("#/pratica/sim/"+((i+1)%SCENARIOS.length))},
  topicCtx(k){topicCtx=k;topicIdx=Math.floor(Math.random()*TOPICS[k].length);render()},
  topicNew(){const n=TOPICS[topicCtx].length;let r;do{r=Math.floor(Math.random()*n)}while(n>1&&r===topicIdx%n);topicIdx=r;render();const c=$("#topiccard");if(c){c.style.animation="none";c.offsetHeight;c.style.animation="in .35s"}},
  jSave(id){const g=k=>(document.getElementById("j_"+k)||{}).value||"";
    const e={title:g("title").trim(),date:g("date")||today(),conf:+g("conf")||5};JF.forEach(([k])=>e[k]=g(k).trim());
    if(!e.exp){toast("Descrivi almeno l'esperienza");return}
    if(id==="new"){e.id=Date.now();S.journal.push(e);save();award("J:"+today(),15)||(markActive(),save());toast("Annotazione salvata")}
    else{const j=S.journal.find(x=>String(x.id)===String(id));Object.assign(j,e);save();toast("Annotazione aggiornata")}
    A.go("#/pratica/diario")},
  jDel(id){openModal(`<div class="badge-big" style="width:70px;height:70px;box-shadow:none">${I("trash")}</div><h2>Eliminare l'annotazione?</h2><p class="muted mt-s">L'operazione non può essere annullata.</p><div class="row mt"><button class="btn btn-s" onclick="A.closeModal()">Annulla</button><button class="btn btn-p" onclick="A.jDelOk(${id})">Elimina</button></div>`)},
  jDelOk(id){S.journal=S.journal.filter(x=>x.id!==id);save();closeModal();toast("Annotazione eliminata");A.go("#/pratica/diario")},
  closeModal(){closeModal()},
  tToggle(){if(timer.run){stopTimer()}else{if(timer.id!=="free"&&timer.left===0)timer.left=timer.total;timer.run=true;timer.h=setInterval(tick,1000)}const b=$("#tbtn");if(b)b.innerHTML=timer.run?I("pause")+" Pausa":I("play")+" Riprendi"},
  tReset(){stopTimer();timer.left=timer.total;timer.el=0;render()},
  vDone(id){if(S.voice[id])return;S.voice[id]=today();award("V:"+id,20);render()},
  editName(){openModal(`<h2>Modifica nome</h2><input id="newname" class="inp mt" maxlength="30" value="${esc(S.name)}"><div class="row mt"><button class="btn btn-s" onclick="A.closeModal()">Annulla</button><button class="btn btn-p" onclick="A.saveName()">Salva</button></div>`);setTimeout(()=>{const e=$("#newname");e&&e.focus()},50)},
  saveName(){const v=($("#newname").value||"").trim();if(!v){toast("Il nome non può essere vuoto");return}S.name=v;save();closeModal();render();toast("Nome aggiornato")},
  resetAsk(){openModal(`<div class="badge-big" style="width:70px;height:70px">${I("reset")}</div><h2>Azzerare tutti i progressi?</h2><p class="muted mt-s">Verranno eliminati XP, lezioni, missioni, test, diario e preferiti. L'operazione non può essere annullata.</p><div class="row mt"><button class="btn btn-s" onclick="A.closeModal()">Annulla</button><button class="btn btn-p" onclick="A.resetOk()">Azzera</button></div>`)},
  resetOk(){localStorage.removeItem(KEY);S=blank();Object.assign(OB,{step:0,name:"",conf:null,diff:null,goal:null,ans:[],qi:0,mode:"initial"});closeModal();location.hash="";render();window.scrollTo(0,0)}
};
const FT=A.finishTest;
$("#overlay").addEventListener("click",e=>{if(e.target.id==="overlay"&&!showing)closeModal()});
render();
if(S.name&&S.test.initial)checkAch();
})();

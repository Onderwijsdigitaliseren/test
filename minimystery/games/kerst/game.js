/* Operatie Kerstavond – MiniMystery (6–10 jaar, kerst). Opvolger van Operatie Pakjesavond: zelfde opzet, op de wandelmotor
   van MiniMystery (platform.js, walk.js, kidsmap.js).
   Elf Twinkel is de pakjes-elf van de Kerstman. Haar sneeuwbol laat zien waar de cadeautjes verstopt liggen, maar rendier Flits
   moest niezen en alle sneeuwsterren (6, 8 of 10) vielen eruit. Buiten (met of zonder kaart) ligt op elke plek in de buurt een
   sneeuwster, binnen ligt er in elke kamer een. Elke ster verdien je met een Elfenproef (negentien soorten, twee niveaus).
   Alle sterren terug: de sneeuwbol vullen, samen schudden, en dan laat de bol de laatste aanwijzing zien. Die komt van de ouders
   (knop Hoofdelf, achter een pincode): wat er ligt, een raadsel, de precieze plek en een foto (de kinderen wrijven het glas schoon).
   Lagen van de andere feestwandelingen: bonusstops (bonus.js), hartjes en kaping (crew.js), teamkleur/teamstand en de
   begeleidersknop (party.js), 3D-beloning en winmoment (fx3d.js). Eigen 3D staat in kerst3d.js (openingsfilm, sneeuwbol,
   kerstboom, sleevlucht); zonder WebGL tekent dit bestand de platte versie. Zaakcode KA…, diploma A4.
   Alle speltekst staat in data-nl.js / data-en.js; dit bestand bevat geen Nederlandse tekst. */
(function(){
"use strict";
var MW=window.MW,Wk=MW.Walk,LS=MW.LS,D=window.KA_DATA,T=D.T,X=D.X,L=D.lang,esc=MW.esc,fill=MW.fill;
var $=function(s){return document.querySelector(s)},$$=function(s,r){return [].slice.call((r||document).querySelectorAll(s))};
var ID="ka",GK="ss_game_ka_"+L,WK="ss_ways_ka",PK="ss_ka_parent",TK="ss_mm_party",hashStr=MW.hashStr,rngOf=Wk.rngOf,shuffle=Wk.shuffle;
var toast=Wk.toast,sheet=Wk.sheet,buzz=Wk.buzz,beep=Wk.beep;
function K3(){return window.KA3D||null}
function closeSheet(){mg.stop();hush();Wk.closeSheet()}
var G=null,tick=0,MODE=LS.get("ss_ka_mode","in"),NAME=LS.get("ss_ka_name",""),VOICE=LS.get("ss_ka_voice",true),LVL=String(LS.get("ss_ka_lvl","0"));
var LEN=LS.get("ss_ka_len","normaal");if(!/^(kort|normaal|lang)$/.test(LEN))LEN="normaal";if(LVL!=="0"&&LVL!=="1")LVL="0";
if(!/^(in|stap|bank|map|street)$/.test(MODE))MODE="in";
var LENN={kort:6,normaal:8,lang:10},LENR={kort:260,normaal:300,lang:340},R0=300;
var W=[],P={x:0,y:0,acc:0},map=null,sel=null,arrived=null,lastT=0,cur=null,walkTo=null,still=false;
try{still=matchMedia("(prefers-reduced-motion: reduce)").matches}catch(e){}
var COL=["#e63946","#f2b705","#2fae6a"],PAR=LS.get(PK,null)||{pin:"",spots:[]};if(!Array.isArray(PAR.spots))PAR.spots=[];
var ZBY={};D.Z.forEach(function(z){ZBY[z.id]=z});
/* lopende timers en 3D-toneeltjes van een proef; worden gestopt bij het sluiten van een vel */
var mg={raf:0,tm:[],iv:[],offs:[],stop:function(){cancelAnimationFrame(this.raf);this.raf=0;this.tm.forEach(clearTimeout);this.tm=[];this.iv.forEach(clearInterval);this.iv=[];
  this.offs.splice(0).forEach(function(f){try{f()}catch(e){}})}};
function RR(){return G&&G.R||R0}
function NN(){return G&&G.c&&G.c.slots?G.c.slots.length:LENN[LEN]}
function lvI(){return (G&&G.lvl!=null?+G.lvl:+LVL)?1:0}
function locked(){return !D.FREE&&MW.pro.locked(ID)}
/* binnen = door het huis, op de plaats, op de bank en de proefronde (die speel je vanaf de bank) */
function indoors(){return !!G&&(G.mode==="in"||G.mode==="demo")}
function cap(s){return String(s).replace(/^./,function(m){return m.toUpperCase()})}
function mmss(ms){var s=Math.max(0,Math.floor(ms/1000));return Math.floor(s/60)+":"+String(s%60).padStart(2,"0")}
function norm(s){return String(s||"").toLowerCase().replace(/[^a-z0-9]/g,"").replace(/^(de|het|een|the|a)(?=[a-z]{3})/,"")}
function rnd(r,a,b){return a+Math.floor(r()*(b-a+1))}
function clamp(v,a,b){return v<a?a:v>b?b:v}
function rr(g,x,y,w,h,r){r=Math.min(r,w/2,h/2);g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()}

/* ---------- stem ---------- */
try{if(window.MMVoice)MMVoice.init("kerst",L)}catch(e){}
function say(t){if(!VOICE||!t)return;t=String(t).replace(/<[^>]+>/g,"");if(window.MMVoice)return MMVoice.say(t);
  try{var ss=window.speechSynthesis;if(!ss)return;ss.cancel();var u=new SpeechSynthesisUtterance(t.replace(/[“”"]/g,"").replace(/\{[^}]+\}/g,""));u.lang=L==="nl"?"nl-NL":"en-GB";u.rate=.92;u.pitch=1.08;ss.speak(u)}catch(e){}}
function hush(){if(window.MMVoice)return MMVoice.hush();try{window.speechSynthesis&&window.speechSynthesis.cancel()}catch(e){}}

/* ---------- figuren: getekend (svg), artwork van Kellie in games/kerst/img wint waar het er is (zie ARTWORK.md) ---------- */
var FACE={
 twinkel:'<svg viewBox="0 0 48 48"><circle cx="24" cy="24" r="24" fill="#17603d"/><path d="M11 29l-7-5 8-1zM37 29l7-5-8-1z" fill="#eec39a"/><circle cx="24" cy="30" r="12.5" fill="#f6d7b0"/><path d="M10.5 23.5Q23 1 37.5 23.5z" fill="#2fae6a"/><path d="M30 8.5q9-5 11.5 5" stroke="#2fae6a" stroke-width="5.5" fill="none" stroke-linecap="round"/><circle cx="41.6" cy="15.4" r="3.4" fill="#f2b705"/><rect x="9.5" y="21" width="29" height="5.4" rx="2.7" fill="#e63946"/><circle cx="19.4" cy="30.4" r="1.9" fill="#1b2550"/><circle cx="28.6" cy="30.4" r="1.9" fill="#1b2550"/><circle cx="15.8" cy="34.4" r="2.5" fill="#f29a9a" opacity=".75"/><circle cx="32.2" cy="34.4" r="2.5" fill="#f29a9a" opacity=".75"/><path d="M19 36.2q5 4.2 10 0" stroke="#1b2550" stroke-width="1.9" fill="none" stroke-linecap="round"/></svg>',
 kerstman:'<svg viewBox="0 0 48 48"><circle cx="24" cy="24" r="24" fill="#a3182c"/><circle cx="24" cy="26" r="11.5" fill="#f6d7b0"/><path d="M11 30q13 22 26 0q-2 15-13 15T11 30z" fill="#fff"/><path d="M14 30q5-5 10-1q5-4 10 1q-5 4-10 1q-5 3-10-1z" fill="#f1f5f9"/><circle cx="24" cy="29" r="2.3" fill="#f0a9a0"/><circle cx="19.6" cy="24.6" r="1.7" fill="#1b2550"/><circle cx="28.4" cy="24.6" r="1.7" fill="#1b2550"/><path d="M10.5 19.5Q24 0 36.5 16.5L41 27l-5-8.5z" fill="#e63946"/><rect x="9.5" y="16.5" width="28" height="6" rx="3" fill="#fff"/><circle cx="41" cy="28.5" r="3.6" fill="#fff"/></svg>',
 flits:'<svg viewBox="0 0 48 48"><circle cx="24" cy="24" r="24" fill="#24407e"/><path d="M15 17l-5-10m3 6l-6-1m5-3l1-5M33 17l5-10m-3 6l6-1m-5-3l-1-5" stroke="#d9b98a" stroke-width="2.6" fill="none" stroke-linecap="round"/><path d="M12 22l-7-3 5 8zM36 22l7-3-5 8z" fill="#8b5a2b"/><path d="M12.5 23Q12.5 13 24 13t11.5 10q0 9-5 16-3 4-6.5 4t-6.5-4q-5-7-5-16z" fill="#a9713d"/><ellipse cx="24" cy="36.5" rx="7.4" ry="6" fill="#e7cfa7"/><ellipse cx="24" cy="33.6" rx="3.6" ry="2.6" fill="#3a2414"/><circle cx="18.6" cy="25" r="2.3" fill="#fff"/><circle cx="29.4" cy="25" r="2.3" fill="#fff"/><circle cx="18.9" cy="25.3" r="1.3" fill="#1b2550"/><circle cx="29.1" cy="25.3" r="1.3" fill="#1b2550"/><path d="M20.5 38.6q3.5 2.6 7 0" stroke="#3a2414" stroke-width="1.5" fill="none" stroke-linecap="round"/></svg>'};
var IMGROOT=MW.root+"games/kerst/img/",IM={};
["hero","twinkel","kerstman","flits","brief","diploma-stempel","finale"].concat(D.Z.map(function(z){return "st-"+z.id})).forEach(function(k){var im=new Image();im.src=IMGROOT+k+".webp?v=1";IM[k]=im});
function ok(k){var im=IM[k];return !!(im&&im.complete&&im.naturalWidth)}
function imgOf(k){return ok(k)?'<img class="erapic" src="'+IMGROOT+k+'.webp?v=2" alt="">':''}
function avatarHTML(key){return ok(key)?'<span class="avatar" aria-hidden="true" style="background:#fff8ec url('+IMGROOT+key+'.webp?v=1) center 18%/150% auto no-repeat"></span>':'<span class="avatar svg" aria-hidden="true">'+FACE[key]+'</span>'}
var TWAV=avatarHTML("twinkel"),KMAV=avatarHTML("kerstman");
function faceUrl(key){return ok(key)?IMGROOT+key+".webp?v=1":"data:image/svg+xml,"+encodeURIComponent(FACE[key].replace("<svg ",'<svg xmlns="http://www.w3.org/2000/svg" '))}
function refreshAv(){TWAV=avatarHTML("twinkel");KMAV=avatarHTML("kerstman");if(ok("hero"))$("#home").classList.add("photo")}
Promise.all(Object.keys(IM).map(function(k){return new Promise(function(res){var im=IM[k];if(im.complete)return res();im.onload=im.onerror=function(){res()}})})).then(refreshAv);
function bubble(txt,who,cls,av){return '<div class="msg '+(cls||"")+'">'+(av||TWAV)+'<div class="bub"><button type="button" class="spk" aria-label="'+esc(T.listen)+'" data-say="'+esc(String(txt).replace(/<[^>]+>/g,""))+'">🔊</button>'+(who?'<em>'+esc(who)+'</em>':'')+'<p>'+txt+'</p></div></div>'}
document.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest(".spk");if(b){hush();var v=VOICE;VOICE=true;say(b.dataset.say);VOICE=v}});

/* ---------- geluid ---------- */
var AC=null;function ac(){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();if(AC.state==="suspended")AC.resume()}catch(e){}return AC}
function tone(f,d,type,vol,when){if(!Wk.sound())return;var a=ac();if(!a)return;try{var o=a.createOscillator(),g=a.createGain(),t=a.currentTime+(when||0);o.type=type||"triangle";o.frequency.setValueAtTime(f,t);g.gain.setValueAtTime(vol||.06,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g);g.connect(a.destination);o.start(t);o.stop(t+d+.02)}catch(e){}}
/* een belletje: grondtoon met een hoge boventoon die snel wegsterft */
function bell(f,vol,when){tone(f,.5,"sine",vol||.06,when);tone(f*2.76,.22,"sine",(vol||.06)*.45,when);tone(f*5.4,.1,"sine",(vol||.06)*.2,when)}
var SFX={good:function(){bell(880,.06);bell(1320,.05,.1)},bad:function(){tone(180,.25,"square",.05)},tick:function(){tone(1200,.04,"square",.04)},coin:function(){bell(1568,.05);bell(2093,.04,.07)},
  win:function(){[523,659,784,1047].forEach(function(f,i){bell(f,.07,i*.13)})},bel:function(i){bell([523,659,784,988][i],.08)},
  jingle:function(){[0,.11,.22,.44,.55,.66].forEach(function(t,i){bell(i%3===2?1319:1568,.035,t)})},whoosh:function(){tone(300,.5,"sawtooth",.02);tone(160,.6,"sine",.04,.05)},
  sneeze:function(){tone(700,.08,"square",.05);tone(260,.3,"sawtooth",.06,.09)}};

/* ---------- de zaak samenstellen: alleen uit de seed ---------- */
var SHOW=["boom","slee"];   /* de twee 3D-proeven: in elke zaak zit er minstens één */
function genCase(seed,N){var r=rngOf(seed),ids=shuffle(D.Z.map(function(z){return z.id}),r).slice(0,N),k;
  if(ids.indexOf("zoek")<0)ids[rnd(r,0,N-1)]="zoek";                                  /* altijd één echte zoekopdracht */
  if(!ids.some(function(id){return SHOW.indexOf(id)>=0})){k=rnd(r,0,N-1);if(ids[k]==="zoek")k=(k+1)%N;ids[k]=SHOW[rnd(r,0,SHOW.length-1)]}
  var rooms=shuffle(D.ROOMS.map(function(_,i){return i}),r).slice(0,N),bq=shuffle(D.BOEK[0].map(function(_,i){return i}),r),rq=shuffle(D.RIJM[0].map(function(_,i){return i}),r);
  var slots=ids.map(function(id,i){var s={z:id,room:rooms[i],seed:Math.floor(r()*1e9)};
    if(id==="zoek")s.zi=rnd(r,0,D.ZOEK.length-1);if(id==="kijk")s.ki=rnd(r,0,3);if(id==="boek")s.qi=bq[i%bq.length];if(id==="rijm")s.ri=rq[i%rq.length];if(id==="code")s.ci=rnd(r,0,5);return s});
  return{slots:slots}}
var NAVP=false,INK=LS.get("ss_ka_in",{kind:"sensor",spm:100});
function makeCode(seed,mode,len,lvl){return"KA"+(len==="kort"?"V":len==="lang"?"L":"N")+(mode==="in"?(NAVP?(INK.kind==="tap"?"Z":"T"):"B"):mode==="map"||mode==="demo"?"K":"S")+(+lvl+1)+seed.toString(36).toUpperCase()}
function parseCode(v){var c=MW.norm(v);var m=/^KA([VNL])([KSBTZ])([12])([0-9A-Z]{1,8})$/.exec(c);if(!m)return null;var seed=parseInt(m[4],36);if(!(seed>=0)||seed>4294967295)return null;
  return{len:m[1]==="V"?"kort":m[1]==="L"?"lang":"normaal",mode:m[2]==="Z"?"bank":m[2]==="T"?"stap":m[2]==="B"?"in":m[2]==="K"?"map":"street",lvl:String(+m[3]-1),seed:seed}}
function fixG(g){if(!g||!g.c||!g.c.slots)return null;if(!g.R)g.R=LENR[g.len]||R0;if(!Array.isArray(g.ph))g.ph=[];if(!g.hints)g.hints={};if(!g.obs)g.obs={};g.pep=g.pep||0;g.flip=g.flip||[];g.found=g.found||[];g.hjs=g.hjs||{};g.run=g.run||0;g.best=g.best||0;return g}
function done(){return G.ph.filter(Boolean).length}
function puzzleOf(s){return ZBY[s.z].lvl[lvI()]}

/* ---------- startscherm ---------- */
function home(){
  $("#bResume").hidden=!LS.get(GK,null);
  var lk=locked(),pro=MW.pro.isPro(ID);$("#bGps").textContent=(lk?"🔒 ":"")+T.today;$("#bRandom").textContent=(lk?"🔒 ":"")+T.extra;
  $("#bPro").hidden=pro||!!D.FREE;$("#bPro").textContent=T.pro+" · "+MW.cfg.price;$("#status").textContent=D.FREE?"":MW.statusText(L,ID);
  $("#name").value=NAME;voiceBtn();parentBtn();teamBtn();
  $$("#len button").forEach(function(b){b.setAttribute("aria-pressed",b.dataset.m===MODE)});
  $$("#lvl button").forEach(function(b){b.setAttribute("aria-pressed",b.dataset.l===LVL)});
  $$("#dur button").forEach(function(b){b.setAttribute("aria-pressed",b.dataset.n===LEN)});
  show("home")}
function voiceBtn(){var b=$("#bVoice");if(b){b.textContent=(VOICE?"🔊 ":"🔇 ")+T.voice;b.setAttribute("aria-pressed",VOICE)}}
function parentBtn(){var b=$("#bParent"),n=spotsReady().length;if(!b)return;b.textContent=n?T.prBtnOk:T.prBtn;b.classList.toggle("set",!!n)}
function show(id){["home","brief","play","cards"].forEach(function(s){$("#"+s).hidden=s!==id});clearInterval(tick);tick=0;if(id==="cards")tick=setInterval(hud,1000);if(id==="play"&&map)map.resize();try{window.scrollTo(0,0)}catch(e){}}
function segClick(id,key,fn){var el=$(id);if(!el)return;el.addEventListener("click",function(e){var b=e.target.closest("button");if(!b)return;fn(b.dataset[key]);$$(id+" button").forEach(function(x){x.setAttribute("aria-pressed",x===b)})})}
segClick("#len","m",function(v){MODE=v;LS.set("ss_ka_mode",MODE)});
segClick("#lvl","l",function(v){LVL=v;LS.set("ss_ka_lvl",LVL)});
segClick("#dur","n",function(v){LEN=v;LS.set("ss_ka_len",LEN)});
$("#name").addEventListener("input",function(){NAME=this.value.trim().slice(0,24);LS.set("ss_ka_name",NAME)});
$("#bVoice").onclick=function(){VOICE=!VOICE;LS.set("ss_ka_voice",VOICE);voiceBtn();toast(VOICE?T.voiceOn:T.voiceOff);if(VOICE)say(T.voiceOn);else hush()};
function proSheet(){sheet(MW.proHTML(L,"pro",ID)+'<button type="button" class="btn ghost dk" id="shX">'+T.cancel+'</button>');$("#shX").onclick=closeSheet;MW.bindPro($("#sheetBody"),L,function(r,msg){closeSheet();home();toast(msg)})}
$("#bGps").onclick=function(){if(locked())return proSheet();begin(hashStr("ka|"+MODE+"|"+MW.today()+"|"+LEN+"|"+LVL),MODE,true,LEN)};
$("#bRandom").onclick=function(){if(locked())return proSheet();begin(Math.floor(Math.random()*4e9),MODE,false,LEN)};
$("#bPro").onclick=proSheet;
$("#bDemo").onclick=function(){var w=ehvWorld();build(Math.floor(Math.random()*4e9),"demo",w.pois,w.ways,null,false,"kort")};
$("#bHow").onclick=function(){sheet('<h2>'+T.howH+'</h2>'+$("#howT").innerHTML+'<button type="button" class="btn ghost dk" id="shX">'+T.close+'</button>');$("#shX").onclick=closeSheet};
$("#bResume").onclick=function(){G=fixG(LS.get(GK,null));if(!G){LS.del(GK);return home()}W=LS.get(WK,[]);P={x:G.px||0,y:G.py||0,acc:0};enter()};
$("#bCode").onclick=function(){codeSheet("")};$("#bArch").onclick=archSheet;$("#bWipe").onclick=wipeSheet;
$("#bParent").onclick=function(){parentSheet()};
/* teamkleur (zelfde opslag als de feestopties van de andere zaken, zodat de teamstand van party.js klopt); start.js zet deze rij bij de instellingen */
var TEAMC=["#2563eb","#e11d48","#f59e0b","#16a34a","#7c3aed","#ea580c"];
function party(){var p=LS.get(TK,null)||{};if(p.team==null)p.team=-1;return p}
(function(){var go=$("#bGps");if(!go||$("#kaTeam"))return;var w=document.createElement("div");w.className="mmp-row";w.innerHTML='<button type="button" class="btn ghost sm" id="kaTeam"></button>';go.parentNode.insertBefore(w,go);$("#kaTeam").onclick=teamSheet})();
function teamBtn(){var b=$("#kaTeam");if(!b)return;var t=party().team;b.innerHTML="🎨 "+esc(T.teamBtn)+(t>=0&&TEAMC[t]?' · <i class="tdot" style="background:'+TEAMC[t]+'"></i> '+esc(X.teams[t]):"")}
function teamSheet(){var p=party();
  sheet('<h2>'+esc(T.teamH)+'</h2><p class="note small">'+esc(T.teamT)+'</p><div class="teamc" id="teamC"><button type="button" data-c="-1" aria-pressed="'+(p.team<0)+'">'+esc(T.teamNone)+'</button>'+
    TEAMC.map(function(c,i){return '<button type="button" data-c="'+i+'" aria-pressed="'+(p.team===i)+'"><i class="tdot" style="background:'+c+'"></i>'+esc(X.teams[i])+'</button>'}).join("")+'</div><button type="button" class="btn" id="shX">'+T.close+'</button>');
  $("#teamC").onclick=function(e){var b=e.target.closest("button");if(!b)return;p.team=+b.dataset.c;LS.set(TK,p);$$("#teamC button").forEach(function(x){x.setAttribute("aria-pressed",x===b)});teamBtn()};
  $("#shX").onclick=closeSheet}
/* start.js (wordt na dit bestand geladen) zet het startscherm om; daarna hoort de Hoofdelf-knop vlak boven de grote startknop */
(function(){var move=function(){var b=$("#bParent"),go=$("#bGps");if(b&&go&&go.parentNode)go.parentNode.insertBefore(b,go)};
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",move);else setTimeout(move,0);window.addEventListener("load",move)})();

/* ---------- Hoofdelf (voor de ouders): pincode, verstopplekken, antwoorden ---------- */
function savePar(){LS.set(PK,PAR);parentBtn()}
function parentSheet(after){if(!PAR.pin)return pinSheet(true,function(){parentEdit(after)});pinSheet(false,function(){parentEdit(after)})}
function pinSheet(isNew,then){sheet('<div class="eyebrow">🎄 '+esc(T.prH)+'</div><h2>'+esc(T.prPinAsk)+'</h2><p class="note">'+esc(isNew?T.prPinNew:T.prLead)+'</p><input class="inp code" id="pin" inputmode="numeric" maxlength="4" autocomplete="off" placeholder="••••"><p class="note err" id="pinMsg"></p><button type="button" class="btn" id="pinOk">'+(isNew?T.prPinSet:T.prPinGo)+'</button>'+(isNew?'':'<p class="note small">'+esc(T.prPinForgot)+'</p>')+'<button type="button" class="btn ghost dk" id="shX">'+T.cancel+'</button>');
  $("#shX").onclick=closeSheet;var go=function(){var v=$("#pin").value.replace(/\D/g,"");if(v.length!==4){$("#pinMsg").textContent=T.prPinNew;return}if(isNew){PAR.pin=v;savePar();then()}else if(v===PAR.pin)then();else{$("#pinMsg").textContent=T.prPinBad;buzz(100);$("#pin").select()}};
  $("#pinOk").onclick=go;$("#pin").onkeydown=function(e){if(e.key==="Enter")go()};setTimeout(function(){var p=$("#pin");if(p)p.focus()},80)}
var PHOTO_FOR=null;
function parentEdit(after){if(!PAR.spots.length)PAR.spots.push({what:"",hint:"",where:"",photo:null});
  var rows=PAR.spots.map(function(s,i){return '<div class="spot" data-i="'+i+'"><div class="spotH"><b>🎁 '+(i+1)+'</b>'+(PAR.spots.length>1?'<button type="button" class="lnk" data-del="'+i+'">'+esc(T.prDel)+'</button>':'')+'</div>'+
    '<label>'+esc(T.prWhat)+'<input data-k="what" maxlength="60" value="'+esc(s.what||"")+'" placeholder="'+esc(T.prWhatP)+'"></label>'+
    '<label>'+esc(T.prHint)+'<textarea data-k="hint" maxlength="240" rows="2" placeholder="'+esc(T.prHintP)+'">'+esc(s.hint||"")+'</textarea></label>'+
    '<label>'+esc(T.prWhere)+'<input data-k="where" maxlength="90" value="'+esc(s.where||"")+'" placeholder="'+esc(T.prWhereP)+'"></label>'+
    '<div class="spotP">'+(s.photo?'<img src="'+s.photo+'" alt="">':'')+'<button type="button" class="btn ghost dk sm" data-ph="'+i+'">'+(s.photo?T.prPhotoOk:T.prPhoto)+'</button></div></div>'}).join("");
  var ans=G?'<details class="prAns"><summary>'+esc(T.prAns)+'</summary><p class="note small">'+esc(T.prAnsT)+'</p>'+answersHTML()+'</details>':'';
  sheet('<div class="eyebrow">🎄 '+esc(T.prH)+'</div><h2>'+esc(T.prSpots)+'</h2><p class="note small">'+esc(T.prLead)+' '+esc(T.prSpotsT)+'</p><div id="spots">'+rows+'</div><button type="button" class="btn ghost dk sm" id="prAdd">'+esc(T.prAdd)+'</button>'+
    '<button type="button" class="btn" id="prSave">'+esc(T.prSave)+'</button>'+ans+'<p class="note small">'+esc(D.LEADNOTE)+'</p><button type="button" class="btn ghost dk sm" id="prPin">'+esc(T.prChange)+'</button><button type="button" class="btn ghost dk" id="shX">'+T.close+'</button>',true);
  var collect=function(){$$("#spots .spot").forEach(function(el){var i=+el.dataset.i,s=PAR.spots[i];if(!s)return;$$("[data-k]",el).forEach(function(inp){s[inp.dataset.k]=inp.value.trim()})})};
  $("#sheetBody").onclick=function(e){var t=e.target;
    if(t.id==="shX"){collect();savePar();closeSheet();if(after)after();return}
    if(t.id==="prSave"){collect();savePar();toast(spotsReady().length?T.prSaved:T.prEmpty);closeSheet();if(after)after();return}
    if(t.id==="prAdd"){collect();PAR.spots.push({what:"",hint:"",where:"",photo:null});savePar();parentEdit(after);return}
    if(t.id==="prPin"){collect();savePar();pinSheet(true,function(){toast(T.prSaved);parentEdit(after)});return}
    if(t.dataset.del!=null){collect();PAR.spots.splice(+t.dataset.del,1);savePar();parentEdit(after);return}
    if(t.dataset.ph!=null){collect();savePar();PHOTO_FOR={par:+t.dataset.ph,after:after};$("#file").value="";$("#file").click()}}}
function spotsReady(){return PAR.spots.filter(function(s){return s.what||s.hint||s.where||s.photo})}
function answersHTML(){if(!G)return"";return '<ol class="ol small">'+G.c.slots.map(function(s,i){var z=ZBY[s.z],p=puzzleOf(s);return '<li><b>'+esc(z.title)+'</b>'+(G.ph[i]?" ✓":"")+'<br>'+esc(answerOf(s,p))+'<br><small>'+esc(X.hint)+': '+esc(hintOf(s,p))+'</small></li>'}).join("")+'</ol>'}
function answerOf(s,p){var z=s.z,l=lvI();
  if(z==="boek"){var q=D.BOEK[l][s.qi%D.BOEK[l].length];return q[0]+" → "+q[1][q[2]]}
  if(z==="rijm"){var r=D.RIJM[l][s.ri%D.RIJM[l].length];return r[0]+" → "+r[1]}
  if(z==="code")return X.aWord+codeWord(s).toUpperCase();
  if(z==="zoek")return X.aPhoto+D.ZOEK[s.zi][0];
  if(z==="kijk")return D.KIJK[indoors()?"binnen":"buiten"][s.ki][0]+(l?X.aKijk1:X.aKijk0);
  if(z==="vang"||z==="slee")return fill(X.aNeed,{n:p.need,s:p.secs});
  if(z==="dak")return fill(X.aDak,{n:p.hits});
  if(z==="ritme")return fill(X.aRitme,{n:p.rounds.length});
  if(z==="sorteer")return p.by==="size"?X.aSort0:X.aSort1;
  if(z==="memory")return fill(X.aMemory,{n:p.pairs});
  if(z==="schaduw")return fill(X.aSchaduw,{n:p.rounds});
  if(z==="boom"){var b=boomOf(s,p);return X.aBoom+b.gaps.map(function(k){return X.cols[b.seq[k]]}).join(", ")}
  return X.ans[z]||"–"}
function hintOf(s,p){if(s.z==="zoek")return D.ZOEK[s.zi][1];return p.hint}

/* ---------- tekenhulpjes (canvas): nachtlucht, daken, slee met rendieren, pakje, sneeuwster, kerstbal ---------- */
function sky(g,w,h,t){var gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,"#0b1230");gr.addColorStop(1,"#27387a");g.fillStyle=gr;g.fillRect(0,0,w,h);g.fillStyle="#fff";
  for(var i=0;i<34;i++){g.globalAlpha=(.35+((i*7)%6)/10)*(t==null?1:.6+.4*Math.sin(t/700+i));g.beginPath();g.arc((i*97)%w,(i*53)%(h*.72),1+(i%2)*.6,0,7);g.fill()}g.globalAlpha=1;
  g.save();g.shadowColor="#fff3c4";g.shadowBlur=22;g.fillStyle="#ffeaa3";g.beginPath();g.arc(w-40,38,18,0,7);g.fill();g.restore()}
var ROOFS=[[0,120,80],[70,105,70],[130,112,45],[170,100,60],[225,115,75]];
function roofs(g,W2,H,dy){dy=dy||0;g.fillStyle="#232a52";ROOFS.forEach(function(d){g.beginPath();g.moveTo(d[0],H);g.lineTo(d[0],d[1]+dy);g.lineTo(d[0]+d[2]/2,d[1]-22+dy);g.lineTo(d[0]+d[2],d[1]+dy);g.lineTo(d[0]+d[2],H);g.fill()});
  g.fillStyle="#eef5ff";ROOFS.forEach(function(d){g.beginPath();g.moveTo(d[0]-2,d[1]+3+dy);g.lineTo(d[0]+d[2]/2,d[1]-20+dy);g.lineTo(d[0]+d[2]+2,d[1]+3+dy);g.lineTo(d[0]+d[2],d[1]+8+dy);g.lineTo(d[0]+d[2]/2,d[1]-12+dy);g.lineTo(d[0],d[1]+8+dy);g.fill()});
  g.fillStyle="#ffe08a";[[20,135],[95,125],[190,120],[250,135]].forEach(function(w){g.fillRect(w[0],w[1]+dy,10,10)})}
function deer2d(g,x,y,ph){g.fillStyle="#8b5a2b";g.strokeStyle="#6e4520";g.lineWidth=1.7;g.lineCap="round";
  var a=Math.sin(ph)*4;g.beginPath();g.moveTo(x-5,y+3);g.lineTo(x-7-a,y+10);g.moveTo(x-2,y+3);g.lineTo(x-1+a,y+10);g.moveTo(x+3,y+3);g.lineTo(x+2-a,y+10);g.moveTo(x+6,y+3);g.lineTo(x+8+a,y+10);g.stroke();
  g.beginPath();g.ellipse(x,y,8.5,4.6,0,0,7);g.fill();g.beginPath();g.moveTo(x+5,y-2);g.lineTo(x+9,y-8);g.lineTo(x+12,y-6);g.lineTo(x+8,y+1);g.fill();
  g.beginPath();g.ellipse(x+11.5,y-8.5,3.6,2.8,-.3,0,7);g.fill();g.fillStyle="#3a2414";g.beginPath();g.arc(x+14.6,y-8,1.1,0,7);g.fill();
  g.strokeStyle="#d9b98a";g.lineWidth=1.2;g.beginPath();g.moveTo(x+10,y-11);g.lineTo(x+8,y-17);g.moveTo(x+9,y-14);g.lineTo(x+6,y-15.5);g.moveTo(x+11.5,y-11);g.lineTo(x+13,y-17);g.moveTo(x+12.3,y-14);g.lineTo(x+15,y-15.5);g.stroke();
  g.fillStyle="#f2b705";g.beginPath();g.arc(x+7.4,y-1.2,1.5,0,7);g.fill()}
/* de slee vliegt naar rechts (dir=1) of naar links (dir=-1); x,y = midden van de bak */
function sleigh2d(g,x,y,s,t,dir){g.save();g.translate(x,y);g.scale((dir<0?-1:1)*s,s);var ph=(t||0)/90;
  g.strokeStyle="#f2b705";g.lineWidth=.9;g.beginPath();g.moveTo(13,-2);g.lineTo(52,-1);g.stroke();
  deer2d(g,30,-1,ph);deer2d(g,50,-2,ph+1.6);
  g.strokeStyle="#f2b705";g.lineWidth=2;g.lineCap="round";g.beginPath();g.moveTo(-17,9);g.lineTo(10,9);g.quadraticCurveTo(17,9,17,2);g.stroke();g.lineWidth=1.3;g.beginPath();g.moveTo(-10,5);g.lineTo(-10,9);g.moveTo(6,5);g.lineTo(6,9);g.stroke();
  g.fillStyle="#7a4a1e";g.beginPath();g.arc(-9,-6,6.4,0,7);g.fill();g.fillStyle="#5d3713";g.beginPath();g.arc(-8,-12,2,0,7);g.fill();
  g.fillStyle="#d62839";g.beginPath();g.arc(1,-4,5.6,0,7);g.fill();g.fillStyle="#f6d7b0";g.beginPath();g.arc(2,-12,3.3,0,7);g.fill();g.fillStyle="#fff";g.beginPath();g.arc(2.8,-10.4,2.9,0,Math.PI);g.fill();
  g.fillStyle="#d62839";g.beginPath();g.moveTo(-1.6,-13.6);g.lineTo(5.6,-13.6);g.lineTo(-.6,-20.5);g.fill();g.fillStyle="#fff";g.beginPath();g.arc(-.8,-20.6,1.7,0,7);g.fill();g.fillRect(-1.8,-14.6,7.6,1.9);
  g.fillStyle="#c1121f";g.beginPath();g.moveTo(-17,6);g.lineTo(-17,-7);g.quadraticCurveTo(-11,-2,-6,0);g.lineTo(8,0);g.quadraticCurveTo(13,0,13,-5);g.lineTo(15.5,-5);g.lineTo(15.5,6);g.closePath();g.fill();
  g.fillStyle="#f2b705";g.fillRect(-17,3.2,32.5,1.6);g.restore()}
function gift2d(g,x,y,s,box,lint,bow){g.fillStyle=box;rr(g,x-s/2,y-s/2,s,s,s*.12);g.fill();g.fillStyle=lint;g.fillRect(x-s*.09,y-s/2,s*.18,s);g.fillRect(x-s/2,y-s*.09,s,s*.18);
  g.strokeStyle=bow||lint;g.lineWidth=Math.max(1.6,s*.09);g.beginPath();g.ellipse(x-s*.17,y-s*.5,s*.17,s*.11,-.4,0,7);g.stroke();g.beginPath();g.ellipse(x+s*.17,y-s*.5,s*.17,s*.11,.4,0,7);g.stroke();g.fillStyle=bow||lint;g.beginPath();g.arc(x,y-s*.5,s*.06,0,7);g.fill()}
var GIFTC=[["#e63946","#f2b705"],["#2fae6a","#fff"],["#3a86ff","#ffd166"],["#f2b705","#c1121f"],["#9b5de5","#fff"]];
function snowball2d(g,x,y,r){g.fillStyle="#eaf3ff";g.beginPath();g.arc(x,y,r,0,7);g.fill();g.fillStyle="#c9dcf5";g.beginPath();g.arc(x+r*.25,y+r*.25,r*.55,0,7);g.fill();g.fillStyle="#fff";g.beginPath();g.arc(x-r*.3,y-r*.3,r*.3,0,7);g.fill()}
/* sneeuwster: zes armen met veertjes */
function flake2d(g,x,y,r,rot,col,glow){g.save();g.translate(x,y);g.rotate(rot||0);g.strokeStyle=col||"#eaf6ff";g.lineCap="round";g.lineWidth=Math.max(1.2,r*.16);if(glow!==false){g.shadowColor=glow||"#9fd8ff";g.shadowBlur=r*.9}
  for(var i=0;i<6;i++){g.rotate(Math.PI/3);g.beginPath();g.moveTo(0,0);g.lineTo(0,-r);g.moveTo(0,-r*.55);g.lineTo(-r*.28,-r*.8);g.moveTo(0,-r*.55);g.lineTo(r*.28,-r*.8);g.stroke()}
  g.shadowBlur=0;g.fillStyle="#fff";g.beginPath();g.arc(0,0,r*.16,0,7);g.fill();g.restore()}
var BCOL=["#e63946","#f2b705","#3a86ff","#f1f5f9","#9b5de5"];
function bauble2d(g,x,y,r,col,band,dots){g.fillStyle="#c9a227";g.fillRect(x-r*.22,y-r*1.28,r*.44,r*.36);g.strokeStyle="#c9a227";g.lineWidth=Math.max(1,r*.1);g.beginPath();g.arc(x,y-r*1.36,r*.17,0,7);g.stroke();
  var gr=g.createRadialGradient(x-r*.35,y-r*.4,r*.1,x,y,r);gr.addColorStop(0,"#fff");gr.addColorStop(.25,col);gr.addColorStop(1,col);g.fillStyle=gr;g.beginPath();g.arc(x,y,r,0,7);g.fill();
  g.fillStyle="rgba(0,0,0,.16)";g.beginPath();g.arc(x,y,r,.25,Math.PI-.25);g.arc(x,y-r*.3,r*1.02,Math.PI-.55,.55,true);g.fill();
  if(band){g.save();g.beginPath();g.arc(x,y,r,0,7);g.clip();g.fillStyle=band;g.fillRect(x-r,y-r*.2,r*2,r*.4);if(dots){g.fillStyle="#fff";for(var i=0;i<dots;i++){g.beginPath();g.arc(x-r*.78+(i+.5)*(r*1.56/dots),y,r*.11,0,7);g.fill()}}g.restore()}}

/* ---------- proefronde: de binnenstad van Eindhoven, getekend ---------- */
function ehvWorld(){
  var S=function(n,w){var p=[];for(var i=2;i<arguments.length;i++)p.push(arguments[i][0],arguments[i][1]);return{n:n,w:w,p:p}},ways=[
    S("Dommel",9,[540,-760],[500,-420],[455,-120],[470,160],[430,430],[390,760]),S("Vestdijk",3,[330,-760],[322,-380],[315,-60],[312,240],[330,560],[345,780]),
    S("Emmasingel",3,[-330,-330],[-410,-150],[-440,120],[-420,330]),S("Keizersgracht",3,[-420,330],[-200,300],[60,330],[300,380]),S("Stationsweg",3,[60,-300],[75,-480],[95,-700]),
    S("Mathildelaan",3,[-330,-330],[-120,-420],[95,-470],[322,-470]),S("Rechtestraat",2,[0,0],[15,-150],[60,-300]),S("Demer",2,[60,-300],[-120,-270],[-330,-330]),
    S("Hooghuisstraat",2,[0,0],[-160,-40],[-310,-70]),S("Kleine Berg",2,[-20,25],[-160,130],[-320,250]),S("Kerkstraat",2,[0,0],[95,85]),S("Stratumseind",2,[95,85],[190,210],[300,380]),
    S("Jan van Lieshoutstraat",2,[95,85],[210,40],[315,20]),S("Wal",2,[95,85],[60,200],[60,330]),S("Bilderdijklaan",2,[300,380],[380,470],[430,520]),S("Dommelstraat",2,[15,-150],[170,-140],[320,-140],[455,-130]),
    S("Willemstraat",2,[-410,-150],[-250,-170],[-120,-270]),S("Wilhelminaplein",2,[-440,120],[-330,150],[-160,130]),
    S("",1,[-160,-40],[-120,-270]),S("",1,[-160,130],[-160,-40]),S("",1,[60,200],[-160,130]),S("",1,[190,210],[315,200]),S("",1,[170,-140],[210,40]),S("",1,[-250,-170],[-310,-70],[-330,150]),
    S("",2,[312,240],[470,260]),S("",2,[315,-60],[455,-60]),S("",1,[95,-470],[60,-300]),S("",1,[60,330],[120,520],[230,640],[330,560]),S("",1,[120,520],[300,470]),S("",1,[230,640],[160,700])];
  var Q=[["kerk","Catharinakerk",150,120],["kunst","Van Abbemuseum",395,505],["bieb","Bibliotheek in De Witte Dame",-345,-360],["kunst","Philips Museum",-430,-240],["cafe","Café op Stratumseind",235,270],["cafe","Café aan de Markt",55,-70],
    ["park","Stadswandelpark",190,600],["halte","Station Eindhoven Centraal",90,-620],["halte","Bushalte Vestdijk",335,-160],["winkel","De Bijenkorf",-100,-215],["winkel","Winkelcentrum Heuvel",-230,-50],["post","Brievenbus Rechtestraat",30,-180],
    ["hotel","Hotel aan het 18 Septemberplein",110,-330],["apotheek","Apotheek Kleine Berg",-210,180],["bankje","Bankje aan de Dommel",480,200],["school","School aan de Vestdijk",380,-380],["bank","Bank aan de Vestdijk",290,40],["kunst","Kunstwerk op het Wilhelminaplein",-360,170]];
  return{ways:ways,pois:Q.map(function(q){return{type:q[0],name:q[1],x:q[2],y:q[3]}})}}

/* ---------- verhaalkaart (kidsmap.js): het kerstdorp in de sneeuw ---------- */
var KI=MW.KidsMap.icons,START={x:500,y:1290};
var FP=[{x:230,y:1040,k:"bakker"},{x:150,y:760,k:"post"},{x:300,y:520,k:"pop"},{x:520,y:330,k:"heuvel"},{x:760,y:420,k:"brug"},{x:860,y:700,k:"stal"},{x:720,y:960,k:"kerk"},{x:500,y:760,k:"boom"},{x:150,y:300,k:"ijsbaan"},{x:880,y:1060,k:"kraam"},{x:620,y:1130,k:"laan"},{x:380,y:900,k:"bank"}];
var ROADS=[[-1,0],[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[6,-1],[7,2],[7,5],[7,0],[7,6],[8,2],[8,1],[9,6],[9,5],[10,-1],[10,6],[11,7],[11,0]];
var PINES=[[80,1180],[420,160],[640,180],[900,260],[950,900],[940,1180],[300,1300],[700,1300],[640,600],[90,520],[820,1250],[560,1000],[330,330],[60,900]];
var LIGHTC=["#ff5d5d","#ffd23f","#59d98e","#5db2ff","#ff8be0"];
function now(){return still?0:performance.now()}
function snowCap(g,x,y,w){g.fillStyle="#fff";g.beginPath();g.ellipse(x,y,w*.5,w*.13,0,0,7);g.fill()}
function pine(g,x,y,s,lit){g.fillStyle="rgba(20,30,70,.16)";g.beginPath();g.ellipse(x+s*.08,y+s*.04,s*.5,s*.15,0,0,7);g.fill();g.fillStyle="#6b4322";g.fillRect(x-s*.07,y-s*.25,s*.14,s*.25);
  [[.52,.2,.75],[.42,.55,1.05],[.3,.9,1.36]].forEach(function(q,i){g.fillStyle=["#1f6b46","#257a50","#2b8a5a"][i];g.beginPath();g.moveTo(x-s*q[0],y-s*q[1]);g.lineTo(x,y-s*q[2]);g.lineTo(x+s*q[0],y-s*q[1]);g.closePath();g.fill();
    g.fillStyle="#f4f9ff";g.beginPath();g.moveTo(x-s*q[0]*.55,y-s*(q[1]+(q[2]-q[1])*.45));g.lineTo(x,y-s*q[2]);g.lineTo(x+s*q[0]*.55,y-s*(q[1]+(q[2]-q[1])*.45));g.quadraticCurveTo(x,y-s*(q[1]+(q[2]-q[1])*.25),x-s*q[0]*.55,y-s*(q[1]+(q[2]-q[1])*.45));g.fill()});
  if(lit){var t=now();for(var i=0;i<9;i++){var yy=y-s*(.3+i*.115),ww=s*(.44-i*.04),xx=x+Math.sin(i*2.4)*ww;g.globalAlpha=.55+.45*Math.sin(t/260+i*1.9);g.fillStyle=LIGHTC[i%5];g.beginPath();g.arc(xx,yy,s*.05,0,7);g.fill()}g.globalAlpha=1;
    g.save();g.shadowColor="#ffe08a";g.shadowBlur=s*.3;g.fillStyle="#ffd23f";g.beginPath();for(var k=0;k<10;k++){var a=-Math.PI/2+k*Math.PI/5,rr2=k%2?s*.07:s*.16;g.lineTo(x+Math.cos(a)*rr2,y-s*1.42+Math.sin(a)*rr2)}g.closePath();g.fill();g.restore()}}
function cottage(g,x,y,s,col,lights){KI.house(g,x,y,s,col,"#7a2e2a");g.fillStyle="#f4f9ff";g.beginPath();g.moveTo(x-s*.64,y-s*.58);g.lineTo(x,y-s*1.14);g.lineTo(x+s*.64,y-s*.58);g.lineTo(x+s*.5,y-s*.6);g.lineTo(x,y-s*.98);g.lineTo(x-s*.5,y-s*.6);g.closePath();g.fill();
  g.fillStyle="#ffe08a";g.fillRect(x-s*.42,y-s*.5,s*.2,s*.18);g.fillRect(x+s*.22,y-s*.5,s*.2,s*.18);
  if(lights){var t=now();for(var i=0;i<7;i++){g.globalAlpha=.6+.4*Math.sin(t/300+i*2.1);g.fillStyle=LIGHTC[i%5];g.beginPath();g.arc(x-s*.48+i*s*.16,y-s*.6+Math.sin(i*1.3)*s*.02,s*.04,0,7);g.fill()}g.globalAlpha=1}}
var LMK={
  boom:function(g,x,y,s){pine(g,x,y,s*1.35,true);g.fillStyle="#e63946";g.fillRect(x-s*.5,y-s*.16,s*.2,s*.18);g.fillStyle="#3a86ff";g.fillRect(x+s*.28,y-s*.2,s*.24,s*.22);g.fillStyle="#f2b705";g.fillRect(x-s*.42,y-s*.1,s*.04,s*.12);g.fillRect(x+s*.38,y-s*.2,s*.04,s*.22)},
  ijsbaan:function(g,x,y,s){g.fillStyle="#fff";g.beginPath();g.ellipse(x,y-s*.1,s*.86,s*.44,0,0,7);g.fill();g.fillStyle="#bfe6ff";g.beginPath();g.ellipse(x,y-s*.1,s*.76,s*.36,0,0,7);g.fill();
    g.strokeStyle="rgba(255,255,255,.9)";g.lineWidth=2;g.beginPath();g.arc(x-s*.2,y-s*.12,s*.22,.3,2.6);g.stroke();g.beginPath();g.arc(x+s*.25,y-s*.04,s*.18,3.4,5.6);g.stroke();
    g.fillStyle="#2b2b36";g.fillRect(x+s*.62,y-s*.9,s*.04,s*.6);g.fillStyle="#e63946";g.beginPath();g.moveTo(x+s*.66,y-s*.9);g.lineTo(x+s*.98,y-s*.8);g.lineTo(x+s*.66,y-s*.7);g.fill()},
  pop:function(g,x,y,s){g.fillStyle="rgba(20,30,70,.16)";g.beginPath();g.ellipse(x,y+s*.03,s*.5,s*.14,0,0,7);g.fill();g.fillStyle="#fff";g.strokeStyle="#c9dcf5";g.lineWidth=2;[[.34,.3],[.25,.78],[.17,1.14]].forEach(function(q){g.beginPath();g.arc(x,y-s*q[1],s*q[0],0,7);g.fill();g.stroke()});
    g.fillStyle="#1b2550";g.fillRect(x-s*.2,y-s*1.34,s*.4,s*.05);g.fillRect(x-s*.13,y-s*1.56,s*.26,s*.24);g.beginPath();g.arc(x-s*.06,y-s*1.17,s*.025,0,7);g.arc(x+s*.06,y-s*1.17,s*.025,0,7);g.fill();
    g.fillStyle="#f28c28";g.beginPath();g.moveTo(x,y-s*1.12);g.lineTo(x+s*.2,y-s*1.08);g.lineTo(x,y-s*1.05);g.fill();g.fillStyle="#e63946";g.fillRect(x-s*.2,y-s*1.0,s*.4,s*.07);g.fillRect(x+s*.08,y-s*1.0,s*.08,s*.24)},
  stal:function(g,x,y,s){KI.house(g,x,y,s,"#9c6b3f","#5d3713");snowCap(g,x,y-s*.98,s*.5);g.fillStyle="#3a2414";g.fillRect(x-s*.3,y-s*.42,s*.6,s*.42);g.fillStyle="#a9713d";g.beginPath();g.arc(x,y-s*.26,s*.15,0,7);g.fill();
    g.strokeStyle="#d9b98a";g.lineWidth=2.4;g.beginPath();g.moveTo(x-s*.07,y-s*.38);g.lineTo(x-s*.17,y-s*.56);g.moveTo(x+s*.07,y-s*.38);g.lineTo(x+s*.17,y-s*.56);g.stroke();g.fillStyle="#3a2414";g.beginPath();g.arc(x,y-s*.2,s*.045,0,7);g.fill();
    g.save();g.shadowColor="#ffd36a";g.shadowBlur=14;g.fillStyle="#ffd36a";g.beginPath();g.arc(x+s*.42,y-s*.62,s*.07,0,7);g.fill();g.restore()},
  kraam:function(g,x,y,s){g.fillStyle="#8a5a2b";g.fillRect(x-s*.48,y-s*.5,s*.96,s*.5);g.fillStyle="#fff7e0";g.fillRect(x-s*.38,y-s*.42,s*.76,s*.22);KI.awning(g,x,y,s*.86,"#e63946","#fff");snowCap(g,x,y-s*.66,s*1.05);
    g.fillStyle="#c8884a";[-.24,-.08,.08,.24].forEach(function(k){g.beginPath();g.arc(x+s*k,y-s*.3,s*.06,0,7);g.fill()});g.strokeStyle="rgba(255,255,255,.7)";g.lineWidth=2;var t=now()/600;[-.1,.12].forEach(function(k,i){g.beginPath();g.moveTo(x+s*k,y-s*.74);g.quadraticCurveTo(x+s*(k+.08*Math.sin(t+i)),y-s*.9,x+s*k,y-s*1.04);g.stroke()})},
  kerk:function(g,x,y,s){KI.church(g,x,y,s);snowCap(g,x-s*.02,y-s*.92,s*.6);snowCap(g,x+s*.35,y-s*1.74,s*.16);g.save();g.shadowColor="#ffe08a";g.shadowBlur=12;g.fillStyle="#ffe08a";g.beginPath();g.arc(x+s*.35,y-s*1.1,s*.07,0,7);g.fill();g.restore()},
  post:function(g,x,y,s){g.fillStyle="#d62839";g.fillRect(x-s*.25,y-s*.9,s*.5,s*.9);g.beginPath();g.arc(x,y-s*.9,s*.25,Math.PI,0);g.fill();g.fillStyle="#1b2550";g.fillRect(x-s*.15,y-s*.7,s*.3,s*.06);snowCap(g,x,y-s*1.12,s*.5);
    g.fillStyle="#ffd23f";g.beginPath();for(var k=0;k<10;k++){var a=-Math.PI/2+k*Math.PI/5,q=k%2?s*.05:s*.11;g.lineTo(x+Math.cos(a)*q,y-s*.4+Math.sin(a)*q)}g.closePath();g.fill()},
  bakker:function(g,x,y,s){cottage(g,x,y,s,"#fde68a",true);KI.awning(g,x,y-s*.22,s*.9,"#e63946","#fff");g.strokeStyle="#2b8a5a";g.lineWidth=s*.06;g.beginPath();g.arc(x,y-s*.22,s*.1,0,7);g.stroke();g.fillStyle="#e63946";g.beginPath();g.arc(x,y-s*.13,s*.035,0,7);g.fill()},
  heuvel:function(g,x,y,s){g.fillStyle="#fff";g.beginPath();g.moveTo(x-s*.95,y);g.quadraticCurveTo(x-s*.2,y-s*1.5,x+s*.95,y);g.closePath();g.fill();g.strokeStyle="#c9dcf5";g.lineWidth=3;g.beginPath();g.moveTo(x-s*.1,y-s*.7);g.quadraticCurveTo(x+s*.3,y-s*.5,x+s*.6,y-s*.12);g.stroke();
    g.save();g.translate(x+s*.3,y-s*.5);g.rotate(.6);g.fillStyle="#c1121f";g.fillRect(-s*.16,-s*.07,s*.32,s*.08);g.strokeStyle="#7a4a1e";g.lineWidth=2.4;g.beginPath();g.moveTo(-s*.18,s*.04);g.lineTo(s*.2,s*.04);g.stroke();g.restore()},
  brug:function(g,x,y,s){KI.bridge(g,x,y,s);g.strokeStyle="#fff";g.lineWidth=4;g.beginPath();g.moveTo(x-s*.66,y-s*.14);g.quadraticCurveTo(x,y-s*.88,x+s*.66,y-s*.14);g.stroke()},
  laan:function(g,x,y,s){KI.lamp(g,x-s*.38,y,s*.8,true);KI.lamp(g,x+s*.38,y,s*.8,true);var t=now();g.strokeStyle="#2b8a5a";g.lineWidth=2;g.beginPath();g.moveTo(x-s*.38,y-s*1.02);g.quadraticCurveTo(x,y-s*.78,x+s*.38,y-s*1.02);g.stroke();
    for(var i=0;i<5;i++){var k=(i+.5)/5,bx=x-s*.38+k*s*.76,by=y-s*1.02+Math.sin(k*Math.PI)*s*.12;g.globalAlpha=.6+.4*Math.sin(t/280+i*2);g.fillStyle=LIGHTC[i%5];g.beginPath();g.arc(bx,by+s*.03,s*.045,0,7);g.fill()}g.globalAlpha=1},
  bank:function(g,x,y,s){KI.bench(g,x,y,s);snowCap(g,x,y-s*.72,s*1.02);snowCap(g,x,y-s*.46,s*1.02)}};
var KM=MW.KidsMap.create({T:T.kv,go:function(s){walkTo={x:s.x,y:s.y};sel=null},G:function(){return G},P:function(){return P},dTo:function(s){return dTo(s)},virt:function(){return !!(G&&G.virt)},mode:function(){return G&&(BANK()?"demo":G.mode)},
  map:{W:1000,H:1400,top:170,start:START,spots:FP,roads:ROADS,vsc:.42,sky:"#16204a",land:"#e6eefb",road:"#c5d3ea",roadLine:"#fff",label:"#17203a",labelHalo:"rgba(255,255,255,.9)",heroHalo:"rgba(242,183,5,.35)"},
  draw:{mark:function(g,x,y,r,col){flake2d(g,x,y,r*1.5,0,col,false)},
    ground:function(g){g.fillStyle="#f8fbff";[[200,250,170],[760,900,210],[300,1150,150],[650,250,130],[480,560,120]].forEach(function(e){g.beginPath();g.ellipse(e[0],e[1],e[2],e[2]*.5,0,0,7);g.fill()});
      /* het bevroren beekje onder de brug */g.lineCap="round";g.lineJoin="round";[["#fff",58],["#bfe6ff",44]].forEach(function(q){g.strokeStyle=q[0];g.lineWidth=q[1];g.beginPath();[[1010,300],[880,360],[760,432],[690,520],[720,620]].forEach(function(p,i){i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1])});g.stroke()})},
    decor:function(g){PINES.forEach(function(p,i){pine(g,p[0],p[1],46+(i%3)*9,i%4===0)});[[60,1030,"#d94f4f"],[900,190,"#8aa6d6"],[430,1020,"#e8b44c"],[930,560,"#7fb7a4"]].forEach(function(h,i){cottage(g,h[0],h[1],58,h[2],i%2===0)})},
    start:function(g,x,y){cottage(g,x,y,112,"#c8433e",true);g.save();g.fillStyle="#7a2e2a";g.fillRect(x+24,y-104,17,34);snowCap(g,x+32.5,y-106,22);if(!still){var t=performance.now()/900;g.fillStyle="rgba(255,255,255,.65)";[0,1,2].forEach(function(i){var k=(t+i/3)%1;g.globalAlpha=.7*(1-k);g.beginPath();g.arc(x+34+k*14,y-112-k*42,5+k*9,0,7);g.fill()});g.globalAlpha=1}
      g.strokeStyle="#2b8a5a";g.lineWidth=5;g.beginPath();g.arc(x,y-50,10,0,7);g.stroke();g.fillStyle="#e63946";g.beginPath();g.arc(x,y-41,3.4,0,7);g.fill();g.restore()},
    landmark:function(g,k,x,y,s){(LMK[k]||function(){})(g,x,y,s)},
    hero:function(g,x,y){g.save();g.strokeStyle="#1b2550";g.lineWidth=3;for(var i=-1;i<=1;i++){var c=COL[i+1],hx=x+i*22;g.fillStyle=c;g.fillRect(hx-9,y-6,18,16);g.fillStyle="#f6d7b0";g.beginPath();g.arc(hx,y-18,11,0,7);g.fill();g.stroke();
        /* elfenmuts met een belletje */g.fillStyle=c;g.beginPath();g.moveTo(hx-11,y-22);g.lineTo(hx+11,y-22);g.quadraticCurveTo(hx+4,y-34,hx+9,y-42);g.quadraticCurveTo(hx-4,y-36,hx-11,y-22);g.closePath();g.fill();g.stroke();g.fillStyle="#fff";g.fillRect(hx-12,y-25,24,5);g.fillStyle="#f2b705";g.beginPath();g.arc(hx+9,y-43,3.6,0,7);g.fill()}g.restore()},
    overlay:function(g,w,h,t){if(still)return null;g.fillStyle="rgba(255,255,255,.85)";for(var i=0;i<46;i++){var x=((i*197)+Math.sin(t/1400+i)*26)%w,y=((i*83)+t*(.03+(i%5)*.012))%h;g.beginPath();g.arc((x+w)%w,y,1.4+(i%3)*.8,0,7);g.fill()}return null}}});
KM.mount();
/* binnen op de verhaalkaart: stand "in" met G.in erbij. kind sensor/tempo = lopen op de plaats (keuze "stap"), kind tap = bankversie (keuze "bank") */
function NAV(){return !!(G&&G.mode==="in"&&G.in)}
var St=MW.Steps;
/* bankversie: zelfde verhaalkaart als binnen, maar je tikt op een plek en het groepje loopt er vanzelf heen (geen stappen) */
function BANK(){return !!(G&&G.mode==="in"&&G.in&&G.in.kind==="tap")}
function inSheet(cb){var sens=St&&St.supported(),IN=T.kv;
  sheet('<h2>'+esc(IN.inH)+'</h2><p>'+esc(IN.inT)+'</p>'+(sens?'<button type="button" class="btn" id="inS">'+esc(IN.inSensor)+'</button>':'')+'<button type="button" class="btn'+(sens?' ghost dk':'')+'" id="inT">'+esc(IN.inTempo)+'</button><button type="button" class="btn ghost dk" id="shX">'+T.cancel+'</button>');
  $("#shX").onclick=closeSheet;if(sens)$("#inS").onclick=function(){St.ask().then(function(ok){closeSheet();if(!ok)toast(IN.inNoSensor);cb(ok?"sensor":"tempo",100)})};$("#inT").onclick=function(){closeSheet();cb("tempo",100)}}
function stepIn(k){if(!G||!NAV())return;G.in.steps+=k;var t=KM.near();if(!t)return;var d=dTo(t),m=k*G.in.sl;if(d<=m){P.x=t.x;P.y=t.y;G.dist+=d}else{P.x+=(t.x-P.x)/d*m;P.y+=(t.y-P.y)/d*m;G.dist+=m}}
function startSteps(){if(!St||!G||!NAV()||G.in.kind==="tap")return;St.start({mode:G.in.kind,spm:G.in.spm,onStep:stepIn,active:function(){return NAV()&&!$("#play").hidden&&$("#sheet").hidden&&!overlayOpen()},onDead:function(){if(!G||!NAV())return;G.in.kind="tempo";save();toast(T.kv.inNoSensor);startSteps()}});St.awake(true)}
function stopSteps(){if(St){St.stop();St.awake(false)}}
function overlayOpen(){return !$("#cine").hidden||!$("#globe").hidden||!!(MW.Crew&&MW.Crew.busy())}
function buildVirt(seed,mode,origin,daily,len){build(seed,mode,null,null,origin,daily,len,true);if(G&&mode==="map")toast(T.kv.virtOut)}
function noMapSheet(seed,daily,why,len){sheet('<h2>'+T.kv.noMapQ+'</h2>'+(why?'<p class="note">'+esc(why)+'</p>':'')+'<p>'+esc(T.kv.noMapT)+'</p><button type="button" class="btn" id="nmGo">'+T.kv.noMapGo+'</button><button type="button" class="btn ghost dk" id="shX">'+T.back+'</button>');
  $("#shX").onclick=closeSheet;$("#nmGo").onclick=function(){closeSheet();MODE="street";LS.set("ss_ka_mode",MODE);build(seed,"street",null,null,null,daily,len)}}
function dropMap(){if(!G||G.mode==="street")return;Wk.stopWatch();KM.leave();stopSteps();G.virt=false;G.in=null;G.mode="street";G.i=0;while(G.ph[G.i])G.i++;G.st=null;save();show("cards");render();toast(T.kv.switched)}

/* ---------- een zaak beginnen ---------- */
var PEND=null;
function begin(seed,mode,daily,len){len=len||"normaal";if(mode==="bank"){INK={kind:"tap",spm:100};NAVP=true;return build(seed,"in",null,null,null,daily,len,true)}
  if(mode==="stap")return inSheet(function(kind,spm){INK={kind:kind,spm:spm};LS.set("ss_ka_in",INK);NAVP=true;build(seed,"in",null,null,null,daily,len,true)});
  if(mode!=="map")return build(seed,mode,null,null,null,daily,len);
  Wk.loading(T.loc);
  Wk.locate().then(function(pos){var lat=pos.coords.latitude,lon=pos.coords.longitude;
    return Wk.fetchWorld({lat:lat,lon:lon,R:LENR[len]||R0,status:function(s){if(s==="pois")Wk.loading(T.pois);if(s==="nomap")toast(T.nomap)}}).then(function(w){Wk.loading("");
      if(!w.pois||!w.pois.length)return buildVirt(seed,"map",w.origin,daily,len);
      build(seed,"map",w.pois,w.ways,w.origin,daily,len);var mine=G;w.later.then(function(ways){if(ways&&G&&G===mine){W=ways;LS.set(WK,W)}})},function(){Wk.loading("");var kx=111320*Math.cos(lat*Math.PI/180);buildVirt(seed,"map",{lat:lat,lon:lon,kx:kx,ky:110540},daily,len)})
  }).catch(function(e){Wk.loading("");noMapSheet(seed,daily,e==="nogps"?T.noGps:T.denied,len)})}
function build(seed,mode,pois,ways,origin,daily,len,virt){len=LENN[len]?len:"normaal";var N=LENN[len],lvl=PEND?PEND.lvl:LVL;PEND=null;
  var c=genCase(seed,N);
  G=fixG({seed:seed,code:makeCode(seed,mode,len,lvl),mode:mode,lvl:lvl,len:len,R:LENR[len],c:c,i:0,ph:[],hints:{},obs:{},t0:0,daily:!!daily,dist:0,origin:origin,px:0,py:0,st:null,photo:null,wrong:0,pep:0,flip:[],found:[]});
  if(virt){G.virt=true;G.st=KM.virtSpots(N).map(function(p,i){p.fi=i;p.done=false;return p});W=[];P={x:0,y:0,acc:0};LS.set(WK,W);if(NAVP)G.in={kind:INK.kind,spm:INK.spm,steps:0,sl:KM.stepLen(G.st,900)};NAVP=false}
  else if(mode==="map"||mode==="demo"){var r=rngOf(seed^0x9e3779b9),spots=Wk.pickSpots(pois,ways,G.R,N,r,T.corner);
    G.st=spots.map(function(p,i){return{x:p.x,y:p.y,type:p.type,name:p.name||cap((D.TYPES[p.type]||D.TYPES.hoek).replace(/^(de|het|the) /i,"")),fi:i,done:false}});
    for(var k=0;G.st.length<N&&k<N;k++){var a=r()*6.283,d=G.R*(.35+.5*r());G.st.push({x:Math.round(Math.cos(a)*d),y:Math.round(Math.sin(a)*d),type:"hoek",name:T.corner+" "+(G.st.length+1),fi:G.st.length,done:false})}
    W=ways||[];P={x:0,y:0,acc:0};LS.set(WK,W)}
  NAVP=false;brief()}
function modeName(){return G.mode==="in"?(G.in?(G.in.kind==="tap"?X.mSofa:X.mStep):X.mIn):G.mode==="street"?X.mStreet:X.mMap}
function brief(){var N=NN(),house=G.mode==="in"&&!G.in;
  $("#bfNo").textContent=(G.mode==="demo"?T.demoCase:"");
  $("#bfOpen").innerHTML=(imgOf("brief")||banner("🔮","❄️"))+bubble(fill(D.OPEN[house?"binnen":"buiten"],{N:T.nw[N]||N}),D.TWINKEL,"big")+
    '<div class="chips"><span class="chip">'+esc(T.lvl[lvI()])+' · '+esc(T.lvlAge[lvI()])+'</span><span class="chip">❄️ '+esc(fill(X.pieces,{n:N}))+'</span><span class="chip">'+esc(modeName())+'</span></div>'+
    (spotsReady().length?'':'<div class="act warn"><span class="ico">🎄</span><div>'+X.warnPar+'</div></div>');
  $("#bfTip").innerHTML=MW.codeBox(L,G.code,"zaak");MW.bindCodeBox($("#bfTip"),L);
  show("brief");say(fill(D.OPEN[house?"binnen":"buiten"],{N:T.nw[N]||N}))}
$("#bGo").onclick=function(){hush();var go=function(){if(!G)return;if(!G.t0){G.t0=Date.now();if(G.mode!=="demo")MW.pro.setFree(ID)}save();enter()};
  if(!G.cine){G.cine=1;save();cine(go)}else go()};
$("#bBack").onclick=function(){G=null;hush();home()};
$("#bParent2").onclick=function(){parentSheet()};
function save(){if(G){G.px=P.x;G.py=P.y;LS.set(GK,G)}}
function enter(){fixG(G);if(G.mode==="map"||G.mode==="demo"||NAV())enterMap();else{show("cards");render()}}
function banner(a,b){return '<div class="stban" aria-hidden="true"><i>'+a+'</i>'+(b?'<b>'+b+'</b><b>'+b+'</b><b>'+b+'</b>':'')+'</div>'}

/* ---------- de openingsfilm: de slee boven het dorp, Flits niest, de sneeuwsterren vallen (3D in kerst3d.js, anders deze platte versie) ---------- */
function cine2d(host,N){var cv=$("#cineC"),g=cv.getContext("2d"),w=0,h=0,dpr=1,raf=0,dead=false,beat=0,tb=0,t0=performance.now(),sl={x:-.2,y:.3,s:1},stars=[];
  var rs=function(){dpr=Math.min(2,devicePixelRatio||1);w=cv.clientWidth||innerWidth;h=cv.clientHeight||innerHeight;cv.width=w*dpr;cv.height=h*dpr};rs();addEventListener("resize",rs);
  var r=rngOf(11),houses=[];for(var x=-10;x<1200;x+=46+r()*40)houses.push({x:x,w:40+r()*34,h:38+r()*56,c:["#2a3466","#323d78","#27305c"][Math.floor(r()*3)],win:r()<.8,far:r()<.4});
  function draw(ts){if(dead)return;var t=ts-t0,bt=(ts-tb)/1000,sc=Math.max(1,w/330),base=h*.74;g.setTransform(dpr,0,0,dpr,0,0);
    var gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,"#0a1030");gr.addColorStop(.7,"#24356e");gr.addColorStop(1,"#3a4f93");g.fillStyle=gr;g.fillRect(0,0,w,h);
    g.fillStyle="#fff";for(var i=0;i<70;i++){g.globalAlpha=.3+.6*Math.abs(Math.sin(t/800+i));g.fillRect((i*193)%w,(i*71)%(h*.6),1.6,1.6)}g.globalAlpha=1;
    g.save();g.shadowColor="#fff3c4";g.shadowBlur=50;g.fillStyle="#ffeaa3";g.beginPath();g.arc(w*.8,h*.17,Math.min(w,h)*.085,0,7);g.fill();g.restore();
    /* slee */var tx=beat===0?Math.min(.46,-.2+bt*.19):beat===1?.5:beat===2?.6:.8,ty=beat===3?.17:.3,ts2=beat===3?.34:1;sl.x+=(tx-sl.x)*.04;sl.y+=(ty-sl.y)*.03;sl.s+=(ts2-sl.s)*.03;
    var shake=beat===1&&bt<1.6?Math.sin(bt*42)*5*(1.6-bt):0,sx=sl.x*w+shake,sy=sl.y*h+Math.sin(t/500)*6+shake*.4;
    g.save();g.translate(sx,sy);g.rotate(shake*.02);sleigh2d(g,0,0,sc*1.5*sl.s,t,1);g.restore();
    if(beat===1&&bt<1.4){g.fillStyle="rgba(255,255,255,"+(.8*(1-bt/1.4))+")";for(i=0;i<9;i++){g.beginPath();g.arc(sx+sc*1.5*(66+bt*60+i*5),sy-sc*10+Math.sin(i*2.1)*sc*(6+bt*18),sc*(2+i%3+bt*5),0,7);g.fill()}}
    /* het dorp */houses.forEach(function(b){var by=base-(b.far?18:0);g.fillStyle=b.far?"#1c2450":b.c;g.fillRect(b.x,by-b.h,b.w,b.h+30);g.beginPath();g.moveTo(b.x-4,by-b.h);g.lineTo(b.x+b.w/2,by-b.h-b.w*.42);g.lineTo(b.x+b.w+4,by-b.h);g.fill();
      g.fillStyle="#eef5ff";g.beginPath();g.moveTo(b.x-5,by-b.h+2);g.lineTo(b.x+b.w/2,by-b.h-b.w*.42-2);g.lineTo(b.x+b.w+5,by-b.h+2);g.lineTo(b.x+b.w/2,by-b.h-b.w*.26);g.fill();
      if(b.win){g.fillStyle="#ffe08a";g.fillRect(b.x+b.w*.2,by-b.h*.7,8,9);g.fillRect(b.x+b.w*.6,by-b.h*.7,8,9)}});
    g.fillStyle="#eef5ff";g.beginPath();g.moveTo(0,base+8);for(x=0;x<=w;x+=30)g.lineTo(x,base+8+Math.sin(x/70)*7);g.lineTo(w,h);g.lineTo(0,h);g.fill();pine(g,w*.5,base+22,Math.min(w,h)*.2,true);
    /* de sneeuwsterren */stars.forEach(function(s,i){var p=clamp((bt+(beat>2?9:0)-s.d)/2.2,0,1),e=1-Math.pow(1-p,2),x2=s.sx+(s.tx-s.sx)*e+Math.sin(p*9+i)*14*(1-p),y2=s.sy+(s.ty-s.sy)*p*p;if(beat<2)return;
      if(p>=1){g.globalAlpha=.25+.2*Math.sin(t/300+i);g.fillStyle="#9fd8ff";g.beginPath();g.arc(x2,y2,sc*14,0,7);g.fill();g.globalAlpha=1}flake2d(g,x2,y2,sc*(7+3*Math.sin(t/260+i)),t/700+i,"#fff")});
    g.fillStyle="rgba(255,255,255,.8)";for(i=0;i<50;i++){g.beginPath();g.arc(((i*211)+Math.sin(t/1300+i)*30+w)%w,((i*97)+t*(.04+(i%4)*.015))%h,1.5+(i%3),0,7);g.fill()}
    if(!still)raf=requestAnimationFrame(draw)}
  raf=requestAnimationFrame(draw);
  return{beat:function(i){beat=i;tb=performance.now();if(i===2&&!stars.length){var rr2=rngOf(5);for(var k=0;k<N;k++)stars.push({sx:sl.x*w,sy:sl.y*h,tx:w*(.08+.84*(k+.5)/N),ty:h*(.6+.2*rr2()),d:k*.12})}if(i>=2&&!stars.length)this.beat(2),beat=i;if(still)requestAnimationFrame(draw)},
    dispose:function(){dead=true;cancelAnimationFrame(raf);removeEventListener("resize",rs)}}}
function cine(then){var ov=$("#cine"),txt=$("#cineT"),lines=T.cine,beat=-1,fin=false,view=null,tm=0,N=NN();
  ov.hidden=false;ov.classList.remove("d3");txt.textContent="";
  function end(){if(fin)return;fin=true;clearTimeout(tm);hush();try{if(view)view.dispose()}catch(e){}view=null;ov.hidden=true;txt.onclick=null;then()}
  function next(){if(fin)return;beat++;if(beat>=lines.length)return end();txt.textContent=lines[beat];say(lines[beat]);try{if(view)view.beat(beat)}catch(e){}
    if(beat===0)SFX.jingle();else if(beat===1){SFX.sneeze();buzz([60,40,120])}else if(beat===2)SFX.coin();else SFX.whoosh();
    clearTimeout(tm);tm=setTimeout(next,Math.max(4200,lines[beat].length*85))}
  function flat(){/* de 3D-versie verving het canvas misschien al: zorg voor een schoon 2D-canvas */var c=$("#cineC");if(!c||c.dataset.gl){var n=document.createElement("canvas");n.id="cineC";if(c)c.parentNode.replaceChild(n,c);else ov.insertBefore(n,ov.firstChild)}ov.classList.remove("d3");view=cine2d(ov,N)}
  function start(v3){if(fin)return;if(v3){try{view=K3().intro(ov,{n:N,canvas:$("#cineC"),fail:function(){if(fin)return;view=null;flat();try{if(beat>=0)view.beat(beat)}catch(e){}}});if(view)ov.classList.add("d3")}catch(e){view=null}}
    if(!view)flat();
    next()}
  $("#cineX").onclick=end;txt.onclick=next;
  if(K3()&&K3().can())K3().ready(start,1400);else start(false)}

/* ---------- hud en kaartjes ---------- */
function tilesHTML(){var out="";G.c.slots.forEach(function(s,i){out+='<i class="tl'+(G.ph[i]?" on":"")+'">'+(G.ph[i]?"❄":"")+'</i>'});return out}
function hud(){if(!G)return;var n=done();$("#hT").textContent=mmss(Date.now()-G.t0);$("#hS").textContent=n+"/"+NN();$("#hP").textContent=G.pep;$("#hM").innerHTML=tilesHTML()}
function roomOf(s){return D.ROOMS[s.room]}
function render(){hud();while(G.i<NN()&&G.ph[G.i])G.i++;var i=G.i,box=$("#card"),N=NN();
  if(i>=N){box.innerHTML='<div class="pol done"><div class="big">🔮</div></div>'+bubble(T.radarAll,D.TWINKEL)+'<button type="button" class="btn red" id="bAcc">'+T.finH+'</button>';$("#bAcc").onclick=toFinale;return}
  var s=G.c.slots[i],z=ZBY[s.z],room=roomOf(s),where=G.mode==="in"?fill(X.goRoom,{r:"<b>"+esc(room[1])+"</b>"}):X.goOut;
  box.innerHTML='<div class="pol empty"><div class="ph">'+(G.mode==="in"?room[2]:"❄️")+'</div><p class="cap">'+esc(fill(T.task,{i:i+1,n:N}))+(G.mode==="in"?' · '+esc(cap(room[0])):'')+'</p></div>'+bubble(where+fill(X.pieceThere,{i:i+1,t:"<b>"+esc(z.title)+"</b>"}),D.TWINKEL)+'<button type="button" class="btn" id="bOpen">▶ '+T.start+'</button>';
  $("#bOpen").onclick=function(){taskSheet(i)}}

/* ---------- spelen met kaart ---------- */
function enterMap(){show("play");
  if(!map)map=Wk.createMap($("#map"),{player:function(){return P},ways:function(){return W},R:function(){return RR()},
    theme:{bg:"#16204a",water:"#2a62b8",waterEdge:"#9fd8ff",ripple:"rgba(159,216,255,.3)",park:"#2f8a4c",parkEdge:"#6fd38a",river:"#2a62b8",major:"#f2b705",minor:"#5a73bd",road:"#b5c6ee",label:"#ffe08a",waterLabel:"#bfeaff",ring:"rgba(242,183,5,.35)",me:"#f2b705",meHalo:"rgba(242,183,5,.16)",meRing:"rgba(242,183,5,.7)",font:"700 12px 'Fredoka',sans-serif"},
    items:items,move:{can:function(p){return !!G&&G.st.indexOf(p)>=0&&!p.done},target:function(){return sel},done:function(){sel=null;chip();save()}},onTap:function(hit,w){if(hit&&!hit.ref.done){sel=hit.ref;chip()}else if(G.mode==="demo"||BANK()){walkTo=w;sel=null;map.follow();chip()}else{sel=null;chip()}}});
  map.resize();map.fit(RR());sel=null;arrived=null;walkTo=null;$("#chip").hidden=true;
  Wk.stopWatch();if(G.mode==="map")Wk.watch(G.origin,P,function(d){if(d>3&&d<80)G.dist+=d;KM.moved(d)});
  KM.enter({kids:true,virt:!!G.virt,map:map});stopSteps();if(NAV())startSteps();
  if(G.mode==="demo")toast(T.demoTip);
  requestAnimationFrame(loop)}
var dTo=function(t){return Math.hypot(t.x-P.x,t.y-P.y)},inRange=function(t){return dTo(t)<=Math.max(35,Math.min(P.acc||0,60))||G.force===t};
function items(){var it=[];
  it.push({x:P.x,y:P.y,tap:false,draw:function(cx,X0,Y0,t,api){if(api.still)return;cx.save();cx.fillStyle="rgba(242,183,5,.18)";cx.beginPath();cx.arc(X0,Y0,30+8*Math.sin(t/300),0,7);cx.fill();cx.restore()}});
  G.st.forEach(function(s){it.push({x:s.x,y:s.y,ref:s,tap:!s.done,draw:function(cx,X0,Y0,t,api){var bob=api.still?0:Math.sin(t/500+s.fi)*3,col=COL[s.fi%3];
    if(!s.done&&!api.still){cx.strokeStyle=col;cx.globalAlpha=.7-((t/1500)%1)*.7;cx.lineWidth=2;cx.beginPath();cx.arc(X0,Y0,18+((t/1500)%1)*22,0,7);cx.stroke();cx.globalAlpha=1}
    Wk.badge(cx,X0,Y0+bob*.3,"obj",s.done?"#6b7fa8":col,1,s.done);if(!s.done){cx.save();cx.fillStyle="#101a2b";cx.beginPath();cx.arc(X0,Y0+bob*.3,13,0,7);cx.fill();cx.restore();flake2d(cx,X0,Y0+bob*.3,9,api.still?0:t/1400,"#eaf6ff",false)}cx.textBaseline="alphabetic";cx.textAlign="center";
    if(sel===s){cx.strokeStyle="#fff";cx.lineWidth=2;cx.beginPath();cx.arc(X0,Y0,26,0,7);cx.stroke()}
    cx.fillStyle=s.done?"#9fb0d8":"#fff";cx.shadowColor="#000";cx.shadowBlur=6;if(api.V.s>=.4||sel===s)cx.fillText(String(s.name).toUpperCase().slice(0,24),X0,Y0+36);cx.shadowBlur=0}})});
  return it}
function loop(t){if($("#play").hidden||!G)return;var dt=Math.min(.1,(t-lastT)/1000)||0;lastT=t;
  if((G.mode==="demo"||BANK())&&walkTo){var d=Math.hypot(walkTo.x-P.x,walkTo.y-P.y),step=110*dt;if(d<=step){P.x=walkTo.x;P.y=walkTo.y;G.dist+=d;walkTo=null}else{P.x+=(walkTo.x-P.x)/d*step;P.y+=(walkTo.y-P.y)/d*step;G.dist+=step}}
  if(!KM.draw(t))map.draw(t);if(!loop.n||t-loop.n>500){loop.n=t;tickMap()}requestAnimationFrame(loop)}
function tickMap(){var el=Math.floor((Date.now()-G.t0)/1000),n=done();
  $("#mT").textContent=Math.floor(el/60)+":"+String(el%60).padStart(2,"0");$("#mS").textContent=n+"/"+NN();$("#mP").textContent=G.pep;$("#mM").innerHTML=tilesHTML();
  var open=G.st.filter(function(s){return !s.done}),near=null,nd=1e9;open.forEach(function(s){var d=dTo(s);if(d<nd){nd=d;near=s}});
  $("#radar").textContent=!near?T.radarAll:nd<60?fill(T.hot,{d:Math.round(nd)}):nd<150?fill(T.warm,{d:Math.round(nd)}):fill(T.near,{d:Math.round(nd)});
  var here=open.filter(inRange)[0];if(here&&arrived!==here&&$("#sheet").hidden&&!overlayOpen()){arrived=here;sel=here;buzz([80,60,80]);SFX.jingle()}if(!here)arrived=null;
  chip();if(el%10===0)save()}
function chip(){var c=$("#chip");if(!sel||sel.done){c.hidden=true;return}c.hidden=false;var d=dTo(sel),isIn=inRange(sel),z=ZBY[G.c.slots[sel.fi].z];
  $("#cName").textContent=sel.name;$("#cDist").textContent=Math.round(d)+" m";$("#cHint").textContent=T.here+" · "+z.title;
  var b=$("#cAct");b.hidden=false;if(isIn)b.textContent=T.look;else if(G.mode==="demo"||BANK())b.textContent=T.walk;else if(d<150)b.textContent=T.gps;else b.hidden=true}
$("#cAct").onclick=function(){if(!sel)return;if(inRange(sel))taskSheet(sel.fi,sel);else if(G.mode==="demo"||BANK()){walkTo={x:sel.x,y:sel.y};map.follow()}else if(dTo(sel)<150){G.force=sel;taskSheet(sel.fi,sel)}};
$("#zIn").onclick=function(){map.zoom(1.4)};$("#zOut").onclick=function(){map.zoom(1/1.4)};$("#zMe").onclick=function(){map.follow()};
$("#zM").onclick=menuSheet;$("#zM2").onclick=menuSheet;
$("#mNote").onclick=noteSheet;$("#mAcc").onclick=toFinale;$("#bNote").onclick=noteSheet;$("#bAcc2").onclick=toFinale;

/* ---------- een proef ---------- */
/* proeven met hartjes (crew.js): drie per proef, fout = hartje weg, op = opnieuw zonder straf */
var HEART={tel:1,dak:1,ritme:1,sorteer:1,verschil:1,code:1,rijm:1,boek:1,kijk:1,schaduw:1,boom:1,ster:1,pop:1};
function turnOf(i){return D.TURNS[(G.seed+i*5)%D.TURNS.length]}
function taskSheet(i,spot){walkTo=null;
  if(G.mode==="demo"&&!G.ph[i]&&done()>=(window.MMTrial?MMTrial.max:2)&&window.MMTrial&&locked()){var _GK=GK;return MMTrial.end({buy:proSheet,home:function(){leavePlay();try{localStorage.removeItem(_GK)}catch(e){}}})}
  var s=G.c.slots[i],z=ZBY[s.z],p=puzzleOf(s),n=done()+1;cur={i:i,spot:spot||null,fails:0,H:null};
  var story=z.story;if(s.z==="zoek")story=fill(story,{z:D.ZOEK[s.zi][0]});
  var head='<div class="eyebrow">'+esc(fill(T.task,{i:n,n:NN()}))+' · '+esc(z.title)+(spot?' · '+esc(spot.name):G.mode==="in"&&!G.in?' · '+esc(cap(roomOf(s)[0])):'')+'</div>'+(imgOf("st-"+z.id)||banner(z.ico,"❄️"))+
    '<h2>'+esc(z.title)+'</h2><p class="turn">👆 '+esc(X.turn)+' <b>'+esc(turnOf(i))+'</b></p>'+bubble(story,D.TWINKEL);
  sheet(head+'<div id="hx"></div><div id="pz"></div><button type="button" class="btn ghost dk" id="shX">'+T.back+'</button>',true);
  $("#shX").onclick=function(){G.force=null;closeSheet()};
  say(story);
  var h=hintOf(s,p),box=$("#pz");
  var start=function(){mg.stop();box.innerHTML="";cur.H=null;
    if(HEART[s.z]&&MW.Crew)cur.H=MW.Crew.hearts(box,function(){G.retries=(G.retries||0)+1;save();start()},{dead:function(){mg.stop()},mount:$("#hx")});
    PUZ[s.z](s,p,box,h)};
  /* begeleidersknop (party.js): houd de bovenste regel een tel ingedrukt om de proef over te slaan (+2 minuten) */
  if(window.MMP)MMP.helper(function(){if(!cur||G.ph[cur.i])return;G.t0-=120000;G.hints[s.z]=1;G.skips=(G.skips||0)+1;save();accept()},function(){say(story)});
  start();
  /* past de proef niet in één scherm? Dan gaat eerst het plaatje bovenaan weg en schuift het blad daarna zo ver door dat het hele spel in beeld staat
     (nooit verder dan de hartjes). Dat gebeurt ook als er later iets bij komt, zoals de antwoordknoppen na het tellen */
  var pp=document.querySelector("#sheet .paper"),bn=pp&&pp.querySelector(".stban,.erapic"),mo=null;
  var fit=function(){if(!pp||!box.isConnected){if(mo)mo.disconnect();return}
    /* te hoog: eerst wordt het plaatje een smalle strook; past het dan nog niet, dan gaat het uit het blad (geen verspringen tijdens het spelen)
       en verschijnt het even groot over de proef heen, tot het vanzelf vervaagt of iemand tikt */
    if(bn&&!bn.classList.contains("slim")&&pp.scrollHeight>pp.clientHeight+2)bn.classList.add("slim");
    if(bn&&!bn.hidden&&pp.scrollHeight>pp.clientHeight+2){bn.hidden=true;if(bn.tagName==="IMG")flash(bn.src)}
    var pr=pp.getBoundingClientRect(),need=box.getBoundingClientRect().bottom-(pr.top+pp.clientHeight)+10;
    if(need>0){var hx=$("#hx"),top=(hx&&hx.offsetHeight?hx:box).getBoundingClientRect().top-pr.top+pp.scrollTop-10;pp.scrollTop=Math.min(pp.scrollTop+need,Math.max(0,top))}};
  function flash(src){var o=document.createElement("div");o.className="artflash";o.innerHTML='<img src="'+src+'" alt="">';document.body.appendChild(o);
    var off=function(){if(!o.parentNode)return;o.classList.add("out");setTimeout(function(){if(o.parentNode)o.parentNode.removeChild(o)},400)};
    o.addEventListener("pointerdown",off);document.addEventListener("pointerdown",off,{once:true,capture:true});setTimeout(off,1700);mg.offs.push(function(){if(o.parentNode)o.parentNode.removeChild(o)})}
  fit();if(bn&&bn.tagName==="IMG"&&!bn.complete)bn.addEventListener("load",function(){requestAnimationFrame(fit)});
  if(window.ResizeObserver){var ro=new ResizeObserver(function(){if(!box.isConnected){ro.disconnect();return}requestAnimationFrame(fit)});ro.observe(box)}
  if(window.MutationObserver){mo=new MutationObserver(function(ms){for(var a=0;a<ms.length;a++)for(var b=0;b<ms[a].addedNodes.length;b++)if(ms[a].addedNodes[b].nodeType===1){requestAnimationFrame(fit);return}});mo.observe(box,{childList:true,subtree:true})}}
function hintBox(s,p,h){var used=!!G.hints[s.z];return '<div id="fb">'+(used?'<div class="fb hint">💡 '+esc(h)+'</div>':'')+'</div><button type="button" class="btn ghost dk sm" id="bHint"'+(used?' disabled':'')+'>'+(used?T.hintUsed:T.hintBtn)+'</button>'}
function bindHint(s,h){var b=$("#bHint");if(!b)return;b.onclick=function(){G.hints[s.z]=1;save();b.disabled=true;b.textContent=T.hintUsed;$("#fb").innerHTML='<div class="fb hint">💡 '+esc(h)+'</div>';say(h)}}
/* fout: hartje weg (true = alle hartjes op, de proef begint opnieuw) */
function wrong(s,h,msg){G.wrong++;cur.fails++;save();SFX.bad();if(cur.H){if(cur.H.miss())return true}else buzz(120);
  var used=!!G.hints[s.z],fb=$("#fb");if(fb)fb.innerHTML='<div class="fb no">'+esc(msg||(used?T.wrong:T.wrongHint))+'</div>'+(used?'<div class="fb hint">💡 '+esc(h)+'</div>':'');var a=$("#ans");if(a)a.select();return false}
function passBtn(label){return '<button type="button" class="btn" id="bPass">'+esc(label||T.next)+'</button>'}
function choices(arr){return '<div class="choices" id="ch">'+arr.map(function(c,k){return '<button type="button" data-i="'+k+'">'+esc(c)+'</button>'}).join("")+'</div>'}
function bindChoice(correct,s,h,then){$$("#ch button").forEach(function(b){b.onclick=function(){var k=+b.dataset.i;if(k===correct){$$("#ch button").forEach(function(x){x.disabled=true});b.classList.add("ok");SFX.good();mg.tm.push(setTimeout(then||accept,350))}else{b.classList.add("no");b.disabled=true;wrong(s,h)}}})}
function shuffled(arr,r){return shuffle(arr.slice(),r)}
function canvas(box,id,w,h){var cv=document.createElement("canvas");cv.id=id;cv.width=w*2;cv.height=h*2;cv.className="mg";cv.style.aspectRatio=w+"/"+h;box.appendChild(cv);var g=cv.getContext("2d");g.scale(2,2);return cv}
function ptr(cv,fn){var f=function(e){var r=cv.getBoundingClientRect(),x=(e.clientX-r.left)/r.width*cv.width/2,y=(e.clientY-r.top)/r.height*cv.height/2;fn(x,y,e)};cv.addEventListener("pointerdown",f);cv.addEventListener("pointermove",function(e){if(e.buttons||e.pointerType==="touch")f(e)});return f}
function star2d(g,x,y,r,rot,col){g.fillStyle=col||"#ffd23f";g.beginPath();for(var j=0;j<10;j++){var a=-Math.PI/2+j*Math.PI/5+(rot||0),q=j%2?r*.45:r;g.lineTo(x+Math.cos(a)*q,y+Math.sin(a)*q)}g.closePath();g.fill()}
/* de kerstboom-proef: het patroon van de slinger, alleen uit de seed (ook voor het antwoordenblad) */
function boomOf(s,p){var r=rngOf(s.seed),pat=p.pats[rnd(r,0,p.pats.length-1)],cols=shuffle([0,1,2,3,4],r).slice(0,3),seq=[],cand=[],i;
  for(i=0;i<p.len;i++)seq.push(cols["ABC".indexOf(pat.charAt(i%pat.length))]);for(i=pat.length;i<p.len;i++)cand.push(i);
  return{seq:seq,cols:cols,gaps:shuffle(cand,r).slice(0,p.gaps).sort(function(a,b){return a-b})}}
/* platte kerstboom (als er geen 3D is): zelfde bediening als KA3D.tree */
/* het platte beeld krijgt de verhouding van zijn vak, zodat er geen randen naast vallen */
function fitW(host,H){var w=host.clientWidth,h=host.clientHeight;return w&&h?clamp(Math.round(H*w/h),260,460):300}
function tree2d(host,b){host.innerHTML="";var H=250,W2=fitW(host,H),cv=canvas(host,"tv2",W2,H),g=cv.getContext("2d"),filled={},cur2=-1,fin=false,raf=0,dead=false,n=b.seq.length;
  var pos=function(i){var k=i/(n-1),y=H-50-k*146,w=96-k*72;return[W2/2+Math.sin(i*2.05+.5)*w*.74,y]};
  function draw(ts){if(dead||!cv.isConnected)return;sky(g,W2,H,ts);g.fillStyle="#eef5ff";g.beginPath();g.ellipse(W2/2,H-6,180,26,0,0,7);g.fill();
    g.fillStyle="#6b4322";g.fillRect(W2/2-9,H-44,18,28);[[112,H-38,H-122],[88,H-96,H-170],[62,H-150,H-212]].forEach(function(q,i){g.fillStyle=["#1f6b46","#257a50","#2b8a5a"][i];g.beginPath();g.moveTo(W2/2-q[0],q[1]);g.lineTo(W2/2,q[2]);g.lineTo(W2/2+q[0],q[1]);g.closePath();g.fill()});
    g.strokeStyle="rgba(242,183,5,.65)";g.lineWidth=1.6;g.beginPath();var i,q;for(i=0;i<n;i++){q=pos(i);i?g.lineTo(q[0],q[1]-9):g.moveTo(q[0],q[1]-9)}g.stroke();
    for(i=0;i<n;i++){q=pos(i);if(b.gaps.indexOf(i)>=0&&!filled[i]){g.strokeStyle=i===cur2?"#ffd23f":"rgba(255,255,255,.85)";g.lineWidth=i===cur2?3:2;g.setLineDash([4,3]);g.beginPath();g.arc(q[0],q[1],i===cur2?11+Math.sin(ts/200)*1.6:9,0,7);g.stroke();g.setLineDash([])}else bauble2d(g,q[0],q[1],9.5,BCOL[b.seq[i]])}
    g.save();if(fin){g.shadowColor="#ffe08a";g.shadowBlur=22}star2d(g,W2/2,H-218,fin?15:12,0,fin?"#ffd23f":"#c9a227");g.restore();
    if(fin)for(i=0;i<16;i++){g.globalAlpha=.5+.5*Math.sin(ts/220+i*1.7);g.fillStyle=LIGHTC[i%5];g.beginPath();g.arc(W2/2+Math.sin(i*2.7)*(86-i*4.4),H-52-i*9.6,2.6,0,7);g.fill()}g.globalAlpha=1;
    raf=requestAnimationFrame(draw)}
  raf=requestAnimationFrame(draw);
  return{focus:function(i){cur2=i},put:function(i){filled[i]=1},done:function(){fin=true;cur2=-1},dispose:function(){dead=true;cancelAnimationFrame(raf)}}}
/* platte sleevlucht (als er geen 3D is): zelfde bediening als KA3D.flight */
function flight2d(host){host.innerHTML="";var H=300,W2=fitW(host,H),cv=canvas(host,"fv2",W2,H),g=cv.getContext("2d");
  return{draw:function(st,dt,ts){sky(g,W2,H,ts);var hz=H*.36,i;
      g.fillStyle="#141c4a";g.fillRect(0,hz,W2,H-hz);for(i=0;i<46;i++){var k=((i*.137+st.t*.13)%1),yy=hz+Math.pow(k,2.2)*(H-hz),xx=W2/2+(((i*71)%100)/50-1)*W2*(.16+k*1.2);g.globalAlpha=.25+k*.6;g.fillStyle=i%3?"#ffe08a":"#fff";g.fillRect(xx,yy,1.4+k*3,1.4+k*3)}g.globalAlpha=1;
      st.items.slice().sort(function(a,b){return b.z-a.z}).forEach(function(q){var k=1-clamp(q.z,0,1),e=Math.pow(k,1.7),x=W2/2+q.x*W2*.44*(.18+.82*e),y=hz+e*(H-hz-60),sz=5+30*e;g.globalAlpha=Math.min(1,k*3);
        if(q.kind==="star"){g.save();g.shadowColor="#ffd23f";g.shadowBlur=sz*.5;star2d(g,x,y,sz*.56,st.t*2);g.restore()}
        else{g.fillStyle="rgba(235,243,255,.93)";[[-.5,0,.42],[0,-.18,.52],[.5,0,.4],[0,.12,.46]].forEach(function(c){g.beginPath();g.arc(x+c[0]*sz,y+c[1]*sz,sz*c[2],0,7);g.fill()})}g.globalAlpha=1});
      st.fx.splice(0);var sx=W2/2+st.x*W2*.44,sh=st.bump>0?Math.sin(ts/30)*4:0;g.save();g.translate(sx+sh,H-34);g.rotate(clamp((st.tx-st.x)*.6,-.4,.4));sleigh2d(g,-16,0,.9,ts,1);g.restore()},
    dispose:function(){}}}

var PUZ={
 /* Pakjes tellen: de slee vliegt over en laat pakjes vallen */
 tel:function(s,p,box,h){var r=rngOf(s.seed),n=rnd(r,p.min,p.max),W2=300,H=200,gap=1100/p.speed,P2=3600,i;
  box.innerHTML='<p class="pzst" id="st">'+esc(T.ready)+'</p>';var cv=canvas(box,"cv",W2,H),g=cv.getContext("2d"),ctl=document.createElement("div");ctl.id="ctl";box.appendChild(ctl);
  var sx=function(t){var k=Math.floor(t/P2),f=(t%P2)/P2;return k%2?W2+40-f*(W2+80):-40+f*(W2+80)},dirAt=function(t){return Math.floor(t/P2)%2?-1:1};
  var gifts=[],dur=0;for(i=0;i<n;i++){var tt=500+i*gap+r()*260,f0=(tt%P2)/P2;if(f0<.14)tt+=P2*(.14-f0);else if(f0>.86)tt-=P2*(f0-.86);gifts.push({t:tt,x:sx(tt),vx:(r()-.5)*16,s:13+r()*6,c:GIFTC[i%5]});dur=Math.max(dur,tt)}dur+=2400;
  var frame=function(t){sky(g,W2,H);g.fillStyle="#eef5ff";g.fillRect(0,H-18,W2,18);if(t==null){sleigh2d(g,70,34,.72,0,1);return}
    gifts.forEach(function(q){var dt=(t-q.t)/1000;if(dt<0)return;var end=H-18-q.s/2,y=30+dt*dt*150,x=clamp(q.x+q.vx*dt,10,W2-10);if(y>end){var rest=dt-Math.sqrt((end-30)/150);y=end;if(p.fade){if(rest>.9)return;g.globalAlpha=1-rest/.9}}gift2d(g,x,y,q.s,q.c[0],q.c[1]);g.globalAlpha=1});
    if(t<dur-1000)sleigh2d(g,sx(t),28,.72,t,dirAt(t))};
  var ask=function(){var r2=rngOf(s.seed^7);if(p.choice){var opts=shuffled([n,n+rnd(r2,1,2),Math.max(1,n-rnd(r2,1,2))],r2);ctl.innerHTML=choices(opts.map(String))+'<button type="button" class="btn ghost dk sm" id="bAg">'+esc(T.again)+'</button>'+hintBox(s,p,h);bindChoice(opts.indexOf(n),s,h)}
    else{ctl.innerHTML='<input class="inp code" id="ans" inputmode="numeric" maxlength="2" placeholder="0"><button type="button" class="btn" id="bCheck">'+T.ok+'</button><button type="button" class="btn ghost dk sm" id="bAg">'+esc(T.again)+'</button>'+hintBox(s,p,h);var chk=function(){var v=parseInt($("#ans").value,10);if(v===n)accept();else wrong(s,h)};$("#bCheck").onclick=chk;$("#ans").onkeydown=function(e){if(e.key==="Enter")chk()}}
    bindHint(s,h);$("#bAg").onclick=run};
  var run=function(){mg.stop();ctl.innerHTML="";$("#st").textContent=X.telGo;SFX.jingle();var t0=performance.now();var f=function(ts){var t=ts-t0;frame(t);if(!cv.isConnected)return;if(t<dur)mg.raf=requestAnimationFrame(f);else{$("#st").textContent=X.telQ;ask()}};mg.raf=requestAnimationFrame(f)};
  ctl.innerHTML='<button type="button" class="btn" id="bGo2">'+esc(T.go)+'</button>'+hintBox(s,p,h);bindHint(s,h);$("#bGo2").onclick=run;frame(null)},
 /* Pakjes vangen met de jutezak */
 vang:function(s,p,box,h){var W2=300,H=260,r=rngOf(s.seed);
  box.innerHTML='<p class="pzst" id="st">'+esc(T.ready)+'</p>';var cv=canvas(box,"cv",W2,H),g=cv.getContext("2d"),ctl=document.createElement("div");ctl.id="ctl";box.appendChild(ctl);
  var bx=W2/2,items=[],score=0,left=p.secs,on=false;
  ptr(cv,function(x){bx=clamp(x,30,W2-30)});
  var draw=function(){sky(g,W2,H);g.fillStyle="#eef5ff";g.fillRect(0,H-14,W2,14);items.forEach(function(q){if(q.bad)snowball2d(g,q.x,q.y,9);else gift2d(g,q.x,q.y,17,q.c[0],q.c[1])});
    g.fillStyle="#9c6b3f";g.beginPath();g.moveTo(bx-30,H-46);g.quadraticCurveTo(bx-38,H-12,bx-22,H-12);g.lineTo(bx+22,H-12);g.quadraticCurveTo(bx+38,H-12,bx+30,H-46);g.closePath();g.fill();g.fillStyle="#6e4520";g.beginPath();g.ellipse(bx,H-46,30,6,0,0,7);g.fill();g.fillStyle="#f2b705";g.fillRect(bx-10,H-31,20,5);
    g.fillStyle="#fff";g.font="700 16px Fredoka,sans-serif";g.textAlign="left";g.fillText("🎁 "+score+" / "+p.need,8,22);g.textAlign="right";g.fillText("⏱ "+left,W2-8,22)};
  var run=function(){mg.stop();ctl.innerHTML="";items=[];score=0;left=p.secs;on=true;$("#st").textContent=X.vangGo;var last=performance.now(),acc=0,k=0;
    mg.iv.push(setInterval(function(){left--;if(left<=0)end()},1000));
    var f=function(ts){var dt=Math.min(.05,(ts-last)/1000);last=ts;acc+=dt*p.rate;while(acc>1){acc-=1;items.push({x:20+r()*(W2-40),y:-10,v:70+r()*60,bad:r()<p.bad,c:GIFTC[(k++)%5]})}
      items.forEach(function(q){q.y+=q.v*dt;if(q.y>H-48&&q.y<H-24&&Math.abs(q.x-bx)<30&&!q.hit){q.hit=true;if(q.bad){score=Math.max(0,score-1);SFX.bad();buzz(60)}else{score++;SFX.coin()}}});
      items=items.filter(function(q){return q.y<H+10&&!q.hit});draw();if(on&&cv.isConnected)mg.raf=requestAnimationFrame(f)};mg.raf=requestAnimationFrame(f)};
  var end=function(){on=false;mg.stop();draw();if(score>=p.need){$("#st").textContent=fill(X.vangOk,{n:score});SFX.good();ctl.innerHTML=passBtn();$("#bPass").onclick=accept}
    else{$("#st").textContent=fill(X.vangNo,{n:score,m:p.need});ctl.innerHTML='<button type="button" class="btn" id="bAg">'+esc(T.again)+'</button>'+hintBox(s,p,h);bindHint(s,h);$("#bAg").onclick=run;G.wrong++;cur.fails++;save()}};
  ctl.innerHTML='<button type="button" class="btn" id="bGo2">'+esc(T.go)+'</button>'+hintBox(s,p,h);bindHint(s,h);$("#bGo2").onclick=run;draw()},
 /* Kerstsokken-memory */
 memory:function(s,p,box,h){var r=rngOf(s.seed),pick=shuffled(D.SHAD,r).slice(0,p.pairs),cards=shuffled(pick.concat(pick),r),open=[],found=0,lock=false;
  box.innerHTML='<div class="mem" id="mem">'+cards.map(function(c,i){return '<button type="button" data-i="'+i+'"><span class="front">🧦</span><span class="back">'+c[0]+'</span></button>'}).join("")+'</div><p class="pzst" id="st">'+esc(fill(X.of,{i:0,n:p.pairs}))+'</p>'+hintBox(s,p,h);bindHint(s,h);
  $$("#mem button").forEach(function(b){b.onclick=function(){if(lock||b.classList.contains("on")||b.classList.contains("done"))return;b.classList.add("on");SFX.tick();open.push(b);if(open.length<2)return;lock=true;
    var a=cards[+open[0].dataset.i],c=cards[+open[1].dataset.i];if(a[0]===c[0]){found++;open.forEach(function(x){x.classList.add("done")});open=[];lock=false;SFX.good();$("#st").textContent=fill(X.of,{i:found,n:p.pairs});if(found>=p.pairs)mg.tm.push(setTimeout(accept,500))}
    else{G.wrong++;mg.tm.push(setTimeout(function(){open.forEach(function(x){x.classList.remove("on")});open=[];lock=false},800))}}})},
 /* Door de schoorsteen: tik als de slee precies boven de schoorsteen vliegt */
 dak:function(s,p,box,h){var W2=300,H=190,hits=0,x=30,dir=1,on=true,flash=0,drops=[],CH=W2/2,speed=90*p.speed,last=performance.now();
  box.innerHTML='<p class="pzst" id="st">'+esc(fill(X.dakGo,{n:p.hits}))+'</p>';var cv=canvas(box,"cv",W2,H),g=cv.getContext("2d");box.insertAdjacentHTML("beforeend",hintBox(s,p,h));bindHint(s,h);
  var draw=function(ts){sky(g,W2,H,ts);roofs(g,W2,H,12);
    g.save();g.globalAlpha=.16+.08*Math.sin(ts/200);g.fillStyle="#ffe08a";g.beginPath();g.moveTo(CH-11,86);g.lineTo(CH+11,86);g.lineTo(CH+20,30);g.lineTo(CH-20,30);g.closePath();g.fill();g.restore();
    g.fillStyle=flash>0?"#f2b705":"#c8433e";g.fillRect(CH-12,90,24,34);g.fillStyle="#7a2e2a";g.fillRect(CH-14,86,28,6);g.fillStyle="#fff";g.beginPath();g.ellipse(CH,86,15,4,0,0,7);g.fill();
    drops.forEach(function(d){gift2d(g,d.x,d.y,12,"#e63946","#f2b705")});sleigh2d(g,x,42+Math.sin(ts/260)*3,.6,ts,dir)};
  var f=function(ts){var dt=Math.min(.05,(ts-last)/1000);last=ts;if(on){x+=dir*speed*dt;if(x>W2-20){x=W2-20;dir=-1}if(x<20){x=20;dir=1}}if(flash>0)flash-=dt;
    drops.forEach(function(d){d.y+=dt*170;d.x+=(CH-d.x)*Math.min(1,dt*7)});drops=drops.filter(function(d){return d.y<86});draw(ts);if(cv.isConnected)mg.raf=requestAnimationFrame(f)};mg.raf=requestAnimationFrame(f);
  cv.addEventListener("pointerdown",function(){if(!on)return;if(Math.abs(x-CH)<16){hits++;flash=.4;drops.push({x:x,y:50});SFX.good();buzz(40);$("#st").textContent=fill(X.dakHit,{i:hits,n:p.hits});if(hits>=p.hits){on=false;mg.tm.push(setTimeout(accept,800))}}
    else{$("#st").textContent=fill(X.dakMiss,{i:hits,n:p.hits});wrong(s,h,X.dakNo)}})},
 /* De bellen van de slee: luister en kijk, en tik ze precies zo na */
 ritme:function(s,p,box,h){var r=rngOf(s.seed),round=0,seq=[],at=0,busy=true,HC=["#e63946","#f2b705","#2fae6a","#3a86ff"];
  box.innerHTML='<p class="pzst" id="st">'+esc(X.listen)+'</p><div class="bells" id="bells">'+[0,1,2,3].map(function(i){return '<button type="button" data-i="'+i+'" style="--c:'+HC[i]+'"><span>🔔</span></button>'}).join("")+'</div>'+hintBox(s,p,h);bindHint(s,h);
  var light=function(i,ms){var b=$('#bells [data-i="'+i+'"]');if(!b)return;b.classList.add("on");SFX.bel(i);mg.tm.push(setTimeout(function(){b.classList.remove("on")},ms||350))};
  var play=function(){busy=true;at=0;seq=[];for(var i=0;i<p.rounds[round];i++)seq.push(rnd(r,0,3));$("#st").textContent=fill(X.round,{i:round+1,n:p.rounds.length});
    seq.forEach(function(k,i){mg.tm.push(setTimeout(function(){light(k)},700+i*600))});mg.tm.push(setTimeout(function(){busy=false;var e=$("#st");if(e)e.textContent=X.yourTurn},700+seq.length*600))};
  $("#bells").onclick=function(e){var b=e.target.closest("button");if(!b||busy)return;var k=+b.dataset.i;light(k,200);
    if(k===seq[at]){at++;if(at>=seq.length){busy=true;round++;if(round>=p.rounds.length){$("#st").textContent=X.exact;SFX.good();mg.tm.push(setTimeout(accept,600))}else{$("#st").textContent=X.good;mg.tm.push(setTimeout(play,900))}}}
    else{busy=true;if(!wrong(s,h,X.ritmeNo))mg.tm.push(setTimeout(play,1100))}};
  mg.tm.push(setTimeout(play,600))},
 /* De inpak-elf: van klein naar groot (of van laag naar hoog) in de zak */
 sorteer:function(s,p,box,h){var r=rngOf(s.seed),n=p.n,arr=[];
  for(var i=0;i<n;i++)arr.push({size:p.by==="size"?34+i*14:40,num:p.by==="num"?rnd(r,1+i*18,15+i*18):0,col:GIFTC[i%5],k:i});
  var view=shuffled(arr,r),next=0;
  var paint=function(){box.innerHTML='<p class="pzst" id="st">'+esc(p.by==="size"?X.sort0:X.sort1)+'</p><div class="pak" id="pak">'+view.map(function(a){return '<button type="button" data-k="'+a.k+'" class="'+(a.k<next?"done":"")+'"><span style="width:'+a.size+'px;height:'+a.size+'px;background-color:'+a.col[0]+';--l:'+a.col[1]+'"></span>'+(a.num?'<b>'+a.num+'</b>':'')+'</button>'}).join("")+'</div>'+hintBox(s,p,h);bindHint(s,h);
    $("#pak").onclick=function(e){var b=e.target.closest("button");if(!b||b.classList.contains("done"))return;var k=+b.dataset.k;if(k===next){next++;b.classList.add("done");SFX.coin();if(next>=n){$("#st").textContent=X.sortOk;mg.tm.push(setTimeout(accept,500))}else $("#st").textContent=X.sortNext}
      else{b.classList.add("shake");next=0;if(!wrong(s,h,X.sortNo))mg.tm.push(setTimeout(paint,700))}}};
  paint()},
 /* De verkeerde kerstbal: één van de negen is net anders */
 verschil:function(s,p,box,h){var r=rngOf(s.seed),odd=rnd(r,0,8),col=BCOL[[0,2,4][rnd(r,0,2)]];
  box.innerHTML='<div class="grid9" id="g9">'+[0,1,2,3,4,5,6,7,8].map(function(i){return '<button type="button" data-i="'+i+'"><canvas width="140" height="140"></canvas></button>'}).join("")+'</div>'+hintBox(s,p,h);bindHint(s,h);
  $$("#g9 canvas").forEach(function(cv,i){var g=cv.getContext("2d");g.scale(2,2);g.fillStyle="#fff8ec";g.fillRect(0,0,70,70);if(p.subtle)bauble2d(g,35,40,21,col,"#f2b705",i===odd?4:5);else bauble2d(g,35,40,21,col,i===odd?"#1b2550":"#f2b705",0)});
  $("#g9").onclick=function(e){var b=e.target.closest("button");if(!b||b.disabled)return;if(+b.dataset.i===odd){b.classList.add("ok");SFX.good();mg.tm.push(setTimeout(accept,400))}else{b.classList.add("no");b.disabled=true;wrong(s,h)}}},
 /* Elfengeheimschrift */
 code:function(s,p,box,h){var word=codeWord(s),letters=[],r=rngOf(s.seed);word.split("").forEach(function(c){if(letters.indexOf(c)<0)letters.push(c)});
  var extra=Object.keys(D.SYM).filter(function(c){return letters.indexOf(c)<0});shuffled(extra,r).slice(0,4).forEach(function(c){letters.push(c)});letters=shuffled(letters,r);
  var key='<div class="key">'+letters.map(function(c){return '<i>'+D.SYM[c]+'<b>'+c.toUpperCase()+'</b></i>'}).join("")+'</div>',cipher='<div class="cipher">'+word.split("").map(function(c){return '<i>'+D.SYM[c]+'</i>'}).join("")+'</div>';
  if(!p.text){var cw=D.CODEW[s.ci%D.CODEW.length],opts=shuffled(cw[1],r);box.innerHTML=key+cipher+choices(opts.map(function(x){return x.toUpperCase()}))+hintBox(s,p,h);bindHint(s,h);bindChoice(opts.indexOf(word),s,h)}
  else{box.innerHTML=key+cipher+'<input class="inp code" id="ans" autocomplete="off" autocapitalize="characters" maxlength="12" placeholder="'+esc(X.phWord)+'"><button type="button" class="btn" id="bCheck">'+T.ok+'</button>'+hintBox(s,p,h);bindHint(s,h);var chk=function(){if(String($("#ans").value).toLowerCase().replace(/[^a-z]/g,"")===word)accept();else wrong(s,h)};$("#bCheck").onclick=chk;$("#ans").onkeydown=function(e){if(e.key==="Enter")chk()}}},
 /* De Rijm-elf */
 rijm:function(s,p,box,h){var l=lvI(),q=D.RIJM[l][s.ri%D.RIJM[l].length],r=rngOf(s.seed);
  if(!p.text){var opts=shuffled(q[2],r);box.innerHTML='<p class="q rijm">'+esc(q[0])+'</p>'+choices(opts)+hintBox(s,p,h);bindHint(s,h);bindChoice(opts.indexOf(q[1]),s,h);say(q[0])}
  else{box.innerHTML='<p class="q rijm">'+esc(q[0])+'</p><input class="inp code" id="ans" autocomplete="off" autocapitalize="characters" maxlength="12" placeholder="'+esc(X.phRhyme)+'"><button type="button" class="btn" id="bCheck">'+T.ok+'</button>'+hintBox(s,p,h);bindHint(s,h);say(q[0]);var chk=function(){var v=norm($("#ans").value);if(q[2].some(function(a){return norm(a)===v}))accept();else wrong(s,h)};$("#bCheck").onclick=chk;$("#ans").onkeydown=function(e){if(e.key==="Enter")chk()}}},
 /* Het Grote Kerstboek */
 boek:function(s,p,box,h){var l=lvI(),q=D.BOEK[l][s.qi%D.BOEK[l].length],r=rngOf(s.seed),idx=shuffled([0,1,2],r);
  box.innerHTML='<p class="q">'+esc(q[0])+'</p>'+choices(idx.map(function(i){return q[1][i]}))+hintBox(s,p,h);bindHint(s,h);bindChoice(idx.indexOf(q[2]),s,h);say(q[0])},
 /* Zoek en fotografeer */
 zoek:function(s,p,box,h){var paint=function(){box.innerHTML='<div class="photo" id="ph">'+(G.photo?'<img src="'+G.photo+'" alt="">':'')+'<button type="button" class="btn sky" id="bPhoto">'+(G.photo?T.photoAgain:T.photoGo)+'</button>'+(G.photo?'<button type="button" class="btn" id="bPhotoOk">'+T.photoOk+'</button>':'')+'<p class="note">'+T.photoKeep+'</p><button type="button" class="lnk" id="bSkipPh">'+esc(T.photoSkip)+'</button></div>'+hintBox(s,p,h);bindHint(s,h);
    $("#bPhoto").onclick=function(){PHOTO_FOR=null;$("#file").value="";$("#file").click()};var ok2=$("#bPhotoOk");if(ok2)ok2.onclick=accept;$("#bSkipPh").onclick=accept};paint();cur.rePaint=paint},
 /* Kijk en tel */
 kijk:function(s,p,box,h){var pre=D.KIJK[indoors()?"binnen":"buiten"][s.ki][0],obs=G.obs[s.z];
  if(obs==null){box.innerHTML='<p class="q">'+esc(pre)+'</p><input class="inp code" id="obs" inputmode="numeric" maxlength="3" placeholder="0"><button type="button" class="btn" id="bObs">'+T.countGo+'</button>'+hintBox(s,p,h);bindHint(s,h);say(pre);
    var go=function(){var v=parseInt($("#obs").value.replace(/\D/g,""),10);if(!(v>=0)||v>200){toast(X.typeNum);return}G.obs[s.z]=v;save();PUZ.kijk(s,p,box,h)};$("#bObs").onclick=go;$("#obs").onkeydown=function(e){if(e.key==="Enter")go()};return}
  var r=rngOf(s.seed),q,opts,ans;
  if(!lvI()){q=fill(X.kijk0,{n:obs});opts=X.evenOdd;ans=obs%2===0?0:1}
  else{q=fill(X.kijk1,{n:obs});var a=obs+3,o=shuffled([a,a+1,a-1>0?a-1:a+2],r);opts=o.map(String);ans=o.indexOf(a)}
  box.innerHTML='<p class="note">'+esc(pre)+' <b>'+obs+'</b> <button type="button" class="lnk" id="bReObs">'+esc(X.other)+'</button></p><p class="q">'+esc(q)+'</p>'+choices(opts)+hintBox(s,p,h);bindHint(s,h);say(q);
  $("#bReObs").onclick=function(){delete G.obs[s.z];save();PUZ.kijk(s,p,box,h)};bindChoice(ans,s,h)},
 /* Rendierengym: springen met de telefoon in de hand */
 gym:function(s,p,box,h){var left=p.secs,jumps=0,lastJ=0,on=false,sens=false;
  box.innerHTML='<div class="gym"><b id="gT">'+p.secs+'</b><span>'+esc(X.secs)+'</span><b id="gJ">0</b><span>'+esc(X.jumps)+'</span></div><p class="pzst" id="st">'+esc(T.ready)+'</p><div id="ctl"><button type="button" class="btn" id="bGo2">'+esc(T.go)+'</button></div>'+hintBox(s,p,h);bindHint(s,h);
  var onMotion=function(e){if(!on)return;var a=e.accelerationIncludingGravity||e.acceleration;if(!a)return;var m=Math.hypot(a.x||0,a.y||0,a.z||0),t=Date.now();sens=true;if(m>19&&t-lastJ>350){lastJ=t;jumps++;var e2=$("#gJ");if(e2)e2.textContent=jumps;SFX.tick()}};
  var start=function(){on=true;$("#ctl").innerHTML="";$("#st").textContent=X.gymGo;
    var go=function(){window.addEventListener("devicemotion",onMotion);mg.offs.push(function(){window.removeEventListener("devicemotion",onMotion)})};
    try{if(window.DeviceMotionEvent&&typeof DeviceMotionEvent.requestPermission==="function")DeviceMotionEvent.requestPermission().then(function(st){if(st==="granted")go()}).catch(function(){});else go()}catch(e){}
    mg.iv.push(setInterval(function(){left--;var e2=$("#gT");if(e2)e2.textContent=left;if(left<=0)end()},1000))};
  var end=function(){on=false;mg.stop();SFX.good();buzz([60,40,60]);$("#st").textContent=sens?(jumps>=p.target?fill(X.gymTop,{n:jumps}):fill(X.gymOk,{n:jumps})):X.gymNoSens;$("#ctl").innerHTML=passBtn();$("#bPass").onclick=accept};
  $("#bGo2").onclick=start},
 /* Schaduwen in de sneeuw */
 schaduw:function(s,p,box,h){var r=rngOf(s.seed),round=0;
  var next=function(){if(round>=p.rounds)return accept();var pool=shuffled(D.SHAD,r).slice(0,p.opts),ans=rnd(r,0,p.opts-1);
    box.innerHTML='<p class="pzst">'+esc(fill(X.of,{i:round+1,n:p.rounds}))+'</p><div class="shadow">'+pool[ans][0]+'</div>'+choices(pool.map(function(x){return cap(x[1])}))+hintBox(s,p,h);bindHint(s,h);
    bindChoice(ans,s,h,function(){round++;next()})};next()},
 /* De kerstboom versieren (3D): de slinger heeft een patroon, welke kleur hoort op de lege plek? */
 boom:function(s,p,box,h){var b=boomOf(s,p),at=0,view=null,filled={},alive=true,opts=shuffled(b.cols,rngOf(s.seed^91));
  mg.offs.push(function(){alive=false;try{if(view)view.dispose()}catch(e){}});
  box.innerHTML='<p class="pzst" id="st">'+esc(X.boomGo)+'</p><div class="treev" id="tv"></div><div class="garl" id="garl"></div><div class="bch" id="bch">'+opts.map(function(c){return '<button type="button" data-c="'+c+'"><i style="background:'+BCOL[c]+'"></i>'+esc(X.cols[c])+'</button>'}).join("")+'</div>'+hintBox(s,p,h);bindHint(s,h);
  var strip=function(){var e=$("#garl");if(e)e.innerHTML=b.seq.map(function(c,i){var gap=b.gaps.indexOf(i)>=0&&!filled[i];return '<i class="'+(gap?"gap"+(b.gaps[at]===i?" cur":""):"")+'"'+(gap?'':' style="background:'+BCOL[c]+'"')+'>'+(gap?"?":"")+'</i>'}).join("")};
  var flat=function(){if(!alive||!$("#tv"))return;view=tree2d($("#tv"),b);Object.keys(filled).forEach(function(k){view.put(+k,b.seq[k])});if(at<b.gaps.length)view.focus(b.gaps[at]);else view.done()};
  var mk=function(ok3){if(!alive||!$("#tv"))return;if(ok3){try{view=K3().tree($("#tv"),{seq:b.seq,gaps:b.gaps,colors:BCOL,fail:flat})}catch(e){view=null}}if(!view)view=tree2d($("#tv"),b);view.focus(b.gaps[0]);strip()};
  $("#bch").onclick=function(e){var bt=e.target.closest("button");if(!bt||!view||at>=b.gaps.length)return;var c=+bt.dataset.c,k=b.gaps[at];
    if(c===b.seq[k]){filled[k]=1;view.put(k,c);at++;SFX.coin();buzz(30);if(at>=b.gaps.length){strip();$("#st").textContent=X.boomOk;view.done();SFX.win();mg.tm.push(setTimeout(accept,2000))}else{view.focus(b.gaps[at]);strip()}}
    else{bt.classList.add("shake");setTimeout(function(){bt.classList.remove("shake")},400);wrong(s,h,X.boomNo)}};
  strip();if(K3()&&K3().can())K3().ready(mk,1200);else mk(false)},
 /* De sneeuwster: links en rechts gelijk, als in een spiegel */
 ster:function(s,p,box,h){var r=rngOf(s.seed),R=p.rows,C=p.half,all=[],x,y;for(y=0;y<R;y++)for(x=0;x<C;x++)all.push(y*10+x);
  var lit=shuffled(all,r).slice(0,p.cells),want={},got={},left=p.cells,bad=null;lit.forEach(function(k){want[Math.floor(k/10)*10+(2*C-1-k%10)]=1});
  var cs=Math.min(58,Math.floor(288/(2*C))),W2=cs*2*C+12,H=cs*R+12;
  box.innerHTML='<p class="pzst" id="st">'+esc(fill(X.sterGo,{n:left}))+'</p>';var cv=canvas(box,"cv",W2,H),g=cv.getContext("2d");cv.style.maxWidth=(W2*1.1)+"px";cv.classList.add("ctr");box.insertAdjacentHTML("beforeend",hintBox(s,p,h));bindHint(s,h);
  var draw=function(){g.fillStyle="#132052";g.fillRect(0,0,W2,H);for(var y2=0;y2<R;y2++)for(var x2=0;x2<2*C;x2++){var k=y2*10+x2,cx=6+x2*cs+cs/2,cy=6+y2*cs+cs/2,on=x2<C?lit.indexOf(k)>=0:!!got[k];
      g.fillStyle=bad===k?"#e63946":on?"#bfeaff":(x2<C?"rgba(255,255,255,.07)":"rgba(255,255,255,.14)");rr(g,cx-cs/2+3,cy-cs/2+3,cs-6,cs-6,9);g.fill();
      if(on)flake2d(g,cx,cy,cs*.3,0,"#1f6fb2",false);else if(x2>=C){g.strokeStyle="rgba(255,255,255,.4)";g.setLineDash([3,4]);g.lineWidth=1.5;rr(g,cx-cs/2+6,cy-cs/2+6,cs-12,cs-12,7);g.stroke();g.setLineDash([])}}
    g.strokeStyle="#ffd23f";g.lineWidth=3;g.setLineDash([8,6]);g.beginPath();g.moveTo(W2/2,2);g.lineTo(W2/2,H-2);g.stroke();g.setLineDash([])};
  draw();
  cv.addEventListener("pointerdown",function(e){var b=cv.getBoundingClientRect(),x2=Math.floor(((e.clientX-b.left)/b.width*W2-6)/cs),y2=Math.floor(((e.clientY-b.top)/b.height*H-6)/cs),k=y2*10+x2;if(x2<C||x2>=2*C||y2<0||y2>=R||got[k]||!left)return;
    if(want[k]){got[k]=1;left--;SFX.tick();buzz(20);$("#st").textContent=left?fill(X.sterGo,{n:left}):X.sterOk;draw();if(!left){SFX.good();mg.tm.push(setTimeout(accept,800))}}
    else{bad=k;draw();mg.tm.push(setTimeout(function(){bad=null;if(cv.isConnected)draw()},450));wrong(s,h,X.sterNo)}})},
 /* De sleevlucht (3D): stuur de slee, vang de sterren, ontwijk de wolken */
 slee:function(s,p,box,h){var r=rngOf(s.seed),st={x:0,tx:0,items:[],fx:[],score:0,need:p.need,left:p.secs,t:0,bump:0,on:false},view=null,alive=true,kid=0,acc=0,last=0,LANES=[-.8,-.4,0,.4,.8],tick2=0;
  mg.offs.push(function(){alive=false;clearInterval(tick2);try{if(view)view.dispose()}catch(e){}});
  box.innerHTML='<p class="pzst" id="st">'+esc(T.ready)+'</p><div class="flyv" id="fv"></div><div id="ctl"></div>';var host=$("#fv"),ctl=$("#ctl");
  var mv=function(e){var b=host.getBoundingClientRect();st.tx=clamp(((e.clientX-b.left)/b.width)*2-1,-1,1)*.92};host.addEventListener("pointerdown",mv);host.addEventListener("pointermove",function(e){if(e.buttons||e.pointerType==="touch")mv(e)});
  var hudTxt=function(){var e=$("#st");if(e)e.textContent="⭐ "+st.score+" / "+p.need+"   ⏱ "+st.left};
  var step=function(ts){if(!alive||!host.isConnected)return;var dt=Math.min(.05,(ts-last)/1000)||0;last=ts;st.t+=dt;
    if(st.on){acc+=dt*p.rate;while(acc>1){acc-=1;st.items.push({id:++kid,x:LANES[rnd(r,0,4)],z:1,kind:r()<p.cloud?"cloud":"star"})}
      st.items.forEach(function(q){q.z-=dt*p.speed*.42;if(!q.hit&&q.z<.07&&q.z>-.05&&Math.abs(q.x-st.x)<.25){q.hit=true;st.fx.push({kind:q.kind,x:q.x});if(q.kind==="star"){st.score++;SFX.coin()}else{st.score=Math.max(0,st.score-1);st.bump=.5;SFX.bad();buzz(60)}hudTxt()}});
      st.items=st.items.filter(function(q){return q.z>-.14&&!q.hit})}
    st.x+=(st.tx-st.x)*Math.min(1,dt*9);if(st.bump>0)st.bump-=dt;try{view.draw(st,dt,ts)}catch(e){}mg.raf=requestAnimationFrame(step)};
  var end=function(){st.on=false;clearInterval(tick2);if(st.score>=p.need){$("#st").textContent=fill(X.sleeOk,{n:st.score});SFX.good();ctl.innerHTML=passBtn();$("#bPass").onclick=accept}
    else{$("#st").textContent=fill(X.sleeNo,{n:st.score,m:p.need});ctl.innerHTML='<button type="button" class="btn" id="bAg">'+esc(T.again)+'</button>'+hintBox(s,p,h);bindHint(s,h);$("#bAg").onclick=run;G.wrong++;cur.fails++;save()}};
  var run=function(){ctl.innerHTML="";st.items=[];st.score=0;st.left=p.secs;st.on=true;acc=.7;hudTxt();SFX.jingle();clearInterval(tick2);tick2=setInterval(function(){st.left--;hudTxt();if(st.left<=0)end()},1000)};
  var mk=function(ok3){if(!alive||!host.isConnected)return;if(ok3){try{view=K3().flight(host,{fail:function(){if(alive&&host.isConnected)view=flight2d(host)}})}catch(e){view=null}}if(!view)view=flight2d(host);
    ctl.innerHTML='<button type="button" class="btn" id="bGo2">'+esc(T.go)+'</button>'+hintBox(s,p,h);bindHint(s,h);$("#bGo2").onclick=run;last=performance.now();mg.raf=requestAnimationFrame(step)};
  if(K3()&&K3().can())K3().ready(mk,1200);else mk(false)},
 /* Het kerstkoor: zing samen tot de sneeuw van het dak schuift (met de microfoon; zonder microfoon schuift de sneeuw op de tijd) */
 koor:function(s,p,box,h){var W2=300,H=190,lvl=0,on=false,alive=true,stream=null,ctx=null,an=null,buf=null,last=0,heard=0,tOn=0;
  mg.offs.push(function(){alive=false;try{if(stream)stream.getTracks().forEach(function(t){t.stop()})}catch(e){}try{if(ctx)ctx.close()}catch(e){}});
  box.innerHTML='<p class="pzst" id="st">'+esc(T.ready)+'</p>';var cv=canvas(box,"cv",W2,H),g=cv.getContext("2d"),ctl=document.createElement("div");ctl.id="ctl";box.appendChild(ctl);
  var draw=function(ts,vol){sky(g,W2,H,ts);g.fillStyle="#eef5ff";g.fillRect(0,H-22,W2,22);g.fillStyle="#232a52";g.fillRect(56,104,188,70);g.beginPath();g.moveTo(38,108);g.lineTo(150,40);g.lineTo(262,108);g.closePath();g.fill();
    g.fillStyle="#ffe08a";g.fillRect(80,124,26,26);g.fillRect(194,124,26,26);g.fillStyle="#7a2e2a";g.fillRect(137,130,26,44);
    var sl=lvl*96;[-1,1].forEach(function(k){g.save();g.translate(k*sl*.86,sl*.52);g.globalAlpha=lvl>=1?0:1;g.fillStyle="#fff";g.beginPath();g.moveTo(150+k*120,112);g.lineTo(150,34);g.lineTo(150,58);g.lineTo(150+k*104,120);g.closePath();g.fill();g.restore()});
    if(lvl>.05){g.fillStyle="#fff";[-1,1].forEach(function(k){g.beginPath();g.ellipse(150+k*138,H-20,30*Math.min(1,lvl*1.2),12*Math.min(1,lvl*1.2),0,0,7);g.fill()})}
    if(on){g.font="24px sans-serif";g.textAlign="center";for(var i=0;i<5;i++){var k2=((ts/1500)+i/5)%1;g.globalAlpha=(1-k2)*Math.min(1,.35+vol*5);g.fillStyle="#ffd23f";g.fillText(i%2?"♪":"♫",150+Math.sin(i*2.3+ts/600)*80,150-k2*120)}g.globalAlpha=1}
    g.fillStyle="rgba(255,255,255,.25)";rr(g,20,H-13,W2-40,9,4.5);g.fill();g.fillStyle="#ffd23f";rr(g,20,H-13,Math.max(9,(W2-40)*Math.min(1,lvl)),9,4.5);g.fill()};
  var fin=function(){if(!on)return;on=false;lvl=1;$("#st").textContent=X.koorOk;SFX.win();buzz([60,40,120]);ctl.innerHTML=passBtn();$("#bPass").onclick=accept};
  var loop=function(ts){if(!alive||!cv.isConnected)return;var dt=Math.min(.5,(ts-last)/1000)||0;last=ts;var vol=0;
    if(on){if(an){an.getByteTimeDomainData(buf);var sum=0;for(var i=0;i<buf.length;i++){var v=(buf[i]-128)/128;sum+=v*v}vol=Math.sqrt(sum/buf.length);if(vol>heard)heard=vol;tOn+=dt;if(vol>.04)lvl+=dt/p.secs*Math.min(2.2,vol/.08);
        /* de microfoon geeft helemaal niets door (geluid nog niet vrijgegeven, of gedempt): dan schuift de sneeuw op de tijd */
        if(tOn>4&&heard<.004){an=null;var e3=$("#st");if(e3)e3.textContent=X.koorNoMic}}
      else{vol=.12;lvl+=dt/(p.secs*1.5)}
      if(lvl>=1)fin()}
    draw(ts,vol);mg.raf=requestAnimationFrame(loop)};
  var go=function(){ctl.innerHTML='<button type="button" class="lnk" id="bNoMic" hidden>'+esc(X.koorSkip)+'</button>'+hintBox(s,p,h);bindHint(s,h);$("#bNoMic").onclick=fin;$("#st").textContent=X.koorGo;on=true;hush();
    /* het geluid moet in de tik zelf vrijgegeven worden (iPhone), de microfoon komt daarna */
    try{ctx=new (window.AudioContext||window.webkitAudioContext)();if(ctx.resume)ctx.resume()}catch(e){ctx=null}
    mg.tm.push(setTimeout(function(){var b=$("#bNoMic");if(b&&on)b.hidden=false},9000));
    try{navigator.mediaDevices.getUserMedia({audio:true}).then(function(ms){if(!alive){ms.getTracks().forEach(function(t){t.stop()});return}stream=ms;if(!ctx){ms.getTracks().forEach(function(t){t.stop()});return}if(ctx.resume)ctx.resume();var src=ctx.createMediaStreamSource(ms);an=ctx.createAnalyser();an.fftSize=512;buf=new Uint8Array(an.fftSize);src.connect(an)}).catch(function(){var e=$("#st");if(e&&on)e.textContent=X.koorNoMic})}catch(e){$("#st").textContent=X.koorNoMic}};
  ctl.innerHTML='<button type="button" class="btn" id="bGo2">'+esc(T.go)+'</button><p class="note small ctr">'+esc(X.koorMic)+'</p>'+hintBox(s,p,h);bindHint(s,h);$("#bGo2").onclick=go;last=performance.now();mg.raf=requestAnimationFrame(loop)},
 /* Bouw de sneeuwpop: tik als de sneeuwbal precies boven de stapel hangt */
 pop:function(s,p,box,h){var W2=300,H=280,R=[44,33,24],idx=0,x=40,dir=1,drop=null,roll=null,st=[],on=true,last=performance.now(),speed=110*p.speed,fin=0,BASEY=H-22;
  box.innerHTML='<p class="pzst" id="st">'+esc(fill(X.popGo,{i:1,n:p.parts}))+'</p>';var cv=canvas(box,"cv",W2,H),g=cv.getContext("2d");box.insertAdjacentHTML("beforeend",hintBox(s,p,h));bindHint(s,h);
  var rad=function(i){return i<3?R[i]:22},cyFor=function(i){if(!st.length)return BASEY-rad(i)+4;var q=st[st.length-1];return i<3?q.cy-q.r*.8-rad(i)*.8:q.cy-q.r-9};
  var piece=function(i,px,py){if(i<3)snowball2d(g,px,py,rad(i));else{g.fillStyle="#1b2550";g.fillRect(px-22,py+8,44,6);g.fillRect(px-14,py-16,28,26);g.fillStyle="#e63946";g.fillRect(px-14,py+2,28,5)}};
  var draw=function(ts){sky(g,W2,H,ts);g.fillStyle="#eef5ff";g.beginPath();g.moveTo(0,BASEY-4);g.quadraticCurveTo(W2/2,BASEY-20,W2,BASEY-4);g.lineTo(W2,H);g.lineTo(0,H);g.fill();
    if(!st.length){g.strokeStyle="rgba(27,37,80,.3)";g.lineWidth=3;g.setLineDash([5,5]);g.beginPath();g.ellipse(W2/2,BASEY-10,40,8,0,0,7);g.stroke();g.setLineDash([])}
    st.forEach(function(q,i){piece(i,q.x,q.cy)});
    if(fin){var hd=st[2],bd=st[1];if(hd){g.fillStyle="#1b2550";g.beginPath();g.arc(hd.x-8,hd.cy-5,2.7,0,7);g.arc(hd.x+8,hd.cy-5,2.7,0,7);g.fill();g.fillStyle="#f28c28";g.beginPath();g.moveTo(hd.x,hd.cy-1);g.lineTo(hd.x+17,hd.cy+2);g.lineTo(hd.x,hd.cy+5);g.fill();g.strokeStyle="#1b2550";g.lineWidth=2;g.beginPath();g.arc(hd.x,hd.cy+5,9,.35,Math.PI-.35);g.stroke()}
      if(bd){g.strokeStyle="#6b4322";g.lineWidth=4;g.lineCap="round";g.beginPath();g.moveTo(bd.x-bd.r+5,bd.cy-4);g.lineTo(bd.x-bd.r-26,bd.cy-26);g.moveTo(bd.x+bd.r-5,bd.cy-4);g.lineTo(bd.x+bd.r+26,bd.cy-26);g.stroke();g.fillStyle="#e63946";rr(g,bd.x-bd.r*.72,bd.cy-bd.r-2,bd.r*1.44,9,4);g.fill()}}
    if(drop)piece(idx,drop.x,drop.y);else if(roll)piece(idx,roll.x,roll.y);else if(on)piece(idx,x,36)};
  var f=function(ts){var dt=Math.min(.05,(ts-last)/1000);last=ts;
    if(on&&!drop&&!roll){x+=dir*speed*dt;if(x>W2-34){x=W2-34;dir=-1}if(x<34){x=34;dir=1}}
    if(drop){drop.vy+=900*dt;drop.y+=drop.vy*dt;var ty=cyFor(idx);if(drop.y>=ty){var px=st.length?st[st.length-1].x:W2/2,tol=Math.max(16,(st.length?st[st.length-1].r:60)*p.tol);
        if(Math.abs(drop.x-px)<=tol){st.push({x:drop.x,r:rad(idx),cy:ty});drop=null;idx++;SFX.good();buzz(30);if(idx>=p.parts){on=false;fin=1;$("#st").textContent=X.popOk;SFX.win();mg.tm.push(setTimeout(accept,1600))}else{$("#st").textContent=fill(X.popGo,{i:idx+1,n:p.parts});x=34;dir=1}}
        else{roll={x:drop.x,y:ty,vx:(drop.x>px?1:-1)*130,vy:-80};drop=null}}}
    if(roll){roll.vy+=700*dt;roll.x+=roll.vx*dt;roll.y+=roll.vy*dt;if(roll.y>H+30){roll=null;x=34;dir=1;speed*=.9;if(wrong(s,h,X.popNo))return}}
    draw(ts);if(cv.isConnected)mg.raf=requestAnimationFrame(f)};
  mg.raf=requestAnimationFrame(f);
  cv.addEventListener("pointerdown",function(){if(!on||drop||roll)return;drop={x:x,y:36,vy:0};SFX.tick()})}
};
function codeWord(s){return lvI()?D.CODEW1[s.ci%D.CODEW1.length]:D.CODEW[s.ci%D.CODEW.length][0]}
$("#file").addEventListener("change",function(){var f=this.files&&this.files[0];if(!f)return;var img=new Image(),url=URL.createObjectURL(f);img.onload=function(){var mx=900,sc=Math.min(1,mx/Math.max(img.width,img.height)),c=document.createElement("canvas");c.width=Math.round(img.width*sc);c.height=Math.round(img.height*sc);c.getContext("2d").drawImage(img,0,0,c.width,c.height);var data=c.toDataURL("image/jpeg",.7);URL.revokeObjectURL(url);
    if(PHOTO_FOR&&PHOTO_FOR.par!=null){var sp=PAR.spots[PHOTO_FOR.par];if(sp)sp.photo=data;savePar();var af=PHOTO_FOR.after;PHOTO_FOR=null;parentEdit(af);toast(T.prPhotoOk);return}
    if(PHOTO_FOR&&PHOTO_FOR.dip){PHOTO_FOR=null;if(RES){RES.pic=data;LS.set("ss_ka_last",RES);toast(X.nicePhoto);dipShow()}return}
    if(!G||!cur)return;G.photo=data;save();if(cur.rePaint)cur.rePaint();toast(X.nicePhoto)};img.src=url});

/* ---------- een ster verdiend ---------- */
/* 3D-beloning en 3D-winmoment (shared/fx3d.js); zonder dat bestand of zonder WebGL gebeurt er niets extra */
function FXC(o){try{if(window.MW&&MW.FX&&MW.FX.collect)MW.FX.collect(o)}catch(e){}}
/* testhaak (alleen met ?debug in de link) */
if(/[?&]debug\b/.test(location.search))window.MM_DBG={win:function(){win()},at:function(x,y){P.x=x;P.y=y},tp:function(k){var s=G&&G.st&&G.st.filter(function(q){return !q.done})[k||0];if(s){P.x=s.x;P.y=s.y;sel=s;chip()}return s?s.name:null},G:function(){return G},cur:function(){return cur},accept:function(){accept()},task:function(i){taskSheet(i)},finale:function(){toFinale()},par:function(){return PAR},Z:ZBY,gen:genCase,boomOf:boomOf,
  /* één proef direct openen: MM_DBG.go("boom",1) zet de eerstvolgende open plek om naar die proef op dat niveau */
  go:function(id,lvl){if(!G)return null;var i=0;while(i<NN()&&G.ph[i])i++;if(i>=NN())return null;var s=G.c.slots[i];G.lvl=String(lvl||0);s.z=id;s.zi=s.zi||0;s.ki=s.ki||0;s.qi=s.qi||0;s.ri=s.ri||0;s.ci=s.ci||0;delete G.hints[id];delete G.obs[id];G.i=i;
    var sp=G.st?G.st.filter(function(q){return q.fi===i})[0]:null;taskSheet(i,sp);return s}};
/* na deze sterren steekt Flits zijn neus in beeld met een opdracht voor de hele groep (crew.js) */
var HJAT={kort:[3],normaal:[2,5],lang:[2,5,8]};
function accept(){if(!cur)return;var i=cur.i,s=G.c.slots[i];if(G.ph[i])return;G.ph[i]=1;if(cur.spot){cur.spot.done=true;cur.spot.doneAt=Date.now()}G.force=null;if(G.mode!=="map"&&G.mode!=="demo")G.i=i+1;
  var clean=!cur.fails&&!G.hints[s.z];G.run=clean?(G.run||0)+1:0;if(G.run>(G.best||0))G.best=G.run;
  var streak=G.run>=3,pep=10+(G.hints[s.z]?0:5)+(streak?5:0);G.pep+=pep;save();mg.stop();buzz([40,30,80]);SFX.win();
  var N=NN(),n=done(),last=n>=N,cliff=last?D.CLIFFLAST:D.CLIFF[(n-1+(G.seed%5))%D.CLIFF.length],lv=lvI(),extra=lv?D.FACTS[(G.seed+n)%D.FACTS.length]:D.MOVES[(G.seed+n)%D.MOVES.length];
  FXC({kind:"flake",color:"#bfeaff",n:n,total:N,to:$("#play").hidden?"#hS":"#mS"});
  sheet('<div class="eyebrow">'+esc(fill(T.clue,{n:n,t:N}))+'</div><div class="reward"><canvas id="pc" class="globe sm" width="360" height="360"></canvas><p>'+esc(T.pieceGet)+'</p><p class="pep">🍪 '+esc(fill(T.pepGet,{n:pep}))+(streak?' <span class="streak">🔥 '+esc(fill(X.streak,{n:G.run}))+'</span>':'')+'</p><div class="tiles">'+tilesHTML()+'</div></div>'+
    '<div class="act '+(lv?"fact":"move")+'"><span class="ico">'+(lv?"💡":"🕺")+'</span><div><b>'+esc(lv?X.factH:X.moveH)+'</b> '+esc(extra)+'</div></div>'+
    bubble(cliff,D.TWINKEL)+'<button type="button" class="btn" id="bNext">'+(last?T.finH:T.next)+'</button>',true);
  globeStill($("#pc"),n,N);say(T.pieceGet+" "+cliff+(lv?"":" "+extra));
  $("#bNext").onclick=function(){closeSheet();sel=null;cur=null;var after=function(){if(!G)return;if(G.mode==="map"||G.mode==="demo"||NAV())chip();else render();if(last)toFinale()};
    var at=(HJAT[G.len]||[]).indexOf(n);
    if(!last&&at>=0&&!G.hjs[n]&&MW.Crew&&D.HIJACK.length){G.hjs[n]=1;save();var line=D.HIJACK[(G.seed+at*3)%D.HIJACK.length];SFX.sneeze();MW.Crew.hijack({head:X.hjHead,who:D.FLITS,img:faceUrl("flits"),line:line,secs:15,say:false,then:after});say(line)}
    else after()}}

/* ---------- de sneeuwbol (canvas): in het boekje, bij een ster en in de finale ---------- */
/* o: {stars, total, lit 0..1, t, snow:[{x,y,r}] in eenheden van de straal, photo:Image, frost:canvas, frostA, icon} */
function drawGlobe(g,W2,H,o){var cx=W2/2,cy=H*.45,R=W2*.37,t=o.t||0,lit=o.lit==null?1:o.lit,i,by=cy+R*.86;
  g.clearRect(0,0,W2,H);
  if(lit>.5){g.save();g.globalAlpha=.35*(lit-.5)*2;g.fillStyle="#9fd8ff";g.shadowColor="#9fd8ff";g.shadowBlur=R*.5;g.beginPath();g.arc(cx,cy,R*.98,0,7);g.fill();g.restore()}
  g.fillStyle="#6d1220";rr(g,cx-R*.8,by+R*.02,R*1.6,R*.36,R*.1);g.fill();g.fillStyle="#a3182c";rr(g,cx-R*.7,by-R*.06,R*1.4,R*.22,R*.08);g.fill();g.fillStyle="#f2b705";g.fillRect(cx-R*.8,by+R*.21,R*1.6,R*.05);
  g.save();g.beginPath();g.arc(cx,cy,R,0,7);g.clip();
  var gr=g.createRadialGradient(cx,cy+R*.25,R*.1,cx,cy,R*1.05);gr.addColorStop(0,lit>.5?"#4466c8":"#1c2a66");gr.addColorStop(1,lit>.5?"#16245e":"#0b1130");g.fillStyle=gr;g.fillRect(cx-R,cy-R,2*R,2*R);
  if(o.photo){var iw=o.photo.naturalWidth||o.photo.width,ih=o.photo.naturalHeight||o.photo.height,sc=Math.max(2*R/iw,2*R/ih);try{g.drawImage(o.photo,cx-iw*sc/2,cy-ih*sc/2,iw*sc,ih*sc)}catch(e){}}
  else{g.fillStyle="#eef5ff";g.beginPath();g.ellipse(cx,cy+R*.98,R*1.25,R*.56,0,0,7);g.fill();
    if(o.icon){g.font=Math.round(R*.7)+"px sans-serif";g.textAlign="center";g.textBaseline="middle";g.fillText(o.icon,cx,cy+R*.12+Math.sin(t/500)*R*.03)}
    else{/* huisje */g.fillStyle="#c8433e";g.fillRect(cx-R*.5,cy+R*.16,R*.42,R*.34);g.fillStyle="#7a2e2a";g.beginPath();g.moveTo(cx-R*.56,cy+R*.18);g.lineTo(cx-R*.29,cy-R*.08);g.lineTo(cx-R*.02,cy+R*.18);g.fill();g.fillStyle="#fff";g.beginPath();g.moveTo(cx-R*.58,cy+R*.19);g.lineTo(cx-R*.29,cy-R*.1);g.lineTo(cx,cy+R*.19);g.lineTo(cx-R*.29,cy+R*.02);g.fill();
      g.fillStyle=lit>.5?"#ffe08a":"#39436a";g.fillRect(cx-R*.38,cy+R*.26,R*.14,R*.14);g.fillStyle="#5d3713";g.fillRect(cx-R*.2,cy+R*.3,R*.09,R*.2);
      /* boompje */[[.26,.48,.2],[.2,.3,.02],[.14,.12,-.16]].forEach(function(q,j){g.fillStyle=["#1f6b46","#257a50","#2b8a5a"][j];g.beginPath();g.moveTo(cx+R*(.3-q[0]),cy+R*q[1]);g.lineTo(cx+R*.3,cy+R*q[2]);g.lineTo(cx+R*(.3+q[0]),cy+R*q[1]);g.fill()});
      if(lit>.5)for(i=0;i<6;i++){g.globalAlpha=.5+.5*Math.sin(t/260+i*2);g.fillStyle=LIGHTC[i%5];g.beginPath();g.arc(cx+R*(.3+Math.sin(i*2.2)*.14),cy+R*(.42-i*.085),R*.025,0,7);g.fill()}g.globalAlpha=1}}
  if(o.snow)o.snow.forEach(function(q){g.fillStyle="rgba(255,255,255,.92)";g.beginPath();g.arc(cx+q.x*R,cy+q.y*R,q.r*R,0,7);g.fill()});
  for(i=0;i<(o.stars||0);i++){var a=t/1700+i*6.283/Math.max(1,o.total||o.stars),rx=R*(.34+.26*Math.abs(Math.sin(i*1.7))),sx=cx+Math.cos(a)*rx,sy=cy-R*.3+Math.sin(a*1.3+i)*R*.3;flake2d(g,sx,sy,R*.11,t/900+i,"#fff","#9fd8ff")}
  if(o.frost){g.globalAlpha=o.frostA==null?1:o.frostA;g.drawImage(o.frost,cx-R,cy-R,2*R,2*R);g.globalAlpha=1}
  g.restore();
  g.strokeStyle="rgba(255,255,255,.6)";g.lineWidth=R*.035;g.beginPath();g.arc(cx,cy,R,0,7);g.stroke();g.strokeStyle="rgba(255,255,255,.5)";g.lineWidth=R*.06;g.lineCap="round";g.beginPath();g.arc(cx,cy,R*.82,Math.PI*1.12,Math.PI*1.4);g.stroke()}
/* een stille sneeuwbol op een vel; stopt vanzelf als het vel dichtgaat */
function globeStill(cv,n,N,lit,icon){if(!cv)return;var g=cv.getContext("2d"),snow=[],i;for(i=0;i<(lit?46:0);i++)snow.push({x:(Math.random()*2-1)*.8,y:Math.random()*1.4-.8,r:.012+Math.random()*.014,v:.1+Math.random()*.12});
  var f=function(ts){if(!cv.isConnected||$("#sheet").hidden)return;snow.forEach(function(q){q.y+=q.v*.016;if(q.y>.6){q.y=-.8;q.x=(Math.random()*2-1)*.8}});
    drawGlobe(g,cv.width,cv.height,{stars:n,total:N,lit:lit?1:Math.min(.45,n/Math.max(1,N)*.45),t:still?0:ts,snow:snow,icon:icon});if(!still)requestAnimationFrame(f)};requestAnimationFrame(f)}
/* het glas is bevroren: met je vinger wrijf je de foto van de ouders vrij */
function globeRub(cv,src){var g=cv.getContext("2d"),W2=cv.width,H=cv.height,im=new Image(),fr=document.createElement("canvas"),R=W2*.37,cx=W2/2,cy=H*.45,gone=false,fade=1,n=0;
  fr.width=fr.height=Math.round(R*2);var fg=fr.getContext("2d"),gr=fg.createRadialGradient(R,R,R*.1,R,R,R);gr.addColorStop(0,"rgba(236,246,255,.98)");gr.addColorStop(1,"rgba(196,224,250,1)");fg.fillStyle=gr;fg.fillRect(0,0,2*R,2*R);
  for(var i=0;i<28;i++)flake2d(fg,(i*97)%(2*R),(i*61)%(2*R),R*(.08+(i%4)*.035),i,"rgba(255,255,255,.96)",false);
  var draw=function(ts){if(!cv.isConnected||$("#sheet").hidden)return;drawGlobe(g,W2,H,{stars:0,lit:1,t:ts,photo:im.complete&&im.naturalWidth?im:null,frost:fade>0?fr:null,frostA:fade});if(gone&&fade>0)fade=Math.max(0,fade-.04);requestAnimationFrame(draw)};
  im.src=src;requestAnimationFrame(draw);
  var rub=function(e){if(gone)return;var b=cv.getBoundingClientRect(),x=(e.clientX-b.left)/b.width*W2-(cx-R),y=(e.clientY-b.top)/b.height*H-(cy-R);fg.globalCompositeOperation="destination-out";fg.beginPath();fg.arc(x,y,R*.2,0,7);fg.fill();fg.globalCompositeOperation="source-over";
    if(++n%5===0){var d=fg.getImageData(0,0,fr.width,fr.height).data,c=0,t=0;for(var k=3;k<d.length;k+=4*89){t++;if(d[k]<40)c++}if(c/t>.4){gone=true;var e2=$("#rubT");if(e2)e2.textContent=X.rubOk;SFX.good();buzz(40)}}};
  cv.addEventListener("pointerdown",rub);cv.addEventListener("pointermove",function(e){if(e.buttons||e.pointerType==="touch")rub(e)});
  return{clear:function(){gone=true}}}
function noteSheet(){var N=NN(),solved=[];G.c.slots.forEach(function(s,i){if(G.ph[i])solved.push('<li>'+esc(ZBY[s.z].title)+(G.mode==="in"&&!G.in?' <small>'+esc(roomOf(s)[0])+'</small>':'')+'</li>')});
  sheet('<h2>'+T.notebook+'</h2>'+MW.codeBox(L,G.code,"zaak",true)+'<canvas id="kaGl" class="globe" width="520" height="520"></canvas><p class="note small ctr">'+esc(fill(X.noteLine,{i:done(),n:N,p:G.pep}))+'</p><div class="eyebrow">'+esc(T.nbZ)+'</div>'+(solved.length?'<ol class="ol">'+solved.join("")+'</ol>':'<p class="note">'+T.nbNone+'</p>')+
    '<button type="button" class="btn ghost dk" id="shX">'+T.close+'</button>');MW.bindCodeBox($("#sheetBody"),L);globeStill($("#kaGl"),done(),N);$("#shX").onclick=closeSheet}
function menuSheet(){var onMap=G&&(G.mode==="map"||NAV());sheet('<h2>'+T.menu+'</h2><button type="button" class="btn" id="mBack">'+T.mBack+'</button>'+(onMap?'<button type="button" class="btn ghost dk" id="mNoMap">'+T.kv.mNoMap+'</button>':'')+'<button type="button" class="btn ghost dk" id="mPar">'+T.mParent+'</button><button type="button" class="btn ghost dk" id="mSkip">'+T.mSkip+'</button><button type="button" class="btn ghost dk" id="mHome">'+T.mHome+'</button><button type="button" class="btn ghost dk" id="mWipe">'+T.mWipe+'</button>');
  $("#sheetBody").onclick=function(e){var i=e.target.id;if(i==="mBack")closeSheet();else if(i==="mNoMap"){closeSheet();dropMap()}else if(i==="mPar")parentSheet(closeSheet);else if(i==="mSkip")skipSheet();else if(i==="mHome"){closeSheet();leavePlay();toast(T.saved)}else if(i==="mWipe")confirmSheet(T.wipeQ,T.wipeT,T.wipeY,wipeGame)}}
/* begeleider: de volgende open proef overslaan (achter de pincode) */
function skipSheet(){var i=G.i;while(i<NN()&&G.ph[i])i++;if(G.mode==="map"||G.mode==="demo"||NAV()){var o=G.st.filter(function(s){return !s.done})[0];if(!o){toast(T.radarAll);return}i=o.fi}if(i>=NN()){toast(T.radarAll);return}
  var go=function(){closeSheet();cur={i:i,spot:G.st?G.st.filter(function(s){return s.fi===i})[0]:null,fails:1,H:null};G.hints[G.c.slots[i].z]=1;accept()};
  if(!PAR.pin)return confirmSheet(T.mSkip,fill(X.skipT,{i:i+1}),X.skipY,go);pinSheet(false,go)}

/* ---------- finale: de sneeuwbol vullen, samen schudden, en dan laat hij de laatste aanwijzing zien ---------- */
function toFinale(){if(!G)return;if(done()<NN()){toast(fill(T.finNot,{n:NN()-done()}));return noteSheet()}if(G.globe)return letterSheet();globeStage()}
/* platte sneeuwbol (als er geen 3D is): zelfde bediening als KA3D.globe */
function globe2d(host){host.innerHTML="";var cv=document.createElement("canvas");cv.className="g2d";host.appendChild(cv);var g=cv.getContext("2d"),S=0,dpr=1,n=0,N=NN(),lit=0,dead=false,raf=0,snow=[],en=0,storm=0,cb=null,last=0;
  var rs=function(){dpr=Math.min(2,devicePixelRatio||1);S=Math.max(200,Math.min(host.clientWidth||320,host.clientHeight||320));cv.width=cv.height=Math.round(S*dpr);cv.style.width=cv.style.height=S+"px"};rs();addEventListener("resize",rs);
  for(var i=0;i<90;i++)snow.push({x:(Math.random()*2-1)*.7,y:.5+Math.random()*.1,vx:0,vy:0,r:.012+Math.random()*.014});
  function draw(ts){if(dead)return;var dt=Math.min(.05,(ts-last)/1000)||.016;last=ts;
    snow.forEach(function(q){q.vy+=.9*dt;q.vx*=.985;q.vy*=.985;if(storm>0){var a=Math.atan2(q.y,q.x);q.vx+=-Math.sin(a)*2.4*dt;q.vy+=Math.cos(a)*2.4*dt-1.5*dt}q.x+=q.vx*dt;q.y+=q.vy*dt;
      var d=Math.hypot(q.x,q.y);if(d>.9){q.x*=.9/d;q.y*=.9/d;q.vx*=-.4;q.vy*=-.4}var fl=.6-.1*Math.cos(q.x*1.6);if(q.y>fl&&storm<=0){q.y=fl;q.vy=0;q.vx*=.8}});
    en*=.93;if(storm>0){storm-=dt;lit=Math.min(1,lit+dt*.5);if(storm<=0&&cb){var f=cb;cb=null;f()}}
    g.setTransform(1,0,0,1,0,0);g.save();var wob=en>.02?Math.sin(ts/40)*en*8*dpr:0;g.translate(wob,0);drawGlobe(g,cv.width,cv.height,{stars:n,total:N,lit:lit,t:ts,snow:snow});g.restore();
    raf=requestAnimationFrame(draw)}
  raf=requestAnimationFrame(draw);
  return{add:function(){n++;lit=Math.min(.45,n/N*.45)},
    energy:function(e){en=Math.min(1.5,en+e);snow.forEach(function(q){q.vx+=(Math.random()-.5)*e*2.6;q.vy-=Math.random()*e*2.4})},
    storm:function(f){storm=2.8;cb=f;snow.forEach(function(q){q.vy-=1.2+Math.random()})},
    dispose:function(){dead=true;cancelAnimationFrame(raf);removeEventListener("resize",rs)}}}
function globeStage(){var ov=$("#globe"),N=NN(),view=null,phase="fill",meter=0,alive=true,k,lastM=0,lp=null,host=$("#globeV"),tray=$("#globeTray");
  for(k=0;k<N;k++)G.flip[k]=!!G.flip[k];G.flip.length=N;
  ov.hidden=false;$("#globeT").textContent=T.finH;$("#globeBar").hidden=true;$("#globeB").innerHTML="";tray.hidden=false;host.innerHTML="";
  function close(){alive=false;window.removeEventListener("devicemotion",onMotion);try{if(view)view.dispose()}catch(e){}view=null;ov.hidden=true;host.innerHTML="";hush()}
  globeStage.close=close;
  $("#globeX").onclick=function(){close();if(G.mode==="map"||G.mode==="demo"||NAV())chip();else render()};
  function paint(){var n=G.flip.filter(Boolean).length;tray.innerHTML=G.flip.map(function(f,i){return '<button type="button" data-i="'+i+'"'+(f?' class="in" disabled':'')+' aria-label="'+esc(fill(T.task,{i:i+1,n:N}))+'">❄️</button>'}).join("");
    $("#globeS").textContent=n>=N?X.allIn:T.finT+" "+fill(X.flipped,{i:n,n:N});
    if(n>=N&&phase==="fill"&&!$("#bShake")){$("#globeB").innerHTML='<button type="button" class="btn" id="bShake">'+esc(T.finGo)+'</button>';$("#bShake").onclick=toShake}}
  tray.onclick=function(e){var b=e.target.closest("button");if(!b||!view||phase!=="fill")return;var i=+b.dataset.i;if(G.flip[i])return;G.flip[i]=true;save();var r=b.getBoundingClientRect();view.add(r.left+r.width/2,r.top+r.height/2);SFX.coin();buzz(20);paint()};
  function onMotion(e){if(phase!=="shake")return;var a=e.acceleration&&e.acceleration.x!=null?e.acceleration:null,m;if(a)m=Math.hypot(a.x||0,a.y||0,a.z||0);else{var gi=e.accelerationIncludingGravity;if(!gi||gi.x==null)return;m=Math.abs(Math.hypot(gi.x||0,gi.y||0,gi.z||0)-9.81)}
    if(m>6)pump(Math.min(.08,m*.004))}
  function pump(e){if(phase!=="shake"||!view)return;meter=Math.min(1,meter+e);view.energy(e*4);$("#globeM").style.width=(meter*100)+"%";var t=Date.now();if(t-lastM>150){lastM=t;SFX.tick()}if(meter>=1)storm()}
  function toShake(){phase="shake";tray.hidden=true;$("#globeB").innerHTML='<button type="button" class="lnk lt" id="bNoShake" hidden>'+esc(T.shakeSkip)+'</button>';$("#bNoShake").onclick=storm;setTimeout(function(){var b=$("#bNoShake");if(b&&phase==="shake")b.hidden=false},7000);
    $("#globeT").textContent=T.shakeH;$("#globeS").textContent=T.shakeT;$("#globeBar").hidden=false;$("#globeM").style.width="0%";say(T.shakeH+" "+T.shakeT);
    var go=function(){window.addEventListener("devicemotion",onMotion)};try{if(window.DeviceMotionEvent&&typeof DeviceMotionEvent.requestPermission==="function")DeviceMotionEvent.requestPermission().then(function(s){if(s==="granted")go()}).catch(function(){});else go()}catch(e){}}
  /* vegen en tikken over de bol telt ook: zo doet iedereen mee, niet alleen wie de telefoon vasthoudt */
  host.onpointerdown=function(e){lp={x:e.clientX,y:e.clientY};pump(.035)};host.onpointermove=function(e){if(!lp||!(e.buttons||e.pointerType==="touch"))return;var d=Math.hypot(e.clientX-lp.x,e.clientY-lp.y);lp={x:e.clientX,y:e.clientY};if(d>4)pump(Math.min(.03,d*.0012))};host.onpointerup=function(){lp=null};
  function storm(){if(phase!=="shake"||!view)return;phase="storm";window.removeEventListener("devicemotion",onMotion);$("#globeB").innerHTML="";$("#globeBar").hidden=true;$("#globeT").textContent=T.shakeOk;$("#globeS").textContent="";SFX.win();buzz([80,40,80,40,200]);
    var fin=false,end=function(){if(fin||!alive)return;fin=true;G.globe=1;G.tEnd=G.tEnd||Date.now();save();setTimeout(function(){if(!alive)return;close();letterSheet()},900)};
    try{view.storm(end)}catch(e){end()}setTimeout(end,6500)}
  function flat(){if(!alive)return;view=globe2d(host);G.flip.forEach(function(f){if(f)view.add()});if(phase!=="fill")try{view.energy(1)}catch(e){}}
  function mk(ok3){if(!alive)return;if(ok3){try{view=K3().globe(host,{n:N,fail:flat})}catch(e){view=null}}if(!view)view=globe2d(host);G.flip.forEach(function(f){if(f)view.add()});paint();say(T.finT)}
  $("#globeS").textContent=T.finT;if(K3()&&K3().can())K3().ready(mk,1500);else mk(false)}
function letterSheet(){sheet('<div class="eyebrow">'+esc(T.letH)+'</div>'+imgOf("finale")+'<canvas id="kaGl" class="globe" width="520" height="520"></canvas>'+bubble(D.LETTER,D.TWINKEL,"big")+'<button type="button" class="btn red" id="bTr">'+esc(T.trH)+' ▸</button>',true);
  globeStill($("#kaGl"),NN(),NN(),true);say(D.LETTER);$("#bTr").onclick=function(){G.tEnd=G.tEnd||Date.now();save();treasureSheet()}}
function treasureSheet(){var spots=spotsReady(),k=G.found.length;
  if(!spots.length)spots=[D.DEFSPOT]; /* niets ingevuld: dan wijst de sneeuwbol naar de kerstboom */
  if(k>=spots.length)return win();
  var sp=spots[k],txt=(sp.what?"<b>"+esc(sp.what)+"</b>. ":"")+(sp.hint?esc(cap(sp.hint)):sp.where?esc(cap(sp.where)):"");
  sheet('<div class="eyebrow">'+esc(T.trH)+(spots.length>1?' · '+fill(X.of,{i:k+1,n:spots.length}):'')+'</div><canvas id="kaGl" class="globe'+(sp.photo?" rub":"")+'" width="560" height="560"></canvas>'+(sp.photo?'<p class="pzst" id="rubT">👆 '+esc(T.trRub)+'</p>':'')+bubble(X.onMap+txt,D.TWINKEL,"big")+
    '<div id="trX"></div><button type="button" class="btn" id="trF">'+esc(T.trFound)+'</button>'+(sp.hint&&sp.where?'<button type="button" class="btn ghost dk sm" id="trH">'+esc(T.trHelp)+'</button>':''),true);
  if(sp.photo)globeRub($("#kaGl"),sp.photo);else globeStill($("#kaGl"),NN(),NN(),true,"🎁");
  say(X.onMap+(sp.what||"")+". "+(sp.hint||sp.where||""));
  var th=$("#trH");if(th)th.onclick=function(){G.hints.tr=1;save();th.disabled=true;$("#trX").innerHTML='<div class="fb hint">🤫 '+esc(fill(T.trExact,{w:sp.where}))+'</div>';say(fill(T.trExact,{w:sp.where}))};
  $("#trF").onclick=function(){G.found.push(k);save();SFX.win();buzz([80,40,80,40,200]);if(G.found.length<spots.length){toast(T.trMore);treasureSheet()}else win()}}

/* ---------- gewonnen ---------- */
var RES=null,SAID=false;
function win(){if(win.b)return;var end=G.tEnd||Date.now(),min=(end-G.t0)/60000,nh=Object.keys(G.hints).filter(function(k){return k!=="tr"}).length,stars=nh===0?3:nh<=2?2:1,xp=100+stars*50;
  /* 3D-winmoment (fx3d.js): beker, vuurwerk en de sterren; de tijd staat dan al stil. Daarna loopt win() gewoon verder */
  if(!G.fxW&&window.MW&&MW.FX&&MW.FX.win){G.fxW=1;G.tEnd=end;save();win.b=1;closeSheet();return MW.FX.win({title:T.won,sub:NAME||"",stars:stars,badge:"🎄",colors:["#e63946","#ffd23f","#ffffff","#2fae6a","#9fd8ff"]},function(){win.b=0;win()})}
  MW.profile.award({game:ID,xp:xp,stars:stars,gps:G.mode==="map",min:min,km:G.dist/1000,title:X.title,code:G.code});
  Wk.stopWatch();stopSteps();buzz([100,50,100,50,300]);
  RES={code:G.code,stars:stars,min:Math.round(min),secs:Math.round((end-G.t0)/1000),team:NAME,photo:G.photo,wrong:G.wrong,hints:nh,lvl:lvI(),N:NN(),pep:G.pep,bonus:(G.bx||[]).filter(function(b){return b.done}).length,best:G.best||0};
  LS.set("ss_ka_last",RES);SAID=false;winBack()}
function winBack(){var r=RES;sheet('<div class="eyebrow">'+T.won+' · '+esc(r.code)+'</div>'+bubble(D.KERSTTXT,D.KERSTMAN,"big",KMAV)+'<div class="stars">'+"★".repeat(r.stars)+"☆".repeat(3-r.stars)+'</div><h2>'+esc(r.team||X.teamDef)+'</h2>'+
    '<div class="tags"><i>'+r.min+' min</i><i>❄️ '+esc(fill(X.pieces,{n:r.N}))+'</i><i>🍪 '+r.pep+'</i><i>'+(r.hints?fill(r.hints>1?X.hintsN:X.hint1,{n:r.hints}):X.noHints)+'</i>'+(r.bonus?'<i>⭐ '+esc(fill(X.bonusN,{n:r.bonus}))+'</i>':'')+(r.best>=3?'<i>🔥 '+esc(fill(X.bestN,{n:r.best}))+'</i>':'')+'</div>'+(r.stars<3?'<p class="note">'+T.missed1+'</p>':'')+
    '<button type="button" class="btn" id="vDip">'+T.dipBtn+'</button><button type="button" class="btn ghost dk" id="vPic">'+esc(r.pic?X.dipPicOk:X.dipPic)+'</button><button type="button" class="btn ghost dk" id="vShare">'+T.shareBtn+'</button><button type="button" class="btn ghost dk" id="vHome">'+T.home+'</button>',true);
  if(!SAID){SAID=true;say(D.KERSTTXT)}$("#vDip").onclick=dipShow;
  /* groepsfoto voor op het diploma (blijft op deze telefoon) */
  $("#vPic").onclick=function(){PHOTO_FOR={dip:1};$("#file").value="";$("#file").click()};
  var txt=fill(T.shareTxt,{c:r.code,s:"★".repeat(r.stars),m:r.min})+location.origin+location.pathname+"#z="+r.code;
  $("#vShare").onclick=function(){if(navigator.share){navigator.share({text:txt}).catch(function(){})}else{try{navigator.clipboard.writeText(txt);toast(T.copied)}catch(e){prompt("",txt)}}};
  $("#vHome").onclick=function(){closeSheet();endCase()};
  /* teamuitslag en teamstand (party.js): uitslagcode om met de andere groepjes te vergelijken */
  if(window.MMP)try{MMP.result($("#sheetBody"),{code:r.code,secs:r.secs,stars:r.stars,back:winBack})}catch(e){}}
function endCase(){LS.del(GK);G=null;hush();home()}
function a4Sheet(title,note,fname,drawFn,back){sheet('<h2>'+esc(title)+'</h2><p class="note">'+esc(note)+'</p><canvas id="a4" width="1240" height="1754" class="a4"></canvas><button type="button" class="btn" id="a4Dl">'+T.dl+'</button><button type="button" class="btn ghost dk" id="a4Pr">'+esc(X.print)+'</button><button type="button" class="btn ghost dk" id="shX">'+T.back+'</button>',true);
  var cv=$("#a4");drawFn(cv);$("#a4Dl").onclick=function(){var a=document.createElement("a");a.href=cv.toDataURL("image/png");a.download=fname+".png";document.body.appendChild(a);a.click();a.remove()};
  $("#a4Pr").onclick=function(){document.body.classList.add("printA4");window.print();setTimeout(function(){document.body.classList.remove("printA4")},500)};
  $("#shX").onclick=back||closeSheet;if(document.fonts&&document.fonts.ready)document.fonts.ready.then(function(){if(cv.isConnected)drawFn(cv)})}
function dipShow(){a4Sheet(T.dipH,T.dipNote,X.dipFile,function(cv){drawDiploma(cv,RES)},winBack)}
function fitText(g,t,x,y,maxW,size,font){g.font=font.replace("{s}",size+"px");while(g.measureText(t).width>maxW&&size>16){size-=2;g.font=font.replace("{s}",size+"px")}g.fillText(t,x,y)}
function drawDiploma(cv,r){var g=cv.getContext("2d"),W2=cv.width,H=cv.height,i;
  g.fillStyle="#fffaf0";g.fillRect(0,0,W2,H);g.strokeStyle="#c1121f";g.lineWidth=22;g.strokeRect(40,40,W2-80,H-80);g.strokeStyle="#1f7a4d";g.lineWidth=8;g.strokeRect(66,66,W2-132,H-132);g.strokeStyle="#f2b705";g.lineWidth=4;g.strokeRect(82,82,W2-164,H-164);
  /* sneeuwsterren in de hoeken en langs de rand */[[150,150,44],[W2-150,150,44],[150,H-150,44],[W2-150,H-150,44],[W2/2-380,330,22],[W2/2+380,330,22],[230,620,18],[W2-230,620,18],[200,1180,20],[W2-200,1180,20]].forEach(function(q,k){flake2d(g,q[0],q[1],q[2],k*.4,"#9cc9ee",false)});
  /* de sneeuwbol bovenaan */var tmp=document.createElement("canvas");tmp.width=tmp.height=420;drawGlobe(tmp.getContext("2d"),420,420,{stars:r.N,total:r.N,lit:1,t:900,snow:[]});g.drawImage(tmp,W2/2-210,196);
  g.textAlign="center";g.fillStyle="#a3182c";g.font="600 30px Fredoka,sans-serif";g.fillText(X.dTop,W2/2,170);
  g.fillStyle="#1b2550";fitText(g,X.dTitle,W2/2,690,W2-240,84,"700 {s} Fredoka,sans-serif");
  g.fillStyle="#39436a";g.font="500 34px Nunito,sans-serif";g.fillText(X.dIntro,W2/2,770);
  g.fillStyle="#1b2550";fitText(g,r.team||X.dTeam,W2/2,872,W2-260,74,"700 {s} Fredoka,sans-serif");
  g.fillStyle="#39436a";g.font="500 32px Nunito,sans-serif";g.fillText(fill(X.dL1,{n:r.N}),W2/2,972);
  fitText(g,fill(X.dL2,{m:r.min,p:r.pep,h:(r.hints?fill(r.hints>1?X.hintsN:X.hint1,{n:r.hints}):X.noHints2),l:T.lvl[r.lvl]}),W2/2,1022,W2-220,32,"500 {s} Nunito,sans-serif");
  g.fillText(X.dL3,W2/2,1072);
  g.fillStyle="#f2b705";g.font="700 70px Fredoka,sans-serif";g.fillText("★".repeat(r.stars)+"☆".repeat(3-r.stars),W2/2,1176);
  var d=new Date();g.fillStyle="#39436a";g.font="500 30px Nunito,sans-serif";g.fillText(d.toLocaleDateString(L==="nl"?"nl-NL":"en-GB",{day:"numeric",month:"long",year:"numeric"}),W2/2,1240);
  g.fillStyle="#a3182c";g.font="400 56px 'Permanent Marker',cursive";g.save();g.translate(W2/2,1372);g.rotate(-.03);g.fillText(X.dSign1,0,0);g.restore();g.fillStyle="#1f7a4d";g.font="400 36px 'Permanent Marker',cursive";g.fillText(X.dSign2,W2/2,1432);
  g.font="60px sans-serif";["🎁","🦌","❄️","🎄","⭐","🍪"].forEach(function(e,k){g.fillText(e,195+k*170,1540)});
  var pic=null;if(r.pic){pic=drawDiploma.im;if(!pic||pic.src0!==r.pic){pic=new Image();pic.src0=r.pic;pic.onload=function(){if(cv.isConnected)drawDiploma(cv,r)};pic.src=r.pic;drawDiploma.im=pic}if(!(pic.complete&&pic.naturalWidth))pic=null}
  if(pic){var q=Math.min(pic.naturalWidth,pic.naturalHeight);g.save();g.translate(W2-262,404);g.rotate(.07);g.shadowColor="rgba(27,37,80,.28)";g.shadowBlur=22;g.shadowOffsetY=8;g.fillStyle="#fff";g.fillRect(-148,-166,296,340);g.shadowColor="transparent";
    g.drawImage(pic,(pic.naturalWidth-q)/2,(pic.naturalHeight-q)/2,q,q,-132,-150,264,264);g.strokeStyle="rgba(27,37,80,.12)";g.lineWidth=2;g.strokeRect(-132,-150,264,264);flake2d(g,0,144,15,.3,"#9cc9ee",false);g.restore()}
  if(ok("diploma-stempel")){g.save();g.translate(pic?225:W2-225,300);g.rotate(pic?-.14:.14);g.globalAlpha=.95;g.drawImage(IM["diploma-stempel"],-110,-110,220,220);g.restore()}
  g.fillStyle="#9aa3c0";g.font="500 24px Nunito,sans-serif";g.fillText(X.dFoot+r.code,W2/2,H-118)}

/* ---------- zaakcode, archief, wissen ---------- */
function codeSheet(pre){sheet('<h2>'+T.dH+'</h2><p>'+T.dT+'</p><input class="inp" id="dCode" autocomplete="off" autocapitalize="characters" spellcheck="false" value="'+esc(pre||"")+'"><button type="button" class="btn" id="dOk">'+T.dGo+'</button><p class="note err" id="dMsg"></p><button type="button" class="btn ghost dk" id="shX">'+T.cancel+'</button>');
  $("#shX").onclick=closeSheet;var go=function(){var c=parseCode($("#dCode").value);if(!c){$("#dMsg").textContent=T.dBad;return}closeSheet();if(locked())return proSheet();
    PEND={lvl:c.lvl};LVL=c.lvl;LS.set("ss_ka_lvl",LVL);begin(c.seed,c.mode,false,c.len)};
  $("#dOk").onclick=go;$("#dCode").onkeydown=function(e){if(e.key==="Enter")go()};$("#dCode").focus()}
function archSheet(){var g=MW.profile.get().games[ID],log=(g&&g.log)||[],st=function(k){return"★".repeat(k||0)+"☆".repeat(3-(k||0))};
  sheet('<h2>'+esc(X.archH)+'</h2>'+(log.length?'<div class="list">'+log.map(function(r){return '<button type="button" class="sus" data-c="'+esc(r.c)+'"><b>'+esc(r.d)+' · '+st(r.st)+'</b><small>'+esc(fill(X.archRow,{m:r.m,c:r.c}))+'</small></button>'}).join("")+'</div>':'<p class="note">'+esc(X.archNone)+'</p>')+'<button type="button" class="btn ghost dk" id="shX">'+T.close+'</button>');
  $("#sheetBody").onclick=function(e){if(e.target.id==="shX"){closeSheet();return}var r=e.target.closest("[data-c]");if(r)codeSheet(r.dataset.c)}}
function confirmSheet(title,text,yes,fn){sheet('<h2>'+title+'</h2><p>'+text+'</p><button type="button" class="btn red" id="cfY">'+yes+'</button><button type="button" class="btn ghost dk" id="shX">'+T.cancel+'</button>');$("#shX").onclick=closeSheet;$("#cfY").onclick=fn}
function leavePlay(){save();Wk.stopWatch();KM.leave();stopSteps();G=null;hush();home()}
function wipeGame(){Wk.stopWatch();KM.leave();stopSteps();LS.del(GK);G=null;closeSheet();home();toast(T.wiped)}
function wipeSheet(){var has=!!LS.get(GK,null);sheet('<h2>'+T.wipe+'</h2>'+(has?'<button type="button" class="btn ghost dk" id="wG">'+T.wipeY+'</button>':'')+'<button type="button" class="btn ghost dk" id="wA">'+T.wipeAll+'</button><button type="button" class="btn" id="shX">'+T.cancel+'</button>');
  $("#sheetBody").onclick=function(e){var i=e.target.id;if(i==="shX")closeSheet();else if(i==="wG")confirmSheet(T.wipeQ,T.wipeT,T.wipeY,wipeGame);else if(i==="wA")confirmSheet(T.allQ,T.allT,T.allY,function(){LS.del(GK);LS.del("ss_ka_last");LS.del(PK);PAR={pin:"",spots:[]};MW.profile.wipe();closeSheet();home();toast(T.wiped)})}}
window.addEventListener("popstate",function(){
  if(!$("#cine").hidden){$("#cineX").click();history.pushState(null,"");return}
  if(!$("#globe").hidden){$("#globeX").click();history.pushState(null,"");return}
  if(!$("#sheet").hidden){closeSheet();history.pushState(null,"");return}if(!$("#brief").hidden){G=null;hush();home();history.pushState(null,"");return}if(!$("#play").hidden||!$("#cards").hidden){leavePlay();toast(T.saved);history.pushState(null,"")}});
history.pushState(null,"");
(function(){var lb=$("#lang");if(lb)lb.onclick=function(){MW.switchLang(ID,L==="nl"?"en":"nl")}})();
home();
if(MW.pro&&MW.pro.ready)MW.pro.ready.then(function(){if(!$("#home").hidden)home()});
var m=/[#&]z=([A-Za-z0-9]+)/.exec(location.hash);if(m)setTimeout(function(){codeSheet(m[1])},300);
})();

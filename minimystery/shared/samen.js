/* MiniMystery – gedeelde laag "Samen": met één telefoon toch met z'n allen spelen. Laden na walk.js, vóór game.js.
   Het probleem: één kind houdt de telefoon vast en de rest kijkt mee. Deze laag laat de telefoon het werk verdelen.

   1. Met hoeveel zijn jullie?  De groep telt af (speler 1, 2, 3…), zoals in Gezocht. Elk nummer heeft een eigen kleur.
        MW.Samen.picker(vak, {value, onPick})      zes knoppen; het gekozen aantal wordt onthouden (MW.Samen.kids())
   2. Iedereen een rol.  Bij elke opdracht staat wie wat doet; de rollen schuiven per opdracht één speler door.
        var R=MW.Samen.roles(i, n, ["tikt","zegt het getal","telt mee"])   → {a, b, html, say}  (null als n < 2)
        MW.Samen.gate(vak, {a, n, then})           "Geef de telefoon aan speler 2" + startknop: zo wisselt de telefoon echt van hand
   3. Samen-opdrachten.  Een opdracht voor de hele groep tussendoor: de teamopdrachten uit Gezocht (games/gezocht/puz.js),
      in het jasje van het eigen verhaal. Ze draaien in samen.html, in een venster over het spel heen: de opdracht ziet er
      precies zo uit als in Gezocht en het spel zelf hoeft er geen code of stijl voor te laden.
        MW.Samen.deal(seed, [[soorten voor moment 1],[…],[…]], n, {move:true})  → ["deel","toon","bewaker"]   (vast per zaak en groepsgrootte)
        MW.Samen.warm()                            haalt samen.html vast op de achtergrond op
        MW.Samen.task({kind, seed, n, nr:[1,3], title, eyebrow, who, whoImg, intro, chips, words, voice, sound, name, onBegin, then(res)})
            res = {ok:true} gelukt · {ok:false, skipped:true} overgeslagen · {ok:false, failed:true} kon niet laden (het spel gaat gewoon door)
            res.ms = hoe lang het venster open stond, zodat het spel zijn klok kan stilzetten
        MW.Samen.busy()  staat het venster open?    MW.Samen.back()  de terugknop van de telefoon
   De opdrachten zelf zijn nu alleen Nederlands (Gezocht heeft nog geen Engelse versie): MW.Samen.ready(lang) zegt of het kan.
   Teksten NL/EN van deze laag zitten hierin; het verhaal (wie het vraagt, wat hij zegt, de woorden) komt uit het spel. */
(function(){
"use strict";
var MW=window.MW,LS=MW.LS,esc=MW.esc,fill=MW.fill,Wk=MW.Walk,$=function(s){return document.querySelector(s)};
var L=(document.documentElement.lang||"nl").slice(0,2)==="en"?"en":"nl",KEY="ss_mm_kids",VER="1";
/* dezelfde kleuren per speler als op de toetsen en sleutels in de opdrachten */
var COL=["#ffcf3f","#4aa8ff","#4dffa1","#ff5ca3","#c79bff","#ff9a3c"];
var T={nl:{pickH:"Met hoeveel zijn jullie?",pickT:"Tel af: 1, 2, 3… Onthoud je nummer en je kleur. Bij elke opdracht zegt het spel wie wat doet.",
    pickOne:"Alleen spelen kan ook. De opdrachten voor de hele groep vervallen dan.",pickMore:"Met meer dan zes? Maak tweetallen: twee kinderen delen één nummer.",pickNone:"Kies eerst met hoeveel jullie zijn.",
    player:"Speler {n}",rest:"De rest",all:"Iedereen",tap:"tikt",boss:"beslist",help:"kijkt mee en helpt",who:"Wie doet wat",
    hand:"Geef de telefoon aan",go:"▶ Speler {n} start",load:"De opdracht wordt geladen…",fail:"De opdracht voor de hele groep kon niet laden. Jullie gaan gewoon verder.",
    cAll:"Iedereen doet mee",cClock:"De klok staat stil",cNr:"Opdracht {i} van {n}"},
  en:{pickH:"How many of you are there?",pickT:"Count off: 1, 2, 3… Remember your number and your colour. At every task the game says who does what.",
    pickOne:"Playing alone is fine too. The tasks for the whole group are left out.",pickMore:"More than six? Make pairs: two children share one number.",pickNone:"First choose how many of you there are.",
    player:"Player {n}",rest:"The rest",all:"Everyone",tap:"taps",boss:"decides",help:"watches and helps",who:"Who does what",
    hand:"Hand the phone to",go:"▶ Player {n} starts",load:"Loading the task…",fail:"The task for the whole group could not load. You simply carry on.",
    cAll:"Everyone joins in",cClock:"The clock is paused",cNr:"Task {i} of {n}"}}[L];
function css(){if($("#mmSamenCss"))return;var s=document.createElement("style");s.id="mmSamenCss";s.textContent=
  /* 1. met hoeveel */
  ".smnP{display:flex;flex-direction:column;gap:8px}.smnP .smnH{font-weight:700;font-size:13px;letter-spacing:.12em;text-transform:uppercase;opacity:.85}"+
  ".smnP .smnB{display:grid;grid-template-columns:repeat(6,1fr);gap:6px}"+
  ".smnP .smnB button{aspect-ratio:1;min-height:44px;border-radius:14px;border:2px solid rgba(127,140,190,.6);background:rgba(127,140,190,.12);color:inherit;font:700 22px/1 system-ui,sans-serif;cursor:pointer;padding:0}"+
  ".smnP .smnB button[aria-pressed=true]{background:var(--smn-acc,#f5b800);border-color:var(--smn-acc,#f5b800);color:#1b2550;box-shadow:0 0 14px rgba(245,184,0,.45)}"+
  ".smnP.need .smnB button{border-color:var(--smn-acc,#f5b800);animation:smnNeed .5s ease-in-out 3}@keyframes smnNeed{50%{transform:scale(1.08)}}"+
  ".smnP .smnT{margin:0;font-size:14px;line-height:1.4;opacity:.9}.smnP .smnD{display:flex;gap:6px;flex-wrap:wrap}"+
  ".smnN{display:inline-flex;align-items:center;justify-content:center;min-width:28px;height:28px;border-radius:50%;background:var(--c,#f5b800);color:#10183f;font:800 15px/1 system-ui,sans-serif;font-style:normal;flex:none}"+
  ".smnN.w{border-radius:99px;padding:0 9px;font-size:12px;letter-spacing:.03em;text-transform:uppercase}"+
  /* 2. wie doet wat */
  ".smnR{display:flex;flex-direction:column;align-items:flex-start;gap:5px;margin:2px 0}"+
  ".smnC{display:inline-flex;align-items:center;gap:7px;background:#0f1a3d;color:#fff;border:1px solid rgba(255,255,255,.22);border-radius:99px;padding:4px 12px 4px 4px;font:600 14.5px/1.2 system-ui,sans-serif;max-width:100%}"+
  ".smnC i{font-style:normal}"+
  ".smnG{display:flex;flex-direction:column;align-items:center;gap:8px;text-align:center;width:100%;box-sizing:border-box;padding:16px 12px;border-radius:16px;border:2px dashed rgba(127,140,190,.6);background:rgba(127,140,190,.1)}"+
  /* het vak met de startknop blijft onderin in beeld, ook als de uitleg erboven langer is dan het scherm */
  ".smnGb{position:sticky;bottom:0;z-index:3}.smnG{background-color:var(--smn-bg,#17224f);box-shadow:0 -12px 16px -6px rgba(8,12,36,.7),0 30px 0 0 var(--smn-bg,#17224f)}"+
  "@media (max-height:640px){.smnG{padding:10px 12px;gap:6px}.smnG>b{font-size:24px}.smnG>b .smnN{min-width:32px;height:32px;font-size:18px}}"+
  ".smnG>span{font-size:13px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;opacity:.8}"+
  ".smnG>b{display:flex;align-items:center;gap:10px;font-size:30px;line-height:1.1;font-weight:800}.smnG>b .smnN{min-width:40px;height:40px;font-size:22px}"+
  ".smnG .btn{width:100%}"+
  /* 3. het venster met de opdracht */
  "#smnOv{position:fixed;inset:0;z-index:9985;background:#0b1035;padding:env(safe-area-inset-top,0px) env(safe-area-inset-right,0px) env(safe-area-inset-bottom,0px) env(safe-area-inset-left,0px);box-sizing:border-box}"+
  "#smnOv.off{left:-300vw;right:auto;width:100vw;height:100%;visibility:hidden;pointer-events:none}"+
  "#smnOv iframe{display:block;width:100%;height:100%;border:0;background:#0b1035}"+
  "#smnOv .smnL{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;color:#eef1ff;font:600 16px/1.3 system-ui,sans-serif;text-align:center;padding:24px;background:#0b1035}"+
  "#smnOv .smnL[hidden]{display:none}#smnOv .smnL i{width:38px;height:38px;border-radius:50%;border:4px solid rgba(255,255,255,.25);border-top-color:#ffcf3f;animation:smnSpin .9s linear infinite}@keyframes smnSpin{to{transform:rotate(360deg)}}";
  document.head.appendChild(s)}
function col(n){return COL[(n-1)%COL.length]}
function badge(n){return '<b class="smnN" style="--c:'+col(n)+'">'+n+'</b>'}
function pname(n){return fill(T.player,{n:n})}

/* ---------- 1. met hoeveel zijn jullie ---------- */
function kids(){var n=+LS.get(KEY,0);return n>=1&&n<=6?n:0}
function setKids(n){n=Math.max(1,Math.min(6,+n||1));LS.set(KEY,n);return n}
function picker(box,o){css();o=o||{};var v=o.value>=1&&o.value<=6?o.value:0;if(!box)return null;
  box.classList.add("smnP");
  box.innerHTML='<div class="smnH">'+esc(o.title||T.pickH)+'</div><div class="smnB">'+[1,2,3,4,5,6].map(function(n){return '<button type="button" data-n="'+n+'" aria-pressed="'+(v===n)+'">'+n+'</button>'}).join("")+'</div><div class="smnD"></div><p class="smnT"></p>';
  function paint(){[].forEach.call(box.querySelectorAll(".smnB button"),function(b){b.setAttribute("aria-pressed",+b.dataset.n===v)});
    var d=box.querySelector(".smnD"),t=box.querySelector(".smnT");d.innerHTML="";
    if(!v){t.textContent=T.pickMore;return}
    if(v===1){t.textContent=T.pickOne;return}
    for(var i=1;i<=v;i++)d.insertAdjacentHTML("beforeend",badge(i));t.textContent=T.pickT+(v===6?" "+T.pickMore:"")}
  box.querySelector(".smnB").onclick=function(e){var b=e.target.closest("button");if(!b)return;v=+b.dataset.n;setKids(v);box.classList.remove("need");paint();try{Wk.beep(520+40*v,.06)}catch(x){}if(o.onPick)o.onPick(v)};
  paint();
  return{value:function(){return v},need:function(){box.classList.remove("need");void box.offsetWidth;box.classList.add("need");try{box.scrollIntoView({block:"center",behavior:"smooth"})}catch(x){}try{Wk.toast(T.pickNone);Wk.buzz(80)}catch(x){}}}}

/* ---------- 2. iedereen een rol ---------- */
/* i = de hoeveelste opdracht (vanaf 0), n = aantal spelers. spec = [wat de tikker doet, wat de tweede doet, wat de rest doet].
   Een lege plek krijgt de standaardtekst. spec.all = iets dat iedereen doet (dan vervallen de tweede en de rest). */
function roles(i,n,spec){css();n=+n||0;if(n<2)return null;spec=spec||[];if(!Array.isArray(spec)){var s0=[spec.a,spec.b,spec.r];s0.all=spec.all;spec=s0}var a=(i%n+n)%n+1,b=a%n+1,c=b%n+1,chips=[],lines=[];
  function chip(who,txt,say){chips.push('<span class="smnC">'+who+'<i>'+esc(txt)+'</i></span>');lines.push(say+" "+txt+".")}
  chip(badge(a),spec[0]||T.tap,pname(a));
  if(spec.all)chip('<b class="smnN w" style="--c:#fff">'+esc(T.all)+'</b>',spec.all,T.all);
  else{chip(badge(b),spec[1]||T.boss,pname(b));
    if(n===3)chip(badge(c),spec[2]||T.help,pname(c));
    else if(n>3)chip('<b class="smnN w" style="--c:#fff">'+esc(T.rest)+'</b>',spec[2]||T.help,T.rest)}
  return{a:a,b:b,html:'<div class="smnR" role="group" aria-label="'+esc(T.who)+'">'+chips.join("")+'</div>',say:lines.join(" ")}}
/* de telefoon gaat naar de speler die tikt; pas na de knop begint de opdracht */
function gate(box,o){css();if(!box)return;box.classList.add("smnGb");box.innerHTML='<div class="smnG"><span>'+esc(T.hand)+'</span><b>'+badge(o.a)+esc(pname(o.a))+'</b><button type="button" class="btn" id="smnGo">'+esc(fill(T.go,{n:o.a}))+'</button></div>';
  box.querySelector("#smnGo").onclick=function(){try{Wk.beep(660,.08)}catch(x){}box.classList.remove("smnGb");o.then()}}

/* ---------- 3. samen-opdrachten ---------- */
/* wat een opdracht nodig heeft: min = kleinste groep, move = er wordt gelopen of geslopen (alleen waar daar ruimte voor is) */
var KIND={deel:{},toon:{},sleutels:{},scanner:{min:3},paneel:{},zeker:{},lucht:{},combi:{},laser:{},draad:{},bewaker:{move:1},plaat:{move:1},koerier:{move:1}};
function fits(k,n,opt){var d=KIND[k];if(!d)return false;if(d.min&&n<d.min)return false;if(d.move&&!(opt&&opt.move))return false;return true}
function rngOf(seed){var a=seed>>>0;return function(){a=(a+0x6D2B79F5)>>>0;var t=a;t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return((t^(t>>>14))>>>0)/4294967296}}
/* kies per moment één opdracht uit het lijstje van dat moment; niets dubbel. Past er niets, dan iets uit een ander lijstje. */
function deal(seed,slots,n,opt){var r=rngOf((seed^0x5a3e)>>>0),out=[],all=[];slots.forEach(function(p){p.forEach(function(k){if(all.indexOf(k)<0)all.push(k)})});
  slots.forEach(function(pool){var ok=pool.filter(function(k){return fits(k,n,opt)&&out.indexOf(k)<0});
    if(!ok.length)ok=all.filter(function(k){return fits(k,n,opt)&&out.indexOf(k)<0});
    var pick=ok.length?ok[Math.floor(r()*ok.length)]:null;out.push(pick)});
  return out}
function ready(lang){return (lang||L)==="nl"}
var F={ov:null,fr:null,ok:false,cur:null,to:0,t0:0};
function src(){return (MW.root||"")+"samen.html?v="+VER}
function frame(){css();if(F.ov)return F.ov;var ov=document.createElement("div");ov.id="smnOv";ov.className="off";ov.innerHTML='<iframe title="" src="'+esc(src())+'" allow="accelerometer; gyroscope; screen-wake-lock"></iframe><div class="smnL" hidden><i></i><span>'+esc(T.load)+'</span></div>';
  document.body.appendChild(ov);F.ov=ov;F.fr=ov.querySelector("iframe");return ov}
function post(m){try{F.fr.contentWindow.postMessage(m,location.origin)}catch(e){}}
function warm(){if(!ready())return;try{frame()}catch(e){}}
function finish(res){var c=F.cur;if(!c)return;F.cur=null;clearTimeout(F.to);res.ms=Date.now()-F.t0;F.ov.className="off";F.ov.querySelector(".smnL").hidden=true;post({smn:"stop"});
  if(res.failed){try{Wk.toast(T.fail)}catch(e){}/* de pagina kwam niet binnen: probeer het op de achtergrond opnieuw voor de volgende keer */if(!F.ok){try{F.fr.src=src()}catch(e){}}}
  if(c.then)c.then(res)}
function send(){var c=F.cur;if(!c||c.sent)return;c.sent=true;clearTimeout(F.to);F.ov.querySelector(".smnL").hidden=true;
  post({smn:"run",kind:c.kind,seed:c.seed>>>0,n:Math.max(2,Math.min(6,c.n||2)),lang:L,title:c.title||"",eyebrow:c.eyebrow||"",who:c.who||"",whoImg:c.whoImg||"",intro:c.intro||"",
    chips:c.chips||(c.nr?[fill(T.cNr,{i:c.nr[0],n:c.nr[1]})]:[]).concat([T.cAll,T.cClock]),words:c.words||null,theme:c.theme||null,voice:!!c.voice,sound:c.sound!==false,name:c.name||"",art:c.art!==false,won:c.won||"",wonS:c.wonS||""})}
window.addEventListener("message",function(e){if(!F.fr||e.source!==F.fr.contentWindow||e.origin!==location.origin)return;var m=e.data||{};
  if(m.smn==="ready"){F.ok=true;send()}
  else if(m.smn==="begin"){if(F.cur&&F.cur.onBegin)try{F.cur.onBegin()}catch(x){}}
  else if(m.smn==="done"){finish({ok:!!m.ok,skipped:!!m.skipped})}});
function task(o){if(F.cur||!ready()||!fits(o.kind,o.n,{move:true})){if(o.then)o.then({ok:false,failed:true,ms:0});return null}
  frame();F.cur=o;F.t0=Date.now();o.sent=false;F.ov.className="";
  if(F.ok)send();else{F.ov.querySelector(".smnL").hidden=false;F.to=setTimeout(function(){if(F.cur===o&&!o.sent)finish({ok:false,failed:true})},o.wait||9000)}
  return{close:function(){if(F.cur===o)finish({ok:false,skipped:true})}}}
function busy(){return !!F.cur}
function back(){if(F.cur){if(F.cur.sent)post({smn:"back"});return true}return false}

css();
MW.Samen={kids:kids,setKids:setKids,picker:picker,roles:roles,gate:gate,deal:deal,fits:fits,ready:ready,warm:warm,task:task,busy:busy,back:back,COL:COL,T:T,player:pname,badge:badge};
})();

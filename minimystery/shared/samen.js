/* MiniMystery – gedeelde laag "Samen": met één telefoon toch met z'n allen spelen. Laden na walk.js, vóór game.js.
   Het probleem: één kind houdt de telefoon vast en de rest kijkt mee. Deze laag laat de telefoon het werk verdelen.

   1. Wie doen er mee?  De groep kiest 1 tot en met 6 en telt af (speler 1, 2, 3…). Elk nummer heeft een eigen kleur.
      Namen invullen mag: dan zegt het spel overal "Noor" in plaats van "speler 1".
        var P=MW.Samen.picker(vak, {value, names, onPick, onNames, note})   → {value(), names(), need()}
        MW.Samen.use(aantal, namen)                wie er nu spelen (ook bij verder spelen met een opgeslagen zaak)
        MW.Samen.player(k) → "Noor" of "Speler 2"   MW.Samen.named(k) → "Noor" of ""   MW.Samen.badge(k) → het gekleurde rondje met het nummer
   2. Iedereen een rol.  Bij elke opdracht staat wie wat doet; de rollen schuiven per opdracht één speler door.
        var R=MW.Samen.roles(i, n, ["tikt","zegt het getal","telt mee"])   → {a, b, c, html, say}  (null als n < 2)
            ook {a:"legt de telefoon plat", all:"veegt mee"}: iets dat iedereen doet
        MW.Samen.gate(vak, {a, then})              "Geef de telefoon aan Noor" + startknop: zo wisselt de telefoon echt van hand
        MW.Samen.secret(vak, {who, html, onShow, then})   iets dat maar één speler mag zien: eerst "Alleen Sem kijkt", dan de inhoud, dan verbergen
   3. Samen-opdrachten.  Een opdracht voor de hele groep tussendoor: de teamopdrachten uit Gezocht (momentopname in shared/samen-puz.js),
      in het jasje van het eigen verhaal. Ze draaien in samen.html, in een venster over het spel heen: het spel zelf hoeft er
      geen code of stijl van Gezocht voor te laden.
        MW.Samen.skin({css, fonts, art, wonImg, bg})   de eigen stijl van het spel voor dat venster: stylesheet, lettertypen, beeld bovenin, beeld bij gelukt, achtergrondkleur
        MW.Samen.deal(seed, [[soorten voor moment 1],[…],[…]], n, {move:true})  → ["deel","sleutels","bewaker"]   (vast per zaak en groepsgrootte)
        MW.Samen.warm()                            haalt samen.html vast op de achtergrond op
        MW.Samen.task({kind, seed, n, nr:[1,3], title, eyebrow, who, whoImg, intro, chips, words, voice, sound, name, onBegin, then(res)})
            res = {ok:true} gelukt · {ok:false, skipped:true} overgeslagen · {ok:false, failed:true} kon niet laden (het spel gaat gewoon door)
            res.ms = hoe lang het venster open stond, zodat het spel zijn klok kan stilzetten
        MW.Samen.busy()  staat het venster open?    MW.Samen.back()  de terugknop van de telefoon
   4. Een speurtocht aansluiten.  MW.Samen.game(cfg) bundelt het bovenstaande voor een spel, zodat elk spel dezelfde paar haken gebruikt:
        var SK=MW.Samen.game({lang, G:function(){return G}, save, done, total, rol:T.rol, pzT:T.pzT, sheet, close, say, ...})
        SK.fix(g)                    opgeslagen zaak nalopen (kids, names)
        SK.brief(vak, startknop)     de keuze "met hoeveel zijn jullie?" op het briefingscherm; SK.start() → false zolang er niets gekozen is
        SK.use()                     bij verder spelen met een opgeslagen zaak
        var S=SK.stop(soort)         een stop openen → {TM, html, say, txt} of null (alleen spelen)
            TM = de groep in deze puzzel: TM.a (heeft de telefoon), TM.b, TM.at(j) = wie er in beurt of ronde j is, TM.name(k), TM.tag(k), TM.col(k)
        SK.gate(vak, TM, start)      "Geef de telefoon aan Noor"      SK.turn(vak, TM, j)   het kaartje "Aan de beurt: Sem"
        SK.next(n, laatste)          de regel "Bij de volgende stop krijgt Lina de telefoon."
        SK.own(TM, K) / SK.zones(TM, K)   ieder een eigen vak, baan, zak of raampje: wie welk vak heeft, en de rij met de rondjes
        SK.due(n, laatste) / SK.run(n, j, verder)   een opdracht voor de hele groep na n gedane stops (cfg.story, cfg.at)
        SK.menuBtn() / SK.menu()     onderweg het aantal en de namen aanpassen      SK.back()   de terugknop
      Het blok "samen spelen" in games/backstage/game.js is het voorbeeld; De Grote Kraak (de eerste) doet hetzelfde nog met eigen code.
   De opdrachten zelf zijn nu alleen Nederlands (Gezocht heeft nog geen Engelse versie): MW.Samen.ready(lang) zegt of het kan.
   Teksten NL/EN van deze laag zitten hierin; het verhaal (wie het vraagt, wat hij zegt, de woorden) komt uit het spel. */
(function(){
"use strict";
var MW=window.MW,LS=MW.LS,esc=MW.esc,fill=MW.fill,Wk=MW.Walk,$=function(s){return document.querySelector(s)};
var L=(document.documentElement.lang||"nl").slice(0,2)==="en"?"en":"nl",KEY="ss_mm_kids",KEYN="ss_mm_names",VER="4";
/* dezelfde kleuren per speler als op de toetsen en sleutels in de opdrachten */
var COL=["#ffcf3f","#4aa8ff","#4dffa1","#ff5ca3","#c79bff","#ff9a3c"];
var T={nl:{pickH:"Met hoeveel zijn jullie?",pickT:"Tel af: 1, 2, 3… Onthoud je nummer en je kleur.",pickN:"Namen erbij? Dan noemt het spel jullie bij naam. Mag ook leeg blijven.",namePh:"naam",
    pickOne:"Alleen spelen kan ook. De opdrachten voor de hele groep vervallen dan.",pickMore:"Met meer dan zes? Maak tweetallen: twee kinderen delen één nummer.",pickNone:"Kies eerst met hoeveel jullie zijn.",
    player:"Speler {n}",rest:"De rest",all:"Iedereen",tap:"tikt",boss:"beslist",help:"kijkt mee en helpt",who:"Wie doet wat",
    hand:"Geef de telefoon aan",go:"▶ {p} start",only:"Alleen {p} kijkt",away:"De rest kijkt even weg.",show:"Ik ben {p}: laat zien",hide:"Onthouden. Verberg het",
    load:"De opdracht wordt geladen…",fail:"De opdracht voor de hele groep kon niet laden. Jullie gaan gewoon verder.",
    cAll:"Iedereen doet mee",cClock:"De klok staat stil",cNr:"Opdracht {i} van {n}"},
  en:{pickH:"How many of you are there?",pickT:"Count off: 1, 2, 3… Remember your number and your colour.",pickN:"Add names? Then the game calls you by name. You can leave them empty.",namePh:"name",
    pickOne:"Playing alone is fine too. The tasks for the whole group are left out.",pickMore:"More than six? Make pairs: two children share one number.",pickNone:"First choose how many of you there are.",
    player:"Player {n}",rest:"The rest",all:"Everyone",tap:"taps",boss:"decides",help:"watches and helps",who:"Who does what",
    hand:"Hand the phone to",go:"▶ {p} starts",only:"Only {p} looks",away:"The rest look away for a moment.",show:"I am {p}: show me",hide:"Got it. Hide it",
    load:"Loading the task…",fail:"The task for the whole group could not load. You simply carry on.",
    cAll:"Everyone joins in",cClock:"The clock is paused",cNr:"Task {i} of {n}"}}[L];
function css(){if($("#mmSamenCss"))return;var s=document.createElement("style");s.id="mmSamenCss";s.textContent=
  /* 1. wie doen er mee */
  ".smnP{display:flex;flex-direction:column;gap:8px}.smnP .smnH{font-weight:700;font-size:13px;letter-spacing:.12em;text-transform:uppercase;opacity:.85}"+
  ".smnP .smnB{display:grid;grid-template-columns:repeat(6,1fr);gap:6px}"+
  ".smnP .smnB button{aspect-ratio:1;min-height:44px;border-radius:14px;border:2px solid rgba(127,140,190,.6);background:rgba(127,140,190,.12);color:inherit;font:700 22px/1 system-ui,sans-serif;cursor:pointer;padding:0}"+
  ".smnP .smnB button[aria-pressed=true]{background:var(--smn-acc,#f5b800);border-color:var(--smn-acc,#f5b800);color:#1b2550;box-shadow:0 0 14px rgba(245,184,0,.45)}"+
  ".smnP.need .smnB button{border-color:var(--smn-acc,#f5b800);animation:smnNeed .5s ease-in-out 3}@keyframes smnNeed{50%{transform:scale(1.08)}}"+
  ".smnP .smnT{margin:0;font-size:14px;line-height:1.4;opacity:.9}.smnP .smnT[hidden]{display:none}"+
  ".smnP .smnD{display:grid;grid-template-columns:1fr 1fr;gap:6px}.smnP .smnD:empty{display:none}"+
  ".smnP .smnI{display:flex;align-items:center;gap:6px;min-width:0;border-radius:99px;padding:3px 10px 3px 3px;background:rgba(127,140,190,.14);border:1px solid rgba(127,140,190,.45)}"+
  ".smnP .smnI input{flex:1;min-width:0;width:100%;background:transparent;border:0;outline:0;color:inherit;font:600 16px/1.2 system-ui,sans-serif;padding:5px 0}"+
  ".smnP .smnI input::placeholder{color:inherit;opacity:.45;font-weight:400}.smnP .smnI:focus-within{border-color:var(--smn-acc,#f5b800)}"+
  ".smnN{display:inline-flex;align-items:center;justify-content:center;min-width:28px;height:28px;border-radius:50%;background:var(--c,#f5b800);color:#10183f;font:800 15px/1 system-ui,sans-serif;font-style:normal;flex:none;vertical-align:middle}"+
  ".smnN.w{border-radius:99px;padding:0 9px;font-size:12px;letter-spacing:.03em;text-transform:uppercase}.smnN.s{min-width:22px;height:22px;font-size:12.5px}"+
  /* 2. wie doet wat */
  ".smnR{display:flex;flex-direction:column;align-items:flex-start;gap:5px;margin:2px 0}"+
  ".smnC{display:inline-flex;align-items:center;gap:7px;background:#0f1a3d;color:#fff;border:1px solid rgba(255,255,255,.22);border-radius:99px;padding:4px 12px 4px 4px;font:600 14.5px/1.2 system-ui,sans-serif;max-width:100%}"+
  ".smnC i{font-style:normal}.smnC i b{font-weight:800}"+
  ".smnG{display:flex;flex-direction:column;align-items:center;gap:8px;text-align:center;width:100%;box-sizing:border-box;padding:16px 12px;border-radius:16px;border:2px dashed rgba(127,140,190,.6);background:rgba(127,140,190,.1)}"+
  /* het vak met de startknop blijft onderin in beeld, ook als de uitleg erboven langer is dan het scherm */
  ".smnGb{position:sticky;bottom:0;z-index:3}.smnG{background-color:var(--smn-bg,#17224f);box-shadow:0 -12px 16px -6px rgba(8,12,36,.7),0 30px 0 0 var(--smn-bg,#17224f)}"+
  "@media (max-height:640px){.smnG{padding:10px 12px;gap:6px}.smnG>b{font-size:24px}.smnG>b .smnN{min-width:32px;height:32px;font-size:18px}}"+
  ".smnG>span{font-size:13px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;opacity:.8}.smnG>small{font-size:13.5px;line-height:1.35;opacity:.85}"+
  ".smnG>b{display:flex;align-items:center;justify-content:center;flex-wrap:wrap;gap:10px;font-size:30px;line-height:1.1;font-weight:800;overflow-wrap:anywhere}.smnG>b .smnN{min-width:40px;height:40px;font-size:22px}"+
  ".smnG .btn{width:100%}"+
  ".smnG{color:#fff}.smnG .smnN{color:#10183f}"+
  /* wie er nu aan de beurt is (puzzels waar je om de beurt tikt) en wie de telefoon hierna krijgt */
  ".smnTn{display:flex;align-items:center;justify-content:center;gap:8px;width:100%;box-sizing:border-box;margin:0 0 8px;padding:6px 12px;border-radius:99px;background:#0f1a3d;border:2px solid rgba(255,255,255,.25);color:#fff;font:800 16px/1.2 system-ui,sans-serif}"+
  ".smnTn span{font-weight:700;font-size:12.5px;letter-spacing:.12em;text-transform:uppercase;opacity:.75}.smnTn.bump{animation:smnBump .35s ease-out}@keyframes smnBump{0%{transform:scale(1.06);border-color:var(--smn-acc,#f5b800)}100%{transform:none}}"+
  ".smnx{display:flex;align-items:center;justify-content:center;gap:8px;font-weight:700;font-size:15px;text-align:center}"+
  /* ieder een eigen vak: de rij met rondjes boven of onder de puzzel, even breed als de puzzel */
  ".smnZ{display:grid;width:min(100%,300px);margin:0;gap:0}.smnZ span{display:flex;align-items:center;justify-content:center;gap:4px;min-width:0;padding:0 2px;font:700 13px/1.2 system-ui,sans-serif}.smnZ span b:not(.smnN){min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}"+
  ".smnW{text-align:center}.smnW .smnWr{margin:10px 0;font-weight:700;font-size:17px;line-height:1.4}"+
  ".smnK{display:flex;flex-direction:column;align-items:center;gap:8px;text-align:center;width:100%;box-sizing:border-box;margin:0 0 10px;padding:10px 12px;border-radius:14px;border:2px dashed rgba(127,140,190,.6);background:rgba(127,140,190,.1)}"+
  ".smnK p{margin:0;font-weight:700;font-size:15px;line-height:1.35}.smnK .btn{width:auto;margin:0}.smnS canvas{display:block;max-width:100%;margin:0 auto;border-radius:10px}"+
  /* iets dat maar één speler mag zien: een licht vel, zoals een briefje */
  ".smnS{background:#f4f5fb;color:#141b4f;border-radius:14px;border-top:5px solid var(--smn-acc,#f5b800);padding:12px 14px;display:flex;flex-direction:column;gap:8px;width:100%;box-sizing:border-box;text-align:left}"+
  ".smnS>span{display:flex;align-items:center;gap:6px;font:800 12px/1.2 system-ui,sans-serif;letter-spacing:.1em;text-transform:uppercase;color:#555d9a}.smnS p{margin:0;color:#141b4f!important;font-size:18px;line-height:1.4;font-weight:600}"+
  ".smnSb{width:100%;margin-top:10px}"+
  /* 3. het venster met de opdracht */
  "#smnOv{position:fixed;inset:0;z-index:9985;background:#0b1035;padding:env(safe-area-inset-top,0px) env(safe-area-inset-right,0px) env(safe-area-inset-bottom,0px) env(safe-area-inset-left,0px);box-sizing:border-box}"+
  "#smnOv.off{left:-300vw;right:auto;width:100vw;height:100%;visibility:hidden;pointer-events:none}"+
  "#smnOv iframe{display:block;width:100%;height:100%;border:0;background:#0b1035}"+
  "#smnOv .smnL{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;color:#eef1ff;font:600 16px/1.3 system-ui,sans-serif;text-align:center;padding:24px;background:#0b1035}"+
  "#smnOv .smnL[hidden]{display:none}#smnOv .smnL i{width:38px;height:38px;border-radius:50%;border:4px solid rgba(255,255,255,.25);border-top-color:#ffcf3f;animation:smnSpin .9s linear infinite}@keyframes smnSpin{to{transform:rotate(360deg)}}";
  document.head.appendChild(s)}
function col(n){return COL[(n-1)%COL.length]}
function badge(n,cls){return '<b class="smnN'+(cls?" "+cls:"")+'" style="--c:'+col(n)+'">'+n+'</b>'}

/* ---------- 1. wie doen er mee ---------- */
var CUR={n:0,names:[]};
function clean(x){return String(x==null?"":x).replace(/[<>&"{}]/g,"").replace(/\s+/g," ").trim().slice(0,12)}
function kids(){var n=+LS.get(KEY,0);return n>=1&&n<=6?n:0}
function setKids(n){n=Math.max(1,Math.min(6,+n||1));LS.set(KEY,n);return n}
function names(){var a=LS.get(KEYN,[]);return Array.isArray(a)?a.slice(0,6).map(clean):[]}
function setNames(a){a=(a||[]).slice(0,6).map(clean);LS.set(KEYN,a);return a}
/* wie er nu spelen: de rest van deze laag (en het venster met de opdracht) gebruikt dit voor de namen */
function use(n,nm){CUR.n=n>=1&&n<=6?+n:0;CUR.names=(Array.isArray(nm)?nm:[]).slice(0,6).map(clean);return CUR}
function named(k){return CUR.names[k-1]||""}
function pname(k){return named(k)||fill(T.player,{n:k})}
function picker(box,o){css();o=o||{};var v=o.value>=1&&o.value<=6?o.value:0,nm=(Array.isArray(o.names)&&o.names.length?o.names:names()).slice(0,6).map(clean);if(!box)return null;while(nm.length<6)nm.push("");
  box.classList.add("smnP");
  box.innerHTML='<div class="smnH">'+esc(o.title||T.pickH)+'</div><div class="smnB">'+[1,2,3,4,5,6].map(function(n){return '<button type="button" data-n="'+n+'" aria-pressed="'+(v===n)+'">'+n+'</button>'}).join("")+'</div><p class="smnT"></p><div class="smnD"></div><p class="smnT smnT2" hidden></p>';
  function tell(){use(v,nm.slice(0,v))}
  function paint(){[].forEach.call(box.querySelectorAll(".smnB button"),function(b){b.setAttribute("aria-pressed",+b.dataset.n===v)});
    var d=box.querySelector(".smnD"),t=box.querySelector(".smnT"),t2=box.querySelector(".smnT2");d.innerHTML="";t2.hidden=true;
    if(!v){t.textContent=T.pickMore;return}
    if(v===1){t.textContent=T.pickOne;return}
    t.textContent=T.pickT+(v===6?" "+T.pickMore:"");
    for(var i=1;i<=v;i++)d.insertAdjacentHTML("beforeend",'<label class="smnI">'+badge(i)+'<input type="text" data-k="'+i+'" maxlength="12" autocomplete="off" autocapitalize="words" autocorrect="off" spellcheck="false" enterkeyhint="'+(i<v?"next":"done")+'" placeholder="'+esc(T.namePh)+'" value="'+esc(nm[i-1]||"")+'" aria-label="'+esc(fill(T.player,{n:i}))+'"></label>');
    t2.hidden=false;t2.textContent=T.pickN+(o.note?" "+o.note:"")}
  box.querySelector(".smnB").onclick=function(e){var b=e.target.closest("button");if(!b)return;v=+b.dataset.n;setKids(v);box.classList.remove("need");paint();tell();try{Wk.beep(520+40*v,.06)}catch(x){}if(o.onPick)o.onPick(v,nm.slice(0,v))};
  box.querySelector(".smnD").addEventListener("input",function(e){var i=e.target;if(!i||!i.dataset||!i.dataset.k)return;nm[+i.dataset.k-1]=clean(i.value);setNames(nm);tell();if(o.onNames)o.onNames(nm.slice(0,v))});
  /* Enter = naar het volgende naamvak; bij het laatste gaat het toetsenbord dicht */
  box.querySelector(".smnD").addEventListener("keydown",function(e){if(e.key!=="Enter"||!e.target.dataset||!e.target.dataset.k)return;e.preventDefault();var nx=box.querySelector('.smnD input[data-k="'+(+e.target.dataset.k+1)+'"]');if(nx)nx.focus();else e.target.blur()});
  paint();tell();
  return{value:function(){return v},names:function(){return nm.slice(0,v)},need:function(quiet){box.classList.remove("need");void box.offsetWidth;box.classList.add("need");try{box.scrollIntoView({block:"center",behavior:"smooth"})}catch(x){}try{if(!quiet)Wk.toast(T.pickNone);Wk.buzz(80)}catch(x){}}}}

/* ---------- 2. iedereen een rol ---------- */
/* i = de hoeveelste opdracht (vanaf 0), n = aantal spelers. spec = [wat de speler met de telefoon doet, wat de tweede doet, wat de rest doet].
   Een lege plek krijgt de standaardtekst. spec.all (of {a, all}) = iets dat iedereen doet; dan vervallen de tweede en de rest. */
function roles(i,n,spec){css();n=+n||0;if(n<2)return null;spec=spec||[];if(!Array.isArray(spec)){var s0=[spec.a,spec.b,spec.r];s0.all=spec.all;spec=s0}
  var a=(i%n+n)%n+1,b=a%n+1,c=b%n+1,chips=[],lines=[];
  function chip(tag,nm,txt,sayWho){chips.push('<span class="smnC">'+tag+'<i>'+(nm?'<b>'+esc(nm)+'</b> ':'')+esc(txt)+'</i></span>');lines.push(sayWho+" "+txt+".")}
  function pl(k,txt){chip(badge(k),named(k),txt,pname(k))}
  function grp(lbl,txt){chip('<b class="smnN w" style="--c:#fff">'+esc(lbl)+'</b>',"",txt,lbl)}
  pl(a,spec[0]||T.tap);
  if(spec.all)grp(T.all,spec.all);
  else{pl(b,spec[1]||T.boss);if(n===3)pl(c,spec[2]||T.help);else if(n>3)grp(T.rest,spec[2]||T.help)}
  return{a:a,b:b,c:c,html:'<div class="smnR" role="group" aria-label="'+esc(T.who)+'">'+chips.join("")+'</div>',say:lines.join(" ")}}
/* de telefoon gaat naar de speler die begint; pas na de knop begint de opdracht */
function gate(box,o){css();if(!box)return;box.classList.add("smnGb");box.innerHTML='<div class="smnG"><span>'+esc(o.label||T.hand)+'</span><b>'+badge(o.a)+esc(pname(o.a))+'</b>'+(o.sub?'<small>'+esc(o.sub)+'</small>':'')+'<button type="button" class="btn" id="smnGo">'+esc(o.btn||fill(T.go,{p:pname(o.a)}))+'</button></div>';
  box.querySelector("#smnGo").onclick=function(){try{Wk.beep(660,.08)}catch(x){}box.classList.remove("smnGb");o.then()}}
/* iets dat maar één speler mag zien (een beschrijving, een code): eerst het doorgeven, dan de inhoud op een licht vel, dan verbergen */
function secret(box,o){css();if(!box)return;gate(box,{a:o.who,sub:fill(T.only,{p:pname(o.who)})+". "+T.away,btn:fill(T.show,{p:pname(o.who)}),then:function(){
  box.innerHTML='<div class="smnS"><span>'+badge(o.who,"s")+esc(fill(T.only,{p:pname(o.who)}))+'</span>'+o.html+'</div><button type="button" class="btn smnSb" id="smnHide">'+esc(T.hide)+'</button>';
  /* onShow: het spel tekent er zelf iets in (een plaatje in plaats van tekst) */if(o.onShow)try{o.onShow(box.querySelector(".smnS"))}catch(x){}
  box.querySelector("#smnHide").onclick=function(){try{Wk.beep(520,.06)}catch(x){}o.then()}}})}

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
var F={ov:null,fr:null,ok:false,cur:null,to:0,t0:0},SKIN={};
/* de eigen stijl van het spel voor het venster. Het stylesheet en de lettertypen gaan mee in het adres van samen.html, zodat ze er al zijn
   als het venster opengaat; roep dit dus aan vóór warm(). */
function skin(o){SKIN=o||{};return SKIN}
function src(){return (MW.root||"")+"samen.html?v="+VER+(SKIN.css?"&css="+encodeURIComponent(SKIN.css):"")+(SKIN.fonts?"&f="+encodeURIComponent(SKIN.fonts):"")}
function frame(){css();if(F.ov)return F.ov;var ov=document.createElement("div"),bg=/^#[0-9a-f]{3,8}$/i.test(SKIN.bg||"")?SKIN.bg:"";ov.id="smnOv";ov.className="off";if(bg)ov.style.background=bg;
  ov.innerHTML='<iframe title="" src="'+esc(src())+'" allow="accelerometer; gyroscope; screen-wake-lock"'+(bg?' style="background:'+bg+'"':'')+'></iframe><div class="smnL" hidden'+(bg?' style="background:'+bg+'"':'')+'><i></i><span>'+esc(T.load)+'</span></div>';
  document.body.appendChild(ov);F.ov=ov;F.fr=ov.querySelector("iframe");return ov}
function post(m){try{F.fr.contentWindow.postMessage(m,location.origin)}catch(e){}}
function warm(){if(!ready())return;try{frame()}catch(e){}}
function finish(res){var c=F.cur;if(!c)return;F.cur=null;clearTimeout(F.to);res.ms=Date.now()-F.t0;F.ov.className="off";F.ov.querySelector(".smnL").hidden=true;post({smn:"stop"});
  if(res.failed){try{Wk.toast(T.fail)}catch(e){}/* de pagina kwam niet binnen: probeer het op de achtergrond opnieuw voor de volgende keer */if(!F.ok){try{F.fr.src=src()}catch(e){}}}
  if(c.then)c.then(res)}
/* de woorden die het venster vervangt: die van het spel (crew → bende) en, als er namen zijn, "speler 2" → de naam */
function wordsFor(c){var w={},k;if(c.words)for(k in c.words)w[k]=c.words[k];for(k=1;k<=6;k++)if(named(k))w["speler "+k]=named(k);return w}
function send(){var c=F.cur;if(!c||c.sent)return;c.sent=true;clearTimeout(F.to);F.ov.querySelector(".smnL").hidden=true;
  post({smn:"run",kind:c.kind,seed:c.seed>>>0,n:Math.max(2,Math.min(6,c.n||2)),lang:L,title:c.title||"",eyebrow:c.eyebrow||"",who:c.who||"",whoImg:c.whoImg||"",intro:c.intro||"",
    chips:c.chips||(c.nr?[fill(T.cNr,{i:c.nr[0],n:c.nr[1]})]:[]).concat([T.cAll,T.cClock]),words:wordsFor(c),voice:!!c.voice,sound:c.sound!==false,name:c.name||"",
    art:c.art===false?false:(c.art||SKIN.art||false),wonImg:c.wonImg||SKIN.wonImg||"",won:c.won||"",wonS:c.wonS||"",theme:SKIN.theme||null})}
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

/* ---------- 4. een speurtocht aansluiten ---------- */
var GT={nl:{turn:"Aan de beurt",next:"Bij de volgende stop krijgt {p} de telefoon.",first:"Eerst: met hoeveel zijn jullie? ▾",time:"Met een groep komen er opdrachten voor iedereen bij; reken op ongeveer tien minuten extra.",
    peek:"{p} kijkt nog een keer",clear:"SAMEN GELUKT!",skip:"Opdracht overgeslagen. Jullie gaan verder.",menu:"👥 Wie doen er mee? ({n})",menuOk:"Opslaan",how:"De klok stond stil tijdens deze opdracht.",eb:"Voor de hele groep",nr:"opdracht {i} van {n}",nextBtn:"Verder"},
  en:{turn:"Your turn",next:"At the next stop {p} gets the phone.",first:"First: how many of you are there? ▾",time:"",
    peek:"{p} looks once more",clear:"DONE TOGETHER!",skip:"Task skipped. On you go.",menu:"👥 Who is playing? ({n})",menuOk:"Save",how:"The clock was paused during this task.",eb:"For the whole group",nr:"task {i} of {n}",nextBtn:"Continue"}}[L];
/* cfg: lang · G() de opgeslagen zaak (kids, names, seed, t0, sm, smOk komen erin) · save() · done() aantal gedane stops · total() aantal stops
        rol {soort: [a, b, rest] of {a, all}} · pzT {soort: uitleg voor een groep} (allebei mag ook een functie zijn: soort → tekst, voor spellen waar het niveau de puzzel verandert)
        words {…} eigen woorden voor de vaste teksten hierboven
        sheet(html), close() het vel van het spel · say(tekst) voorlezen · voice() staat voorlezen aan · quiet()/loud() muziek en stem uit en weer aan
        story = de opdrachten voor de hele groep, of niets: {eb, nr, words, pools:[[…],[…]] of {niveau:[[…]]}, k:{soort:[titel, wat de verteller zegt]}, react:[…]}
        at {5:[2,4], 8:[2,5,7], 11:[2,6,9]} na hoeveel gedane stops · level() sleutel in story.pools · move() mag er gelopen worden · drop() soorten die nu afvallen
        who(soort) → {name, img} de verteller · reward({j, tot, all, kind}) → {html, say}: het spel deelt zelf de beloning uit · bubble(tekst) → html · teamName() */
function game(c){var X={},k,KP=null;for(k in GT)X[k]=GT[k];if(c.words)for(k in c.words)X[k]=c.words[k];
  function st(){return c.G()}
  function on(){var g=st();return !!(g&&g.kids>=2)}
  function story(){return on()&&!!c.story&&ready(c.lang)}
  function fix(g){if(!g)return g;g.kids=g.kids>=1&&g.kids<=6?+g.kids:0;g.names=Array.isArray(g.names)?g.names.slice(0,6).map(clean):[];return g}
  function useNow(){var g=st();if(g)use(g.kids,g.names)}
  function lbl(btn){if(!btn)return;if(btn.dataset.smn0==null)btn.dataset.smn0=btn.textContent;btn.textContent=st()&&!st().kids?X.first:btn.dataset.smn0}
  /* briefing: het vak met de keuze (wordt in "waar" gemaakt als het er nog niet is), en de startknop die eerst om het aantal vraagt */
  function brief(where,btn){var g=st();if(!where||!g)return null;var box=where.id==="bfKids"?where:where.querySelector("#bfKids");
    if(!box){box=document.createElement("div");box.id="bfKids";where.appendChild(box)}
    KP=picker(box,{value:g.kids||kids(),names:g.names&&g.names.length?g.names:null,note:c.story&&ready(c.lang)?X.time:"",onPick:function(v,nm){var g=st();if(!g)return;g.kids=v;g.names=nm;lbl(btn)},onNames:function(nm){var g=st();if(g)g.names=nm}});
    g.kids=KP.value();g.names=KP.names();lbl(btn);return KP}
  /* de startknop: false = er is nog geen aantal gekozen (de keuze licht dan op) */
  function start(){var g=st();if(!g)return true;if(KP&&!g.kids){KP.need(true);return false}if(KP)g.names=KP.names();use(g.kids,g.names);return true}
  /* een stop openen: wie de telefoon heeft, wie wat doet, en de uitleg voor een groep. Wie er aan de beurt is hangt af van het aantal gedane
     stops (niet van het nummer van de stop): op de kaart kies je zelf de volgorde, en zo komt toch iedereen om de beurt. */
  function stop(act){if(!on())return null;var g=st(),R=roles(c.done(),g.kids,typeof c.rol==="function"?c.rol(act):c.rol&&c.rol[act]);
    return{R:R,html:R.html,say:R.say,txt:(typeof c.pzT==="function"?c.pzT(act):c.pzT&&c.pzT[act])||"",TM:{n:g.kids,a:R.a,b:R.b,c:R.c,name:pname,named:named,tag:badge,col:col,at:function(j){return((R.a-1+j)%g.kids+g.kids)%g.kids+1}}}}
  /* het kaartje boven de puzzel: wie is er nu (beurt of ronde j, geteld vanaf de speler met de telefoon) */
  function turn(box,TM,j,label){if(!TM||!box)return 0;var kk=TM.at(j),e=document.getElementById("pzTn");if(!e||e.parentNode!==box){if(e)e.remove();e=document.createElement("div");e.id="pzTn";e.className="smnTn";box.insertBefore(e,box.firstChild)}
    e.innerHTML='<span>'+esc(label||X.turn)+'</span>'+badge(kk,"s")+'<b>'+esc(pname(kk))+'</b>';e.dataset.k=kk;e.classList.remove("bump");void e.offsetWidth;e.classList.add("bump");return kk}
  function gateTM(box,TM,then,o){o=o||{};gate(box,{a:o.who||TM.a,sub:o.sub,btn:o.btn,label:o.label,then:then})}
  /* een puzzel met een geheim: het vakje dat zegt wie het weet, met de knop "nog een keer kijken" (id smnPeek). only = de tekst, met {p} voor de naam */
  function known(who,only){return '<div class="smnK">'+badge(who,"s")+'<p>'+esc(fill(only,{p:pname(who)}))+'</p><button type="button" class="btn ghost dk sm" id="smnPeek">'+esc(fill(X.peek,{p:pname(who)}))+'</button></div>'}
  /* ieder een eigen vak (baan, zak, raampje…): K vakken, de spelers gaan de kring rond vanaf wie de telefoon heeft. Met meer spelers dan vakken
     delen er twee een vak; met minder krijgt iemand er twee. own → per vak de nummers, zones → de rij met de rondjes (en de naam als het vak van één speler is) */
  function own(TM,K){var o=[],j,z;for(z=0;z<K;z++)o.push([]);for(j=0;j<Math.max(TM.n,K);j++){var k=TM.at(j);if(o[j%K].indexOf(k)<0)o[j%K].push(k)}return o}
  function zones(TM,K,cls){return '<div class="smnZ'+(cls?" "+cls:"")+'" style="grid-template-columns:repeat('+K+',1fr)">'+own(TM,K).map(function(a){return '<span>'+a.map(function(k){return badge(k,"s")}).join("")+(a.length===1?'<b>'+esc(pname(a[0]))+'</b>':'')+'</span>'}).join("")+'</div>'}
  function next(n,last){if(!on()||last)return "";var g=st(),a=(n%g.kids)+1;return '<p class="note smnx">'+badge(a,"s")+' '+esc(fill(X.next,{p:pname(a)}))+'</p>'}
  /* onderweg het aantal spelers en de namen aanpassen (menu): er haakt iemand aan of af */
  function menuBtn(cls){var g=st();return g?'<button type="button" class="'+(cls||"btn ghost dk")+'" id="mKids2">'+esc(fill(X.menu,{n:g.kids||"?"}))+'</button>':""}
  function menu(){var g=st();if(!g)return;c.sheet('<div id="mKids"></div><button type="button" class="btn" id="mKOk">'+esc(X.menuOk)+'</button>');
    var p=picker($("#mKids"),{value:g.kids||0,names:g.names,onPick:function(v,nm){var g=st();if(!g)return;g.kids=v;g.names=nm;c.save()},onNames:function(nm){var g=st();if(g){g.names=nm;c.save()}}});
    $("#mKOk").onclick=function(){var g=st();if(!g)return c.close();if(!g.kids){p.need();return}g.names=p.names();use(g.kids,g.names);c.save();c.close();if(story())warm()}}
  /* de namen voor het diploma: "Noor, Sem en Lina" (leeg als er geen namen zijn) */
  function nameList(){var g=st(),a=(g&&g.names||[]).filter(function(x){return !!x});if(a.length<2)return a.join("");return a.slice(0,-1).join(", ")+(c.lang==="en"?" and ":" en ")+a[a.length-1]}
  /* opdrachten voor de hele groep */
  function at(){return (c.at&&(c.at[c.total()]||c.at.any))||[]}
  function due(n,last){if(last||!story())return -1;var j=at().indexOf(n);if(j<0)return -1;var g=st();g.sm=g.sm||{};return g.sm[n]?-1:j}
  function kindOf(j){var S=c.story,lv=c.level?c.level():"",pools=Array.isArray(S.pools)?S.pools:(S.pools[lv]||S.pools[Object.keys(S.pools)[0]]),dr=c.drop?c.drop():null,g=st();
    if(dr&&dr.length)pools=pools.map(function(p){var r=p.filter(function(x){return dr.indexOf(x)<0});return r.length?r:p});
    return deal(g.seed,pools.slice(0,at().length),g.kids,{move:c.move?!!c.move():false})[j]||null}
  function run(n,j,then){var g=st(),S=c.story,kd=kindOf(j);g.sm=g.sm||{};if(!kd||!S.k[kd]){g.sm[n]="-";c.save();return then()}
    /* begonnen = geweest: ook na opnieuw laden komt deze opdracht niet terug */
    g.sm[n]=kd;c.save();var K=S.k[kd],tot=at().length,ebT=S.eb||X.eb,eb=ebT+" · "+fill(S.nr||X.nr,{i:j+1,n:tot}),who=c.who?c.who(kd)||{}:{},vo=c.voice?!!c.voice():false;
    if(c.quiet)c.quiet();if(vo&&c.say)c.say(K[1]);
    task({kind:kd,seed:(g.seed*31+n*977)>>>0,n:g.kids,nr:[j+1,tot],title:K[0],eyebrow:ebT,who:who.name||"",whoImg:who.img||"",intro:K[1],words:S.words,voice:vo,sound:Wk.sound?Wk.sound():true,name:c.teamName?c.teamName():"",onBegin:c.quiet||null,
      then:function(res){if(c.quiet)c.quiet();var g=st();if(!g)return;
        /* de klok stond stil: zo blijft de stand eerlijk, ook als een andere groep met minder kinderen deze opdracht niet krijgt */
        if(g.t0&&res.ms>0)g.t0+=res.ms;if(c.loud)c.loud();
        if(!res.ok){c.save();if(res.skipped)try{Wk.toast(X.skip)}catch(e){}return then()}
        g.smOk=(g.smOk||0)+1;var rw=(c.reward?c.reward({j:j,tot:tot,all:g.smOk>=tot,kind:kd}):null)||{};c.save();
        var react=S.react&&S.react.length?S.react[(j+g.seed)%S.react.length]:"";
        c.sheet('<div class="clear smnW"><div class="eyebrow">'+esc(eb)+'</div><h2 class="big">'+esc(X.clear)+'</h2>'+(rw.html||"")+(react?(c.bubble?c.bubble(react,kd):'<p class="smnWr">'+esc(react)+'</p>'):'')+'<p class="note">'+esc(X.how)+'</p><button type="button" class="btn" id="bNext">'+esc(X.nextBtn)+'</button></div>');
        if(c.say)c.say(X.clear+" "+react+(rw.say?" "+rw.say:""));$("#bNext").onclick=function(){c.close();then()}}})}
  return{on:on,story:story,fix:fix,use:useNow,brief:brief,start:start,stop:stop,turn:turn,gate:gateTM,known:known,secret:secret,next:next,own:own,zones:zones,menuBtn:menuBtn,menu:menu,names:nameList,due:due,run:run,kind:kindOf,at:at,
    warm:function(){if(story())warm()},busy:busy,back:back,X:X}}

css();use(kids(),names());
MW.Samen={game:game,kids:kids,setKids:setKids,names:names,setNames:setNames,use:use,named:named,picker:picker,roles:roles,gate:gate,secret:secret,deal:deal,fits:fits,ready:ready,skin:skin,warm:warm,task:task,busy:busy,back:back,COL:COL,col:col,T:T,player:pname,badge:badge};
})();

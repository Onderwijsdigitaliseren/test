/* shared/samen-puz.js – de opdrachten voor de hele groep in de speurtochten (samen.html). Dit is een momentopname van games/gezocht/puz.js
   van 23 december 2026, ongewijzigd overgenomen. Bewust een eigen kopie: de speurtochten veranderen zo niet mee als Gezocht verandert,
   en ze hebben het spel Gezocht zelf niet nodig. Een opdracht uit Gezocht opnieuw overnemen = dit bestand en samen-puz.css opnieuw
   kopieren, de versienummers in samen.html ophogen en de woordenlijsten (SAMEN.words) van de spellen nalopen. */
/* MiniMystery – Gezocht: de teamopdrachten. Eén telefoon per team; elke opdracht heeft het hele team nodig.
   Twee soorten, één per kant:
   - cat "c" (crew, bij de kluizen): inbraakpuzzels. Kluis kraken met een blinddoek om, alarm onklaar maken, laserveld,
     toetsenpaneel, tijdslot, morse met de uitkijk, een dead drop zoeken, combinatieslot, zekeringkast, luchtkoker,
     toonslot, bewakingscamera, drukplaat.
   - cat "r" (recherche, bij de sporen): zo vindt de politie een crew. Vingerafdruk vergelijken, kenteken natrekken,
     camerabeelden, line-up, alibi's, kruispeiling, een afgeluisterd bericht, een zoeking naar een verstopt bewijsstuk,
     compositietekening, reconstructie, volg het geld, vluchtroute, observatietest, portofoon.
   De teamleden tellen af (speler 1, 2, 3…); het spel weet met hoeveel ze zijn (opt.n, 2 tot en met 6).
   Informatie is bijna altijd verdeeld: de telefoon gaat rond en ieder ziet alleen zijn eigen stukje.

     GZPuz.run(soort, seed, element, klaar(ok, extra), {n, name}) → {kind, stop(), solve()}
     GZPuz.deal(uitrusting, aantalKluizen, rng, aantalSporen) → [ronde1, ronde2], elk {c:[soorten voor de kluizen], m:[soorten voor de sporen]}
     GZPuz.PROPS (de uitrusting), GZPuz.LIST (alle opdrachten), GZPuz.name(soort), GZPuz.needs(soort), GZPuz.fit(soort, n)
     GZPuz.MORSE, GZPuz.pig(letter, maat), GZPuz.finger(nr, maat) en GZPuz.TAGS: ook gebruikt door het dossier om te printen
     (gezocht-kaart.html), zodat papier en spel altijd kloppen. GZPuz.stamp(element, soort): het beeld na een gelukte opdracht.
   Geluid en trillen lopen via GZPuz.fx (zet het spel). Teksten staan hier bij de opdracht zelf.
   Beelden (img/, naast dit bestand): GZPuz.img is de map, GZPuz.art(soort) het beeld van een opdracht (op-<soort>.webp),
   GZPuz.banner(vak, inhoud, soort) zet dat beeld als strook boven de uitleg en haalt het weg bij de volgende stap. */
(function(){
"use strict";
var FX={beep:function(){},buzz:function(){}};
/* De beelden staan in img/ naast dit bestand. Laadt er een niet, dan blijft de getekende versie staan. */
var IMG=(function(){try{var s=document.currentScript.src.split("?")[0];return s.slice(0,s.lastIndexOf("/")+1)+"img/"}catch(e){return"games/gezocht/img/"}})();
function art(kind){return IMG+"op-"+String(kind).toLowerCase()+".webp"}
/* Het beeld van een opdracht.
   - Begint de opdracht met uitleg en een startknop, dan staat het beeld als strook boven de uitleg. De ruimte staat er meteen,
     zodat de knop niet verspringt als het beeld later binnenkomt. Past de uitleg dan niet meer op het scherm, dan wordt de strook
     lager. Bij de volgende stap (de inhoud wordt vervangen) schuift hij weg: alle ruimte is dan voor de opdracht.
   - Begint de opdracht meteen (now:1 in LIST: er zijn direct knoppen om aan te raken), of is het scherm te klein voor een strook,
     dan komt het beeld een paar tellen over de bovenkant van het scherm en vervaagt het. Er verschuift dan niets onder je vinger.
     Komt het te laat binnen, dan blijft het weg. */
function banner(box,body,kind){var im=new Image(),mo=null,off=false,d=def(kind),over=!!(d&&d.now),t0=Date.now(),to=null,sc=box.parentNode;
  function away(){if(off)return;off=true;box.style.height="";box.classList.add("away");if(mo){mo.disconnect();mo=null}}
  function gone(){clearTimeout(to);box.hidden=true;away()}
  box.innerHTML="";box.style.height="";box.className="pzArt wait";box.hidden=false;im.alt="";im.decoding="async";box.appendChild(im);
  if(!over){try{var ov=sc.scrollHeight-sc.clientHeight,h=box.offsetHeight;if(ov>0){if(h-ov>=72)box.style.height=(h-ov)+"px";else over=true}}catch(e){}}
  if(over)box.classList.add("over");else{try{mo=new MutationObserver(away);mo.observe(body,{childList:true})}catch(e){}}
  im.onload=function(){if(over){if(Date.now()-t0>900){gone();return}to=setTimeout(gone,2800)}box.classList.remove("wait")};im.onerror=gone;
  im.src=art(kind);
  return{stop:function(){im.onload=im.onerror=null;clearTimeout(to);away();box.hidden=true;box.innerHTML=""}}}
function rngOf(seed){var a=seed>>>0;return function(){a=(a+0x6D2B79F5)>>>0;var t=a;t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return((t^(t>>>14))>>>0)/4294967296}}
function shuf(a,r){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(r()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a}
function pick(a,r){return a[Math.floor(r()*a.length)]}
function clamp(v,a,b){return Math.max(a,Math.min(b,v))}
function range(n){var a=[];for(var i=0;i<n;i++)a.push(i);return a}
function who(r,n){return 1+Math.floor(r()*n)}
function bad(el){if(!el)return;el.classList.remove("pzBad");void el.offsetWidth;el.classList.add("pzBad");FX.beep(140,.25);FX.buzz([60,40,60])}
function good(){FX.beep(660,.12);setTimeout(function(){FX.beep(880,.18)},120);FX.buzz(80)}
function head(h){return'<p class="pzI">'+h+'</p>'}
var TOUCH=("ontouchstart" in window)||navigator.maxTouchPoints>0;
var COL=["#ffcf3f","#4aa8ff","#4dffa1","#ff5ca3","#c79bff","#ff9a3c"];
function ic(d){return'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:-3px" aria-hidden="true"><path d="'+d+'"/></svg>'}

/* ---------- de uitrusting en alle opdrachten ---------- */
var PROPS={
  dossier:{n:"Het dossier",d:"codekaart, vingerafdrukken en bewijskaarten: print het via de uitrustingspagina",i:ic("M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z")},
  blind:{n:"Blinddoek",d:"een sjaal of theedoek kan ook",i:ic("M3 3l18 18M10.6 6.2A9.8 9.8 0 0 1 12 6c5 0 9 6 9 6a15 15 0 0 1-3.2 3.6M6.5 7.6A15.6 15.6 0 0 0 3 12s4 6 9 6a9 9 0 0 0 3.4-.7M9.9 9.9a3 3 0 0 0 4.2 4.2")},
  lamp:{n:"Zaklamp",d:"een kleine is genoeg",i:ic("M8 3h8l-1.5 5v11a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2V8zM9.5 8h5M12 12v3")},
  touw:{n:"Touw van 3 meter",d:"voor de lasergang; een springtouw kan ook",i:ic("M5 9c0-3 14-3 14 0s-14 3-14 0M5 9v3c0 3 14 3 14 0V9M5 12v3c0 3 14 3 14 0v-3")},
  pen:{n:"Pen en papier",d:"voor aantekeningen bij de puzzels",i:ic("M4 20l1-5L16 4l4 4L9 19zM14 6l4 4")}
};
var LIST=[
  {id:"kluis",n:"De kluis",cat:"c",props:[],opt:["blind"]},
  {id:"draad",n:"Het alarm",cat:"c",props:[]},
  {id:"laser",now:1,n:"Het laserveld",cat:"c",props:[]},
  {id:"paneel",n:"Het toetsenpaneel",cat:"c",props:[],opt:["pen"]},
  {id:"sleutels",now:1,n:"Het tijdslot",cat:"c",props:[]},
  {id:"scanner",now:1,n:"De vingerscanner",cat:"c",props:[]},
  {id:"deel",n:"De code in stukken",cat:"c",props:[]},
  {id:"morse",n:"De uitkijk",cat:"c",props:["dossier"],opt:["lamp"]},
  {id:"drop",n:"De dead drop",cat:"c",props:[],opt:["dossier"]},
  {id:"koerier",n:"De stroomstoring",cat:"c",props:[],opt:["blind"]},
  {id:"limbo",now:1,n:"De lasergang",cat:"c",props:["touw"],min:3,alt:"koerier"},
  {id:"foto",n:"De crewfoto",cat:"c",props:[]},
  {id:"combi",now:1,n:"Het combinatieslot",cat:"c",props:[]},
  {id:"zeker",n:"De zekeringkast",cat:"c",props:[],opt:["pen"]},
  {id:"lucht",n:"De luchtkoker",cat:"c",props:[],opt:["pen"]},
  {id:"toon",now:1,n:"Het toonslot",cat:"c",props:[]},
  {id:"bewaker",n:"De bewakingscamera",cat:"c",props:[]},
  {id:"plaat",n:"De drukplaat",cat:"c",props:[]},
  {id:"vinger",n:"De vingerafdruk",cat:"r",props:[],opt:["dossier"]},
  {id:"kenteken",n:"Het kenteken",cat:"r",props:[],opt:["pen"]},
  {id:"camera",n:"De camerabeelden",cat:"r",props:[]},
  {id:"signalement",n:"De line-up",cat:"r",props:[]},
  {id:"alibi",n:"Het alibi",cat:"r",props:[],opt:["pen"]},
  {id:"peiling",n:"De kruispeiling",cat:"r",props:[]},
  {id:"zoeking",n:"De zoeking",cat:"r",props:[],opt:["dossier"]},
  {id:"geheim",now:1,n:"De telefoontap",cat:"r",props:["dossier"]},
  {id:"kleur",n:"Sporen scannen",cat:"r",props:[]},
  {id:"fotoR",n:"De teamfoto",cat:"r",props:[]},
  {id:"compo",n:"De compositietekening",cat:"r",props:[]},
  {id:"tijdlijn",n:"De reconstructie",cat:"r",props:[],opt:["pen"]},
  {id:"geld",n:"Volg het geld",cat:"r",props:[],opt:["pen"]},
  {id:"route",n:"De vluchtroute",cat:"r",props:[],opt:["pen"]},
  {id:"observ",n:"De observatietest",cat:"r",props:[]},
  {id:"porto",n:"De portofoon",cat:"r",props:[]}
];
function def(k){for(var i=0;i<LIST.length;i++)if(LIST[i].id===k)return LIST[i];return null}
function fit(k,n){var d=def(k),g=0;while(d&&d.min&&n<d.min&&g++<4){k=d.alt;d=def(k)}return d?k:"sleutels"}
function needs(k){var d=def(k);if(!d)return[];return d.props.concat(d.opt||[]).map(function(p){return PROPS[p]})}
/* Verdeel de opdrachten over twee rondes. De kluizen krijgen crew-opdrachten, de sporen recherche-opdrachten.
   De kluis en de uitkijk (morse) zitten in elke ronde; de rest komt van de stapel. Binnen een ronde komt niets dubbel voor
   zolang de stapel reikt; pas daarna mag een opdracht terugkomen (nooit twee keer achter elkaar). */
function deal(have,nCode,r,nLead){have=have||[];nLead=nLead||4;
  var ok=LIST.filter(function(k){return k.props.every(function(p){return have.indexOf(p)>=0})}),ids=function(cat){return shuf(ok.filter(function(k){return k.cat===cat}),r).map(function(k){return k.id})},
    C=ids("c"),R=ids("r"),star=["kluis","morse"].filter(function(k){return C.indexOf(k)>=0}),pc=[0],pr=[0];
  C=C.filter(function(k){return star.indexOf(k)<0});
  function take(pool,at,out,want){var g=0,k;if(!pool.length)pool=out.length?out.slice():["sleutels"];
    while(out.length<want&&g++<pool.length*2){k=pool[at[0]++%pool.length];if(out.indexOf(k)<0)out.push(k)}
    g=0;while(out.length<want&&g++<400){k=pool[at[0]++%pool.length];if(out[out.length-1]!==k||pool.length<2)out.push(k)}return out}
  function round(){return{c:shuf(take(C,pc,star.slice(0,nCode),nCode),r),m:take(R,pr,[],nLead)}}
  return[round(),round()]}
/* ---------- bouwstenen ---------- */
/* de telefoon gaat rond: elke speler ziet alleen zijn eigen geheim */
function passRound(c,intro,secret,then){var i=0,el=c.el,n=c.n;
  function ask(){el.innerHTML=head(intro)+'<div class="pzPass"><span>Geef de telefoon aan</span><b>Speler '+(i+1)+'</b><span>Alleen speler '+(i+1)+' kijkt. De rest draait zich om.</span></div><button type="button" class="btn" id="pzShow">Ik ben speler '+(i+1)+': laat zien</button>';
    el.querySelector("#pzShow").onclick=function(){FX.beep(520,.05);el.innerHTML='<div class="pzPass sec"><span>Alleen voor speler '+(i+1)+'</span>'+secret(i)+'</div><button type="button" class="btn" id="pzHide">Onthouden. Verberg het</button>';
      el.querySelector("#pzHide").onclick=function(){i++;if(i<n)ask();else then()}}}
  ask()}
/* één speler krijgt een geheim te zien */
function secretFor(c,k,intro,secret,then,btn){var el=c.el;
  el.innerHTML=head(intro)+'<div class="pzPass"><span>Geef de telefoon aan</span><b>Speler '+k+'</b><span>Alleen speler '+k+' kijkt.</span></div><button type="button" class="btn" id="pzShow">Ik ben speler '+k+': laat zien</button>';
  el.querySelector("#pzShow").onclick=function(){FX.beep(520,.05);el.innerHTML='<div class="pzPass sec"><span>Alleen voor speler '+k+'</span>'+secret+'</div><button type="button" class="btn" id="pzHide">'+(btn||"Onthouden. Verberg het")+'</button>';el.querySelector("#pzHide").onclick=then}}
/* kiezen uit een rijtje; fout = wachten (of, met once, meteen een nieuwe ronde) */
function choose(c,q,opts,right,onRight,o){o=o||{};var el=c.el,lock=false;
  el.innerHTML=head(q)+'<div class="pzChoose '+(o.cls||"")+'">'+opts.map(function(t,i){return'<button type="button" data-i="'+i+'">'+t+'</button>'}).join("")+'</div><p class="pzSt" id="pzSt"></p>';
  el.querySelector(".pzChoose").onclick=function(e){var b=e.target.closest("button");if(!b||lock||b.disabled)return;
    if(+b.dataset.i===right){b.classList.add("ok");good();lock=true;c.later(onRight,450);return}
    bad(b);b.disabled=true;lock=true;var s=el.querySelector("#pzSt");
    if(o.once){s.textContent=o.msg||"Mis. We doen het opnieuw.";c.later(o.onWrong,o.msg?2600:1400);return}
    var t=o.wait||6;s.textContent="Mis. Wacht "+t+" tellen…";var iv=c.every(function(){t--;if(t<=0){c.clear(iv);lock=false;s.textContent="Kies opnieuw."}else s.textContent="Mis. Wacht "+t+" tellen…"},1000)}}
/* knop die je moet vasthouden (tegen per ongeluk tikken; de begeleider keurt goed) */
function holdBtn(c,parent,label,ms,cb,cls){var b=document.createElement("button");b.type="button";b.className="btn pzHold "+(cls||"");b.innerHTML="<i></i><span>"+label+"</span>";parent.appendChild(b);var t0=0,raf=0,dn=false;
  function loop(){if(!dn)return;var p=(performance.now()-t0)/ms;b.firstChild.style.width=Math.min(100,p*100)+"%";if(p>=1){dn=false;b.firstChild.style.width="0";good();cb();return}raf=requestAnimationFrame(loop)}
  function up(){dn=false;cancelAnimationFrame(raf);b.firstChild.style.width="0"}
  b.addEventListener("pointerdown",function(e){e.preventDefault();try{b.setPointerCapture(e.pointerId)}catch(x){}dn=true;t0=performance.now();FX.beep(300,.05);loop()});
  b.addEventListener("pointerup",up);b.addEventListener("pointercancel",up);b.addEventListener("contextmenu",function(e){e.preventDefault()});c.onStop(up);return b}
function countdown(c,box,secs,done){var left=secs;box.innerHTML='<div class="pzClock" id="pzT">'+left+'</div>';var T=box.querySelector("#pzT");FX.beep(880,.12);
  var iv=c.every(function(){left--;T.textContent=Math.max(0,left);if(left<=3)T.classList.add("low");if(left>0)FX.beep(left<=3?880:440,left<=3?.09:.03);else{c.clear(iv);FX.beep(1040,.5);FX.buzz(300);done()}},1000)}
/* letters intikken: cb(woord) geeft false bij fout */
function typeWord(c,box,len,cb){var g="",AB="ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  box.innerHTML='<div class="pzAns" id="pzAns"></div><div class="pzKeys abc">'+AB.split("").map(function(k){return'<button type="button" data-k="'+k+'">'+k+'</button>'}).join("")+'<button type="button" data-k="&lt;" class="w2" aria-label="Wis">⌫</button></div>';
  var A=box.querySelector("#pzAns");function show(){var h="";for(var i=0;i<len;i++)h+="<span>"+(g[i]||"")+"</span>";A.innerHTML=h}show();
  box.querySelector(".pzKeys").onclick=function(e){var b=e.target.closest("button");if(!b)return;var k=b.dataset.k;if(k==="<")g=g.slice(0,-1);else if(g.length<len)g+=k;FX.beep(440,.03);show();
    if(g.length===len&&cb(g)===false){bad(A);c.later(function(){g="";show()},700)}}}
/* camera in de pagina zelf (de pagina blijft dus open, anders valt de koppeling weg) */
function camera(c,facing){var md=navigator.mediaDevices;if(!md||!md.getUserMedia)return Promise.reject(new Error("nocam"));
  var v=document.createElement("video");v.setAttribute("playsinline","");v.muted=true;v.autoplay=true;var stream=null,face=facing||"environment";
  function open(){return md.getUserMedia({video:{facingMode:face,width:{ideal:960},height:{ideal:720}},audio:false}).then(function(s){stream=s;v.srcObject=s;v.classList.toggle("mir",face==="user");var p=v.play();return p&&p.catch?p.catch(function(){}):null})}
  function stop(){try{stream&&stream.getTracks().forEach(function(t){t.stop()})}catch(e){}stream=null}
  c.onStop(stop);
  var api={video:v,stop:stop,flip:function(){stop();face=face==="user"?"environment":"user";return open()},
    shot:function(w,q){var vw=v.videoWidth||640,vh=v.videoHeight||480,s=Math.min(1,w/vw),cv=document.createElement("canvas");cv.width=Math.round(vw*s);cv.height=Math.round(vh*s);var x=cv.getContext("2d");if(face==="user"){x.translate(cv.width,0);x.scale(-1,1)}x.drawImage(v,0,0,cv.width,cv.height);return cv.toDataURL("image/jpeg",q||.6)}};
  return open().then(function(){return api})}

var P={};

/* ================= CREW: zo kom je een kluis in ================= */

/* kluis: de kraker is geblinddoekt en draait, het team ziet de meter en roept */
P.kluis=function(c){var N=20,tg=[],st=0,v=0,k=who(c.r,c.n),el=c.el,i;
  while(tg.length<3){i=2+Math.floor(c.r()*(N-3));if(tg.every(function(t){return Math.abs(t-i)>2}))tg.push(i)}
  el.innerHTML=head('<b>Speler '+k+' is de kraker</b> en krijgt de blinddoek om. Geen blinddoek? Ogen dicht. De kraker draait aan het slot, maar ziet niets. De rest ziet de meter: dat is de stethoscoop op de kluisdeur. Praat de kraker naar het goede getal: verder, terug, stop.')+
    '<ul class="pzRules"><li>Linkerduim: terug. Rechterduim: verder.</li><li>Meter helemaal vol? Beide duimen tegelijk: vast.</li><li>Alleen de kraker raakt de telefoon aan. Drie getallen.</li></ul><button type="button" class="btn" id="pzGo">Blinddoek om: start</button>';
  el.querySelector("#pzGo").onclick=play;
  function near(){var d=Math.abs(v-tg[st]);return Math.min(d,N-d)}
  function play(){el.innerHTML='<div class="pzSafe"><div class="pzKnob" id="pzK"><b id="pzV">0</b></div><div class="pzMeter"><i id="pzM"></i></div></div><div class="pzSlots" id="pzS"><span>?</span><span>?</span><span>?</span></div><p class="pzSt" id="pzSt">Team: praat de kraker naar het goede getal.</p>'+
      '<div class="pzThumbs"><button type="button" data-d="-1" aria-label="Terugdraaien">◀</button><button type="button" data-d="1" aria-label="Verder draaien">▶</button></div>'+(TOUCH?"":'<button type="button" class="btn ghost" id="pzLock">Zet vast (zonder aanraakscherm)</button>');
    var K=el.querySelector("#pzK"),V=el.querySelector("#pzV"),M=el.querySelector("#pzM"),S=el.querySelector("#pzS"),ST=el.querySelector("#pzSt"),T=el.querySelector(".pzThumbs"),dn={},rep=null,first=null,armed=true;
    function show(quiet){var d=near(),h=[100,72,48,28][d]||10+Math.floor(Math.random()*8);V.textContent=v;K.style.transform="rotate("+(v*18)+"deg)";V.style.transform="rotate("+(-v*18)+"deg)";M.style.height=h+"%";M.className=d===0?"hit":d<=2?"warm":"";M.dataset.d=d;
      if(!quiet){FX.beep(d===0?1040:d===1?760:d===2?560:d===3?420:300,d===0?.14:.04);if(d===0)FX.buzz(60)}}
    function turn(d){v=(v+d+N)%N;show()}
    function stopRep(){c.clear(rep);c.clear(first);rep=first=null}
    function lock(){stopRep();armed=false;if(near()===0){S.children[st].textContent=v;S.children[st].className="ok";st++;good();if(st>=3){c.done(true);return}ST.textContent="Raak! Op naar getal "+(st+1)+".";c.later(function(){show(true)},400)}else{bad(S);ST.textContent="Mis. De meter stond niet vol."}}
    T.addEventListener("pointerdown",function(e){var b=e.target.closest("button");if(!b)return;e.preventDefault();try{b.setPointerCapture(e.pointerId)}catch(x){}var d=b.dataset.d;dn[d]=1;b.classList.add("on");
      if(dn["1"]&&dn["-1"]){if(armed)lock();return}
      if(!armed)return;stopRep();first=c.later(function(){first=null;turn(+d);rep=c.every(function(){turn(+d)},300)},170)});
    var up=function(e){var b=e.target.closest("button");if(!b)return;var d=b.dataset.d;if(!dn[d])return;dn[d]=0;b.classList.remove("on");var quick=!!first;stopRep();if(quick&&armed)turn(+d);if(!dn["1"]&&!dn["-1"])armed=true};
    T.addEventListener("pointerup",up);T.addEventListener("pointercancel",up);T.addEventListener("contextmenu",function(e){e.preventDefault()});
    var lb=el.querySelector("#pzLock");if(lb)lb.onclick=function(){armed=true;lock();armed=true};
    show(true)}};

/* morse: de seiner staat op afstand met de zaklamp, de rest ontcijfert met de codekaart */
var MORSE={A:".-",B:"-...",C:"-.-.",D:"-..",E:".",F:"..-.",G:"--.",H:"....",I:"..",J:".---",K:"-.-",L:".-..",M:"--",N:"-.",O:"---",P:".--.",Q:"--.-",R:".-.",S:"...",T:"-",U:"..-",V:"...-",W:".--",X:"-..-",Y:"-.--",Z:"--.."};
function dots(s){return s.split("").map(function(x){return x==="."?'<i class="dot"></i>':'<i class="dash"></i>'}).join("")}
P.morse=function(c){var w=pick(["GOUD","MUNT","BUIT","SLOT","CODE","ROOK","DEUR","MAAN","LYNX","VALK","STIL","WOLF","VUUR","KLUIS"],c.r),k=who(c.r,c.n),el=c.el,i=0;
  function intro(){el.innerHTML=head('<b>Speler '+k+' staat op de uitkijk.</b> Lynx stuurt het wachtwoord van de kluis naar de uitkijk. Die neemt de telefoon en de zaklamp mee, loopt vijftien grote stappen weg en seint het woord door. De rest pakt de codekaart uit het dossier.')+
      '<ul class="pzRules"><li>Kort flitsen is een punt. Lang flitsen is een streep.</li><li>Te licht buiten, of geen zaklamp? Eén arm omhoog is een punt, twee armen omhoog is een streep.</li><li>De uitkijk zegt niets: de recherche luistert mee. De crew zoekt elke letter op de codekaart.</li></ul><button type="button" class="btn" id="pzGo">Ik sta op de uitkijk: start</button>';
    el.querySelector("#pzGo").onclick=function(){i=0;send()}}
  function send(){var m=MORSE[w[i]];el.innerHTML='<div class="pzPass sec"><span>Alleen voor de uitkijk · letter '+(i+1)+' van '+w.length+'</span><div class="pzMorse1" data-m="'+m+'">'+dots(m)+'</div><span>'+m.split("").map(function(x){return x==="."?"kort":"lang"}).join(" · ")+'</span></div>'+
      '<div class="pzRow"><button type="button" class="btn ghost" id="pzPrev"'+(i?"":" disabled")+'>◀ Vorige</button><button type="button" class="btn" id="pzNext">'+(i<w.length-1?"Volgende ▶":"Klaar met seinen")+'</button></div><p class="note">Wacht even tussen twee letters. Steekt de crew een hand op? Sein de letter nog een keer.</p>';
    el.querySelector("#pzPrev").onclick=function(){if(i){i--;send()}};el.querySelector("#pzNext").onclick=function(){if(i<w.length-1){i++;send()}else type()}}
  function type(){el.innerHTML=head('Loop terug naar de crew. <b>Wat is het wachtwoord?</b> De crew typt. De uitkijk zegt nog steeds niets.')+'<div id="pzKb"></div><button type="button" class="btn ghost" id="pzAgain">We missen een letter: opnieuw seinen</button>';
    typeWord(c,el.querySelector("#pzKb"),w.length,function(g){if(g===w){good();c.done(true)}else return false});el.querySelector("#pzAgain").onclick=intro}
  intro()};

/* geheimschrift (hokjesschrift): tekens op de telefoon, de sleutel staat op de codekaart */
function pig(ch,size){var AB="ABCDEFGHIJKLMNOPQRSTUVWXYZ",i=AB.indexOf(ch),s=size||44,a=Math.round(s*.2),b=s-a,m=s/2,p="",dot=null;
  if(i<0)return"";
  if(i<18){var cell=i%9,r=Math.floor(cell/3),col=cell%3;if(i>=9)dot=[m,m];
    if(r<2)p+="M"+a+" "+b+"H"+b;if(r>0)p+="M"+a+" "+a+"H"+b;if(col<2)p+="M"+b+" "+a+"V"+b;if(col>0)p+="M"+a+" "+a+"V"+b}
  else{var q=(i-18)%4,g=Math.round(s*.2);
    if(q===0){p="M"+a+" "+a+"L"+m+" "+b+"L"+b+" "+a;dot=[m,a+g*.6]}
    else if(q===1){p="M"+a+" "+a+"L"+b+" "+m+"L"+a+" "+b;dot=[a+g*.6,m]}
    else if(q===2){p="M"+b+" "+a+"L"+a+" "+m+"L"+b+" "+b;dot=[b-g*.6,m]}
    else{p="M"+a+" "+b+"L"+m+" "+a+"L"+b+" "+b;dot=[m,b-g*.6]}
    if(i<22)dot=null}
  return'<svg class="pig" viewBox="0 0 '+s+' '+s+'" width="'+s+'" height="'+s+'" aria-hidden="true"><path d="'+p+'" fill="none" stroke="currentColor" stroke-width="'+Math.max(3,s/11)+'" stroke-linecap="round" stroke-linejoin="round"/>'+(dot?'<circle cx="'+dot[0]+'" cy="'+dot[1]+'" r="'+Math.max(2.6,s/13)+'" fill="currentColor"/>':"")+'</svg>'}
P.geheim=function(c){var w=pick(["HAVEN","BRUG","STATION","TUNNEL","LOODS","GARAGE","PLEIN","TOREN","FABRIEK","SLUIS","MARKT","KADE"],c.r),el=c.el;
  el.innerHTML=head('<b>Telefoontap.</b> De crew stuurt elkaar de plek waar ze afspreken, in geheimschrift. Pak de codekaart uit het dossier. Eén leest de tekens voor, één zoekt ze op, één typt.')+'<div class="pzPigs">'+w.split("").map(function(ch){return pig(ch,46)}).join("")+'</div><div id="pzKb"></div>';
  typeWord(c,el.querySelector("#pzKb"),w.length,function(g){if(g===w){good();c.done(true)}else return false})};

/* draad: de knipper ziet de regels niet, de rest ziet de draden niet meer */
P.draad=function(c){var r=c.r,el=c.el,n=c.n,C=[["rood","#e5484d","de kleur van een stopbord"],["blauw","#3b82f6","de kleur van een zwaailicht"],["geel","#facc15","de kleur van afzetlint"],["groen","#22c55e","de kleur van het bordje nooduitgang"],["wit","#f8fafc","de kleur van een doktersjas"]],ORD=["bovenste","tweede","middelste","vierde","onderste"],iv=null,left=60,order,step,wires,txt,cutter;
  function make(){wires=shuf(C,r);order=shuf([0,1,2,3,4],r).slice(0,3);step=0;left=60;cutter=who(r,n);
    var kinds=shuf(["pos","rid","mid"],r);txt=order.map(function(ix,k){var kd=kinds[k];if(kd==="mid"&&(ix===0||ix===4))kd="pos";
      return kd==="pos"?"de <b>"+ORD[ix]+"</b> draad"+(ix===1||ix===3?" van boven":""):kd==="rid"?"de draad met <b>"+wires[ix][2]+"</b>":"de draad <b>tussen "+wires[ix-1][0]+" en "+wires[ix+1][0]+"</b>"})}
  function rules(){c.clear(iv);el.innerHTML=head('<b>Speler '+cutter+' maakt het alarm onklaar</b> en draait zich nu om. De rest leest het schema en onthoudt het. Straks ziet alleen de knipper de draden, en die kent het schema niet.')+
      '<ol class="pzSteps">'+txt.map(function(t){return"<li>Knip "+t+".</li>"}).join("")+'</ol><p class="note">Let op: de knipper ziet straks kleuren en plekken. Spreek af wie welke regel onthoudt.</p><button type="button" class="btn" id="pzGo">Geef de telefoon aan speler '+cutter+'</button>';
    el.querySelector("#pzGo").onclick=cut}
  function cut(){el.innerHTML=head('<b>Alleen speler '+cutter+' raakt de telefoon aan.</b> De rest roept wat er geknipt moet worden, in de goede volgorde. Fout kost 10 seconden.')+'<div class="pzClock" id="pzT">'+left+'</div>'+
      '<div class="pzWires">'+wires.map(function(w,ix){return'<button type="button" data-i="'+ix+'" aria-label="'+w[0]+'e draad" style="--c:'+w[1]+'"><i></i><i></i></button>'}).join("")+'</div><button type="button" class="btn ghost" id="pzAgain">Schema kwijt? Knipper omdraaien en opnieuw lezen</button>';
    order.slice(0,step).forEach(function(ix){el.querySelector('.pzWires [data-i="'+ix+'"]').classList.add("cut")});
    el.querySelector("#pzAgain").onclick=rules;
    el.querySelector(".pzWires").onclick=function(e){var b=e.target.closest("button");if(!b||b.classList.contains("cut"))return;var ix=+b.dataset.i;
      if(ix===order[step]){b.classList.add("cut");FX.beep(520,.08);FX.buzz(40);step++;if(step>=3){c.clear(iv);good();c.done(true)}}else{left-=10;bad(el.querySelector("#pzT"));tick()}};
    c.clear(iv);iv=c.every(function(){left--;tick();if(left>0&&left<=10)FX.beep(800,.04)},1000)}
  function tick(){var T=el.querySelector("#pzT");if(!T)return;T.textContent=Math.max(0,left);if(left<=10)T.classList.add("low");if(left<=0){FX.beep(110,.5);FX.buzz(300);make();rules()}}
  make();rules()};

/* sleutels: ieder een sleutel, allemaal precies tegelijk omdraaien, drie keer en steeds strakker */
P.sleutels=function(c){var n=clamp(c.n,2,5),round=0,WIN=[450,350,260],t={},to=null,el=c.el;
  function build(){t={};el.innerHTML=head('<b>Het tijdslot.</b> Ieder crewlid heeft een eigen sleutel. De kluis gaat alleen open als alle sleutels precies tegelijk omdraaien. Tel hardop af: drie, twee, één, nu.'+(c.n>5?" Speler 6 telt af.":"")+' Slot '+(round+1)+' van 3.')+
      '<div class="pzGrid g'+n+'">'+range(n).map(function(i){return'<button type="button" class="pzKey" data-i="'+i+'" style="--c:'+COL[i]+'"><span>sleutel</span><b>'+(i+1)+'</b></button>'}).join("")+'</div><p class="pzSt" id="pzSt">Vinger klaar boven je eigen sleutel…</p>';
    el.querySelector(".pzGrid").addEventListener("pointerdown",function(e){var b=e.target.closest("button");if(!b)return;e.preventDefault();t[b.dataset.i]=performance.now();b.classList.add("on");FX.beep(300+50*b.dataset.i,.05);check()})}
  function reset(msg){t={};[].forEach.call(el.querySelectorAll(".pzKey"),function(b){b.classList.remove("on")});var s=el.querySelector("#pzSt");if(s&&msg)s.textContent=msg}
  function check(){c.clear(to);var ks=Object.keys(t);if(ks.length<n){to=c.later(function(){reset("Te langzaam: niet iedereen draaide. Opnieuw aftellen.")},1500);return}
    var mn=Infinity,mx=0;ks.forEach(function(k){mn=Math.min(mn,t[k]);mx=Math.max(mx,t[k])});var d=mx-mn;
    if(d<=WIN[round]){good();round++;if(round>=3){c.done(true);return}c.later(build,600)}
    else{bad(el.querySelector(".pzGrid"));c.later(function(){reset("Niet tegelijk: "+(d/1000).toFixed(1).replace(".",",")+" seconde verschil. Opnieuw.")},500)}}
  build()};

/* scanner: iedereen tegelijk een vinger op een scanner; de tweede ronde met een gekke regel */
P.scanner=function(c){var np=clamp(c.n,3,5),stage=0,act={},raf=0,on=true,held=0,last=0,el=c.el,
    silly=pick(["Nu met je pink.","Nu met je duim, en niemand zegt een woord.","Nu met je andere hand.","Nu met je knokkel."],c.r);
  function build(){act={};held=0;var pos=shuf([[8,6],[62,4],[35,36],[6,64],[64,62]],c.r).slice(0,np);
    el.innerHTML=head(stage?'<b>'+silly+'</b> Weer allemaal tegelijk, tot de balk vol is. Ronde 2 van 2.':'<b>Biometrisch slot.</b> De scanner wil de hele crew tegelijk. Leg allemaal een wijsvinger op een scanner en houd vast tot de balk vol is. Laat er één los, dan loopt de balk leeg.'+(c.n>5?" Speler 6 houdt de wacht.":"")+' Ronde 1 van 2.')+
      '<div class="pzPads">'+pos.map(function(p,i){return'<button type="button" data-i="'+i+'" style="left:'+p[0]+'%;top:'+p[1]+'%" aria-label="Scanner '+(i+1)+'"></button>'}).join("")+'</div><div class="pzBar"><i id="pzP"></i></div>'+
      (TOUCH?"":'<p class="note">Zonder aanraakscherm: klik de scanners één voor één aan.</p>');
    var pads=el.querySelector(".pzPads");
    function upd(){[].forEach.call(pads.children,function(b){b.classList.toggle("on",!!act[b.dataset.i])})}
    pads.addEventListener("pointerdown",function(e){var b=e.target.closest("button");if(!b)return;e.preventDefault();
      if(e.pointerType==="mouse"||!TOUCH){act[b.dataset.i]=act[b.dataset.i]?0:1}else{act[b.dataset.i]=e.pointerId+1;try{b.setPointerCapture(e.pointerId)}catch(x){}}FX.beep(380+60*b.dataset.i,.05);upd()});
    var rel=function(e){if(e.pointerType==="mouse"||!TOUCH)return;for(var k in act)if(act[k]===e.pointerId+1)act[k]=0;upd()};
    pads.addEventListener("pointerup",rel);pads.addEventListener("pointercancel",rel);pads.addEventListener("contextmenu",function(e){e.preventDefault()})}
  function loop(now){if(!on)return;var dt=Math.min(100,now-(last||now));last=now;var n=0;for(var k in act)if(act[k])n++;
    if(n>=np)held+=dt;else held=Math.max(0,held-dt*2);var p=el.querySelector("#pzP");if(p)p.style.width=Math.min(100,held/30)+"%";
    if(held>=3000){good();stage++;if(stage>=2){on=false;c.done(true);return}build()}
    raf=requestAnimationFrame(loop)}
  c.onStop(function(){on=false;cancelAnimationFrame(raf)});build();raf=requestAnimationFrame(loop)};

/* foto: een teamfoto als bewijs; de foto komt terug op het eindscherm */
P.foto=function(c){var el=c.el,L=(c.name||"F").charAt(0).toUpperCase(),cam=null,shot=null,
    T=pick(c.cat==="r"?["Op een rij, armen over elkaar. Niemand lacht.","Wijs allemaal dezelfde kant op: daar ging de crew heen.","Eén leider vooraan, de rest in een V erachter."]:["Iedereen met de rug naar de camera. Kijk over je schouder.","Niemand lacht. De gevaarlijkste blik die je hebt.","Onherkenbaar: iedereen verbergt zijn gezicht achter iets."],c.r);
  function fallback(){el.innerHTML=head("<b>"+T+"</b> De camera doet het niet. Doe de pose toch, en laat de begeleider kijken.")+'<div id="pzH"></div>';holdBtn(c,el.querySelector("#pzH"),"Gelukt. Houd vast",1200,function(){c.done(true)})}
  function start(){camera(c,"environment").then(function(cm){cam=cm;view()},fallback)}
  function view(){el.innerHTML=head("<b>"+T+"</b>")+'<div class="pzCam" id="pzCam"><b id="pzCnt"></b></div><div class="pzRow"><button type="button" class="btn ghost" id="pzFlip">Draai camera</button><button type="button" class="btn" id="pzSnap">Foto over 3 tellen</button></div>';
    var box=el.querySelector("#pzCam");box.insertBefore(cam.video,box.firstChild);
    el.querySelector("#pzFlip").onclick=function(){cam.flip().catch(function(){})};
    el.querySelector("#pzSnap").onclick=function(){var n=3,C=el.querySelector("#pzCnt");this.disabled=true;C.textContent=n;FX.beep(660,.1);var iv=c.every(function(){n--;if(n>0){C.textContent=n;FX.beep(660,.1)}else{c.clear(iv);C.textContent="";FX.beep(1200,.2);try{shot=cam.shot(480,.62)}catch(e){shot=null}cam.stop();if(shot)review();else fallback()}},1000)}}
  function review(){el.innerHTML=head("<b>Staat iedereen erop?</b>")+'<img class="pzShot" src="'+shot+'" alt="Teamfoto"><div class="pzRow"><button type="button" class="btn ghost" id="pzRe">Opnieuw</button><button type="button" class="btn" id="pzOk">Deze is goed</button></div>';
    el.querySelector("#pzRe").onclick=start;el.querySelector("#pzOk").onclick=function(){good();c.done(true,{photo:shot})}}
  el.innerHTML=head("<b>"+(c.cat==="r"?"Teamfoto voor het dossier.":"Crewfoto voor Lynx.")+"</b> "+T+" Iedereen staat erop. De begeleider maakt de foto, of zet de telefoon neer en gebruik de teller. De foto blijft op deze telefoon.")+'<button type="button" class="btn" id="pzGo">Camera aan</button>';
  el.querySelector("#pzGo").onclick=start};

/* kleur: het slot wil drie kleuren zien; het team zoekt ze in de buurt en houdt ze voor de camera */
var KL={rood:{h:[[345,360],[0,12]],c:"#ff3b4e"},geel:{h:[[42,66]],c:"#ffd41f"},blauw:{h:[[195,250]],c:"#2f7bff"},groen:{h:[[80,160]],c:"#35c759"}};
function hueMatch(d,k){var hit=0,n=0,H=KL[k].h;for(var i=0;i<d.length;i+=4){var r=d[i]/255,g=d[i+1]/255,b=d[i+2]/255,mx=Math.max(r,g,b),mn=Math.min(r,g,b),df=mx-mn;n++;if(mx<.22||df/(mx||1)<.42)continue;
    var hh=mx===r?((g-b)/df)%6:mx===g?(b-r)/df+2:(r-g)/df+4;hh=(hh*60+360)%360;for(var j=0;j<H.length;j++)if(hh>=H[j][0]&&hh<=H[j][1]){hit++;break}}return n?hit/n:0}
P.kleur=function(c){var el=c.el,want=shuf(Object.keys(KL),c.r).slice(0,3),st=0,cam=null,raf=0,on=false,acc=0,last=0,cv=document.createElement("canvas"),x;cv.width=cv.height=32;x=cv.getContext("2d",{willReadFrequently:true});
  function chips(){return'<div class="pzWant">'+want.map(function(k,i){return'<span class="'+(i<st?"done":i===st?"now":"")+'" style="--c:'+KL[k].c+'">'+k+'</span>'}).join("")+'</div>'}
  function fallback(){on=false;el.innerHTML=head("<b>De camera doet het niet.</b> Zoek de drie kleuren toch en wijs ze aan. De begeleider keurt goed.")+chips()+'<div id="pzH"></div>';holdBtn(c,el.querySelector("#pzH"),"Alle drie gevonden. Houd vast",1200,function(){c.done(true)})}
  function next(){good();st++;acc=0;if(st>=3){on=false;cam&&cam.stop();c.done(true);return}label()}
  function label(){var w=el.querySelector("#pzW");if(w)w.outerHTML=chips().replace('class="pzWant"','class="pzWant" id="pzW"');var s=el.querySelector("#pzSt");if(s)s.textContent="Zoek iets dat "+want[st]+" is en houd het in het rondje.";var h=el.querySelector("#pzH");if(h)h.innerHTML=""}
  function view(){el.innerHTML='<div class="pzWant" id="pzW"></div><div class="pzCam ring" id="pzCam"><i id="pzRing"></i></div><div class="pzBar"><i id="pzP"></i></div><p class="pzSt" id="pzSt"></p><div id="pzH"></div>';var box=el.querySelector("#pzCam");box.insertBefore(cam.video,box.firstChild);label();on=true;raf=requestAnimationFrame(loop);
    c.every(function(){var h=el.querySelector("#pzH");if(on&&h&&!h.firstChild&&performance.now()-stageT>25000){h.innerHTML='<p class="note">Ziet de camera het niet? Wijs de kleur aan en laat de begeleider goedkeuren.</p>';holdBtn(c,h,"Begeleider: goedgekeurd",1200,function(){stageT=performance.now();next()},"ghost")}},2000)}
  var stageT=performance.now();
  function loop(now){if(!on)return;var dt=Math.min(120,now-(last||now)),m=0,v=cam.video,w=v.videoWidth,h=v.videoHeight;last=now;
    if(w){var s=Math.min(w,h)*.34;try{x.drawImage(v,(w-s)/2,(h-s)/2,s,s,0,0,32,32);m=hueMatch(x.getImageData(0,0,32,32).data,want[st])}catch(e){m=0}}
    var ok=m>.55;acc=ok?acc+dt:Math.max(0,acc-dt*1.5);var Pb=el.querySelector("#pzP"),R=el.querySelector("#pzRing");if(Pb)Pb.style.width=Math.min(100,acc/9)+"%";if(R)R.className=ok?"ok":"";
    if(acc>=900){stageT=performance.now();next()}
    if(on)raf=requestAnimationFrame(loop)}
  c.onStop(function(){on=false;cancelAnimationFrame(raf)});
  el.innerHTML=head("<b>Sporen veiligstellen.</b> De crew liet vezels achter in drie kleuren. Zoek die kleuren in de buurt of aan elkaars kleren en houd ze vlak voor de camera. Verspreid je: wie iets vindt, roept.")+chips()+'<button type="button" class="btn" id="pzGo">Camera aan</button>';
  el.querySelector("#pzGo").onclick=function(){camera(c,"environment").then(function(cm){cam=cm;stageT=performance.now();view()},fallback)}};

/* deel: de kluiscode is verdeeld; ieder ziet alleen zijn eigen stukje */
P.deel=function(c){var n=c.n,el=c.el,L=Math.max(4,n),code=[],g=[];for(var i=0;i<L;i++)code.push(Math.floor(c.r()*10));
  function mine(p){var h="";for(var k=0;k<L;k++)if(k%n===p)h+='<div class="pzPiece"><span>Plek '+(k+1)+'</span><b>'+code[k]+'</b></div>';return h}
  function entry(){g=[];el.innerHTML=head('Nu samen. Zet de code van '+L+' cijfers in elkaar: ieder zegt zijn eigen cijfer en de plek. Niemand kent de hele code.')+'<div class="pzSlots" id="pzS"></div>'+
      '<div class="pzKeys ten">'+[1,2,3,4,5,6,7,8,9,0].map(function(k){return'<button type="button" data-k="'+k+'">'+k+'</button>'}).join("")+'<button type="button" data-k="x" aria-label="Wis">⌫</button></div><button type="button" class="btn ghost" id="pzAgain">Vergeten? Laat ieder zijn stukje nog eens zien</button>';
    var S=el.querySelector("#pzS");function slots(){var h="";for(var k=0;k<L;k++)h+="<span>"+(g[k]!=null?g[k]:"")+"</span>";S.innerHTML=h}slots();
    el.querySelector("#pzAgain").onclick=start;
    el.querySelector(".pzKeys").onclick=function(e){var b=e.target.closest("button");if(!b)return;if(b.dataset.k==="x")g.pop();else if(g.length<L)g.push(+b.dataset.k);FX.beep(440,.03);slots();
      if(g.length===L){if(g.join("")===code.join("")){good();c.done(true)}else{bad(S);c.later(function(){g=[];slots()},700)}}}}
  function start(){passRound(c,"<b>De code in stukken.</b> Lynx vertrouwt niemand met de hele code. Ieder crewlid krijgt een eigen stukje. Onthoud je cijfer en de plek.",mine,entry)}
  start()};

/* laser: de een stuurt links-rechts, de ander omhoog-omlaag */
P.laser=function(c){var el=c.el,r=c.r;el.innerHTML=head('<b>Het laserveld.</b> Twee crewleden sturen samen: de een met de balk onderaan naar links en rechts, de ander met de balk opzij omhoog en omlaag. De rest kijkt en roept. Raak je een straal, dan begin je opnieuw.')+
    '<div class="pzSteer"><canvas class="pzCv" id="pzC" width="600" height="720"></canvas><div class="pzSy" id="pzSy"><i></i><span>↕</span></div><div class="pzSx" id="pzSx"><i></i><span>↔</span></div></div>';
  var cv=el.querySelector("#pzC"),x=cv.getContext("2d"),W=300,H=360,raf=0,on=true,D={x:W/2,y:H-28,tx:W/2,ty:H-28},flash=0,t0=performance.now(),last=0,SX=el.querySelector("#pzSx"),SY=el.querySelector("#pzSy");
  var B=[0,1,2,3].map(function(i){return{y:70+i*68,a:55+r()*40,sp:(.45+r()*.4)*(i%2?1:-1),ph:r()*6.28,g:84-i*4}});
  function gx(b,t){return W/2+b.a*Math.sin(t*b.sp+b.ph)}
  function knobs(){SX.firstChild.style.left=(D.tx/W*100)+"%";SY.firstChild.style.top=(D.ty/H*100)+"%"}
  function bind(s,f){var mv=function(e){e.preventDefault();var q=s.getBoundingClientRect();f(q,e);knobs()};s.addEventListener("pointerdown",function(e){try{s.setPointerCapture(e.pointerId)}catch(z){}mv(e)});s.addEventListener("pointermove",function(e){if(e.buttons||e.pointerType!=="mouse")mv(e)})}
  bind(SX,function(q,e){D.tx=clamp((e.clientX-q.left)/q.width*W,12,W-12)});bind(SY,function(q,e){D.ty=clamp((e.clientY-q.top)/q.height*H,12,H-12)});knobs();
  function loop(now){if(!on)return;var t=(now-t0)/1000,dt=Math.min(.05,(now-(last||now))/1000),i,b;last=now;
    var v=150*dt;D.x+=clamp(D.tx-D.x,-v,v);D.y+=clamp(D.ty-D.y,-v,v);
    x.setTransform(2,0,0,2,0,0);x.fillStyle="#0d143d";x.fillRect(0,0,W,H);x.fillStyle="rgba(255,207,63,.2)";x.fillRect(0,0,W,40);x.fillStyle="#ffcf3f";x.font="700 15px sans-serif";x.textAlign="center";x.fillText("OVERKANT",W/2,26);
    for(i=0;i<B.length;i++){b=B[i];var g=gx(b,t),l=g-b.g/2,rr=g+b.g/2;x.strokeStyle="#ff3d8b";x.lineWidth=4;x.shadowColor="#ff3d8b";x.shadowBlur=12;x.beginPath();x.moveTo(0,b.y);x.lineTo(l,b.y);x.moveTo(rr,b.y);x.lineTo(W,b.y);x.stroke();x.shadowBlur=0;
      if(Math.abs(D.y-b.y)<13&&(D.x-11<l||D.x+11>rr)){D.x=D.tx=W/2;D.y=D.ty=H-28;knobs();flash=1;FX.beep(140,.25);FX.buzz([80,40,80])}}
    x.fillStyle="#ffcf3f";x.beginPath();x.arc(D.x,D.y,12,0,7);x.fill();x.strokeStyle="#fff";x.lineWidth=2;x.stroke();
    if(flash>0){x.fillStyle="rgba(255,61,139,"+flash*.5+")";x.fillRect(0,0,W,H);flash-=.05}
    if(window.GZ_TEST)cv.dataset.g=JSON.stringify(B.map(function(b){return[Math.round(gx(b,t)),b.y,b.g]}).concat([[Math.round(D.x),Math.round(D.y)]]));
    if(D.y<40){on=false;good();c.done(true);return}raf=requestAnimationFrame(loop)}
  c.onStop(function(){on=false;cancelAnimationFrame(raf)});raf=requestAnimationFrame(loop)};

/* ================= met de begeleider als scheidsrechter ================= */
var DOE={
  limbo:{t:"<b>De lasergang.</b> Twee crewleden spannen het touw op heuphoogte: dat is de laser. De rest gaat er achterover onderdoor, zonder het touw of de grond aan te raken. Geraakt? Dan gaat het alarm en begint die speler opnieuw. Wissel daarna de houders, tot iedereen is geweest.",ok:"Iedereen is erdoor"}
};
function doe(c,d){var steps=d.steps||[d],i=0,el=c.el;
  function step(){var s=steps[i];el.innerHTML=head(s.t)+'<div id="pzBox"></div>';var box=el.querySelector("#pzBox");
    if(s.secs){box.innerHTML='<button type="button" class="btn" id="pzGo">'+(s.go||"Start de klok")+'</button>';box.querySelector("#pzGo").onclick=function(){countdown(c,box,s.secs,function(){result(box,true)})}}
    else result(box,false)}
  function result(box,timed){box.innerHTML=(timed?'<p class="pzSt">Tijd! Is het gelukt?</p>':'<p class="note">De begeleider is scheidsrechter.</p>')+'<div id="pzH"></div>'+(timed?'<button type="button" class="btn ghost" id="pzRe">Mislukt: nog een keer</button>':"");
    holdBtn(c,box.querySelector("#pzH"),(i<steps.length-1?"Gelukt":(d.ok||"Gelukt"))+". Houd vast",1200,function(){i++;if(i>=steps.length)c.done(true);else step()});
    var re=box.querySelector("#pzRe");if(re)re.onclick=step}
  step()}
/* koerier: geblinddoekt naar de telefoon lopen op aanwijzingen van het team */
P.koerier=function(c){var k=who(c.r,c.n),el=c.el;
  el.innerHTML=head('<b>Stroomstoring.</b> De gang naar de kluis is donker. <b>Speler '+k+'</b> krijgt de blinddoek om. Geen blinddoek? Ogen dicht. Zoek een rustig stuk, weg van de straat en het water. De begeleider gaat met de telefoon tien grote stappen verderop staan: dat is de schakelkast. Geen begeleider? Leg hem daar op een bankje of op de tas, scherm omhoog. De crew blijft bij de start en praat de loper erheen: links, rechts, rechtdoor, stop. De loper houdt de schakelaar drie tellen vast.')+'<button type="button" class="btn" id="pzGo">De telefoon is op zijn plek</button>';
  el.querySelector("#pzGo").onclick=function(){el.innerHTML='<div class="pzBig" id="pzBig"></div>';holdBtn(c,el.querySelector("#pzBig"),"SCHAKELAAR: HOUD VAST",3000,function(){c.done(true)},"huge")}};

/* ---------- nog een paar bouwstenen ---------- */
/* cijfers intikken: cb(tekst) geeft false bij fout. smudge = cijfers waarvan de toets versleten is */
function numPad(c,box,len,cb,smudge){var g="";
  function key(k){return'<button type="button" data-k="'+k+'"'+(smudge&&smudge.indexOf(k)>=0?' class="sm"':"")+'>'+k+'</button>'}
  box.innerHTML='<div class="pzAns" id="pzAns"></div><div class="pzKeys num">'+[1,2,3,4,5,6,7,8,9].map(key).join("")+'<span></span>'+key(0)+'<button type="button" data-k="x" aria-label="Wis">⌫</button></div>';
  var A=box.querySelector("#pzAns");function show(){var h="";for(var i=0;i<len;i++)h+="<span>"+(g[i]||"")+"</span>";A.innerHTML=h}show();
  box.querySelector(".pzKeys").onclick=function(e){var b=e.target.closest("button");if(!b||box.dataset.lock)return;var k=b.dataset.k;if(k==="x")g=g.slice(0,-1);else if(g.length<len)g+=k;FX.beep(440,.03);show();
    if(g.length===len&&cb(g)===false){bad(A);c.later(function(){g="";show()},700)}}}
/* even niets kunnen doen na een fout */
function penalty(c,st,secs,msg,then){var t=secs;st.textContent=msg+" Wacht "+t+" tellen.";var iv=c.every(function(){t--;if(t<=0){c.clear(iv);st.textContent="";then()}else st.textContent=msg+" Wacht "+t+" tellen."},1000)}
/* het beeld na een gelukte opdracht: de kluisdeur draait open, of het spoor krijgt een stempel */
function stamp(el,kind){var d=def(kind),crew=!d||d.cat==="c";
  el.innerHTML=crew?'<div class="pzWin safe"><div class="pzSafe"><svg viewBox="0 0 120 120" aria-hidden="true"><circle class="d" cx="60" cy="60" r="52"/><circle class="d2" cx="60" cy="60" r="40"/><g class="sp"><circle cx="60" cy="60" r="16"/><path d="M60 26v68M26 60h68M36 36l48 48M84 36l-48 48"/></g></svg><img class="pzCoin" src="'+IMG+'florijn.webp" alt="" onerror="this.remove()"></div><b>Kluis open</b><span>De florijn is binnen</span></div>':'<div class="pzWin spoor"><img class="pzEm" src="'+IMG+'embleem-recherche.webp" alt="" onerror="this.remove()"><i>Spoor bevestigd</i><b>Match</b><span>Zaak florijnenroof</span></div>';
  FX.beep(520,.1);setTimeout(function(){FX.beep(780,.12)},140);setTimeout(function(){FX.beep(1040,.28)},300);FX.buzz([60,50,140])}

/* ================= RECHERCHE: zo vind je een crew ================= */

/* vingerafdrukken: acht verdachten in het register. Dat staat ook op papier in het dossier; finger() tekent ze voor spel en print.
   [soort: 0 boog, 1 lus naar links, 2 lus naar rechts, 3 kring; dun: 0 dikke lijnen, 1 dunne; kenmerk: 0 geen, 1 litteken, 2 eilandje, 3 dwarsstreep]
   Elke afdruk heeft een bijna-tweeling in het register, dus goed kijken is nodig. */
var FPS=[[0,0,0],[0,0,1],[1,1,2],[1,0,2],[2,1,0],[2,1,3],[3,0,1],[3,1,1]],fpN=0;
function finger(i,size,rot){var f=FPS[i],ty=f[0],n=f[1]?9:6,sw=f[1]?2.3:3.6,mk=f[2],h="",k,id="fp"+(++fpN),s=size||90;
  if(ty===0)for(k=0;k<n+3;k++){var y=22+k*(104/(n+2)),b=Math.max(4,46-k*(40/(n+2)));h+='<path d="M4 '+(y+8).toFixed(1)+' Q50 '+(y-b).toFixed(1)+' 96 '+(y+8).toFixed(1)+'"/>'}
  else if(ty===3)for(k=1;k<=n+2;k++)h+='<ellipse cx="50" cy="64" rx="'+(k*(46/(n+1))-2).toFixed(1)+'" ry="'+(k*(62/(n+1))-2).toFixed(1)+'"/>';
  else{var g="";for(k=1;k<=n;k++){var rx=(k*(40/n)).toFixed(1),ry=(k*(46/n)).toFixed(1);g+='<path d="M'+(50-rx).toFixed(1)+' 140 V62 A'+rx+' '+ry+' 0 0 1 '+(50+ +rx).toFixed(1)+' 62 V140"/>'}
    h+='<g transform="rotate('+(ty===1?24:-24)+' 50 70)">'+g+"</g>";for(k=0;k<3;k++)h+='<path d="M-4 '+(30-k*11)+' Q50 '+(-14-k*11)+' 104 '+(30-k*11)+'"/>'}
  var cut=mk===1?'<path d="M20 98 L80 32" fill="none" stroke="#000" stroke-width="7"/>':"",
      add=mk===2?'<circle cx="68" cy="40" r="7.5" fill="currentColor" stroke="none"/>':mk===3?'<path d="M22 90 L50 104" stroke-width="'+(sw*2.6).toFixed(1)+'"/>':"";
  return'<svg class="fp" viewBox="0 0 100 130" width="'+s+'" height="'+Math.round(s*1.3)+'" aria-hidden="true"'+(rot?' style="transform:rotate('+rot+'deg)"':"")+'><defs><clipPath id="'+id+'c"><ellipse cx="50" cy="65" rx="44" ry="60"/></clipPath><mask id="'+id+'m"><rect x="-10" y="-10" width="120" height="150" fill="#fff"/>'+cut+'</mask></defs><g clip-path="url(#'+id+'c)"><g mask="url(#'+id+'m)" fill="none" stroke="currentColor" stroke-width="'+sw+'" stroke-linecap="round">'+h+add+"</g></g></svg>"}
P.vinger=function(c){var el=c.el,t=Math.floor(c.r()*FPS.length),rot=pick([-13,-8,9,14],c.r),reg=false,lock=false;
  function view(){el.innerHTML=head('<b>Van wie is deze afdruk?</b> Leg het spoor naast het register. Let op de vorm, de dikte van de lijnen en de littekens. Twee afdrukken lijken altijd op elkaar.')+
      (reg?'<div class="pzReg">'+range(FPS.length).map(function(i){return'<div><b>'+(i+1)+'</b>'+finger(i,62)+'</div>'}).join("")+'</div>':'<div class="pzPrint"><span class="pzTag">Spoor 01 · kluisdeur</span>'+finger(t,150,rot)+'</div>')+
      '<button type="button" class="btn ghost" id="pzReg">'+(reg?"Terug naar het spoor":"Geen papier? Toon het register hier")+'</button>'+
      '<p class="pzLbl">Verdachte nummer</p><div class="pzKeys n8" id="pzK">'+range(FPS.length).map(function(i){return'<button type="button" data-i="'+i+'">'+(i+1)+'</button>'}).join("")+'</div><p class="pzSt" id="pzSt"></p>';
    el.querySelector("#pzReg").onclick=function(){if(lock)return;reg=!reg;view()};
    el.querySelector("#pzK").onclick=function(e){var b=e.target.closest("button");if(!b||lock)return;
      if(+b.dataset.i===t){b.classList.add("ok");good();c.done(true)}else{bad(b);b.disabled=true;lock=true;penalty(c,el.querySelector("#pzSt"),8,"Geen match.",function(){lock=false})}}}
  el.innerHTML=head('<b>Vingerafdruk.</b> Op de kluisdeur zat één afdruk. Eén speler houdt de telefoon met het spoor vast. De rest pakt het blad <b>Vingerafdrukken</b> uit het dossier en zoekt de verdachte erbij.')+'<button type="button" class="btn" id="pzGo">Toon het spoor</button>';
  el.querySelector("#pzGo").onclick=view};

/* kenteken: elke getuige zag een stukje; alleen samen vind je het voertuig in het register */
var VK=[["wit","#f4f6fb"],["grijs","#8d99ae"],["rood","#e5484d"],["blauw","#3b82f6"],["geel","#facc15"],["groen","#22c55e"]],VT=["bestelbus","scooter","stationwagen","pick-up","taxi","sportwagen"],VL="BDFGHJKLNPRSTVXZ";
P.kenteken=function(c){var r=c.r,el=c.el,n=c.n,K=clamp(n,4,6);
  function L(){return VL.charAt(Math.floor(r()*VL.length))}
  function mk(){return{a:L()+L(),d:[1+Math.floor(r()*9),Math.floor(r()*10),Math.floor(r()*10)],z:L(),k:Math.floor(r()*6),t:Math.floor(r()*6)}}
  var T=mk(),CL=[
      ["Het kenteken begon met de letter <b>"+T.a.charAt(0)+"</b>.",function(v){return v.a.charAt(0)===T.a.charAt(0)},function(v){var x;do{x=L()}while(x===T.a.charAt(0));v.a=x+v.a.charAt(1)}],
      ["Het was een <b>"+VK[T.k][0]+"</b> voertuig.",function(v){return v.k===T.k},function(v){v.k=(v.k+1+Math.floor(r()*5))%6}],
      ["Het middelste cijfer was een <b>"+T.d[1]+"</b>.",function(v){return v.d[1]===T.d[1]},function(v){v.d[1]=(v.d[1]+1+Math.floor(r()*9))%10}],
      ["Het was een <b>"+VT[T.t]+"</b>.",function(v){return v.t===T.t},function(v){v.t=(v.t+1+Math.floor(r()*5))%6}],
      ["De laatste letter was een <b>"+T.z+"</b>.",function(v){return v.z===T.z},function(v){var x;do{x=L()}while(x===T.z);v.z=x}],
      ["Het eerste cijfer was een <b>"+T.d[0]+"</b>.",function(v){return v.d[0]===T.d[0]},function(v){v.d[0]=1+(v.d[0]+Math.floor(r()*8))%9}]
    ].slice(0,K),cars=[T],v,g=0;
  /* per getuige één voertuig dat alleen op dat ene punt niet klopt: zo is elke getuige nodig */
  CL.forEach(function(cl){var x={a:T.a,d:T.d.slice(),z:T.z,k:T.k,t:T.t};cl[2](x);cars.push(x)});
  while(cars.length<8&&g++<80){v=mk();if(!CL.every(function(cl){return cl[1](v)}))cars.push(v)}
  cars=shuf(cars,r);var right=cars.indexOf(T);
  function mine(p){var h="";CL.forEach(function(cl,k){if(k%n===p)h+='<div class="pzDoc"><span class="pzTag">Getuige '+(k+1)+'</span><p>'+cl[0]+'</p></div>'});return h}
  function reg(){choose(c,'<b>Welk voertuig is het?</b> Ieder zegt wat zijn getuige zag. Er is er maar één die bij alle getuigen past.',cars.map(function(x){return'<span class="pzPlate">'+x.a+"-"+x.d.join("")+"-"+x.z+'</span><span class="pzVd"><i style="background:'+VK[x.k][1]+'"></i>'+VK[x.k][0]+" · "+VT[x.t]+"</span>"}),right,function(){c.done(true)},{cls:"lines veh",wait:8});
    el.insertAdjacentHTML("beforeend",'<button type="button" class="btn ghost" id="pzAgain">Getuige vergeten? Hoor ze nog een keer</button>');el.querySelector("#pzAgain").onclick=start}
  function start(){passRound(c,'<b>De vluchtauto.</b> Niemand zag het hele kenteken, maar elke getuige zag een stukje. Ieder teamlid hoort één getuige. Onthoud wat die zag.',mine,reg)}
  start()};

/* camerabeelden: vier camera's tegelijk, de verdachte loopt van beeld naar beeld; ieder let op zijn eigen camera */
P.camera=function(c){var r=c.r,el=c.el,n=c.n,BAG=[["gele","#ffd41f"],["rode","#ff3b4e"],["witte","#f4f6fb"],["groene","#3ddc84"]],bi=Math.floor(r()*4),L=n>=5?6:5,seq=[],g=[],busy=false,i,p;
  for(i=0;i<L;i++){do{p=Math.floor(r()*4)}while(i&&p===seq[i-1]);seq.push(p)}
  function fig(bag,dir){return'<svg class="pzFig" viewBox="0 0 40 70" aria-hidden="true"'+(dir<0?' style="transform:scaleX(-1)"':"")+'><circle cx="22" cy="10" r="8"/><path d="M13 22q9-6 18 0l2 24h-6l-1 22h-5l-1-13-3 13h-5l3-24z"/>'+(bag?'<rect x="5" y="23" width="10" height="17" rx="3" fill="'+bag+'" stroke="none"/>':"")+"</svg>"}
  function walk(pn,bag){var pane=el.querySelector('.pzCamPane[data-i="'+pn+'"]');if(!pane)return;var d=document.createElement("div"),dir=r()<.5?1:-1;d.className="pzWalk";d.innerHTML=fig(bag,dir);pane.appendChild(d);
    if(d.animate)d.animate([{left:dir>0?"-36%":"104%"},{left:dir>0?"104%":"-36%"}],{duration:1500,easing:"linear",fill:"forwards"});else d.style.left="32%";c.later(function(){d.remove()},1560)}
  function show(msg,ask){el.innerHTML=head('<b>Volg de '+BAG[bi][0]+' rugzak.</b> '+msg)+'<div class="pzCams" id="pzCams" data-seq="'+seq.join("")+'">'+range(4).map(function(j){return'<button type="button" class="pzCamPane" data-i="'+j+'"><em>CAM '+(j+1)+'</em><u></u></button>'}).join("")+'</div><div class="pzSeq" id="pzSeq"></div><p class="pzSt" id="pzSt"></p>'+
      (ask?'<div class="pzRow"><button type="button" class="btn ghost" id="pzWis">Wis</button><button type="button" class="btn ghost" id="pzAgain">Beelden opnieuw</button></div>':"");
    el.querySelector("#pzCams").onclick=function(e){var b=e.target.closest(".pzCamPane");if(!b||busy||!ask)return;g.push(+b.dataset.i);FX.beep(520,.04);b.classList.remove("tap");void b.offsetWidth;b.classList.add("tap");seqShow();
      if(g.length===L){if(g.join("")===seq.join("")){good();c.done(true)}else{bad(el.querySelector("#pzSeq"));el.querySelector("#pzSt").textContent="Klopt niet. Bekijk de beelden nog een keer.";g=[];c.later(seqShow,700)}}};
    if(ask){el.querySelector("#pzWis").onclick=function(){g=[];seqShow()};el.querySelector("#pzAgain").onclick=play;seqShow()}}
  function seqShow(){var S=el.querySelector("#pzSeq");if(!S)return;var h="";for(var k=0;k<L;k++)h+="<span"+(g[k]!=null?' class="on"':"")+">"+(g[k]!=null?"CAM "+(g[k]+1):"·")+"</span>";S.innerHTML=h}
  function play(){if(busy)return;busy=true;g=[];show("De beelden lopen. Roep het nummer van je camera zodra de verdachte voorbijkomt.",false);var t=900;
    seq.forEach(function(pn){c.later(function(){walk(pn,BAG[bi][1])},t);
      var oth=shuf([0,1,2,3].filter(function(x){return x!==pn}),r),m=1+Math.floor(r()*2);
      for(var j=0;j<m;j++)(function(q,dl,bag){c.later(function(){walk(q,bag)},t+dl)})(oth[j],150+Math.floor(r()*800),r()<.6?BAG[(bi+1+Math.floor(r()*3))%4][1]:"");
      t+=1750});
    c.later(function(){busy=false;show("In welke volgorde kwam de verdachte langs de camera's? Tik ze aan.",true)},t+500)}
  el.innerHTML=head('<b>Camerabeelden.</b> De verdachte draagt een <b>'+BAG[bi][0]+' rugzak</b> en loopt langs vier camera\'s. Er lopen ook anderen, soms met een rugzak in een andere kleur. Alle vier de beelden lopen tegelijk, dus verdeel de camera\'s.')+
    '<ul class="pzRules">'+range(4).map(function(j){return"<li>CAM "+(j+1)+": speler "+(j%n+1)+"</li>"}).join("")+(n>4?"<li>Speler "+(n>5?"5 en 6 onthouden":"5 onthoudt")+" de volgorde.</li>":"<li>Roep het nummer van je camera zodra je de verdachte ziet. Onthoud samen de volgorde.</li>")+'</ul><button type="button" class="btn" id="pzGo">Start de beelden</button>';
  el.querySelector("#pzGo").onclick=play};

/* line-up: één getuige ziet de verdachte twaalf tellen; de rest moet hem met vragen uit zes gezichten halen */
var SK=["#f2c9a5","#e0ac84","#b97f58","#8a5a3c"],HC=["#2a2140","#7a4a21","#d9a441","#b5482f"],JC=["#3b82f6","#e5484d","#22c55e","#facc15","#8b5cf6"];
function face(f,size){var s=size||90,sk=SK[f.s],hc=HC[f.hc],h='<path d="M8 100q0-26 42-26q42 0 42 26z" fill="'+JC[f.j]+'"/><rect x="42" y="60" width="16" height="18" fill="'+sk+'"/>';
  if(f.w)h+='<path d="M33 69q17 10 34 0l2 9q-19 10-38 0z" fill="#f4f6fb" stroke="#c3cde8" stroke-width="1.2"/>';
  if(f.h===2)h+='<path d="M22 44q0-34 28-34q28 0 28 34v30h-13v-30h-30v30h-13z" fill="'+hc+'"/>';
  h+='<ellipse cx="50" cy="44" rx="22" ry="26" fill="'+sk+'"/>';
  h+=f.h===2?'<path d="M28 42q2-26 22-26q20 0 22 26q-10-14-22-14q-12 0-22 14z" fill="'+hc+'"/>':'<path d="M28 40q0-24 22-24q22 0 22 24q-8-12-22-12q-14 0-22 12z" fill="'+hc+'"/>';
  if(f.b===2)h+='<path d="M30 50q2 22 20 22q18 0 20-22q-6 8-20 8q-14 0-20-8z" fill="'+hc+'"/>';
  if(f.b===1)h+='<path d="M38 56q12-7 24 0q-12 3-24 0z" fill="'+hc+'"/>';
  h+='<circle cx="41" cy="42" r="2.6" fill="#1e2a4a"/><circle cx="59" cy="42" r="2.6" fill="#1e2a4a"/><path d="M43 '+(f.b===1?63:61)+'h14" fill="none" stroke="#1e2a4a" stroke-width="2" stroke-linecap="round"/>';
  if(f.g)h+='<g fill="rgba(255,255,255,.3)" stroke="#1e2a4a" stroke-width="2.4"><circle cx="41" cy="42" r="7.5"/><circle cx="59" cy="42" r="7.5"/><path d="M48.5 42h3" fill="none"/></g>';
  if(f.c===1)h+='<path d="M27 32q1-18 23-18q22 0 23 18z" fill="#1e2a4a"/><path d="M48 30h34q3 0 0 5h-34z" fill="#1e2a4a"/>';
  if(f.c===2)h+='<path d="M26 34q0-25 24-25q24 0 24 25z" fill="#31407a"/><rect x="24" y="29" width="52" height="9" rx="3" fill="#56689f"/>';
  return'<svg class="pzFace" viewBox="0 0 100 100" width="'+s+'" height="'+s+'" aria-hidden="true">'+h+"</svg>"}
P.signalement=function(c){var r=c.r,el=c.el,wit=who(r,c.n),T,line,right;
  function make(){T={s:Math.floor(r()*4),hc:Math.floor(r()*4),h:1+Math.floor(r()*2),c:Math.floor(r()*3),g:r()<.5?1:0,b:Math.floor(r()*3),j:Math.floor(r()*5)};
    /* vijf anderen die elk op precies één punt afwijken: hoofddeksel, bril, snor of baard, jas, haar */
    var D=[["c",3],["g",2],["b",3],["j",5],["h",0]].map(function(q){var v={},k;for(k in T)v[k]=T[k];if(q[0]==="h")v.h=T.h===1?2:1;else v[q[0]]=(T[q[0]]+1+Math.floor(r()*(q[1]-1)))%q[1];return v});
    line=shuf([T].concat(D),r);right=line.indexOf(T)}
  function intro(){make();el.innerHTML=head('<b>Speler '+wit+' is de getuige.</b> De getuige ziet de verdachte twaalf tellen. Daarna moet het team hem uit een rij van zes halen, alleen door de getuige vragen te stellen. Pet of muts? Bril? Snor of baard? Kleur jas? Lang of kort haar?')+'<div class="pzPass"><span>Geef de telefoon aan</span><b>Speler '+wit+'</b><span>Alleen de getuige kijkt. De rest draait zich om.</span></div><button type="button" class="btn" id="pzShow">Ik ben de getuige: laat zien</button>';
    el.querySelector("#pzShow").onclick=look}
  function look(){var t=12;FX.beep(520,.05);el.innerHTML='<div class="pzPass sec"><span>Alleen voor de getuige · onthoud alles</span>'+face(T,170)+'<b class="pzCnt" id="pzT">'+t+'</b></div>';
    var iv=c.every(function(){t--;var e=el.querySelector("#pzT");if(e)e.textContent=Math.max(0,t);if(t<=0){c.clear(iv);lineup()}},1000)}
  function lineup(){choose(c,'<b>De line-up.</b> Getuige: draai je om, jij ziet het scherm niet meer. Team: stel vragen en wijs de verdachte aan. Wijs je de verkeerde aan, dan loopt hij vrij rond en komt er een nieuwe.',line.map(function(f,i){return face(f,84)+"<em>"+(i+1)+"</em>"}),right,function(){c.done(true)},{cls:"faces",once:true,msg:"Verkeerde aangehouden. Nieuwe verdachte, nieuwe getuige.",onWrong:function(){wit=wit%c.n+1;intro()}})}
  intro()};

/* alibi: vier verdachten, vier verhalen; het bewijs is verdeeld over het team en één verhaal klopt niet */
var AL=[["bij het tankstation aan de ringweg","Kassabon van het tankstation, 03:12. Betaald met de pas van {n}.","Het tankstation was die nacht dicht. Stroomstoring."],
  ["in de nachtbus, lijn 12","De chauffeur van lijn 12 herkent {n}: ‘Zat de hele rit achterin.’","Lijn 12 reed die nacht niet. De bus stond in de garage."],
  ["bij snackbar De Hoek","Camera van de snackbar: {n} staat om 03:05 in de rij.","Snackbar De Hoek sluit om 01:00. Om 03:00 was alles donker."],
  ["aan het werk in het ziekenhuis","Rooster van het ziekenhuis: {n} had nachtdienst tot 06:00.","Het ziekenhuis kent niemand met de naam {n}."],
  ["thuis, online aan het gamen","Het account van {n} was online tot 04:00. Drie medespelers bevestigen dat.","Het account van {n} was die nacht niet online."],
  ["in de sportschool","Toegangspas: {n} checkte om 02:40 in bij de sportschool en om 03:50 uit.","De sportschool is ’s nachts dicht. Niemand kan erin."]],
  AN=["Visser","Bakker","Smit","Mulder","De Boer","Dekker","Peters","Jansen"],AX=["De melding van de roof kwam binnen om 03:17.","Het regende die nacht. Overal natte voetsporen.","De kluis ging open zonder alarm. Iemand kende de code."];
P.alibi=function(c){var r=c.r,el=c.el,n=c.n,pl=shuf(range(AL.length),r).slice(0,4),nm=shuf(AN,r).slice(0,4),liar=Math.floor(r()*4),
    ev=shuf(range(4).map(function(i){return AL[pl[i]][i===liar?2:1].replace("{n}",nm[i])}),r);
  if(n>4)ev=ev.concat(shuf(AX,r).slice(0,n-4));   /* extra spelers krijgen een stuk dat klopt maar niets bewijst */
  function mine(p){var h="";ev.forEach(function(e,k){if(k%n===p)h+='<div class="pzDoc"><span class="pzTag">Bewijsstuk '+(k+1)+'</span><p>'+e+'</p></div>'});return h}
  function ask(){choose(c,'<b>Wie liegt?</b> Vier verdachten, vier verhalen over de nacht van de roof. Ieder zegt wat er op zijn bewijsstuk staat. Eén verhaal klopt niet.',nm.map(function(x,i){return"<b>"+x+"</b><span>“Ik was om drie uur "+AL[pl[i]][0]+".”</span>"}),liar,function(){c.done(true)},{cls:"lines",wait:8});
    el.insertAdjacentHTML("beforeend",'<button type="button" class="btn ghost" id="pzAgain">Bewijs kwijt? Laat het nog een keer zien</button>');el.querySelector("#pzAgain").onclick=start}
  function start(){passRound(c,'<b>Verhoor.</b> Vier verdachten zeggen waar ze waren toen de kluis leegging. Ieder teamlid krijgt een eigen bewijsstuk. Onthoud het goed, of schrijf het op.',mine,ask)}
  start()};

/* kruispeiling: elke mast meet de afstand tot de telefoon van de crew; waar de ringen elkaar raken, staan ze */
function stripes(cs){var n=cs.length;return"linear-gradient(135deg,"+cs.map(function(x,i){return x+" "+Math.round(i*100/n)+"% "+Math.round((i+1)*100/n)+"%"}).join(",")+")"}
P.peiling=function(c){var r=c.r,el=c.el,n=c.n,S=7,M=n>=4?4:3,masts,T,d,i,ok=false,g=0,set=[],lock=false,NM="ABCD",MC=["#4aa8ff","#ff7a59","#3ddc84","#d38bff"];
  function md(a,b){return Math.abs(a[0]-b[0])+Math.abs(a[1]-b[1])}
  function fits(p){return masts.every(function(m,k){return md(m,p)===d[k]})}
  while(!ok&&g++<300){var cells=shuf(range(S*S),r);masts=cells.slice(0,M).map(function(k){return[k%S,Math.floor(k/S)]});T=[cells[M]%S,Math.floor(cells[M]/S)];d=masts.map(function(m){return md(m,T)});
    var cnt=0;for(i=0;i<S*S;i++)if(fits([i%S,Math.floor(i/S)]))cnt++;
    ok=cnt===1&&d.every(function(x){return x>=2})&&masts.every(function(m,a){return masts.every(function(q,b){return a===b||md(m,q)>=3})})}
  function mine(p){var h="";masts.forEach(function(m,k){if(k%n===p)h+='<div class="pzPiece"><span>Mast '+NM.charAt(k)+' meet</span><b style="color:'+MC[k]+'">'+d[k]+'</b><span>stappen</span></div>'});return h||'<div class="pzPiece word"><span>Geen meting voor jou</span><b>Jij bedient de kaart.</b></div>'}
  function paint(){[].forEach.call(el.querySelectorAll("#pzG button"),function(b){if(b.classList.contains("mast"))return;var p=[+b.dataset.x,+b.dataset.y],rings=[];masts.forEach(function(m,k){if(set[k]&&md(m,p)===set[k])rings.push(MC[k]+"b8")});b.style.background=rings.length?stripes(rings):""})}
  function map(){var h=head('<b>Kruispeiling.</b> Stel bij elke mast de gemeten afstand in (stappen, nooit schuin). Per mast verschijnt een ring. Waar alle ringen samenkomen staat de crew: tik dat vakje aan.')+'<div class="pzGridMap" id="pzG" data-t="'+T.join(",")+'">';
    for(var y=0;y<S;y++)for(var x=0;x<S;x++){var mi=-1;masts.forEach(function(m,k){if(m[0]===x&&m[1]===y)mi=k});h+='<button type="button" data-x="'+x+'" data-y="'+y+'"'+(mi>=0?' class="mast" style="--c:'+MC[mi]+'"':"")+'>'+(mi>=0?NM.charAt(mi):"")+'</button>'}
    el.innerHTML=h+'</div><div class="pzMasts" data-d="'+d.join(",")+'">'+masts.map(function(m,k){return'<div style="--c:'+MC[k]+'"><b>'+NM.charAt(k)+'</b><button type="button" data-k="'+k+'" data-d="-1" aria-label="Minder">−</button><span id="pzD'+k+'">'+(set[k]||"–")+'</span><button type="button" data-k="'+k+'" data-d="1" aria-label="Meer">+</button></div>'}).join("")+'</div><p class="pzSt" id="pzSt"></p><button type="button" class="btn ghost" id="pzAgain">Meting kwijt? Laat ze nog een keer zien</button>';
    paint();
    el.querySelector(".pzMasts").onclick=function(e){var b=e.target.closest("button");if(!b)return;var k=+b.dataset.k;set[k]=clamp((set[k]||0)+(+b.dataset.d),0,2*S-2);el.querySelector("#pzD"+k).textContent=set[k]||"–";FX.beep(440,.03);paint()};
    el.querySelector("#pzG").onclick=function(e){var b=e.target.closest("button");if(!b||lock||b.classList.contains("mast"))return;
      if(fits([+b.dataset.x,+b.dataset.y])){b.classList.add("hit");good();c.done(true)}else{bad(b);lock=true;penalty(c,el.querySelector("#pzSt"),6,"Daar staan ze niet.",function(){lock=false})}};
    el.querySelector("#pzAgain").onclick=start}
  function start(){passRound(c,'<b>De telefoon van de crew staat aan.</b> '+(M===4?"Vier":"Drie")+' zendmasten vangen het signaal op en meten elk hoe ver hij weg is. Ieder teamlid leest één meting af. Onthoud de letter van de mast en het getal.',mine,map)}
  start()};

/* zoeking en dead drop: iemand verstopt een bewijskaart uit het dossier, het team zoekt hem en toetst de code van de kaart in */
var TAGS=[["A","4172"],["B","8306"],["C","2951"],["D","6048"],["E","7513"],["F","3690"]];
function seek(c,crew){var r=c.r,el=c.el,t=TAGS[Math.floor(r()*TAGS.length)],hider=who(r,c.n);
  el.innerHTML=head(crew?'<b>Dead drop.</b> Lynx heeft hier een sleutelkaart laten verstoppen. Zonder die kaart blijft de kluis dicht.':'<b>Zoeking.</b> De crew is hier langs geweest en heeft iets achtergelaten. Vind het bewijsstuk.')+
    '<ul class="pzRules"><li>De begeleider pakt <b>bewijskaart '+t[0]+'</b> uit het dossier. Geen begeleider? Dan verstopt speler '+hider+' hem.</li><li>De rest draait zich om, ogen dicht, en telt hardop tot dertig.</li><li>Verstop de kaart binnen vijftien stappen. Niet in een tuin, niet bij de straat, niet hoger dan je schouder.</li><li>Gevonden? Toets de code van de kaart in.</li></ul><button type="button" class="btn" id="pzGo">Kaart '+t[0]+' ligt verstopt: zoeken</button>';
  el.querySelector("#pzGo").onclick=function(){var t0=Date.now();
    el.innerHTML=head('<b>Zoek bewijskaart '+t[0]+'.</b> Verspreid je. De verstopper zegt alleen warm of koud. Wie hem vindt, roept de code. Stop de kaart daarna terug in het dossier.')+'<div class="pzClock up" id="pzT" data-code="'+t[1]+'">0:00</div><div id="pzKb"></div><div id="pzH"></div>';
    c.every(function(){var s=Math.floor((Date.now()-t0)/1000),e=el.querySelector("#pzT");if(e)e.textContent=Math.floor(s/60)+":"+("0"+s%60).slice(-2)},1000);
    numPad(c,el.querySelector("#pzKb"),4,function(g){if(g===t[1]){good();c.done(true)}else return false});
    holdBtn(c,el.querySelector("#pzH"),"Zonder bewijskaarten: gevonden. Houd vast",1500,function(){c.done(true)},"ghost")}}
P.zoeking=function(c){seek(c,false)};
P.drop=function(c){seek(c,true)};

/* ================= CREW: nog een slot ================= */

/* toetsenpaneel: vier versleten toetsen verraden de cijfers; de volgorde zit verdeeld over het team */
P.paneel=function(c){var r=c.r,el=c.el,n=c.n,code=shuf(range(10),r).slice(0,4),perms=[],cl=[],i,tries=0,PL=["eerste","tweede","derde","laatste"],pool=[],
    mx=Math.max.apply(null,code),mn=Math.min.apply(null,code);
  (function pm(a,rest){if(!rest.length){perms.push(a);return}rest.forEach(function(x,k){pm(a.concat(x),rest.slice(0,k).concat(rest.slice(k+1)))})})([],code.slice());
  pool.push(["Het hoogste cijfer staat op de <b>"+PL[code.indexOf(mx)]+"</b> plek.",function(p){return p.indexOf(mx)===code.indexOf(mx)}]);
  pool.push(["Het laagste cijfer staat op de <b>"+PL[code.indexOf(mn)]+"</b> plek.",function(p){return p.indexOf(mn)===code.indexOf(mn)}]);
  for(i=0;i<3;i++)(function(a,b){pool.push(["De <b>"+a+"</b> komt direct vóór de <b>"+b+"</b>.",function(p){return p.indexOf(b)-p.indexOf(a)===1}])})(code[i],code[i+1]);
  (function(a,b){pool.push(["Het eerste cijfer is <b>"+(a>b?"hoger":"lager")+"</b> dan het laatste.",function(p){return(p[0]>p[3])===(a>b)}])})(code[0],code[3]);
  for(i=0;i<4;i++)(function(i){var w=code[(i+1+Math.floor(r()*3))%4];pool.push(["De <b>"+w+"</b> staat niet op de <b>"+PL[i]+"</b> plek.",function(p){return p[i]!==w}])})(i);
  /* Zoek een setje aanwijzingen (liefst één per speler, hooguit vijf) waarmee precies één volgorde overblijft en waarvan je er geen kunt missen. */
  function count(set){return perms.filter(function(p){return set.every(function(q){return q[1](p)})}).length}
  function tight(set){return count(set)===1&&set.every(function(q,k){return count(set.slice(0,k).concat(set.slice(k+1)))>1})}
  var masks=shuf(range(1<<pool.length),r),K,found=null;
  for(K=clamp(n,3,5);K>=2&&!found;K--)for(i=0;i<masks.length&&!found;i++){var set=pool.filter(function(q,k){return masks[i]>>k&1});if(set.length===K&&tight(set))found=set}
  if(!found){found=[];var left=perms.slice();shuf(pool,r).forEach(function(q){if(left.length<2)return;var nx=left.filter(q[1]);if(nx.length<left.length){found.push(q);left=nx}})}
  cl=shuf(found,r).map(function(q){return q[0]});
  function mine(p){var h="";cl.forEach(function(t,k){if(k%n===p)h+='<div class="pzDoc"><span class="pzTag">Afgeluisterd '+(k+1)+'</span><p>'+t+'</p></div>'});return h||'<div class="pzPiece word"><span>Geen aanwijzing voor jou</span><b>Jij bedient het paneel.</b></div>'}
  function pad(){el.innerHTML=head('<b>Vier toetsen zijn versleten:</b> die cijfers zitten in de code, elk één keer. Leg de aanwijzingen naast elkaar en toets de code in. Drie keer fout en het alarm gaat af.')+'<div id="pzKb" data-code="'+code.join("")+'"></div><p class="pzSt" id="pzSt"></p><button type="button" class="btn ghost" id="pzAgain">Aanwijzing kwijt? Laat ze nog een keer zien</button>';
    var kb=el.querySelector("#pzKb");el.querySelector("#pzAgain").onclick=start;
    numPad(c,kb,4,function(g){if(g===code.join("")){good();c.done(true);return}tries++;var st=el.querySelector("#pzSt");
      if(tries>=3){tries=0;kb.dataset.lock="1";FX.beep(110,.5);penalty(c,st,10,"Alarm.",function(){delete kb.dataset.lock})}else st.textContent="Fout. Nog "+(3-tries)+(3-tries===1?" poging":" pogingen")+" voor het alarm afgaat.";return false},code)}
  function start(){passRound(c,'<b>Het toetsenpaneel.</b> De code heeft vier cijfers. Lynx heeft de bewakers afgeluisterd: ieder crewlid krijgt één stukje van wat ze zeiden. Onthoud het woord voor woord.',mine,pad)}
  start()};
P.fotoR=function(c){P.foto(c)};

/* ================= CREW: zes kluizen erbij (rondes van een uur) ================= */

/* combinatieslot: vier cijfers; na elke poging kleurt het slot wat klopt. Om de beurt toetsen, samen redeneren. */
P.combi=function(c){var r=c.r,el=c.el,n=c.n,D=8,L=4,MAX=7,code,rows,turn=who(r,n)-1,g=[],lock=false;
  function fresh(){code=shuf(range(D).map(function(i){return i+1}),r).slice(0,L);rows=[];g=[]}
  function mark(a){return a.map(function(x,i){return code[i]===x?"g":code.indexOf(x)>=0?"y":"n"})}
  function draw(msg){
    el.innerHTML=head(rows.length?'<i class="pzKl g">Groen</i> staat goed, <i class="pzKl y">geel</i> zit op een andere plek, <i class="pzKl n">grijs</i> zit er niet in. Nu toetst <b>speler '+(turn+1)+'</b>.':'<b>Het combinatieslot.</b> Vier cijfers van 1 tot en met 8, elk cijfer hooguit één keer. Na elke poging kleurt het slot: <i class="pzKl g">groen</i> staat goed, <i class="pzKl y">geel</i> zit in de code maar op een andere plek, <i class="pzKl n">grijs</i> zit er niet in. Overleg eerst. Jullie toetsen om de beurt: nu <b>speler '+(turn+1)+'</b>.')+
      '<div class="pzMM" id="pzMM" data-code="'+code.join("")+'">'+rows.map(function(w){return"<div>"+w.g.map(function(x,i){return'<span class="'+w.m[i]+'">'+x+"</span>"}).join("")+"</div>"}).join("")+
      '<div class="cur">'+range(L).map(function(i){return"<span>"+(g[i]||"")+"</span>"}).join("")+'</div></div><p class="pzLbl">Poging '+Math.min(MAX,rows.length+1)+' van '+MAX+'</p>'+
      '<div class="pzKeys n8" id="pzK">'+range(D).map(function(i){return'<button type="button" data-k="'+(i+1)+'"'+(g.indexOf(i+1)>=0?" disabled":"")+'>'+(i+1)+"</button>"}).join("")+'</div><button type="button" class="btn ghost" id="pzWis">Wis deze poging</button><p class="pzSt" id="pzSt">'+(msg||"")+"</p>";
    el.querySelector("#pzWis").onclick=function(){if(lock||!g.length)return;g=[];draw()};
    el.querySelector("#pzK").onclick=function(e){var b=e.target.closest("button");if(!b||lock||b.disabled)return;g.push(+b.dataset.k);FX.beep(440,.03);
      if(g.length<L){draw();return}
      var m=mark(g);rows.push({g:g.slice(),m:m});g=[];
      if(m.every(function(x){return x==="g"})){lock=true;draw("De code klopt.");good();c.later(function(){c.done(true)},600);return}
      turn=(turn+1)%n;
      if(rows.length>=MAX){lock=true;draw();FX.beep(110,.5);bad(el.querySelector("#pzMM"));penalty(c,el.querySelector("#pzSt"),10,"Alarm. Het slot kiest een nieuwe code.",function(){lock=false;fresh();draw()})}
      else draw("Nog niet. Kijk goed naar de kleuren.")}}
  fresh();draw()};

/* zekeringkast: elke schakelaar zet een paar lampen om; ieder crewlid kent er maar één. Samen uitrekenen welke je omzet. */
P.zeker=function(c){var r=c.r,el=c.el,n=c.n,NL=5,K=clamp(n,3,5),LIM=5,sw=[],init=0,sol=[],st,used,flip,lock=false,NM="ABCDE",g=0,i;
  function rank(vs){var b=vs.slice(),rk=0,bit,p,j,t;for(bit=NL-1;bit>=0;bit--){p=-1;for(j=rk;j<b.length;j++)if(b[j]>>bit&1){p=j;break}if(p<0)continue;t=b[rk];b[rk]=b[p];b[p]=t;for(j=0;j<b.length;j++)if(j!==rk&&(b[j]>>bit&1))b[j]^=b[rk];rk++}return rk}
  /* de schakelaars zijn onafhankelijk van elkaar: zo is er precies één setje dat alle lampen uitzet */
  do{sw=[];for(i=0;i<K;i++){var v=0;shuf(range(NL),r).slice(0,2+Math.floor(r()*2)).forEach(function(l){v|=1<<l});sw.push(v)}}while(rank(sw)<K&&g++<300);
  sol=shuf(range(K),r).slice(0,K>=4&&r()<.5?3:2).sort();sol.forEach(function(k){init^=sw[k]});
  function lamps(v){var a=[];for(var l=0;l<NL;l++)if(v>>l&1)a.push(l+1);return a}
  function txt(a){return a.length>1?"lamp "+a.slice(0,-1).join(", ")+" en "+a[a.length-1]:"lamp "+a[0]}
  function mine(p){var h="";sw.forEach(function(v,k){if(k%n===p)h+='<div class="pzDoc"><span class="pzTag">Schakelschema '+NM.charAt(k)+'</span><p>Schakelaar <b>'+NM.charAt(k)+'</b> zet <b>'+txt(lamps(v))+'</b> om.</p></div>'});return h||'<div class="pzPiece word"><span>Geen schema voor jou</span><b>Jij bedient de kast.</b></div>'}
  function reset(){st=init;used=0;flip=0}
  function draw(msg){
    el.innerHTML=head('<b>Alle alarmlampen moeten uit.</b> Elke schakelaar zet een paar lampen om: aan wordt uit, uit wordt aan. Reken het samen uit en schakel dan. Na '+LIM+' keer schakelen springt de hoofdzekering en begint alles opnieuw.')+
      '<div class="pzLamps" id="pzLm" data-sol="'+sol.join("")+'">'+range(NL).map(function(l){return'<i'+(st>>l&1?' class="on"':"")+'><b>'+(l+1)+"</b></i>"}).join("")+'</div>'+
      '<p class="pzLbl">Schakelaars</p><div class="pzSw" id="pzSw">'+range(K).map(function(k){return'<button type="button" data-k="'+k+'"'+(flip>>k&1?' class="on"':"")+' aria-label="Schakelaar '+NM.charAt(k)+'"><b>'+NM.charAt(k)+"</b></button>"}).join("")+'</div><p class="pzSt" id="pzSt">'+(msg||"Nog "+(LIM-used)+" keer schakelen.")+'</p><button type="button" class="btn ghost" id="pzAgain">Schema kwijt? Laat ze nog een keer zien</button>';
    el.querySelector("#pzAgain").onclick=function(){if(!lock){reset();start()}};
    el.querySelector("#pzSw").onclick=function(e){var b=e.target.closest("button");if(!b||lock)return;var k=+b.dataset.k;st^=sw[k];flip^=1<<k;used++;FX.beep(300+60*k,.06);
      if(!st){lock=true;draw("Alle lampen uit.");good();c.later(function(){c.done(true)},600);return}
      if(used>=LIM){lock=true;draw();FX.beep(110,.5);bad(el.querySelector("#pzLm"));penalty(c,el.querySelector("#pzSt"),8,"De hoofdzekering springt.",function(){lock=false;reset();draw()})}
      else draw()}}
  function start(){passRound(c,'<b>De zekeringkast.</b> Het alarm hangt aan vijf lampen. Lynx heeft de schakelschema’s gevonden, maar in losse stukken: ieder crewlid krijgt het schema van één schakelaar. Onthoud precies welke lampen jouw schakelaar omzet.',mine,function(){draw()})}
  reset();start()};

/* luchtkoker: een doolhof dat je niet ziet. De bouwtekening is in repen verdeeld over de crew; raak je een wand, dan begin je opnieuw. */
P.lucht=function(c){var r=c.r,el=c.el,n=c.n,S=5,op=[],seen={},i,DX=[0,1,0,-1],DY=[-1,0,1,0],bump={},pos=[0,4],lock=false,PCS=Math.min(n,S),U=44,M=22,AB="ABCDE";
  for(i=0;i<S*S;i++)op.push(0);
  function link(x,y,d){var nx=x+DX[d],ny=y+DY[d];op[y*S+x]|=1<<d;op[ny*S+nx]|=1<<((d+2)%4)}
  (function dig(x,y){seen[x+","+y]=1;shuf([0,1,2,3],r).forEach(function(d){var nx=x+DX[d],ny=y+DY[d];if(nx<0||ny<0||nx>=S||ny>=S||seen[nx+","+ny])return;link(x,y,d);dig(nx,ny)})})(0,S-1);
  /* een paar extra doorgangen, zodat er meer dan één route is */
  for(i=0;i<3;i++)link(Math.floor(r()*(S-1)),Math.floor(r()*S),1);
  var sol=(function(){var q=[[0,S-1,""]],sn={},a,d,nx,ny;sn["0,"+(S-1)]=1;while(q.length){a=q.shift();if(a[0]===S-1&&a[1]===0)return a[2];for(d=0;d<4;d++)if(op[a[1]*S+a[0]]>>d&1){nx=a[0]+DX[d];ny=a[1]+DY[d];if(!sn[nx+","+ny]){sn[nx+","+ny]=1;q.push([nx,ny,a[2]+d])}}}return""})();
  function svg(band){var W=S*U+M+8,h="",x,y,d,nav=!band;
    function wall(x,y,d,cls){var x0=M+x*U,y0=M+y*U,a=[[x0,y0,x0+U,y0],[x0+U,y0,x0+U,y0+U],[x0,y0+U,x0+U,y0+U],[x0,y0,x0,y0+U]][d];return'<path class="'+cls+'" d="M'+a[0]+" "+a[1]+"L"+a[2]+" "+a[3]+'"/>'}
    for(y=0;y<S;y++)for(x=0;x<S;x++)h+='<rect class="c'+(nav||(y>=band[0]&&y<=band[1])?"":" off")+'" x="'+(M+x*U+1.5)+'" y="'+(M+y*U+1.5)+'" width="'+(U-3)+'" height="'+(U-3)+'"/>';
    for(x=0;x<S;x++)h+='<text class="ax" x="'+(M+x*U+U/2)+'" y="15">'+AB.charAt(x)+'</text><text class="ax" x="9" y="'+(M+x*U+U/2+5)+'">'+(x+1)+"</text>";
    h+='<text class="io" x="'+(M+U/2)+'" y="'+(M+(S-1)*U+U/2+5)+'">IN</text><text class="io" x="'+(M+(S-1)*U+U/2)+'" y="'+(M+U/2+5)+'">UIT</text>';
    for(y=0;y<S;y++)for(x=0;x<S;x++)for(d=0;d<4;d++)if(!(op[y*S+x]>>d&1)&&(nav?bump[x+","+y+","+d]:(y>=band[0]&&y<=band[1])))h+=wall(x,y,d,nav?"w hit":"w");
    if(nav)h+='<circle class="me" cx="'+(M+pos[0]*U+U/2)+'" cy="'+(M+pos[1]*U+U/2)+'" r="11"/>';
    return'<svg class="pzMaze'+(nav?" nav":"")+'" viewBox="0 0 '+W+" "+W+'" aria-hidden="true">'+h+"</svg>"}
  function mine(p){if(p>=PCS)return'<div class="pzPiece word"><span>Geen reep voor jou</span><b>Jij stuurt.</b></div>';var a=Math.floor(p*S/PCS),b=Math.floor((p+1)*S/PCS)-1;
    return'<p class="pzMzT">Jouw reep: rij '+(a+1)+(b>a?" tot en met "+(b+1):"")+'. Dikke lijnen zijn wanden.</p>'+svg([a,b])}
  function nav(msg){
    el.innerHTML=head('<b>Stuur de crew door de koker,</b> van IN naar UIT. De wanden zie je hier niet: die staan op jullie repen. Raak je een wand, dan gaat het alarm en begin je opnieuw bij IN. Die wand blijft daarna in beeld.')+
      '<div id="pzMz" data-sol="'+sol+'" data-pos="'+pos.join(",")+'">'+svg(null)+'</div><div class="pzPad4" id="pzPad"><button type="button" data-d="0" class="u" aria-label="Omhoog">▴</button><button type="button" data-d="3" class="l" aria-label="Links">◂</button><button type="button" data-d="2" class="d" aria-label="Omlaag">▾</button><button type="button" data-d="1" class="r" aria-label="Rechts">▸</button></div>'+
      '<p class="pzSt" id="pzSt">'+(msg||"")+'</p><button type="button" class="btn ghost" id="pzAgain">Tekening kwijt? Laat de repen nog een keer zien</button>';
    el.querySelector("#pzAgain").onclick=function(){if(!lock)start()};
    el.querySelector("#pzPad").onclick=function(e){var b=e.target.closest("button");if(!b||lock)return;var d=+b.dataset.d;
      if(op[pos[1]*S+pos[0]]>>d&1){pos=[pos[0]+DX[d],pos[1]+DY[d]];FX.beep(520,.04);
        if(pos[0]===S-1&&pos[1]===0){lock=true;nav("Jullie zijn eruit.");good();c.later(function(){c.done(true)},600);return}nav();return}
      bump[pos[0]+","+pos[1]+","+d]=1;pos=[0,S-1];lock=true;nav();FX.beep(110,.4);bad(el.querySelector("#pzMz"));penalty(c,el.querySelector("#pzSt"),3,"Alarm: wand geraakt. Terug naar IN.",function(){lock=false})}}
  function start(){pos=[0,S-1];passRound(c,'<b>De luchtkoker.</b> De enige weg naar de kluis loopt door de luchtkoker: een doolhof van vijf bij vijf vakken. Lynx heeft de bouwtekening in repen gescheurd. Ieder crewlid krijgt één reep. Onthoud waar de wanden zitten, of teken ze over.',mine,function(){nav()})}
  start()};

/* toonslot: de kluis speelt een reeks tonen; ieder crewlid heeft één toets en speelt alleen die */
P.toon=function(c){var r=c.r,el=c.el,n=clamp(c.n,2,5),LEN=[3,4,5],round=0,seq=[],at=0,busy=true,FR=[330,392,494,587,698];
  function st(t){var s=el.querySelector("#pzSt");if(s)s.textContent=t}
  function lit(i,ms){var b=el.querySelector('#pzTn [data-i="'+i+'"]');if(!b)return;b.classList.add("on");FX.beep(FR[i],.22);c.later(function(){b.classList.remove("on")},ms)}
  function demo(){busy=true;at=0;var g=el.querySelector("#pzTn");if(g)delete g.dataset.ready;st("Kijk en luister…");
    seq.forEach(function(k,j){c.later(function(){lit(k,380)},700+j*620)});
    c.later(function(){busy=false;var g=el.querySelector("#pzTn");if(g)g.dataset.ready="1";st("Nu jullie. Ieder alleen zijn eigen toets.")},700+seq.length*620)}
  function build(){var j;seq=[];for(j=0;j<LEN[round];j++)seq.push(Math.floor(r()*n));if(seq.every(function(x){return x===seq[0]}))seq[1]=(seq[0]+1)%n;
    el.innerHTML=head('<b>Het toonslot.</b> De kluis speelt een reeks tonen. Ieder crewlid heeft een eigen toets en raakt alleen die aan. Speel samen de reeks na, in dezelfde volgorde.'+(c.n>5?" Speler 6 zegt de volgorde hardop.":"")+' Reeks '+(round+1)+' van 3.')+
      '<div class="pzGrid g'+n+'" id="pzTn" data-seq="'+seq.join("")+'">'+range(n).map(function(i){return'<button type="button" class="pzKey" data-i="'+i+'" style="--c:'+COL[i]+'"><span>toets</span><b>'+(i+1)+'</b></button>'}).join("")+'</div><p class="pzSt" id="pzSt"></p><button type="button" class="btn ghost" id="pzAgain">Speel de reeks nog een keer</button>';
    el.querySelector("#pzAgain").onclick=function(){if(!busy)demo()};
    el.querySelector("#pzTn").addEventListener("pointerdown",function(e){var b=e.target.closest("button");if(!b||busy)return;e.preventDefault();var i=+b.dataset.i;
      if(i!==seq[at]){busy=true;bad(el.querySelector("#pzTn"));st("Fout. De kluis speelt de reeks opnieuw.");c.later(demo,1100);return}
      lit(i,200);at++;
      if(at>=seq.length){busy=true;good();round++;if(round>=3){c.later(function(){c.done(true)},500);return}st("Goed. Nu een langere reeks.");c.later(build,1100)}});
    demo()}
  build()};

/* bewakingscamera: sluipen zolang de camera wegkijkt; wie de telefoon vasthoudt is scheidsrechter */
P.bewaker=function(c){var r=c.r,el=c.el,n=c.n,k=who(r,n),inn={},on=false,TX={go:["LOOP","de camera kijkt weg"],warn:["LET OP","de camera draait"],stop:["STIL","de camera kijkt"]};
  el.innerHTML=head('<b>De bewakingscamera.</b> De begeleider gaat met de telefoon twintig grote stappen verderop staan, met het scherm naar de crew. Geen begeleider? Dan doet <b>speler '+k+'</b> dat. Zoek een rustig stuk, weg van de straat en het water. De crew sluipt naar de telefoon.')+
    '<ul class="pzRules"><li><b>Groen:</b> de camera kijkt weg. Lopen.</li><li><b>Roze:</b> de camera kijkt. Sta stil als een standbeeld.</li><li>Wie toch beweegt, gaat terug naar de start. Wie de telefoon vasthoudt, is scheidsrechter.</li><li>Ben je er? Tik je eigen nummer aan. Iedereen binnen: kluis open.</li></ul><button type="button" class="btn" id="pzGo">De camera hangt: start</button>';
  function flip(s){if(!on)return;var e=el.querySelector("#pzEye");if(!e)return;e.className="pzEye "+s;e.dataset.s=s;e.firstChild.textContent=TX[s][0];e.lastChild.textContent=TX[s][1];
    if(s==="go"){FX.beep(660,.12);c.later(function(){flip("warn")},2200+r()*3200)}
    else if(s==="warn"){FX.beep(440,.08);c.later(function(){flip("stop")},650)}
    else{FX.beep(180,.35);FX.buzz(200);c.later(function(){flip("go")},1800+r()*2800)}}
  el.querySelector("#pzGo").onclick=function(){on=true;
    el.innerHTML='<div class="pzEye go" id="pzEye" data-s="go"><b>LOOP</b><span>de camera kijkt weg</span></div><p class="pzLbl">Binnen? Tik je eigen nummer aan</p><div class="pzKeys n8" id="pzIn">'+range(n).map(function(i){return'<button type="button" data-i="'+i+'">'+(i+1)+"</button>"}).join("")+'</div><p class="note">Houdt een speler de telefoon vast? Die tikt meteen zijn eigen nummer aan.</p>';
    el.querySelector("#pzIn").onclick=function(e){var b=e.target.closest("button");if(!b||!on)return;inn[b.dataset.i]=!inn[b.dataset.i];b.classList.toggle("ok",!!inn[b.dataset.i]);FX.beep(520,.05);
      if(range(n).every(function(i){return inn[i]})){on=false;good();c.later(function(){c.done(true)},500)}};
    flip("go")}};

/* drukplaat: de telefoon ligt plat op een open hand en mag niet kantelen (bewegingssensor). Zonder sensor keurt de begeleider. */
P.plaat=function(c){var r=c.r,el=c.el,n=c.n,LEGS=Math.max(3,n),NEED=8000,LIM=.3,leg=0,held=0,last=0,raf=0,on=false,got=0,tx=0,ty=0,gr=0,ord=shuf(range(n),r),fb=false;
  function car(i){return ord[i%n]+1}
  function mot(e){var a=e.accelerationIncludingGravity;if(!a||a.x==null||a.z==null)return;var g=Math.sqrt(a.x*a.x+a.y*a.y+a.z*a.z);if(g<1)return;got++;tx=a.x/g;ty=a.y/g}
  function off(){on=false;cancelAnimationFrame(raf);window.removeEventListener("devicemotion",mot)}
  function fallback(){if(fb)return;fb=true;off();
    el.innerHTML=head('<b>De sensor van deze telefoon doet niet mee.</b> Dan zonder sensor: leg de telefoon plat op je open hand, scherm omhoog. Ieder crewlid loopt er tien grote stappen mee zonder hem vast te pakken en geeft hem dan door. Pak je hem vast, of valt hij bijna? Dan begint die drager opnieuw.')+'<p class="note">De begeleider is scheidsrechter.</p><div id="pzH"></div>';
    holdBtn(c,el.querySelector("#pzH"),"Iedereen heeft gedragen. Houd vast",1200,function(){c.done(true)})}
  function label(){var w=el.querySelector("#pzWho");if(w)w.innerHTML="<b>Speler "+car(leg)+" draagt.</b> Plat op je open hand, niet vastpakken. Drager "+(leg+1)+" van "+LEGS+"."}
  function loop(now){if(!on)return;var dt=Math.min(100,now-(last||now));last=now;var m=Math.sqrt(tx*tx+ty*ty),d=el.querySelector("#pzDot"),p=el.querySelector("#pzP"),s=el.querySelector("#pzSt"),lv=el.querySelector("#pzLv");
    if(d){var q=Math.min(1,m/.6)/(m||1);d.style.transform="translate("+(tx*q*92).toFixed(1)+"px,"+(-ty*q*92).toFixed(1)+"px)"}
    if(gr>0){gr-=dt;if(lv)lv.classList.toggle("wait",gr>0)}
    else if(m<LIM){held+=dt;if(s&&held>600)s.textContent="";
      if(held>=NEED){leg++;held=0;good();if(leg>=LEGS){off();c.done(true);return}label();gr=4000;if(s)s.textContent="Balk vol. Geef door aan speler "+car(leg)+"."}}
    else{held=0;gr=1800;FX.beep(140,.3);FX.buzz([120,60,120]);if(lv){lv.classList.remove("al");void lv.offsetWidth;lv.classList.add("al")}if(s)s.textContent="Alarm: de plaat kantelde. Speler "+car(leg)+" begint opnieuw."}
    if(p)p.style.width=Math.min(100,held/NEED*100)+"%";if(lv){lv.dataset.leg=leg;lv.dataset.held=Math.round(held)}
    raf=requestAnimationFrame(loop)}
  function go(){on=true;window.addEventListener("devicemotion",mot);
    el.innerHTML='<p class="pzI" id="pzWho"></p><div class="pzLevel wait" id="pzLv"><i class="ring"></i><i class="dot" id="pzDot"></i></div><div class="pzBar"><i id="pzP"></i></div><p class="pzSt" id="pzSt">Leg hem plat. De plaat staat zo scherp.</p>';
    label();gr=2500;c.later(function(){if(!got)fallback()},2600);raf=requestAnimationFrame(loop)}
  el.innerHTML=head('<b>De drukplaat.</b> De florijn ligt op een drukplaat. De telefoon is nu die plaat: leg hem plat op je open hand, scherm omhoog, en loop ermee. Niet vastpakken. Zoek een rustig stuk, weg van de straat en het water.')+
    '<ul class="pzRules"><li>Blijft het bolletje in de ring, dan loopt de balk vol.</li><li>Kantelt de plaat, dan gaat het alarm en begint die drager opnieuw.</li><li>Balk vol? Geef de telefoon door. '+(n>=3?"Ieder crewlid draagt hem één keer.":"Jullie dragen om de beurt, drie keer in totaal.")+'</li></ul><button type="button" class="btn" id="pzGo">Start: speler '+car(0)+' draagt</button>';
  el.querySelector("#pzGo").onclick=function(){var D=window.DeviceMotionEvent;
    if(D&&typeof D.requestPermission==="function"){try{D.requestPermission().then(function(s){if(s==="granted")go();else fallback()},fallback)}catch(e){fallback()}}else go()};
  c.onStop(off)};

/* ================= RECHERCHE: zes sporen erbij ================= */

/* compositietekening: iedere getuige zag één ding; samen bouw je het gezicht van de verdachte */
var CF=[["c","Hoofddeksel",["niets op het hoofd","pet","muts"],["De verdachte had niets op het hoofd.","De verdachte droeg een pet.","De verdachte droeg een muts."]],
  ["g","Bril",["geen bril","bril"],["De verdachte droeg geen bril.","De verdachte droeg een bril."]],
  ["b","Snor of baard",["glad gezicht","snor","baard"],["De verdachte had geen snor en geen baard.","De verdachte had een snor.","De verdachte had een baard."]],
  ["j","Jas",["blauwe jas","rode jas","groene jas","gele jas","paarse jas"],["De jas van de verdachte was blauw.","De jas van de verdachte was rood.","De jas van de verdachte was groen.","De jas van de verdachte was geel.","De jas van de verdachte was paars."]],
  ["h","Haar",["kort haar","lang haar"],["De verdachte had kort haar.","De verdachte had lang haar."]],
  ["w","Sjaal",["geen sjaal","witte sjaal"],["De verdachte droeg geen sjaal.","De verdachte droeg een witte sjaal."]]];
P.compo=function(c){var r=c.r,el=c.el,n=c.n,K=clamp(n,4,6),fs=shuf(range(CF.length),r).slice(0,K).sort(function(a,b){return a-b}),T={},cur={},base={s:Math.floor(r()*4),hc:Math.floor(r()*4)},lock=false;
  CF.forEach(function(f){T[f[0]]=Math.floor(r()*f[2].length)});
  function reset(){var same=0;fs.forEach(function(k){var f=CF[k];cur[f[0]]=Math.floor(r()*f[2].length);if(cur[f[0]]===T[f[0]])same++});
    if(same>K-2)[0,1].forEach(function(j){var f=CF[fs[j]];cur[f[0]]=(T[f[0]]+1)%f[2].length})}
  function pic(){var f={s:base.s,hc:base.hc};CF.forEach(function(q,k){f[q[0]]=fs.indexOf(k)>=0?cur[q[0]]:T[q[0]]});f.h=f.h+1;return face(f,150)}
  function mine(p){var h="";fs.forEach(function(k,j){if(j%n===p)h+='<div class="pzDoc"><span class="pzTag">Getuige '+(j+1)+'</span><p>'+CF[k][3][T[CF[k][0]]]+'</p></div>'});return h||'<div class="pzPiece word"><span>Geen getuige voor jou</span><b>Jij tekent.</b></div>'}
  function draw(msg){
    el.innerHTML=head('<b>Bouw het gezicht van de verdachte.</b> Iedere getuige zag één ding. Zet alles goed en verspreid dan het signalement. Klopt er één ding niet, dan herkent niemand het gezicht.')+
      '<div class="pzCo" id="pzCo"><div class="pzCoF" id="pzCoF">'+pic()+'</div><div class="pzCoR" id="pzCoR">'+fs.map(function(k){var f=CF[k];return'<div data-k="'+k+'" data-want="'+T[f[0]]+'" data-v="'+cur[f[0]]+'"><span>'+f[1]+'</span><button type="button" data-d="-1" aria-label="Vorige">◂</button><b>'+f[2][cur[f[0]]]+'</b><button type="button" data-d="1" aria-label="Volgende">▸</button></div>'}).join("")+'</div></div>'+
      '<button type="button" class="btn" id="pzOk">Verspreid dit signalement</button><p class="pzSt" id="pzSt">'+(msg||"")+'</p><button type="button" class="btn ghost" id="pzAgain">Getuige vergeten? Hoor ze nog een keer</button>';
    el.querySelector("#pzCoR").onclick=function(e){var b=e.target.closest("button");if(!b||lock)return;var row=b.parentNode,f=CF[+row.dataset.k],L=f[2].length;cur[f[0]]=(cur[f[0]]+(+b.dataset.d)+L)%L;row.dataset.v=cur[f[0]];row.querySelector("b").textContent=f[2][cur[f[0]]];el.querySelector("#pzCoF").innerHTML=pic();FX.beep(440,.03)};
    el.querySelector("#pzAgain").onclick=function(){if(!lock)start()};
    el.querySelector("#pzOk").onclick=function(){if(lock)return;lock=true;
      if(fs.every(function(k){return cur[CF[k][0]]===T[CF[k][0]]})){good();c.later(function(){c.done(true)},500);return}
      bad(el.querySelector("#pzCoF"));penalty(c,el.querySelector("#pzSt"),8,"Geen enkele getuige herkent dit gezicht.",function(){lock=false})}}
  function start(){passRound(c,'<b>De compositietekening.</b> Niemand zag de verdachte helemaal. Iedere getuige onthield één ding. Ieder teamlid hoort een eigen getuige. Onthoud het precies.',mine,function(){draw()})}
  reset();start()};

/* reconstructie: vijf gebeurtenissen in de goede volgorde; elke getuige weet een stukje */
var EVT=["Het alarm ging af","De stroom viel uit","Een bestelbus reed weg","De achterdeur ging open","De camera’s gingen op zwart","Er klonk een harde knal","De bewaker belde 112","Een hond begon te blaffen"];
P.tijdlijn=function(c){var r=c.r,el=c.el,n=c.n,N=5,ev=shuf(range(EVT.length),r).slice(0,N),ord=shuf(range(N),r),perms=[],pool=[],i,j,sel=[],lock=false,show=shuf(range(N),r);
  function q(x){return"“"+EVT[ev[x]]+"”"}
  (function pm(a,rest){if(!rest.length){perms.push(a);return}rest.forEach(function(x,k){pm(a.concat(x),rest.slice(0,k).concat(rest.slice(k+1)))})})([],range(N));
  pool.push([q(ord[0])+" was het allereerste.",function(p){return p[0]===ord[0]}]);
  pool.push([q(ord[N-1])+" was het allerlaatste.",function(p){return p[N-1]===ord[N-1]}]);
  pool.push([q(ord[2])+" was precies de middelste.",function(p){return p[2]===ord[2]}]);
  for(i=0;i<N-1;i++)(function(a,b){pool.push(["Eerst "+q(a)+", en meteen daarna "+q(b)+".",function(p){return p.indexOf(b)-p.indexOf(a)===1}])})(ord[i],ord[i+1]);
  for(i=0;i<N;i++)for(j=i+2;j<N;j++)(function(a,b){pool.push([q(a)+" gebeurde eerder dan "+q(b)+". Hoeveel eerder weet ik niet.",function(p){return p.indexOf(a)<p.indexOf(b)}])})(ord[i],ord[j]);
  /* Zoek een setje verklaringen waarmee precies één volgorde overblijft en waarvan je er geen kunt missen. */
  function count(set){return perms.filter(function(p){return set.every(function(s){return s[1](p)})}).length}
  function tight(set){return count(set)===1&&set.every(function(s,k){return count(set.slice(0,k).concat(set.slice(k+1)))>1})}
  var masks=shuf(range(1<<pool.length),r),K,found=null,set;
  for(K=clamp(n,4,5);K>=3&&!found;K--)for(i=0;i<masks.length&&!found;i++){set=pool.filter(function(s,k){return masks[i]>>k&1});if(set.length===K&&tight(set))found=set}
  if(!found)found=pool.slice(3,7);   /* de vier "meteen daarna"-verklaringen leggen de volgorde altijd vast */
  /* bij een groot team krijgt ook de vijfde en zesde speler een getuige: een verklaring die klopt, maar niets nieuws vertelt */
  shuf(pool.filter(function(s){return found.indexOf(s)<0}),r).slice(0,Math.max(0,Math.min(n,6)-found.length)).forEach(function(s){found.push(s)});
  var cl=shuf(found,r).map(function(s){return s[0]});
  function mine(p){var h="";cl.forEach(function(t,k){if(k%n===p)h+='<div class="pzDoc"><span class="pzTag">Getuige '+(k+1)+'</span><p>'+t+'</p></div>'});return h||'<div class="pzPiece word"><span>Geen getuige voor jou</span><b>Jij tikt de volgorde aan.</b></div>'}
  function draw(msg){
    el.innerHTML=head('<b>Wat gebeurde er eerst?</b> Leg de verklaringen naast elkaar en tik de vijf gebeurtenissen aan in de volgorde waarin ze gebeurden.')+
      '<div class="pzChoose lines tl" id="pzTl" data-order="'+ord.map(function(x){return show.indexOf(x)}).join("")+'">'+show.map(function(x,k){var at=sel.indexOf(x);return'<button type="button" data-i="'+k+'"'+(at>=0?' class="pick"':"")+'><i>'+(at>=0?at+1:"")+'</i><span>'+EVT[ev[x]]+'</span></button>'}).join("")+'</div>'+
      '<p class="pzSt" id="pzSt">'+(msg||"")+'</p><div class="pzRow"><button type="button" class="btn ghost" id="pzWis">Wis</button><button type="button" class="btn ghost" id="pzAgain">Getuigen opnieuw</button></div>';
    el.querySelector("#pzWis").onclick=function(){if(lock)return;sel=[];draw()};el.querySelector("#pzAgain").onclick=function(){if(!lock){sel=[];start()}};
    el.querySelector("#pzTl").onclick=function(e){var b=e.target.closest("button");if(!b||lock)return;var x=show[+b.dataset.i];if(sel.indexOf(x)>=0)return;sel.push(x);FX.beep(440,.03);
      if(sel.length<N){draw();return}
      lock=true;draw();
      if(sel.every(function(v,t){return v===ord[t]})){good();c.later(function(){c.done(true)},500);return}
      bad(el.querySelector("#pzTl"));penalty(c,el.querySelector("#pzSt"),8,"Zo is het niet gegaan.",function(){lock=false;sel=[];draw()})}}
  function start(){passRound(c,'<b>De reconstructie.</b> Wat gebeurde er in de nacht van de roof, en in welke volgorde? Ieder teamlid hoort een eigen getuige. Onthoud het woord voor woord, of schrijf het op.',mine,function(){draw()})}
  start()};

/* volg het geld: elk afschrift is één overboeking; samen vind je waar de buit nu staat */
P.geld=function(c){var r=c.r,el=c.el,n=c.n,K=clamp(n,4,6),nums=shuf(range(90),r).map(function(x){return x+10}),ch=nums.slice(0,K+1),dec=nums.slice(K+1,K+4),recs=[],i;
  for(i=0;i<K;i++)recs.push([ch[i],ch[i+1]]);recs.push([dec[0],dec[1]]);recs.push([dec[1],dec[2]]);recs=shuf(recs,r);
  var opts=shuf([ch[K],ch[K-1],ch[1],dec[2],dec[1],nums[K+4]],r),right=opts.indexOf(ch[K]);
  function mine(p){var h="";recs.forEach(function(q,k){if(k%n===p)h+='<div class="pzDoc"><span class="pzTag">Afschrift '+(k+1)+'</span><p>Rekening <b>'+q[0]+'</b> maakte alles over naar rekening <b>'+q[1]+'</b>.</p></div>'});return h}
  function ask(){choose(c,'<b>Op welke rekening staat de buit nu?</b> Het geld kwam binnen op rekening <b>'+ch[0]+'</b>. Volg het van afschrift naar afschrift. Let op: twee afschriften horen bij een andere zaak.',opts.map(function(x){return"Rekening <b>"+x+"</b>"}),right,function(){c.done(true)},{cls:"acc",wait:8});
    el.querySelector(".pzChoose").dataset.r=right;
    el.insertAdjacentHTML("beforeend",'<button type="button" class="btn ghost" id="pzAgain">Afschrift kwijt? Laat ze nog een keer zien</button>');el.querySelector("#pzAgain").onclick=start}
  function start(){passRound(c,'<b>Volg het geld.</b> De crew heeft de buit doorgesluisd: het geld is van rekening naar rekening geschoven. De bank heeft de afschriften gestuurd en ieder teamlid krijgt er een paar. Het begon op rekening <b>'+ch[0]+'</b>.',mine,ask)}
  start()};

/* vluchtroute: getuigen zagen elk een stukje van de rit; volg de auto van kruispunt naar kruispunt */
P.route=function(c){var r=c.r,el=c.el,n=c.n,S=5,K=clamp(n,3,5),DX=[0,1,0,-1],DY=[-1,0,1,0],NMS=["","één kruispunt","twee kruispunten"],sx,sy,sh,x,y,h,st,i,ok,g=0,lock=false;
  function inb(a,b){return a>=0&&b>=0&&a<S&&b<S}
  do{ok=true;sx=x=1+Math.floor(r()*3);sy=y=1+Math.floor(r()*3);sh=h=Math.floor(r()*4);st=[];
    for(i=0;i<K&&ok;i++){var mx=0;while(inb(x+DX[h]*(mx+1),y+DY[h]*(mx+1)))mx++;if(!mx){ok=false;break}
      var N=1+Math.floor(r()*Math.min(2,mx));x+=DX[h]*N;y+=DY[h]*N;
      if(i<K-1){var ts=[-1,1].filter(function(t){var nh=(h+t+4)%4;return inb(x+DX[nh],y+DY[nh])});if(!ts.length){ok=false;break}var t=pick(ts,r);st.push([N,t]);h=(h+t+4)%4}else st.push([N,0])}
  }while((!ok||(x===sx&&y===sy))&&g++<300);
  function mine(p){var hh="";st.forEach(function(s,k){if(k%n===p)hh+='<div class="pzDoc"><span class="pzTag">Getuige '+(k+1)+' van '+K+'</span><p>'+(s[1]?"Ze reden <b>"+NMS[s[0]]+"</b> verder en sloegen daar <b>"+(s[1]<0?"linksaf":"rechtsaf")+"</b>.":"Ze reden nog <b>"+NMS[s[0]]+"</b> verder en stopten. Daar staat de auto.")+'</p></div>'});return hh||'<div class="pzPiece word"><span>Geen getuige voor jou</span><b>Jij wijst de plek aan.</b></div>'}
  function map(msg){var hh="",a,b;for(b=0;b<S;b++)for(a=0;a<S;a++)hh+='<button type="button" data-x="'+a+'" data-y="'+b+'"'+(a===sx&&b===sy?' class="st" style="--rot:'+(sh*90)+'deg"><s></s><i>▴</i>':"><s></s>")+"</button>";
    el.innerHTML=head('<b>Waar staat de vluchtauto?</b> De auto vertrok bij de gouden pijl, in de richting van de pijl. Volg de getuigen op volgorde, van kruispunt naar kruispunt. Links en rechts is gezien vanuit de bestuurder. Tik het kruispunt aan waar de auto nu staat.')+
      '<div class="pzStreet" id="pzRt" data-t="'+x+","+y+'">'+hh+'</div><p class="pzSt" id="pzSt">'+(msg||"")+'</p><button type="button" class="btn ghost" id="pzAgain">Getuige vergeten? Hoor ze nog een keer</button>';
    el.querySelector("#pzAgain").onclick=function(){if(!lock)start()};
    el.querySelector("#pzRt").onclick=function(e){var bt=e.target.closest("button");if(!bt||lock)return;lock=true;
      if(+bt.dataset.x===x&&+bt.dataset.y===y){bt.classList.add("hit");good();c.later(function(){c.done(true)},500);return}
      bad(bt);penalty(c,el.querySelector("#pzSt"),6,"Daar staat geen auto.",function(){lock=false})}}
  function start(){passRound(c,'<b>De vluchtroute.</b> De crew is weggereden in een bestelbus. '+K+' getuigen zagen elk een stukje van de rit. Ieder teamlid hoort een eigen getuige. Onthoud het nummer van je getuige en wat die zag.',mine,function(){map()})}
  start()};

/* observatietest: vijftien tellen kijken naar de plaats delict, daarna drie vragen. Eén fout = een nieuwe plaats delict. */
var OST='stroke="#141b4f" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"',
  OBJ=[["tas","de tas",'<path d="M22 15q0-9 8-9q8 0 8 9" fill="none" '+OST+'/><rect x="13" y="15" width="34" height="38" rx="9" '+OST+'/><rect x="20" y="33" width="20" height="12" rx="3" fill="rgba(20,34,79,.2)" '+OST+'/>'],
    ["pet","de pet",'<path d="M8 40q0-24 21-24q21 0 21 24z" '+OST+'/><path d="M28 40h25q5 1 1 8h-26z" '+OST+'/>'],
    ["fles","de fles",'<path d="M25 5h10v11q8 5 8 14v20q0 5-5 5h-16q-5 0-5-5v-20q0-9 8-14z" '+OST+'/><path d="M17 34h26" fill="none" '+OST+'/>'],
    ["sleutel","de sleutel",'<path d="M27 26h27v8h-5v7h-6v-7h-4v5h-5v-5h-7z" '+OST+'/><circle cx="18" cy="30" r="12" '+OST+'/><circle cx="18" cy="30" r="4.5" fill="#f4f6fb" '+OST+'/>'],
    ["zaklamp","de zaklamp",'<path d="M6 23h26l12-9v32l-12-9h-26z" '+OST+'/><path d="M49 21l6-4M50 30h8M49 39l6 4" fill="none" '+OST+'/>'],
    ["koevoet","de koevoet",'<path d="M9 50l32-36q7-7 12 1l-5 4q-2-3-4-1l-31 36z" '+OST+'/>'],
    ["telefoon","de telefoon",'<rect x="17" y="5" width="26" height="50" rx="5" '+OST+'/><rect x="21" y="12" width="18" height="30" fill="rgba(20,34,79,.25)" '+OST+'/><circle cx="30" cy="48.5" r="2" fill="#141b4f"/>'],
    ["handschoen","de handschoen",'<path d="M21 54v-20q-10-3-9-12q6-3 10 4v-9q0-11 11-11q12 0 12 12v36z" '+OST+'/><path d="M21 46h24" fill="none" '+OST+'/>']],
  OC=[["rood","#e5484d"],["blauw","#3b82f6"],["geel","#facc15"],["groen","#22c55e"],["wit","#f4f6fb"]],OP=["linksboven","middenboven","rechtsboven","linksonder","middenonder","rechtsonder"];
function capit(s){return s.charAt(0).toUpperCase()+s.slice(1)}
P.observ=function(c){var r=c.r,el=c.el,S,Q,qi;
  function scene(){var ty=shuf(range(OBJ.length),r),cols=[],cnt=[0,0,0,0,0],i,k;for(i=0;i<6;i++){do{k=Math.floor(r()*OC.length)}while(cnt[k]>=3);cnt[k]++;cols.push(k)}return{o:ty.slice(0,6),a:ty.slice(6),c:cols,n:cnt}}
  function quest(){var out=[],i=Math.floor(r()*6),j,o,ab;
    o=shuf(shuf(range(OC.length),r).filter(function(k){return k!==S.c[i]}).slice(0,3).concat(S.c[i]),r);out.push(["Welke kleur had <b>"+OBJ[S.o[i]][1]+"</b>?",o.map(function(k){return capit(OC[k][0])}),o.indexOf(S.c[i])]);
    ab=pick(S.a,r);o=shuf(shuf(S.o,r).slice(0,3).concat(ab),r);out.push(["Wat lag er <b>niet</b>?",o.map(function(k){return capit(OBJ[k][1])}),o.indexOf(ab)]);
    j=Math.floor(r()*OC.length);out.push(["Hoeveel voorwerpen waren <b>"+OC[j][0]+"</b>?",["0","1","2","3"],S.n[j]]);
    j=Math.floor(r()*6);o=shuf(shuf(S.o.filter(function(k,q){return q!==j}),r).slice(0,3).concat(S.o[j]),r);out.push(["Wat lag er <b>"+OP[j]+"</b>?",o.map(function(k){return capit(OBJ[k][1])}),o.indexOf(S.o[j])]);
    return shuf(out,r).slice(0,3)}
  function pic(){return'<div class="pzScene" id="pzSc" data-o="'+S.o.join(",")+'" data-c="'+S.c.join(",")+'">'+S.o.map(function(k,i){return'<div><svg viewBox="0 0 60 60" fill="'+OC[S.c[i]][1]+'" aria-hidden="true">'+OBJ[k][2]+'</svg><span>'+OBJ[k][0]+'</span></div>'}).join("")+'</div>'}
  function intro(first){S=scene();Q=quest();qi=0;
    el.innerHTML=head((first?'<b>De observatietest.</b> Een rechercheur ziet alles. ':'<b>Nieuwe plaats delict.</b> ')+'Jullie krijgen vijftien tellen om de plaats delict te bekijken. Daarna komen er drie vragen. Verdeel de taken: wie let op de kleuren, wie op de plekken, wie telt? Eén fout en er komt een nieuwe plaats delict.')+'<button type="button" class="btn" id="pzGo">Toon de plaats delict</button>';
    el.querySelector("#pzGo").onclick=look}
  function look(){var t=15;el.innerHTML='<p class="pzLbl">Plaats delict · onthoud alles</p>'+pic()+'<div class="pzClock" id="pzT">'+t+'</div>';FX.beep(520,.05);
    var iv=c.every(function(){t--;var e=el.querySelector("#pzT");if(e){e.textContent=Math.max(0,t);if(t<=3)e.classList.add("low")}if(t<=0){c.clear(iv);ask()}},1000)}
  function ask(){var q=Q[qi];choose(c,'<span class="pzQn">Vraag '+(qi+1)+' van 3</span>'+q[0],q[1],q[2],function(){qi++;if(qi>=3)c.done(true);else ask()},{once:true,msg:"Fout. Er komt een nieuwe plaats delict.",onWrong:function(){intro(false)}});
    el.querySelector(".pzChoose").dataset.r=q[2]}
  intro(true)};

/* portofoon: het bericht van de meldkamer komt in stukken binnen, in het politie-alfabet */
var NATO={A:"Alfa",B:"Bravo",C:"Charlie",D:"Delta",E:"Echo",F:"Foxtrot",G:"Golf",H:"Hotel",I:"India",J:"Juliett",K:"Kilo",L:"Lima",M:"Mike",N:"November",O:"Oscar",P:"Papa",Q:"Quebec",R:"Romeo",S:"Sierra",T:"Tango",U:"Uniform",V:"Victor",W:"Whiskey",X:"X-ray",Y:"Yankee",Z:"Zulu"};
P.porto=function(c){var el=c.el,n=c.n,L=clamp(n,4,6),w=pick({4:["KADE","BRUG","PARK","DIJK"],5:["LOODS","HAVEN","TOREN","MARKT","SLUIS","PLEIN"],6:["TUNNEL","GARAGE","KELDER","SCHUUR"]}[L],c.r);
  function mine(p){var h="";w.split("").forEach(function(ch,k){if(k%n===p)h+='<div class="pzPiece word"><span>Woord '+(k+1)+' van '+L+'</span><b>'+NATO[ch]+'</b></div>'});return h}
  function type(){el.innerHTML=head('<b>Waar gaat de crew heen?</b> Zet de woorden op volgorde. Elk woord staat voor zijn eerste letter. Toets de plek in.')+'<div id="pzBox" data-w="'+w+'"></div><button type="button" class="btn ghost" id="pzAgain">Woord kwijt? Luister nog een keer</button>';
    typeWord(c,el.querySelector("#pzBox"),L,function(g){if(g===w){good();c.done(true)}else return false});el.querySelector("#pzAgain").onclick=start}
  function start(){passRound(c,'<b>De portofoon.</b> De meldkamer geeft door waar de crew heen gaat, in het politie-alfabet: Alfa is de A, Bravo is de B. De verbinding is slecht: het bericht komt in stukken binnen. Ieder teamlid vangt een eigen woord op. Onthoud het woord en het nummer.',mine,type)}
  start()};

function run(kind,seed,el,done,opt){opt=opt||{};var fin=false,ts=[],stops=[],n=clamp(opt.n||4,2,6);kind=fit(kind,n);
  var c={r:rngOf(seed),el:el,n:n,name:opt.name||"",kind:kind,cat:(def(kind)||{}).cat||"c",
    later:function(f,ms){var t=setTimeout(f,ms);ts.push(t);return t},every:function(f,ms){var t=setInterval(f,ms);ts.push(t);return t},clear:function(t){clearTimeout(t);clearInterval(t)},onStop:function(f){stops.push(f)},
    done:function(ok,extra){if(fin)return;fin=true;cleanup();done(ok,extra)}};
  function cleanup(){ts.forEach(function(t){clearTimeout(t);clearInterval(t)});stops.forEach(function(f){try{f()}catch(e){}})}
  if(DOE[kind])doe(c,DOE[kind]);else P[kind](c);
  return{kind:kind,stop:function(){if(fin)return;fin=true;cleanup()},solve:function(){c.done(true)}}}
window.GZPuz={img:IMG,art:art,banner:banner,run:run,deal:deal,fit:fit,needs:needs,PROPS:PROPS,LIST:LIST,MORSE:MORSE,pig:pig,finger:finger,FPS:FPS,TAGS:TAGS,face:face,stamp:stamp,name:function(k){var d=def(k);return d?d.n:k},cat:function(k){var d=def(k);return d?d.cat:"c"},fx:FX,rngOf:rngOf,shuf:shuf,hueMatch:hueMatch};
})();

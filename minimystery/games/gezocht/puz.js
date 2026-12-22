/* MiniMystery – Gezocht: de teamopdrachten. Eén telefoon per team, het hele team is nodig, en waar het kan met echte attributen.
   Twee soorten:
   - "doe" (cat d): echte teamspellen met attributen (touw, ballon, vuilniszak, lepel). De telefoon legt uit en houdt de tijd bij;
     de begeleider is scheidsrechter en bevestigt door de knop vast te houden.
   - "gadget" (cat g): de telefoon is het slot. Kluis kraken met een blinddoek om, morse seinen op afstand, geheimschrift, draden knippen,
     rugtelefoon, uitbeelden, bewijsfoto… De telefoon controleert zelf of het klopt.
   De teamleden tellen af (speler 1, 2, 3…); het spel weet met hoeveel ze zijn (opt.n, 2 tot en met 6).

     GZPuz.run(soort, seed, element, klaar(ok, extra), {n, name}) → {kind, stop(), solve()}
     GZPuz.deal(attributen, aantalKluisjes, rng) → [ronde1, ronde2], elk {c:[soorten voor de kluisjes], m:[soorten voor de zendmasten]}
     GZPuz.PROPS (de attributen), GZPuz.LIST (alle opdrachten), GZPuz.name(soort), GZPuz.needs(soort), GZPuz.fit(soort, n)
     GZPuz.MORSE en GZPuz.pig(letter, maat): ook gebruikt door de codekaart (gezocht-kaart.html), zodat kaart en spel altijd kloppen.
   Geluid en trillen lopen via GZPuz.fx (zet het spel). Teksten staan hier bij de opdracht zelf. */
(function(){
"use strict";
var FX={beep:function(){},buzz:function(){}};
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
var COL=["#ffc531","#34d8ff","#b6ff3c","#ff5c9a","#c79bff","#ff9a3c"];

/* ---------- de attributen (de missietas) en alle opdrachten ---------- */
var PROPS={
  blind:{n:"Blinddoek",d:"een sjaal of theedoek kan ook",i:"🧣"},
  lamp:{n:"Zaklamp",d:"een kleine is genoeg",i:"🔦"},
  touw:{n:"Touw van 3 meter",d:"een springtouw kan ook",i:"➰"},
  ballon:{n:"Twee ballonnen",d:"één is reserve",i:"🎈"},
  zak:{n:"Vuilniszak",d:"of een oude handdoek: dit is het eiland",i:"🏝"},
  papier:{n:"Papier en een stift",d:"een paar blaadjes",i:"✏️"},
  lepel:{n:"Eetlepel en een muntje",d:"het muntje is de florijn",i:"🥄"},
  kaart:{n:"De codekaart",d:"printen, of open hem op de telefoon van de begeleider",i:"📜"}
};
var LIST=[
  {id:"kluis",n:"De blinde kluiskraker",cat:"g",props:[],opt:["blind"]},
  {id:"morse",n:"De seinpost",cat:"g",props:["kaart"],opt:["lamp"]},
  {id:"geheim",n:"Het geheimschrift",cat:"g",props:["kaart"]},
  {id:"draad",n:"De blinde knipper",cat:"g",props:[]},
  {id:"sleutels",n:"De kluis met sleutels",cat:"g",props:[]},
  {id:"scanner",n:"De vingerscanner",cat:"g",props:[]},
  {id:"rij",n:"De stille rij",cat:"g",props:[],min:3,alt:"deel"},
  {id:"stem",n:"Het stemslot",cat:"g",props:[]},
  {id:"rug",n:"De rugtelefoon",cat:"g",props:[]},
  {id:"mime",n:"De stille tip",cat:"g",props:[]},
  {id:"teken",n:"De sneltekenaar",cat:"g",props:["papier"]},
  {id:"fluister",n:"De fluisterlijn",cat:"g",props:[],min:3,alt:"mime"},
  {id:"foto",n:"De bewijsfoto",cat:"g",props:[]},
  {id:"kleur",n:"Het kleurenslot",cat:"g",props:[]},
  {id:"deel",n:"De code in stukken",cat:"g",props:[]},
  {id:"laser",n:"Het laserveld",cat:"g",props:[]},
  {id:"limbo",n:"De laserstraal",cat:"d",props:["touw"],min:3,alt:"koerier"},
  {id:"knoop",n:"De touwknoop",cat:"d",props:["touw"]},
  {id:"eiland",n:"Het krimpende eiland",cat:"d",props:["zak"]},
  {id:"ballon",n:"De ballonbom",cat:"d",props:["ballon"]},
  {id:"lepel",n:"Het florijnentransport",cat:"d",props:["lepel"]},
  {id:"koerier",n:"De blinde koerier",cat:"d",props:[],opt:["blind"]},
  {id:"mensen",n:"De mensenknoop",cat:"d",props:[],min:4,alt:"tel"},
  {id:"tel",n:"Het telslot",cat:"d",props:[],min:3,alt:"sleutels"}
];
function def(k){for(var i=0;i<LIST.length;i++)if(LIST[i].id===k)return LIST[i];return null}
function fit(k,n){var d=def(k),g=0;while(d&&d.min&&n<d.min&&g++<4){k=d.alt;d=def(k)}return d?k:"sleutels"}
function needs(k){var d=def(k);if(!d)return[];return d.props.concat(d.opt||[]).map(function(p){return PROPS[p]})}
/* Verdeel de opdrachten over twee rondes. Kluis kraken en morse zitten in elke ronde bij de kluisjes (als de codekaart er is);
   de rest komt om en om uit de doe-spellen en de gadgets, zonder herhaling zolang de stapel reikt. */
function deal(have,nCode,r){have=have||[];
  var ok=LIST.filter(function(k){return k.props.every(function(p){return have.indexOf(p)>=0})}),star=["kluis","morse"].filter(function(k){return ok.some(function(x){return x.id===k})});
  var rest=ok.filter(function(k){return star.indexOf(k.id)<0}),d=shuf(rest.filter(function(k){return k.cat==="d"}),r),g=shuf(rest.filter(function(k){return k.cat==="g"}),r),deck=[],pos=0;
  while(d.length||g.length){if(d.length)deck.push(d.shift().id);if(g.length)deck.push(g.shift().id)}
  function draw(){if(pos>=deck.length)pos=0;return deck[pos++]}
  function round(){var c=star.slice(),m=[];while(c.length<nCode)c.push(draw());c=shuf(c,r).slice(0,nCode);for(var i=0;i<4;i++)m.push(draw());return{c:c,m:m}}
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
    if(o.once){s.textContent="Mis! We doen het opnieuw, met een nieuw teken.";c.later(o.onWrong,1400);return}
    var t=o.wait||6;s.textContent="Mis! Wacht "+t+" tellen…";var iv=c.every(function(){t--;if(t<=0){c.clear(iv);lock=false;s.textContent="Kies opnieuw."}else s.textContent="Mis! Wacht "+t+" tellen…"},1000)}}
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

/* ================= GADGETS: de telefoon is het slot ================= */

/* kluis: de kraker is geblinddoekt en draait, het team ziet de meter en roept */
P.kluis=function(c){var N=20,tg=[],st=0,v=0,k=who(c.r,c.n),el=c.el,i;
  while(tg.length<3){i=2+Math.floor(c.r()*(N-3));if(tg.every(function(t){return Math.abs(t-i)>2}))tg.push(i)}
  el.innerHTML=head('<b>Speler '+k+' is de kluiskraker</b> en krijgt de blinddoek om. Geen blinddoek? Ogen stijf dicht. De kraker houdt de telefoon vast en draait aan het slot, maar ziet niets. De rest kijkt naar de meter en roept: verder, terug, STOP!')+
    '<ul class="pzRules"><li>Linkerduim: terugdraaien. Rechterduim: verder draaien.</li><li>Staat de meter helemaal vol? Beide duimen tegelijk: vast!</li><li>Alleen de kraker raakt de telefoon aan. Drie getallen.</li></ul><button type="button" class="btn" id="pzGo">Blinddoek om: start</button>';
  el.querySelector("#pzGo").onclick=play;
  function near(){var d=Math.abs(v-tg[st]);return Math.min(d,N-d)}
  function play(){el.innerHTML='<div class="pzSafe"><div class="pzKnob" id="pzK"><b id="pzV">0</b></div><div class="pzMeter"><i id="pzM"></i></div></div><div class="pzSlots" id="pzS"><span>?</span><span>?</span><span>?</span></div><p class="pzSt" id="pzSt">Team: roep de kraker naar het goede getal.</p>'+
      '<div class="pzThumbs"><button type="button" data-d="-1" aria-label="Terugdraaien">◀</button><button type="button" data-d="1" aria-label="Verder draaien">▶</button></div>'+(TOUCH?"":'<button type="button" class="btn ghost" id="pzLock">Zet vast (zonder aanraakscherm)</button>');
    var K=el.querySelector("#pzK"),V=el.querySelector("#pzV"),M=el.querySelector("#pzM"),S=el.querySelector("#pzS"),ST=el.querySelector("#pzSt"),T=el.querySelector(".pzThumbs"),dn={},rep=null,first=null,armed=true;
    function show(quiet){var d=near(),h=[100,72,48,28][d]||10+Math.floor(Math.random()*8);V.textContent=v;K.style.transform="rotate("+(v*18)+"deg)";V.style.transform="rotate("+(-v*18)+"deg)";M.style.height=h+"%";M.className=d===0?"hit":d<=2?"warm":"";M.dataset.d=d;
      if(!quiet){FX.beep(d===0?1040:d===1?760:d===2?560:d===3?420:300,d===0?.14:.04);if(d===0)FX.buzz(60)}}
    function turn(d){v=(v+d+N)%N;show()}
    function stopRep(){c.clear(rep);c.clear(first);rep=first=null}
    function lock(){stopRep();armed=false;if(near()===0){S.children[st].textContent=v;S.children[st].className="ok";st++;good();if(st>=3){c.done(true);return}ST.textContent="Raak! Op naar getal "+(st+1)+".";c.later(function(){show(true)},400)}else{bad(S);ST.textContent="Mis! De meter stond niet vol."}}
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
P.morse=function(c){var w=pick(["GOUD","MUNT","SEIN","BUIT","SLOT","CODE","GELD","KANS","ROOK","STER","DEUR","RAAM","MAAN","TAND"],c.r),k=who(c.r,c.n),el=c.el,i=0;
  function intro(){el.innerHTML=head('<b>Speler '+k+' is de seiner.</b> De seiner neemt de telefoon en de zaklamp mee en loopt vijftien grote stappen weg. De rest houdt de codekaart vast en kijkt goed.')+
      '<ul class="pzRules"><li>Kort flitsen is een punt. Lang flitsen is een streep.</li><li>Te licht buiten, of geen zaklamp? Eén arm omhoog is een punt, twee armen omhoog is een streep.</li><li>De seiner zegt niets. Het team zoekt elke letter op de codekaart.</li></ul><button type="button" class="btn" id="pzGo">Ik ben de seiner en sta klaar</button>';
    el.querySelector("#pzGo").onclick=function(){i=0;send()}}
  function send(){var m=MORSE[w[i]];el.innerHTML='<div class="pzPass sec"><span>Alleen voor de seiner · letter '+(i+1)+' van '+w.length+'</span><div class="pzMorse1" data-m="'+m+'">'+dots(m)+'</div><span>'+m.split("").map(function(x){return x==="."?"kort":"lang"}).join(" · ")+'</span></div>'+
      '<div class="pzRow"><button type="button" class="btn ghost" id="pzPrev"'+(i?"":" disabled")+'>◀ Vorige</button><button type="button" class="btn" id="pzNext">'+(i<w.length-1?"Volgende ▶":"Klaar met seinen")+'</button></div><p class="note">Wacht even tussen twee letters. Steekt het team een hand op? Sein de letter nog een keer.</p>';
    el.querySelector("#pzPrev").onclick=function(){if(i){i--;send()}};el.querySelector("#pzNext").onclick=function(){if(i<w.length-1){i++;send()}else type()}}
  function type(){el.innerHTML=head('Loop terug naar het team. <b>Welk woord was het?</b> Het team typt. De seiner zegt nog steeds niets.')+'<div id="pzKb"></div><button type="button" class="btn ghost" id="pzAgain">We missen een letter: opnieuw seinen</button>';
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
P.geheim=function(c){var w=pick(["FLORIJN","KLUIS","SCHAT","GOUD","SLEUTEL","AGENT","HACKER","MUNTEN","DUKAAT","STUIVER","KNAAK","BUIT"],c.r),el=c.el;
  el.innerHTML=head('<b>Geheimschrift!</b> Pak de codekaart. Eén speler noemt de tekens op, één zoekt ze op de kaart, één typt. De rest houdt de wacht.')+'<div class="pzPigs">'+w.split("").map(function(ch){return pig(ch,46)}).join("")+'</div><div id="pzKb"></div>';
  typeWord(c,el.querySelector("#pzKb"),w.length,function(g){if(g===w){good();c.done(true)}else return false})};

/* draad: de knipper ziet de regels niet, de rest ziet de draden niet meer */
P.draad=function(c){var r=c.r,el=c.el,n=c.n,C=[["rood","#e5484d","de kleur van een brandweerauto"],["blauw","#3b82f6","de kleur van de lucht op een zonnige dag"],["geel","#facc15","de kleur van een banaan"],["groen","#22c55e","de kleur van gras"],["wit","#f8fafc","de kleur van sneeuw"]],ORD=["bovenste","tweede","middelste","vierde","onderste"],iv=null,left=60,order,step,wires,txt,cutter;
  function make(){wires=shuf(C,r);order=shuf([0,1,2,3,4],r).slice(0,3);step=0;left=60;cutter=who(r,n);
    var kinds=shuf(["pos","rid","mid"],r);txt=order.map(function(ix,k){var kd=kinds[k];if(kd==="mid"&&(ix===0||ix===4))kd="pos";
      return kd==="pos"?"de <b>"+ORD[ix]+"</b> draad"+(ix===1||ix===3?" van boven":""):kd==="rid"?"de draad met <b>"+wires[ix][2]+"</b>":"de draad <b>tussen "+wires[ix-1][0]+" en "+wires[ix+1][0]+"</b>"})}
  function rules(){c.clear(iv);el.innerHTML=head('<b>Speler '+cutter+' is de knipper</b> en draait zich nu om. De rest leest de regels en onthoudt ze. Straks ziet alleen de knipper de draden, en hij kent de regels niet.')+
      '<ol class="pzSteps">'+txt.map(function(t){return"<li>Knip "+t+".</li>"}).join("")+'</ol><p class="note">Let op: de knipper ziet straks kleuren en plekken. Spreek af wie welke regel onthoudt.</p><button type="button" class="btn" id="pzGo">Geef de telefoon aan speler '+cutter+'</button>';
    el.querySelector("#pzGo").onclick=cut}
  function cut(){el.innerHTML=head('<b>Alleen speler '+cutter+' raakt de telefoon aan.</b> De rest roept wat er geknipt moet worden, in de goede volgorde. Fout kost 10 seconden.')+'<div class="pzClock" id="pzT">'+left+'</div>'+
      '<div class="pzWires">'+wires.map(function(w,ix){return'<button type="button" data-i="'+ix+'" aria-label="'+w[0]+'e draad" style="--c:'+w[1]+'"><i></i><i></i></button>'}).join("")+'</div><button type="button" class="btn ghost" id="pzAgain">Regels kwijt? Knipper omdraaien en opnieuw lezen</button>';
    order.slice(0,step).forEach(function(ix){el.querySelector('.pzWires [data-i="'+ix+'"]').classList.add("cut")});
    el.querySelector("#pzAgain").onclick=rules;
    el.querySelector(".pzWires").onclick=function(e){var b=e.target.closest("button");if(!b||b.classList.contains("cut"))return;var ix=+b.dataset.i;
      if(ix===order[step]){b.classList.add("cut");FX.beep(520,.08);FX.buzz(40);step++;if(step>=3){c.clear(iv);good();c.done(true)}}else{left-=10;bad(el.querySelector("#pzT"));tick()}};
    c.clear(iv);iv=c.every(function(){left--;tick();if(left>0&&left<=10)FX.beep(800,.04)},1000)}
  function tick(){var T=el.querySelector("#pzT");if(!T)return;T.textContent=Math.max(0,left);if(left<=10)T.classList.add("low");if(left<=0){FX.beep(110,.5);FX.buzz(300);make();rules()}}
  make();rules()};

/* sleutels: ieder een sleutel, allemaal precies tegelijk omdraaien, drie keer en steeds strakker */
P.sleutels=function(c){var n=clamp(c.n,2,5),round=0,WIN=[450,350,260],t={},to=null,el=c.el;
  function build(){t={};el.innerHTML=head('<b>Ieder teamlid heeft een eigen sleutel.</b> De kluis gaat alleen open als jullie alle sleutels precies tegelijk omdraaien. Tel hardop af: drie, twee, één, nu!'+(c.n>5?" Speler 6 telt af en kijkt of niemand te vroeg is.":"")+' Slot '+(round+1)+' van 3.')+
      '<div class="pzGrid g'+n+'">'+range(n).map(function(i){return'<button type="button" class="pzKey" data-i="'+i+'" style="--c:'+COL[i]+'"><span>sleutel</span><b>'+(i+1)+'</b></button>'}).join("")+'</div><p class="pzSt" id="pzSt">Vinger klaar boven je eigen sleutel…</p>';
    el.querySelector(".pzGrid").addEventListener("pointerdown",function(e){var b=e.target.closest("button");if(!b)return;e.preventDefault();t[b.dataset.i]=performance.now();b.classList.add("on");FX.beep(300+50*b.dataset.i,.05);check()})}
  function reset(msg){t={};[].forEach.call(el.querySelectorAll(".pzKey"),function(b){b.classList.remove("on")});var s=el.querySelector("#pzSt");if(s&&msg)s.textContent=msg}
  function check(){c.clear(to);var ks=Object.keys(t);if(ks.length<n){to=c.later(function(){reset("Te langzaam: niet iedereen draaide. Opnieuw aftellen!")},1500);return}
    var mn=Infinity,mx=0;ks.forEach(function(k){mn=Math.min(mn,t[k]);mx=Math.max(mx,t[k])});var d=mx-mn;
    if(d<=WIN[round]){good();round++;if(round>=3){c.done(true);return}c.later(build,600)}
    else{bad(el.querySelector(".pzGrid"));c.later(function(){reset("Niet tegelijk: "+(d/1000).toFixed(1).replace(".",",")+" seconde verschil. Opnieuw!")},500)}}
  build()};

/* scanner: iedereen tegelijk een vinger op een scanner; de tweede ronde met een gekke regel */
P.scanner=function(c){var np=clamp(c.n,3,5),stage=0,act={},raf=0,on=true,held=0,last=0,el=c.el,
    silly=pick(["Nu met je pink. Met je andere hand houd je je neus dicht.","Nu met je duim. En iedereen staat op één been.","Nu met je pink. Je andere hand ligt op het hoofd van je buur.","Nu met je neus of je elleboog. Kies zelf maar."],c.r);
  function build(){act={};held=0;var pos=shuf([[8,6],[62,4],[35,36],[6,64],[64,62]],c.r).slice(0,np);
    el.innerHTML=head(stage?'<b>'+silly+'</b> Weer allemaal tegelijk, tot de balk vol is. Ronde 2 van 2.':'<b>Iedereen doet mee.</b> Leg allemaal tegelijk een wijsvinger op een scanner en houd vast tot de balk vol is. Laat er één los, dan loopt de balk leeg.'+(c.n>5?" Speler 6 kijkt of niemand smokkelt.":"")+' Ronde 1 van 2.')+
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

/* rij: ieder een geheim getal, zonder praten op volgorde gaan staan en zo tikken */
P.rij=function(c){var n=c.n,r=c.r,el=c.el,nums=shuf(range(40).map(function(i){return i+3}),r).slice(0,n),step=0;
  var order=range(n).sort(function(a,b){return nums[a]-nums[b]});
  function line(){step=0;var lay=shuf(order,r);
    el.innerHTML=head('<b>Vanaf nu mag niemand praten.</b> Ga in een rij staan, van het laagste getal naar het hoogste. Gebaren mag, je getal laten zien met je vingers ook. Staat de rij? Tik dan om de beurt je eigen knop: de laagste eerst.')+
      '<div class="pzGrid g'+n+'">'+lay.map(function(i){return'<button type="button" class="pzKey" data-i="'+i+'" style="--c:'+COL[i]+'"><span>speler</span><b>'+(i+1)+'</b></button>'}).join("")+'</div><p class="pzSt" id="pzSt">Sssst…</p><button type="button" class="btn ghost" id="pzAgain">Getal vergeten? Telefoon nog eens rond</button>';
    el.querySelector("#pzAgain").onclick=start;
    el.querySelector(".pzGrid").onclick=function(e){var b=e.target.closest("button");if(!b||b.classList.contains("on"))return;
      if(+b.dataset.i===order[step]){b.classList.add("on");FX.beep(400+70*step,.08);step++;if(step>=n){good();c.done(true)}}
      else{bad(el.querySelector(".pzGrid"));el.querySelector("#pzSt").textContent="Fout! De rij klopt niet. Opnieuw, en nog steeds niet praten.";step=0;[].forEach.call(el.querySelectorAll(".pzKey"),function(x){x.classList.remove("on")})}}}
  function start(){passRound(c,"<b>Ieder teamlid krijgt een geheim getal.</b> Onthoud het en zeg het tegen niemand.",function(p){return'<div class="pzPiece xl"><span>Jouw geheime getal</span><b>'+nums[p]+'</b></div>'},line)}
  start()};

/* stem: samen brullen, samen muisstil, samen zingen. Zonder microfoon: samen trommelen op het scherm */
P.stem=function(c){var el=c.el,stream=null,ac=null,an=null,buf=null,raf=0,on=false,lvl=0,taps=[],mode="",stage=0,acc=0,last=0,nm=(c.name||"").toUpperCase(),
    ST=[["BRUL!","Roep met z'n allen zo hard als je kunt: "+(nm||"OPEN")+"!",1,2000],["MUISSTIL","Nu helemaal stil. Niemand beweegt, niemand giechelt.",0,3000],["ZING!","Zing samen het verjaardagslied"+(c.name?" voor "+c.name:"")+", zo hard je kunt!",1,3500]];
  el.innerHTML=head("<b>Het stemslot luistert naar het hele team.</b> Eerst samen brullen, dan samen muisstil, dan samen zingen. Eén stem is niet genoeg. De microfoon meet alleen hoe hard het is; er wordt niets opgenomen.")+
    '<button type="button" class="btn" id="pzMic">Start het stemslot</button><button type="button" class="btn ghost" id="pzTap">Liever zonder geluid: samen trommelen</button>';
  function ui(){var s=ST[stage];el.innerHTML='<div class="pzStem"><span class="eyebrow">Stap '+(stage+1)+' van 3</span><b id="pzW">'+(mode==="tap"&&stage===2?"TROMMEL!":s[0])+'</b><p id="pzD">'+(mode==="tap"?(s[2]?"Trommel met z'n allen zo snel je kunt op het scherm!":"Handen los. Niemand raakt het scherm aan."):s[1])+'</p><div class="pzVu"><i id="pzL"></i></div><div class="pzBar"><i id="pzP"></i></div></div>'+(mode==="tap"?'<div class="pzDrum" id="pzDr">TROMMEL HIER</div>':"");
    var d=el.querySelector("#pzDr");if(d)d.addEventListener("pointerdown",function(e){e.preventDefault();taps.push(performance.now());FX.beep(200+Math.random()*200,.03)})}
  function level(){if(mode==="mic"&&an){an.getByteTimeDomainData(buf);var s=0;for(var i=0;i<buf.length;i++){var v=(buf[i]-128)/128;s+=v*v}return clamp(Math.sqrt(s/buf.length)*3.2,0,1)}
    var now=performance.now();taps=taps.filter(function(t){return now-t<1000});return clamp(taps.length/(3+clamp(c.n,2,6)*1.5),0,1)}
  function loop(now){if(!on)return;var dt=Math.min(100,now-(last||now));last=now;lvl+=(level()-lvl)*.35;var s=ST[stage],ok=s[2]?lvl>.55:lvl<.12;
    if(ok)acc+=dt;else acc=s[2]?Math.max(0,acc-dt*.5):0;
    var L=el.querySelector("#pzL"),Pb=el.querySelector("#pzP");if(L){L.style.width=(lvl*100)+"%";L.className=ok?"ok":""}if(Pb)Pb.style.width=Math.min(100,acc/s[3]*100)+"%";
    if(acc>=s[3]){good();stage++;acc=0;if(stage>=3){stop();c.done(true);return}ui()}
    raf=requestAnimationFrame(loop)}
  function go(m){mode=m;on=true;stage=0;acc=0;ui();raf=requestAnimationFrame(loop)}
  function stop(){on=false;cancelAnimationFrame(raf);try{stream&&stream.getTracks().forEach(function(t){t.stop()})}catch(e){}try{ac&&ac.close()}catch(e){}}
  c.onStop(stop);
  el.querySelector("#pzTap").onclick=function(){go("tap")};
  el.querySelector("#pzMic").onclick=function(){var md=navigator.mediaDevices;if(!md||!md.getUserMedia){go("tap");return}
    md.getUserMedia({audio:true}).then(function(s){stream=s;ac=new (window.AudioContext||window.webkitAudioContext)();an=ac.createAnalyser();an.fftSize=1024;buf=new Uint8Array(an.fftSize);ac.createMediaStreamSource(s).connect(an);go("mic")},function(){go("tap")})}};

/* rug: het teken gaat via de ruggen naar voren, de voorste kiest */
P.rug=function(c){var SY=["Z","8","M","O","X","T","V","3","+","L","U","△","□","♥"],el=c.el,tries=0,base=who(c.r,c.n)-1;
  function round(){var k=1+((base+tries)%c.n),opts=shuf(SY,c.r).slice(0,6),ans=opts[Math.floor(c.r()*6)];
    secretFor(c,k,'Ga in een rij achter elkaar staan, allemaal met je gezicht dezelfde kant op. <b>Speler '+k+' staat achteraan</b> en krijgt een geheim teken. Hij tekent het met zijn vinger op de rug voor hem, en die tekent het weer door naar voren. Niemand praat.','<div class="pzPiece xl"><span>Teken dit op de rug voor je</span><b>'+ans+'</b></div>',function(){
      el.innerHTML=head('<b>Tekenen maar!</b> Groot en langzaam, van achter naar voren. Is het teken vooraan? Geef de telefoon aan de voorste van de rij.')+'<button type="button" class="btn" id="pzGo">De voorste heeft de telefoon</button>';
      el.querySelector("#pzGo").onclick=function(){choose(c,'<b>Voorste: welk teken voelde je?</b> De rest zegt niets.',opts,opts.indexOf(ans),function(){c.done(true)},{once:true,cls:"sym",onWrong:function(){tries++;round()}})}})}
  round()};

/* mime en teken: één speler beeldt uit of tekent, het team kiest het woord */
var MIME=["een kluis kraken","een politiehond","een helikopter","handboeien omdoen","over een laser stappen","geld tellen","door een tunnel kruipen","een verrekijker","op je tenen sluipen","een goudstaaf tillen","het alarm gaat af","een bewaker die in slaap valt","een taart aansnijden","kaarsjes uitblazen","een cadeau uitpakken","een gorilla","een pinguïn","tandenpoetsen","skateboarden","een robot","een zombie","een ballerina","een juichende voetballer","vissen","een koorddanser","een dj"];
var DRAW=["een kluis","een sleutel","een munt","een zaklamp","een politieauto","een boef met een masker","een schatkist","een taart","een ballon","een helikopter","een hangslot","een diamant","een ladder","een kroon","een piratenschip","een spook","een robot","een raket","een dinosaurus","een pizza","een slak","een vlinder","een giraf","een kasteel","een fiets","een cactus","een paraplu","een ijsje","een bril","een vis"];
function hints(c,draw){var W=draw?DRAW:MIME,el=c.el,rounds=draw?1:2,got=0,order=shuf(range(c.n),c.r);
  function round(){var k=order[got%order.length]+1,opts=shuf(W,c.r).slice(0,6),ans=opts[Math.floor(c.r()*6)];
    secretFor(c,k,draw?'<b>Speler '+k+' is de tekenaar.</b> Hij krijgt een geheim woord en tekent het op papier. Geen letters, geen cijfers en niet praten. De rest raadt hardop.':'<b>Speler '+k+' is de uitbeelder.</b> Hij krijgt een geheim woord en beeldt het uit. Zonder geluid! De rest raadt hardop.'+(got?" Ronde 2 van 2.":""),
      '<div class="pzPiece word"><span>'+(draw?"Teken dit":"Beeld dit uit")+'</span><b>'+ans+'</b></div>',function(){
        el.innerHTML=head((draw?"<b>Tekenen maar!</b>":"<b>Uitbeelden maar!</b>")+" Denkt het team het te weten? Dan kiest het team het woord. De "+(draw?"tekenaar":"uitbeelder")+" raakt de telefoon niet aan en knikt niet.")+'<button type="button" class="btn" id="pzGo">Wij weten het</button>';
        el.querySelector("#pzGo").onclick=function(){choose(c,"<b>Welk woord was het?</b>",opts,opts.indexOf(ans),function(){got++;if(got>=rounds)c.done(true);else round()},{wait:8,cls:"words"})}},"Ik weet het. Verberg")}
  round()}
P.mime=function(c){hints(c,false)};
P.teken=function(c){hints(c,true)};

/* fluister: de zin gaat van oor tot oor, de laatste kiest */
var FL=[["De gouden florijn ligt onder de derde tegel","De gouden florijn ligt onder de vierde tegel","De gouden sleutel ligt onder de derde tegel","De zilveren florijn ligt achter de derde tegel"],
  ["Commissaris Stuiver eet stiekem zeven stroopwafels","Commissaris Stuiver eet stiekem zes stroopwafels","Commissaris Stuiver bakt stiekem zeven stroopwafels","Commissaris Stuiver eet stiekem zeven speculaasjes"],
  ["Knaak verstopt de buit in een groen vogelhuisje","Knaak verstopt de buit in een geel vogelhuisje","Knaak verstopt de fiets in een groen vogelhuisje","Knaak verstopt de buit in een groen hondenhok"],
  ["Om kwart over acht gaat de kluis vanzelf open","Om kwart voor acht gaat de kluis vanzelf open","Om kwart over acht gaat de kluis vanzelf dicht","Om kwart over acht gaat de kelder vanzelf open"],
  ["Negen agenten zoeken een natte sok in de sloot","Negen agenten zoeken een natte sok in de goot","Zeven agenten zoeken een natte sok in de sloot","Negen agenten zoeken een natte hond in de sloot"],
  ["De bewaker droomt van patat met pindasaus","De bewaker droomt van patat met appelmoes","De bakker droomt van patat met pindasaus","De bewaker droomt van pizza met pindasaus"]];
P.fluister=function(c){var set=pick(FL,c.r),k=who(c.r,c.n),el=c.el,opts=shuf(set,c.r);
  secretFor(c,k,'Ga in een rij staan. <b>Speler '+k+' krijgt een geheime zin</b> en fluistert hem in het oor van de volgende. Eén keer, niet herhalen! Zo gaat de zin de hele rij langs. De laatste kiest op de telefoon welke zin hij hoorde.','<div class="pzPiece word"><span>Fluister deze zin door</span><b>'+set[0]+'</b></div>',function(){
    el.innerHTML=head('<b>Fluisteren maar!</b> Van oor tot oor, één keer. Is de zin bij de laatste? Geef die de telefoon.')+'<button type="button" class="btn" id="pzGo">De laatste heeft de telefoon</button>';
    el.querySelector("#pzGo").onclick=function(){choose(c,'<b>Laatste: welke zin hoorde je?</b> De rest zegt niets.',opts,opts.indexOf(set[0]),function(){c.done(true)},{wait:10,cls:"lines"})}},"Ik ken hem. Verberg")};

/* foto: een teamfoto als bewijs; de foto komt terug op het eindscherm */
P.foto=function(c){var el=c.el,L=(c.name||"F").charAt(0).toUpperCase(),cam=null,shot=null,
    T=pick(["Vorm met het hele team de letter "+L+(c.name?" van "+c.name:"")+".","Een springfoto: iedereen tegelijk los van de grond.","Allemaal een standbeeld van goud. Niemand beweegt, niemand lacht.","De gekste bekken van de hele buurt.","Maak samen één monster met heel veel armen."],c.r);
  function fallback(){el.innerHTML=head("<b>"+T+"</b> De camera doet het niet. Doe de pose toch, en laat de begeleider kijken.")+'<div id="pzH"></div>';holdBtn(c,el.querySelector("#pzH"),"Gelukt! Houd vast",1200,function(){c.done(true)})}
  function start(){camera(c,"environment").then(function(cm){cam=cm;view()},fallback)}
  function view(){el.innerHTML=head("<b>"+T+"</b>")+'<div class="pzCam" id="pzCam"><b id="pzCnt"></b></div><div class="pzRow"><button type="button" class="btn ghost" id="pzFlip">Draai camera</button><button type="button" class="btn" id="pzSnap">Foto over 3 tellen</button></div>';
    var box=el.querySelector("#pzCam");box.insertBefore(cam.video,box.firstChild);
    el.querySelector("#pzFlip").onclick=function(){cam.flip().catch(function(){})};
    el.querySelector("#pzSnap").onclick=function(){var n=3,C=el.querySelector("#pzCnt");this.disabled=true;C.textContent=n;FX.beep(660,.1);var iv=c.every(function(){n--;if(n>0){C.textContent=n;FX.beep(660,.1)}else{c.clear(iv);C.textContent="";FX.beep(1200,.2);try{shot=cam.shot(480,.62)}catch(e){shot=null}cam.stop();if(shot)review();else fallback()}},1000)}}
  function review(){el.innerHTML=head("<b>Staat iedereen erop?</b>")+'<img class="pzShot" src="'+shot+'" alt="Teamfoto"><div class="pzRow"><button type="button" class="btn ghost" id="pzRe">Opnieuw</button><button type="button" class="btn" id="pzOk">Top, dit is hem</button></div>';
    el.querySelector("#pzRe").onclick=start;el.querySelector("#pzOk").onclick=function(){good();c.done(true,{photo:shot})}}
  el.innerHTML=head("<b>Bewijs nodig!</b> "+T+" Iedereen moet erop. De begeleider maakt de foto, of zet de telefoon neer en gebruik de teller.")+'<button type="button" class="btn" id="pzGo">Camera aan</button>';
  el.querySelector("#pzGo").onclick=start};

/* kleur: het slot wil drie kleuren zien; het team zoekt ze in de buurt en houdt ze voor de camera */
var KL={rood:{h:[[345,360],[0,12]],c:"#ff3b4e"},geel:{h:[[42,66]],c:"#ffd41f"},blauw:{h:[[195,250]],c:"#2f7bff"},groen:{h:[[80,160]],c:"#35c759"}};
function hueMatch(d,k){var hit=0,n=0,H=KL[k].h;for(var i=0;i<d.length;i+=4){var r=d[i]/255,g=d[i+1]/255,b=d[i+2]/255,mx=Math.max(r,g,b),mn=Math.min(r,g,b),df=mx-mn;n++;if(mx<.22||df/(mx||1)<.42)continue;
    var hh=mx===r?((g-b)/df)%6:mx===g?(b-r)/df+2:(r-g)/df+4;hh=(hh*60+360)%360;for(var j=0;j<H.length;j++)if(hh>=H[j][0]&&hh<=H[j][1]){hit++;break}}return n?hit/n:0}
P.kleur=function(c){var el=c.el,want=shuf(Object.keys(KL),c.r).slice(0,3),st=0,cam=null,raf=0,on=false,acc=0,last=0,cv=document.createElement("canvas"),x;cv.width=cv.height=32;x=cv.getContext("2d",{willReadFrequently:true});
  function chips(){return'<div class="pzWant">'+want.map(function(k,i){return'<span class="'+(i<st?"done":i===st?"now":"")+'" style="--c:'+KL[k].c+'">'+k+'</span>'}).join("")+'</div>'}
  function fallback(){on=false;el.innerHTML=head("<b>De camera doet het niet.</b> Zoek de drie kleuren toch en wijs ze aan. De begeleider keurt goed.")+chips()+'<div id="pzH"></div>';holdBtn(c,el.querySelector("#pzH"),"Alle drie gevonden! Houd vast",1200,function(){c.done(true)})}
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
  el.innerHTML=head("<b>Het kleurenslot wil drie kleuren zien.</b> Zoek ze in de buurt of aan elkaars kleren en houd ze vlak voor de camera. Verspreid je: wie iets vindt, roept!")+chips()+'<button type="button" class="btn" id="pzGo">Camera aan</button>';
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
  function start(){passRound(c,"<b>De code is in stukken geknipt.</b> Ieder teamlid krijgt een eigen stukje te zien. Onthoud je cijfer en op welke plek het hoort.",mine,entry)}
  start()};

/* laser: de een stuurt links-rechts, de ander omhoog-omlaag */
P.laser=function(c){var el=c.el,r=c.r;el.innerHTML=head('<b>Twee stuurlui.</b> De een stuurt met de balk onderaan naar links en rechts, de ander met de balk opzij omhoog en omlaag. De rest kijkt en roept. Raak je een laserstraal, dan begin je opnieuw.')+
    '<div class="pzSteer"><canvas class="pzCv" id="pzC" width="600" height="720"></canvas><div class="pzSy" id="pzSy"><i></i><span>↕</span></div><div class="pzSx" id="pzSx"><i></i><span>↔</span></div></div>';
  var cv=el.querySelector("#pzC"),x=cv.getContext("2d"),W=300,H=360,raf=0,on=true,D={x:W/2,y:H-28,tx:W/2,ty:H-28},flash=0,t0=performance.now(),last=0,SX=el.querySelector("#pzSx"),SY=el.querySelector("#pzSy");
  var B=[0,1,2,3].map(function(i){return{y:70+i*68,a:55+r()*40,sp:(.45+r()*.4)*(i%2?1:-1),ph:r()*6.28,g:84-i*4}});
  function gx(b,t){return W/2+b.a*Math.sin(t*b.sp+b.ph)}
  function knobs(){SX.firstChild.style.left=(D.tx/W*100)+"%";SY.firstChild.style.top=(D.ty/H*100)+"%"}
  function bind(s,f){var mv=function(e){e.preventDefault();var q=s.getBoundingClientRect();f(q,e);knobs()};s.addEventListener("pointerdown",function(e){try{s.setPointerCapture(e.pointerId)}catch(z){}mv(e)});s.addEventListener("pointermove",function(e){if(e.buttons||e.pointerType!=="mouse")mv(e)})}
  bind(SX,function(q,e){D.tx=clamp((e.clientX-q.left)/q.width*W,12,W-12)});bind(SY,function(q,e){D.ty=clamp((e.clientY-q.top)/q.height*H,12,H-12)});knobs();
  function loop(now){if(!on)return;var t=(now-t0)/1000,dt=Math.min(.05,(now-(last||now))/1000),i,b;last=now;
    var v=150*dt;D.x+=clamp(D.tx-D.x,-v,v);D.y+=clamp(D.ty-D.y,-v,v);
    x.setTransform(2,0,0,2,0,0);x.fillStyle="#24104f";x.fillRect(0,0,W,H);x.fillStyle="rgba(255,197,49,.2)";x.fillRect(0,0,W,40);x.fillStyle="#ffc531";x.font="700 15px sans-serif";x.textAlign="center";x.fillText("OVERKANT",W/2,26);
    for(i=0;i<B.length;i++){b=B[i];var g=gx(b,t),l=g-b.g/2,rr=g+b.g/2;x.strokeStyle="#ff4d8d";x.lineWidth=4;x.shadowColor="#ff4d8d";x.shadowBlur=12;x.beginPath();x.moveTo(0,b.y);x.lineTo(l,b.y);x.moveTo(rr,b.y);x.lineTo(W,b.y);x.stroke();x.shadowBlur=0;
      if(Math.abs(D.y-b.y)<13&&(D.x-11<l||D.x+11>rr)){D.x=D.tx=W/2;D.y=D.ty=H-28;knobs();flash=1;FX.beep(140,.25);FX.buzz([80,40,80])}}
    x.fillStyle="#ffc531";x.beginPath();x.arc(D.x,D.y,12,0,7);x.fill();x.strokeStyle="#fff";x.lineWidth=2;x.stroke();
    if(flash>0){x.fillStyle="rgba(255,77,141,"+flash*.5+")";x.fillRect(0,0,W,H);flash-=.05}
    if(window.GZ_TEST)cv.dataset.g=JSON.stringify(B.map(function(b){return[Math.round(gx(b,t)),b.y,b.g]}).concat([[Math.round(D.x),Math.round(D.y)]]));
    if(D.y<40){on=false;good();c.done(true);return}raf=requestAnimationFrame(loop)}
  c.onStop(function(){on=false;cancelAnimationFrame(raf)});raf=requestAnimationFrame(loop)};

/* ================= DOE: echte teamspellen met attributen ================= */
var DOE={
  limbo:{t:"<b>De laserstraal!</b> Twee spelers spannen het touw op heuphoogte. De rest gaat er achterover onderdoor: limbo! Raak je het touw, of de grond met je handen? Opnieuw. Wissel daarna de houders, tot iedereen is geweest.",ok:"Iedereen is eronderdoor"},
  knoop:{t:"<b>De touwknoop.</b> Iedereen pakt het touw met één hand vast en laat niet meer los. Leg nu samen een echte knoop in het midden van het touw. Kruip, stap en draai maar. Laat er iemand los? Dan begint het hele team opnieuw.",ok:"De knoop zit erin"},
  eiland:{steps:[{t:"<b>Het krimpende eiland.</b> Leg de vuilniszak plat op de grond: dat is het eiland. Ga er met het hele team op staan. Niemand raakt de grond ernaast. Tien tellen volhouden!",go:"Wij staan: start de klok",secs:10},
    {t:"<b>Het eiland krimpt!</b> Vouw de zak dubbel en ga er weer met z'n allen op. Til elkaar op, sta op één been, alles mag. Weer tien tellen!",go:"Wij staan: start de klok",secs:10}],ok:"Niemand viel eraf"},
  ballon:{t:"<b>De ballonbom.</b> Blaas de ballon op: dat is de bom. Houd hem dertig tellen in de lucht. Iedereen tikt om de beurt, niemand twee keer achter elkaar. Raakt hij de grond? Dan gaat hij af en begin je opnieuw.",go:"Bom in de lucht: start",secs:30,ok:"Hij bleef in de lucht"},
  lepel:{t:"<b>Het florijnentransport.</b> Leg het muntje op de lepel: dat is de florijn. Speler 1 loopt tien grote stappen heen en terug en geeft de lepel door. Zo gaat het hele team. Lepel in één hand, andere hand op je rug. Valt de florijn? Die loper begint opnieuw.",ok:"De florijn is veilig rond"},
  mensen:{t:"<b>De mensenknoop.</b> Ga in een kring staan en steek je handen naar het midden. Pak twee verschillende handen vast, niet die van je buren. Nu zitten jullie in de knoop. Haal hem eruit zonder los te laten!",ok:"De knoop is eruit"},
  tel:{t:"<b>Het telslot.</b> Tel samen hardop tot vijftien. Om de beurt één getal, maar zonder af te spreken wie. Kijk elkaar aan! Zeggen er twee tegelijk een getal? Terug naar één.",ok:"Vijftien gehaald"}
};
function doe(c,d){var steps=d.steps||[d],i=0,el=c.el;
  function step(){var s=steps[i];el.innerHTML=head(s.t)+'<div id="pzBox"></div>';var box=el.querySelector("#pzBox");
    if(s.secs){box.innerHTML='<button type="button" class="btn" id="pzGo">'+(s.go||"Start de klok")+'</button>';box.querySelector("#pzGo").onclick=function(){countdown(c,box,s.secs,function(){result(box,true)})}}
    else result(box,false)}
  function result(box,timed){box.innerHTML=(timed?'<p class="pzSt">Tijd! Is het gelukt?</p>':'<p class="note">De begeleider is scheidsrechter. Eerlijk spelen!</p>')+'<div id="pzH"></div>'+(timed?'<button type="button" class="btn ghost" id="pzRe">Mislukt: nog een keer</button>':"");
    holdBtn(c,box.querySelector("#pzH"),(i<steps.length-1?"Gelukt":(d.ok||"Gelukt"))+"! Houd vast",1200,function(){i++;if(i>=steps.length)c.done(true);else step()});
    var re=box.querySelector("#pzRe");if(re)re.onclick=step}
  step()}
/* koerier: geblinddoekt naar de telefoon lopen op aanwijzingen van het team */
P.koerier=function(c){var k=who(c.r,c.n),el=c.el;
  el.innerHTML=head('<b>Speler '+k+' is de blinde koerier</b> en krijgt de blinddoek om. Geen blinddoek? Ogen stijf dicht. Zoek een rustig stuk, weg van de straat en het water. De begeleider gaat met de telefoon tien grote stappen verderop staan. Geen begeleider? Leg hem daar op een bankje of op de missietas, scherm omhoog. Het team blijft bij de start en roept de weg: links, rechts, rechtdoor, stop! De koerier loopt erheen en houdt de grote knop drie tellen vast.')+'<button type="button" class="btn" id="pzGo">De telefoon is op zijn plek</button>';
  el.querySelector("#pzGo").onclick=function(){el.innerHTML='<div class="pzBig" id="pzBig"></div>';holdBtn(c,el.querySelector("#pzBig"),"KOERIER: HOUD VAST",3000,function(){c.done(true)},"huge")}};

function run(kind,seed,el,done,opt){opt=opt||{};var fin=false,ts=[],stops=[];
  var c={r:rngOf(seed),el:el,n:clamp(opt.n||4,2,6),name:opt.name||"",
    later:function(f,ms){var t=setTimeout(f,ms);ts.push(t);return t},every:function(f,ms){var t=setInterval(f,ms);ts.push(t);return t},clear:function(t){clearTimeout(t);clearInterval(t)},onStop:function(f){stops.push(f)},
    done:function(ok,extra){if(fin)return;fin=true;cleanup();done(ok,extra)}};
  function cleanup(){ts.forEach(function(t){clearTimeout(t);clearInterval(t)});stops.forEach(function(f){try{f()}catch(e){}})}
  kind=fit(kind,c.n);if(DOE[kind])doe(c,DOE[kind]);else P[kind](c);
  return{kind:kind,stop:function(){if(fin)return;fin=true;cleanup()},solve:function(){c.done(true)}}}
window.GZPuz={run:run,deal:deal,fit:fit,needs:needs,PROPS:PROPS,LIST:LIST,MORSE:MORSE,pig:pig,name:function(k){var d=def(k);return d?d.n:k},fx:FX,rngOf:rngOf,shuf:shuf,hueMatch:hueMatch};
})();

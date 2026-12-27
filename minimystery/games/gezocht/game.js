/* MiniMystery – Gezocht: jacht voor twee teams met elk een telefoon (à la Jachtseizoen), plus een spelleider-scherm.
   Hoort bij gezocht.html; gebruikt shared/walk.js (kaart, gps), net.js (koppeling met spelcode) en puz.js (de teamopdrachten).

   Verhaal: vannacht zijn de gouden florijnen gestolen. De buit ligt verdeeld over kluizen in de buurt. De crew (voortvluchtig, `fox`)
   haalt hem op; de recherche (`hun`) jaagt en onderzoekt onderweg sporen. Lynx belt de crew, inspecteur Brandt de recherche.
   De jarige is "het brein" achter de roof (alleen in het verhaal: ze kan in elk team zitten). Na de ronde wisselen de kanten.
   Score in florijnen: elke geopende kluis is 1 florijn (alles leeg: 2 extra); een aanhouding kost de crew 1 florijn en levert de recherche er 1 op.
   Beleving: titelkaart bij het begin van een ronde (cine), oproepen met ondertiteling (call), meldingen bovenin (radio) die ook in het
   berichtenscherm komen (G.loc.feed), en berichten die met de klok meelopen (beats).

   Hoe de telefoons samenwerken (geen server met geheugen, dus alles is "stand", geen losse berichten die kwijt kunnen raken):
   - De telefoon die het spel maakt (team 0) is de baas over `cfg`: instellingen, punten, ronde, klok. Hij stuurt cfg om de paar seconden.
   - Elke telefoon stuurt om de 4 seconden zijn eigen `slice`: positie, geopende kluizen, aanhoudingen, telefoon uit/vals signaal/stoorzender, berichtjes.
   - Wat de ander ziet (peiling of live) bepaalt elke telefoon zelf uit die stand. De spelleider ziet altijd alles.
   Opslag: localStorage "ss_gz" (herladen = verder spelen), "ss_gz_set" (instellingen),
   "ss_gz_ph" (foto's van dit toestel). Testhaak: ?debug → window.GZ_DBG. */
(function(){
"use strict";
var MW=window.MW,LS=MW.LS,Wk=MW.Walk,Net=window.GZNet,Puz=window.GZPuz,esc=MW.esc||function(s){return String(s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})};
var $=function(s){return document.querySelector(s)},KEY="ss_gz",now=function(){return Date.now()};
/* Bouwnummer van de spelregels en opdrachten. Twee telefoons met een ander nummer spelen niet samen: de nieuwste zegt wie moet verversen. */
var BUILD=4;
var G=null,net=null,map=null,W={ways:[]},P={x:0,y:0,acc:0},tgt=null,netUp=0,pz=null,sendT=0,cfgT=0,lastBeat=0,audioOk=false;
var ALLPROPS=Object.keys(Puz.PROPS),DEF={name:"Floor",team:"",dur:60,ping:3,n:10,R:350,swap:1,lock:"",size:4,props:ALLPROPS},DURS=[30,45,60,75],NS={30:6,45:8,60:10,75:12};
/* bij elke kluis hoort driekwart spoor: 6 kluizen → 5 sporen, 8 → 6, 10 → 8, 12 → 9 */
function leads(n){return Math.max(4,Math.round(n*.75))}
var BOSS={fox:{w:"Lynx",a:"L",r:"jullie contact",t:"LYNX"},hun:{w:"Inspecteur Brandt",a:"B",r:"teamleider recherche",t:"BRANDT"},gm:{w:"De spelleider",a:"S",r:"regie",t:"REGIE"}};
/* ---------- beelden (games/gezocht/img): portretten, titelkaarten, de florijn, emblemen en één beeld per opdracht.
   Laadt er een niet, dan blijft de getekende versie staan: het spel wacht nergens op een plaatje. ---------- */
var IMG=Puz.img,FACE={LYNX:"lynx",BRANDT:"brandt"},PORT={fox:"lynx",hun:"brandt"},EMB={fox:"embleem-crew",hun:"embleem-recherche"},artOk={},preQ=[],preOn=false;
function art(n){return IMG+n+".webp"}
function imgTag(n,cls){return'<img class="'+cls+'" src="'+art(n)+'" alt="" onerror="this.remove()">'}
/* het gezicht bij een afzender: alleen bij Lynx en Brandt (teams kiezen hun eigen naam, dus geen losse opzoeking) */
function faceOf(f){return Object.prototype.hasOwnProperty.call(FACE,f)?FACE[f]:""}
/* Vast ophalen op de achtergrond, één tegelijk: buiten is het internet traag en dan staat het beeld er al als het nodig is. */
function preload(list){try{if(navigator.connection&&navigator.connection.saveData)return}catch(e){}
  list.forEach(function(n){if(n&&!artOk[n]&&preQ.indexOf(n)<0)preQ.push(n)});if(!preOn)preNext()}
function preNext(){var n=preQ.shift();if(!n){preOn=false;return}preOn=true;artOk[n]=2;var im=new Image();im.onload=function(){artOk[n]=1;preNext()};im.onerror=function(){artOk[n]=0;preNext()};im.src=art(n)}
/* de beelden van deze ronde voor dit team: de opdrachten die het tegenkomt, en het slot */
function roundArt(me){var k=me==="fox"?"c":me==="hun"?"m":"",L=k?spotsOf(k).map(function(s){return"op-"+String(Puz.fit(kindOf(s),G.loc.size||4)).toLowerCase()}):[];
  return(me==="fox"?["gepakt"]:[]).concat(L.filter(function(x,i){return L.indexOf(x)===i}),["buit"])}
/* de florijn als munt bij de score: pas als het plaatje er is, anders blijft het teken ƒ staan */
(function(){var f=new Image();f.onload=function(){artOk.florijn=1;document.documentElement.classList.add("hasFl")};f.src=art("florijn")})();
var TXT={
  lead:"Vannacht is de kluis van de Nationale Bank leeggehaald. De buit: een kist vol gouden florijnen. De crew van {name} heeft alles verdeeld over kluizen in deze buurt en haalt het vandaag op. De recherche weet dat. De ene ronde ben je voortvluchtig, de andere ronde jaag je. Wie de meeste florijnen heeft, krijgt de code van de kist.",
  foxBrief:["Lynx hier. Ik zeg het één keer.","De buit ligt in {k} kluizen in deze buurt. In elke kluis ligt één gouden florijn.","Elke kluis is beveiligd. Je krijgt hem alleen open met de hele crew. Tel eerst af: ieder een nummer.","{pingF}","Jullie hebben {h} seconden voorsprong. Word je getikt, dan ben je een florijn kwijt en sta je vast."],
  foxBrief2:["Lynx. Nieuwe ronde, nieuwe crew: jullie werken nu voor mij.","De recherche van daarnet kent onze trucs. Wees slimmer. {k} nieuwe kluizen, in elke kluis één florijn.","{pingF}","{h} seconden voorsprong. Ga."],
  hunBrief:["Inspecteur Brandt. Opletten.","Vannacht zijn de gouden florijnen gestolen. Het brein achter de roof: {name}.","De buit ligt in {k} kluizen in deze buurt. De crew haalt hem nu op.","{pingH} Onderzoek onderweg de blauwe sporen. Elk spoor levert een extra peiling, een tip of een stoorzender op. Tel eerst af: ieder een nummer.","Over {h} seconden begint de jacht. Tik ze aan en druk op Aanhouden."],
  hunBrief2:["Brandt. Nieuwe ronde: jullie zijn nu de recherche.","Jullie weten hoe een crew denkt. Gebruik dat.","{pingH} Onderzoek de blauwe sporen.","Over {h} seconden begint de jacht."],
  pingF:["De recherche peilt jullie telefoon uit, elke {p} minuten. Dan zien ze waar jullie zijn.","De recherche kijkt live mee met jullie telefoon. Blijf bewegen."],
  pingH:["Wij peilen hun telefoon uit, elke {p} minuten.","Hun telefoon staat aan: je ziet ze live op de kaart."],
  msgs:{fox:["Te laat.","Zoek maar.","Koud. IJskoud.","Wij zwaaien even.","Weer een florijn rijker.","Kijk maar op je kaart. Daar zijn we al weg."],hun:["We zien jullie.","Jullie telefoon verraadt alles.","Kijk eens achter je.","Nog even en je staat vast.","Wij weten waar je heen gaat.","Rennen helpt niet."]},
  gmCalls:["Kom allemaal terug naar de start.","Strafronde: tien kniebuigingen met het hele team.","Drinkpauze. Blijf staan waar je bent.","Nog even volhouden. Jullie doen het goed.","Blijf op de stoep en loop bij het oversteken."],
  news:["112-nieuws: grote politie-inzet in de buurt na de florijnenroof.","Nieuws: de Nationale Bank looft een beloning uit voor de gouden tip.","Buurtapp: ‘Wie zijn die groepjes die hier rondrennen?’","Nieuws: nog geen spoor van de gestolen florijnen.","112-nieuws: politiehelikopter gezien boven de wijk.","Buurtapp: ‘Er staat iemand met een zaklamp te seinen op het plein.’",
    "Nieuws: de burgemeester noemt de florijnenroof ‘brutaal en slim’.","Buurtapp: ‘Bij ons in de straat lag net een kaartje met een code. Is iemand iets kwijt?’","112-nieuws: afzetlint bij de Nationale Bank. De recherche doet sporenonderzoek.","Nieuws: getuigen zagen vannacht een bestelbus hard wegrijden.","Buurtapp: ‘Alle honden in de buurt blaffen. Wat is hier aan de hand?’","Nieuws: volgens de politie is de buit nog in de wijk."]
};
/* pictogrammen voor de knoppen */
function ico(d){return'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+d+'"/></svg>'}
var IC={off:ico("M12 20h.01M8.5 16.4a5 5 0 0 1 7 0M5 12.9a10 10 0 0 1 14 0M2 9.3a15 15 0 0 1 20 0M3 3l18 18"),decoy:ico("M12 21s-6-5.6-6-10a6 6 0 0 1 12 0c0 4.4-6 10-6 10zM10.2 9.2a2 2 0 1 1 2.8 1.9c-.6.3-1 .7-1 1.4M12 15v.2"),scan:ico("M12 12l6.4-6.4M12 3a9 9 0 1 0 9 9M12 7.5a4.5 4.5 0 1 0 4.5 4.5"),tip:ico("M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z"),jam:ico("M13 2L4 14h7l-1 8 9-12h-7z"),msg:ico("M4 5h16v11H9l-5 4z"),test:ico("M9 3h6M10 3v6l-5 9a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3l-5-9V3"),phone:ico("M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"),pause:ico("M8 5v14M16 5v14"),play:ico("M7 4l13 8-13 8z"),check:ico("M4 12l5 5L20 6"),stop:ico("M6 6h12v12H6z")};
function msgBtn(){var u=G.loc.unread||0;return'<button type="button" data-a="msg"'+(u?' class="new"':"")+'>'+IC.msg+"<small>Berichten</small>"+(u?"<i>"+u+"</i>":"")+"</button>"}
function fill(s,o){return s.replace(/\{(\w+)\}/g,function(m,k){return o[k]!=null?o[k]:m})}
function alias(n){return String(n||"Floor").trim()||"Floor"}
function fl(n){return'<i class="cn">ƒ</i>'+n}
function save(){if(G)LS.set(KEY,G)}
function rid(){return Math.random().toString(36).slice(2,9)}
function mmss(ms){ms=Math.max(0,ms);var s=Math.ceil(ms/1000);return Math.floor(s/60)+":"+("0"+s%60).slice(-2)}
function ago(ms){var s=Math.round(ms/1000);return s<60?s+" s":Math.round(s/60)+" min"}
function showScreen(id){["home","lobby","play"].forEach(function(k){$("#"+k).hidden=k!==id});if(id==="play"&&map){map.resize()}}
function beep(f,d){Wk.beep(f,d)}
Puz.fx.beep=beep;Puz.fx.buzz=Wk.buzz;

/* ---------- rollen en stand ---------- */
function C(){return G&&G.cfg}
function foxTeam(r){return (r==null?C().round:r)%2}
function role(){return G.role==="gm"?"gm":G.team===foxTeam()?"fox":"hun"}
function other(){return G.role==="gm"?null:G.oth[1-G.team]||null}
function sliceOf(t){return G.role!=="gm"&&t===G.team?G.sl:G.oth[t]||null}
function rd(s,r){return s&&s.r&&s.r[r==null?C().round:r]||{done:[],masts:[],caught:[]}}
function tookN(d){return d.caught.filter(function(x){return x&&x.took}).length}
function T(){var c=C();return{head:(c.demo?20:c.head)*1000,freeze:(c.demo?25:120)*1000,immune:(c.demo?25:120)*1000,smoke:(c.demo?45:120)*1000,decoy:(c.demo?60:150)*1000,jam:(c.demo?25:45)*1000,near:c.demo?55:30,tag:c.demo?80:50,beat:30}}
function elapsed(){var c=C();return c.t0?((c.pauseAt||now())-c.t0):0}
function remain(){return C().dur*60000+T().head-elapsed()}
function headLeft(){return T().head-elapsed()}
function playing(){return C().phase==="play"&&!C().pauseAt}
/* florijnen per team: geopende kluizen min in beslag genomen florijnen (plus 2 als alles leeg is) voor de crew, 1 per aanhouding voor de recherche */
function scores(){var c=C(),pts=[0,0],det=[];for(var r=0;r<=c.round&&r<(c.swap?2:1);r++){if(c.phase==="lobby")break;var f=foxTeam(r),d=rd(sliceOf(f),r),pc=d.done.length,bn=pc>=c.n?2:0,ct=d.caught.length,tk=tookN(d);pts[f]+=pc-tk+bn;pts[1-f]+=ct;det.push({r:r,fox:f,pieces:pc,bonus:bn,catches:ct,took:tk})}return{pts:pts,det:det}}
function tname(t){var s=sliceOf(t);return (s&&s.name)||C().tn[t]||("Team "+(t+1))}
function spotsOf(k){return C().spots.filter(function(s){return s.k===k})}
function freshPos(s){return s&&s.pt&&now()-s.pt<(C().demo?20000:45000)}
function dist(a,b){return Math.hypot(a.x-b.x,a.y-b.y)}
function story(){var c=C(),p={p:c.ping};return{k:c.n,h:c.demo?20:c.head,code:c.name,name:c.name,pingF:fill(TXT.pingF[c.ping?0:1],p),pingH:fill(TXT.pingH[c.ping?0:1],p)}}

/* ---------- oproepen (Lynx belt de crew, Brandt de recherche), meldingen, hartslag ---------- */
var callQ=[],callOn=false,ringIv=null,callTo=null,callKill=null;
function say(t){try{window.MMVoice&&MMVoice.say(t)}catch(e){}}
/* berichten: alles wat bovenin voorbijkomt staat ook in het berichtenscherm (G.loc.feed) */
function hhmm(t){var d=new Date(t);return("0"+d.getHours()).slice(-2)+":"+("0"+d.getMinutes()).slice(-2)}
function sender(){var me=G&&C()?role():"fox";return me==="gm"?BOSS.gm.t:me==="fox"?BOSS.fox.t:"MELDKAMER"}
function log(text,kind,from,mine){if(!G||!G.loc)return;var f=G.loc.feed=G.loc.feed||[];f.push({t:now(),x:text,k:kind||"",f:from||"",me:mine?1:0});if(f.length>40)f.shift();if(!mine)G.loc.unread=(G.loc.unread||0)+1}
function radio(text,kind,from){from=from||sender();var e=$("#radio");var fc=faceOf(from);e.innerHTML=(fc?imgTag(fc,"av"):"")+"<b>"+esc(from)+"</b><span>"+esc(text)+"</span>";e.className=(kind||"")+(fc?" pic":"");e.hidden=false;log(text,kind,from);beep(740,.09);setTimeout(function(){beep(990,.12)},110);Wk.buzz(120);clearTimeout(radio.t);radio.t=setTimeout(function(){e.hidden=true},7000)}
function call(lines,who){if(typeof lines==="string")lines=[lines];who=who||role();var B=BOSS[who]||BOSS.fox;
  if(pz||!$("#hold").hidden&&$("#hold").dataset.k==="catch"){radio(lines.join(" "),"call",B.t);return}
  log(lines.join(" "),"call",B.t);callQ.push({l:lines,b:B,w:BOSS[who]?who:"fox"});if(!callOn&&!cineOn)nextCall()}
function nextCall(){var c=callQ.shift(),el=$("#call"),tm=[];if(!c){callOn=false;el.hidden=true;return}callKill=function(){tm.forEach(clearTimeout)};callOn=true;el.hidden=false;el.scrollTop=0;el.className="ring "+c.w;
  /* het portret komt alleen in beeld terwijl de telefoon nog gaat: midden in een gesprek verspringt er niets */
  var pic=false,PP=$("#callP"),pn=PORT[c.w],seen=function(){return PP.complete&&PP.naturalWidth>0};
  PP.onload=function(){if(el.classList.contains("ring")){pic=true;el.classList.add("pic")}};PP.onerror=function(){pic=false;el.classList.remove("pic")};
  if(pn){if(PP.dataset.n!==pn||!seen()){PP.dataset.n=pn;PP.src=art(pn)}if(seen()){pic=true;el.classList.add("pic")}}else{PP.dataset.n="";PP.removeAttribute("src")}
  $("#callW").textContent=c.b.w;$("#callF").textContent=c.b.a;$("#callR").textContent=c.b.r;$("#callE").textContent="Inkomend gesprek";$("#callT").innerHTML="";$("#callA").textContent="Opnemen";
  var ring=function(){beep(880,.16);setTimeout(function(){beep(660,.16)},190);Wk.buzz([180,120,180])};ring();clearInterval(ringIv);ringIv=setInterval(ring,1300);
  var answer=function(){clearInterval(ringIv);clearTimeout(callTo);el.className="talk "+c.w+(pic?" pic":"");$("#callE").textContent="In gesprek";var T=$("#callT"),at=0;T.innerHTML=c.l.map(function(x){return"<p>"+esc(x)+"</p>"}).join("");say(c.l.join(" "));$("#callA").textContent="Ophangen";el.classList.toggle("long",el.scrollHeight>el.clientHeight+2);
    /* ondertiteling: de regels lichten één voor één op, ongeveer in het tempo van de stem */
    c.l.forEach(function(x,i){tm.push(setTimeout(function(){[].forEach.call(T.children,function(p,j){p.classList.toggle("now",j<=i)});
      /* past de tekst niet op het scherm, dan schuift de regel die nu klinkt boven de knop */
      var p=T.children[i],f=$("#callA").getBoundingClientRect();if(p&&el.classList.contains("long")){var q=p.getBoundingClientRect();if(q.bottom>f.top-16)el.scrollTop+=q.bottom-f.top+22}},at));at+=650+x.length*50});
    tm.push(setTimeout(function(){el.classList.add("done")},at));
    $("#callA").onclick=function(){tm.forEach(clearTimeout);try{MMVoice.hush()}catch(e){}nextCall()}};
  $("#callA").onclick=answer;clearTimeout(callTo);callTo=setTimeout(answer,7000)}
/* Begint er een nieuwe ronde terwijl het vorige gesprek nog openstaat, dan gaat dat gesprek dicht: anders speelt de titelkaart erachter. */
function callOff(){callQ=[];if(!callOn)return;clearInterval(ringIv);clearTimeout(callTo);if(callKill)callKill();callOn=false;$("#call").hidden=true;try{MMVoice.hush()}catch(e){}}
/* titelkaart: schermvullend, een paar tellen, tikken slaat over. Oproepen wachten tot hij weg is. */
var cineOn=false,cineT=null;
function cineArt(el,cls){var I=$("#cineP"),E=$("#cineE"),n=cls==="fox"?"ronde-crew":cls==="hun"?"ronde-recherche":"",em=EMB[cls],t0=now(),seen=function(){return I.complete&&I.naturalWidth>0};
  /* komt het beeld te laat binnen, dan blijft de kaart zoals hij is: halverwege verspringen is erger dan geen beeld */
  I.onload=function(){if(cineOn&&now()-t0<900)el.classList.add("art")};I.onerror=function(){el.classList.remove("art")};
  if(n){if(I.dataset.n!==n||!seen()){I.dataset.n=n;I.src=art(n)}if(seen())el.classList.add("art")}else{I.dataset.n="";I.removeAttribute("src")}
  E.hidden=!em;if(em){E.onerror=function(){E.hidden=true};if(E.dataset.n!==em){E.dataset.n=em;E.src=art(em)}}}
function cine(a,b,c2,d,cls,then){var el=$("#cine");cineOn=true;el.className=cls||"";cineArt(el,cls);$("#cineA").textContent=a;$("#cineB").textContent=b;$("#cineC").textContent=c2;$("#cineD").textContent=d;el.hidden=false;beep(196,.6);setTimeout(function(){beep(294,.5)},750);Wk.buzz(200);
  var end=function(){if(!cineOn)return;cineOn=false;clearTimeout(cineT);el.hidden=true;if(then)then();if(callQ.length&&!callOn)nextCall()};
  clearTimeout(cineT);cineT=setTimeout(end,PORT[cls]?5600:4400);el.onclick=end}
function cineOff(){if(cineOn){cineOn=false;clearTimeout(cineT);$("#cine").hidden=true}}
function heartbeat(d){var t=T(),gap=350+850*Math.max(0,Math.min(1,(d-10)/(t.beat-10)));if(now()-lastBeat<gap)return;lastBeat=now();beep(150,.07);setTimeout(function(){beep(120,.09)},130);Wk.buzz([45,90,60]);
  var p=$("#play");p.classList.remove("beat");void p.offsetWidth;p.classList.add("beat")}

/* ---------- koppeling ---------- */
/* netT0: sinds wanneer er geen enkele lijn open is. Duurt dat lang, dan ligt het meestal aan wifi die de poorten dichthoudt (school, werk). */
var netT0=0,NOLINE="Geen lijn naar buiten. Zit je op wifi van school of werk? Zet wifi uit en gebruik mobiel internet.";
function noLine(){return !netUp&&netT0>0&&now()-netT0>12000}
function connect(){if(net)return Promise.resolve(net);netT0=now();setTimeout(netDot,13000);return Net.open(G.code,{onMsg:onMsg,onState:function(s){if(s.up)netT0=0;else if(!netT0){netT0=now();setTimeout(netDot,13000)}netUp=s.up;netDot()}}).then(function(n){net=n;return n})}
function netDot(){var b=$("#mNet");if(b)b.className=netUp?"ok":"";var l=$("#lNet");if(l&&G)l.textContent=netUp?"Verbonden ("+netUp+" van 3 lijnen open).":noLine()?NOLINE:(net&&net.local()?"Nog geen lijn naar buiten. Even geduld…":"Verbinden…")}
function pushSlice(force){if(!net||!G)return;if(!force&&now()-sendT<3800)return;sendT=now();var s=G.sl;if(G.role!=="gm"){s.x=Math.round(P.x);s.y=Math.round(P.y);s.pt=P.ok?now():s.pt||0;s.acc=Math.round(P.acc||0)}s.t=now();net.send({k:"s",s:s});save()}
function pushCfg(force){if(!net||G.role!=="host")return;if(!force&&now()-cfgT<5000)return;cfgT=now();net.send({k:"c",c:G.cfg})}
function bump(){G.cfg.v=(G.cfg.v||0)+1;save();pushCfg(true)}
function onMsg(m){if(!G||!m)return;
  if(m.k==="c"&&G.role!=="host"){if((m.c.b||1)!==BUILD){Wk.loading("");quitLocal((m.c.b||1)>BUILD?"Deze telefoon heeft een oudere versie van het spel. Ververs de pagina en doe opnieuw mee.":"De telefoon die het spel maakte heeft een oudere versie. Ververs daar de pagina en maak een nieuw spel.");return}
    var first=!G.cfg,old=G.cfg;if(!old||m.c.v>=old.v){G.cfg=m.c;save();if(first)onFirstCfg();else onCfgChange(old)}}
  else if(m.k==="s"&&m.s&&m.s.id!==G.sl.id){var key=m.s.team==="gm"?"gm":m.s.team;if(key===G.team&&G.role!=="gm")return;var prev=G.oth[key];if(prev&&prev.t>m.s.t)return;G.oth[key]=m.s;m.s.rx=now();if(G.cfg)onSlice(key,m.s,prev)}
  else if(m.k==="hi"&&G.role==="host"){pushCfg(true);pushSlice(true)}}

/* wat er verandert als de ander iets doet */
function did(id){if(G.seen[id])return true;G.seen[id]=now();return false}
function onSlice(key,s,prev){var c=C();if(!c)return;
  if(key==="gm"){(s.cmds||[]).forEach(function(cmd){if(now()-cmd.t>120000||did(cmd.c))return;gmCmd(cmd)});return}
  if(G.role==="gm"){paint();return}
  (s.msgs||[]).forEach(function(m){if(now()-m.t>60000||did(m.c))return;radio((TXT.msgs[role()==="fox"?"hun":"fox"]||[])[m.n]||"…","",tname(key))});
  if(c.phase!=="play")return;var me=role();
  if(me==="fox"){
    if(s.catchReq&&now()-s.catchReq.t<40000&&!did(s.catchReq.c))askCaught(s.catchReq.c);
    if(s.jamU&&s.jamU>now()&&!did("jam"+s.jamU))radio("Ze storen je kaart. Even op gevoel.","warn");
    if(s.scanT&&now()-s.scanT<30000&&!did("scan"+s.scanT))radio("Extra peiling. Ze weten nu waar jullie zijn.","ping");
    var pm=rd(prev).masts.length,nm=rd(s).masts.length;if(prev&&nm>pm&&!did("mast"+c.round+":"+nm))radio("‘Spoor "+nm+" van de "+spotsOf("m").length+" rond. We komen dichterbij.’","","ONDERSCHEPT")}
  else{
    if(s.catchAns&&!did("ans"+s.catchAns.c)){G.loc.wait=0;if(s.catchAns.ok){call(["Brandt.",s.catchAns.took?"Aanhouding gelukt. Eén florijn in beslag genomen.":"Aanhouding gelukt. Ze hadden nog niets bij zich: deze florijn is voor jullie.","Laat ze nu gaan en neem afstand. Zo zijn de regels."]);beep(880,.3)}else{G.loc.cool=now()+30000;radio("De crew zegt: niet getikt. Je moet ze echt aanraken.","warn")}}
    var pd=rd(prev).done.length,nd=rd(s).done.length;if(prev&&nd>pd&&!did("pc"+c.round+":"+nd))radio("Alarm: kluis "+nd+" van de "+c.n+" is leeg.","warn");
    if(s.smokeU&&s.smokeU>now()&&!did("smk"+s.smokeU))radio("Signaal weg. De crew heeft de telefoon uitgezet.","warn")}
  save();paint()}
function gmCmd(cmd){var c=C();
  if(cmd.k==="call"){if(G.role==="gm")return;var to=cmd.to;if(to===2||(to===0&&role()==="fox")||(to===1&&role()==="hun"))call(["De spelleider.",cmd.text],"gm")}
  else if(G.role==="host"){if(cmd.k==="pause"&&c.phase==="play"&&!c.pauseAt){c.pauseAt=now();bump()}
    else if(cmd.k==="resume"&&c.pauseAt){c.t0+=now()-c.pauseAt;c.pauseAt=null;bump()}
    else if(cmd.k==="end"&&c.phase==="play")endRound("gm");else if(cmd.k==="next"&&c.phase==="break")startRound(1)}
  if(cmd.k==="award"&&role()==="fox"&&c.phase==="play")caught(true)}

/* ---------- cfg komt binnen / verandert (niet-host) ---------- */
function onFirstCfg(){Wk.loading("De kaart ophalen…");loadWorld().then(function(){Wk.loading("");enter()})}
function onCfgChange(old){var c=C();if(!old)return;
  if(c.phase==="play"&&(old.phase!=="play"||old.round!==c.round))beginRound();
  else if(c.phase==="break"&&old.phase==="play")roundOver();
  else if(c.phase==="end"&&old.phase!=="end")roundOver();
  else if(c.phase==="over"){quitLocal("Het spel is afgesloten.")}
  else if(!!c.pauseAt!==!!old.pauseAt)radio(c.pauseAt?"Pauze. Blijf staan waar je bent.":"Het spel gaat verder.","",BOSS.gm.t);
  paint();if($("#lobby").hidden===false)lobby()}

/* ---------- wereld ---------- */
var DEMO=[["park","Het Stadsbos"],["kerk","De Oude Toren"],["winkel","De Nachtwinkel"],["halte","Halte Noord"],["school","Het Sportveld"],["bieb","Het Archief"],["kunst","Het Standbeeld"],["cafe","De Snackbar"],["post","Het Postkantoor"],["park","Het Skatepark"],["bankje","De Fietsenstalling"],["tank","De Garage"],["bank","De Nationale Bank"]];
function loadWorld(){var c=C();if(c.demo){var d=Wk.demoWorld(DEMO),NL={"Thames":"De Vliet","Strand Lane":"Havenstraat","Oxbridge Street":"Stationsweg","Shaftesbury Row":"Kluisstraat","Nightingale Road":"Seinpad","Lantern Mews":"Lantaarnsteeg","Embankment":"Kade","Southbank Walk":"Zuidkade","Lantern Bridge":"Lantaarnbrug","Nightingale Bridge":"Seinbrug","Ironmonger Bridge":"Smidsbrug","Borough Road":"Burchtweg","Kennington Lane":"Bankstraat","Piccadilly Circle":"Het Rondje"};d.ways.forEach(function(w){if(NL[w.n])w.n=NL[w.n]});W={ways:d.ways,pois:d.pois};return Promise.resolve(W)}
  return Wk.fetchWorld({lat:c.origin.lat,lon:c.origin.lon,R:c.R,status:function(){}}).then(function(w){W=w;if(w.later)w.later.then(function(ws){if(ws)W.ways=ws});return W},function(){W={ways:[],pois:[]};return W})}
function makeSpots(seed,n,R,props){var r=Wk.rngOf(seed),m=leads(n),sp=Wk.pickSpots(W.pois||[],W.ways||[],R,n+m,r,"Hoek"),ord=Wk.shuffle(sp.map(function(_,i){return i}),r),dl=Puz.deal(props,n,r,m),NM={kerk:"De kerk",hotel:"Het hotel",bank:"De bank",apotheek:"De apotheek",cafe:"Het café",bieb:"De bieb",park:"Het park",school:"De school",kunst:"Het kunstwerk",tank:"Het tankstation",winkel:"De winkel",halte:"De bushalte",post:"De brievenbus",bankje:"Het bankje",hoek:"De straathoek"};
  return ord.map(function(ix,i){var p=sp[ix],code=i<n,j=code?i:i-n;return{id:(code?"c":"m")+(j+1),k:code?"c":"m",x:p.x,y:p.y,pz:code?[dl[0].c[j],dl[1].c[j]]:[dl[0].m[j%m],dl[1].m[j%m]],name:p.name||NM[p.type]||"Het punt"}})}

/* ---------- start: nieuw spel, meedoen, spelleider ---------- */
function freshG(roleK,code,team,name){return{role:roleK,code:Net.norm(code),team:team,cfg:null,at:now(),sl:{id:rid(),team:team,name:name||"",x:0,y:0,pt:0,r:[{done:[],masts:[],caught:[]},{done:[],masts:[],caught:[]}],msgs:[],cmds:[]},oth:{},seen:{},loc:{inv:{smoke:0,decoy:0,scan:0,jam:0,tip:0},tips:[],snap:null,pk:0,wait:0,cool:0,size:4}}}
function seg(id,opts,val){return'<div class="seg s'+opts.length+'" id="'+id+'">'+opts.map(function(o){return'<button type="button" data-v="'+o[0]+'" aria-pressed="'+(String(o[0])===String(val))+'">'+o[1]+(o[2]?"<small>"+o[2]+"</small>":"")+'</button>'}).join("")+"</div>"}
function segVal(id){var b=document.querySelector("#"+id+' [aria-pressed="true"]');return b?b.dataset.v:null}
function bindSegs(root){root.querySelectorAll(".seg").forEach(function(s){s.onclick=function(e){var b=e.target.closest("button");if(!b)return;[].forEach.call(s.children,function(x){x.setAttribute("aria-pressed",x===b)})}})}
function settings(){var d=LS.get("ss_gz_set",null)||{},o={};Object.keys(DEF).forEach(function(k){o[k]=d[k]!=null?d[k]:DEF[k]});if(!Array.isArray(o.props))o.props=ALLPROPS;
  /* instellingen van een oudere versie (rondes van 25 minuten, 5 kluizen) passen niet meer */
  if(DURS.indexOf(+o.dur)<0){o.dur=DEF.dur;o.n=DEF.n}if([6,8,10,12].indexOf(+o.n)<0)o.n=NS[o.dur]||DEF.n;return o}
function newGame(){var d=settings();
  var b=Wk.sheet('<span class="eyebrow">Nieuw spel</span><h2>Instellingen</h2><p class="note">Maak het spel op de telefoon van het team dat als crew begint.</p>'+
    '<label class="fld">Naam van de jarige<input class="inp" id="sName" maxlength="16" value="'+esc(d.name)+'" autocomplete="off"></label>'+
    '<label class="fld">Naam van jullie team<input class="inp" id="sTeam" maxlength="16" value="'+esc(d.team&&d.team!=="Team "+d.name?d.team:"Team 1")+'" autocomplete="off"></label>'+
    '<p class="lbl">Met hoeveel kinderen zijn jullie in dit team?</p>'+seg("sSize",[[2,"2"],[3,"3"],[4,"4"],[5,"5"],[6,"6"]],d.size)+
    '<p class="lbl">Wat heeft elk team bij zich?</p><div class="chk" id="sProps">'+ALLPROPS.map(function(k){var p=Puz.PROPS[k];return'<label><input type="checkbox" data-p="'+k+'"'+(d.props.indexOf(k)>=0?" checked":"")+'><span>'+p.i+" "+esc(p.n)+'</span></label>'}).join("")+'</div>'+
    '<p class="note">Heb je iets niet? Haal het vinkje weg, dan slaat het spel die opdrachten over. <a href="gezocht-kaart.html" target="_blank" rel="noopener">Bekijk en print de uitrusting en het dossier</a>.</p>'+
    '<p class="lbl">Hoe lang duurt een ronde?</p>'+seg("sDur",[[30,"30 min"],[45,"45 min"],[60,"60 min"],[75,"75 min"]],d.dur)+
    '<p class="lbl">Hoe zien de teams elkaar?</p>'+seg("sPing",[[0,"Altijd","live"],[2,"Peiling","elke 2 min"],[3,"Peiling","elke 3 min"],[5,"Peiling","elke 5 min"]],d.ping)+
    '<p class="lbl">Aantal kluizen (één florijn per kluis)</p>'+seg("sN",[[6,"6"],[8,"8"],[10,"10"],[12,"12"]],d.n)+'<p class="note" id="sNn"></p>'+
    '<p class="lbl">Speelgebied rond de plek waar je nu staat</p>'+seg("sR",[[250,"Klein","±250 m"],[350,"Normaal","±350 m"],[500,"Groot","±500 m"]],d.R)+
    '<p class="lbl">Na de ronde van kant wisselen?</p>'+seg("sSwap",[[1,"Ja","twee rondes"],[0,"Nee","één ronde"]],d.swap)+
    '<label class="fld">Code van het slot op de kist met de buit (mag leeg)<input class="inp" id="sLock" maxlength="8" inputmode="numeric" value="'+esc(d.lock)+'" autocomplete="off" placeholder="bijv. 416"></label>'+
    '<button class="btn" id="sGo">Maak het spel (buiten, met gps)</button><button class="btn ghost dk" id="sDemo">Testspel met deze instellingen (zonder lopen)</button><button class="btn ghost dk" id="sX">Terug</button>');
  bindSegs(b);b.querySelector("#sX").onclick=Wk.closeSheet;
  /* een langere ronde krijgt vanzelf meer kluizen; daarna mag je het aantal nog zelf kiezen */
  var note=function(){var n=+segVal("sN");b.querySelector("#sNn").textContent="Bij "+n+" kluizen horen "+leads(n)+" sporen voor de recherche. Reken op ongeveer zes minuten per kluis."};
  b.querySelector("#sDur").addEventListener("click",function(e){var x=e.target.closest("button");if(!x)return;var n=NS[x.dataset.v];[].forEach.call(b.querySelectorAll("#sN button"),function(y){y.setAttribute("aria-pressed",String(y.dataset.v)===String(n))});note()});
  b.querySelector("#sN").addEventListener("click",function(){setTimeout(note,0)});note();
  var go=function(demo){var s={name:(b.querySelector("#sName").value||"Floor").trim()||"Floor",team:b.querySelector("#sTeam").value.trim(),dur:+segVal("sDur"),ping:+segVal("sPing"),n:+segVal("sN"),R:+segVal("sR"),swap:+segVal("sSwap"),lock:b.querySelector("#sLock").value.trim(),size:+segVal("sSize"),
      props:[].map.call(b.querySelectorAll("#sProps input:checked"),function(x){return x.dataset.p})};
    LS.set("ss_gz_set",s);Wk.closeSheet();create(s,demo)};
  b.querySelector("#sGo").onclick=function(){go(false)};b.querySelector("#sDemo").onclick=function(){go(true)}}
function create(s,demo){unlockAudio();var code=Net.newCode();G=freshG("host",code,0,s.team||"Team 1");G.loc.size=s.size||4;LS.del("ss_gz_ph");
  var mk=function(origin){G.cfg={v:1,b:BUILD,name:s.name,dur:s.dur,ping:s.ping,n:s.n,R:demo?450:s.R,swap:!!s.swap,lock:s.lock,demo:!!demo,origin:origin,head:90,seed:(Math.random()*1e9)|0,props:s.props||ALLPROPS,spots:[],phase:"lobby",round:0,t0:0,pauseAt:null,tn:[G.sl.name,""]};
    return loadWorld().then(function(){G.cfg.spots=makeSpots(G.cfg.seed,s.n,G.cfg.R,G.cfg.props);var nc=spotsOf("c").length;if(nc&&nc<G.cfg.n)G.cfg.n=nc;save();Wk.loading("");return connect()}).then(function(){enter()},function(e){Wk.loading("");fail(e)})};
  if(demo){Wk.loading("Het testspel klaarzetten…");mk({lat:0,lon:0,kx:1,ky:1})}
  else{Wk.loading("Wachten op gps…");Wk.locate().then(function(p){var lat=p.coords.latitude,lon=p.coords.longitude;Wk.loading("De kaart ophalen…");mk({lat:lat,lon:lon,kx:111320*Math.cos(lat*Math.PI/180),ky:110540})},function(){Wk.loading("");G=null;status("Geen gps. Zet locatie aan voor deze pagina en probeer het opnieuw, of kies het testspel zonder lopen.")})}}
function fail(e){G=null;LS.del(KEY);status(e&&e.message==="nocrypto"?"Deze browser kan de koppeling niet versleutelen. Open de pagina via https in Chrome of Safari.":"Het spel kon niet worden klaargezet. Probeer het opnieuw.")}
function status(t){$("#status").textContent=t||""}
function joinSheet(gm){var pre=(location.hash.match(/c=([A-Za-z0-9-]+)/)||[])[1]||"";
  var b=Wk.sheet('<span class="eyebrow">'+(gm?"Spelleider":"Meedoen")+'</span><h2>'+(gm?"Meekijken met de spelcode":"Vul de spelcode in")+'</h2>'+
    '<p>De code staat op de telefoon die het spel heeft gemaakt.</p><input class="inp" id="jCode" maxlength="14" value="'+esc(pre?Net.show(pre):"")+'" placeholder="HCK-…-…" autocomplete="off" autocapitalize="characters">'+
    (gm?"":'<label class="fld">Naam van jullie team (jullie beginnen als recherche)<input class="inp" id="jTeam" maxlength="16" value="Team Bravo" autocomplete="off"></label>')+
    (gm?"":'<p class="lbl">Met hoeveel kinderen zijn jullie in dit team?</p>'+seg("jSize",[[2,"2"],[3,"3"],[4,"4"],[5,"5"],[6,"6"]],4))+'<p class="note" id="jMsg"></p><button class="btn" id="jGo">'+(gm?"Meekijken":"Meedoen")+'</button><button class="btn ghost dk" id="jX">Terug</button>');
  bindSegs(b);b.querySelector("#jX").onclick=Wk.closeSheet;
  b.querySelector("#jGo").onclick=function(){var code=Net.norm(b.querySelector("#jCode").value);if(!Net.valid(code)){b.querySelector("#jMsg").textContent="Een spelcode heeft negen tekens, bijvoorbeeld HCK-7K2-M4P.";return}
    unlockAudio();G=freshG(gm?"gm":"join",code,gm?"gm":1,gm?"Spelleider":(b.querySelector("#jTeam").value.trim()||"Team Bravo"));if(!gm)G.loc.size=+segVal("jSize")||4;LS.del("ss_gz_ph");save();Wk.closeSheet();Wk.loading("Zoeken naar het spel…");
    connect().then(function(){var tries=0,iv=setInterval(function(){if(!G||G.cfg){clearInterval(iv);return}net.send({k:"hi"});if(++tries>=8)$("#loadT").textContent=noLine()?NOLINE:"Nog geen spel gevonden. Staat de andere telefoon aan, met het spel open?";if(tries>40){clearInterval(iv);var nl=noLine();Wk.loading("");quitLocal(nl?NOLINE:"Geen spel gevonden met deze code.")}},1500);net.send({k:"hi"})},function(e){Wk.loading("");fail(e)})}}
function quitLocal(msg){cineOff();callQ=[];try{net&&net.close()}catch(e){}net=null;G=null;LS.del(KEY);Wk.stopWatch();closePz();showScreen("home");home();status(msg||"")}

/* ---------- binnenkomen: lobby of meteen het spel ---------- */
function enter(){startGps();ensureMap();var c=C();if(c.phase==="lobby")lobby();else{showScreen("play");if(c.phase==="play")fitMap();paint();if(c.phase!=="play")roundOver(true)}pushSlice(true);pushCfg(true)}
function startGps(){if(G.role==="gm")return;var c=C();if(c.demo){P.ok=true;if(!P.x&&!P.y){P.x=G.team?40:-40;P.y=30}return}
  Wk.watch(c.origin,P,function(){P.ok=true});}
function lobby(){showScreen("lobby");var c=C(),host=G.role==="host";$("#lCode").textContent=Net.show(G.code);
  var o=other(),on=function(s){return s&&s.rx&&now()-s.rx<15000};
  var rows=[0,1].map(function(t){var mine=G.role!=="gm"&&t===G.team,s=sliceOf(t),live=mine||on(s);return'<div class="team pic '+(t===0?"fox":"hun")+(live?" on":"")+'">'+imgTag(t===0?EMB.fox:EMB.hun,"em")+'<b>'+esc(tname(t)||"Team "+(t+1))+'</b><span>'+(t===0?"begint als crew":"begint als recherche")+(mine?" · dit zijn jullie":live?" · verbonden":" · nog niet verbonden")+'</span></div>'});
  if(G.oth.gm&&on(G.oth.gm))rows.push('<div class="team gm on"><b>Spelleider</b><span>kijkt mee</span></div>');
  var th=rows.join(""),LT=$("#lTeams");if(LT._h!==th){LT._h=th;LT.innerHTML=th}netDot();preload(["lynx","brandt","ronde-crew","ronde-recherche","embleem-crew","embleem-recherche"]);
  $("#lInfo").innerHTML='<b>Dit spel</b><span>'+c.n+' kluizen · '+spotsOf("m").length+' sporen · ronde van '+c.dur+' minuten'+(c.swap?" · daarna wisselen":"")+' · '+(c.ping?"peiling elke "+c.ping+" minuten":"jullie zien elkaar altijd")+(c.demo?" · testspel zonder lopen":"")+'</span>'+
    (host?'<span>Laat de andere telefoon meedoen met de spelcode. Daarna start jij de ronde. De crew krijgt '+(c.demo?20:c.head)+' seconden voorsprong.</span>':G.role==="gm"?'<span>Jij ziet straks beide teams en kunt ze bellen, pauzeren en een aanhouding toekennen.</span>':'<span>Wacht tot de andere telefoon de ronde start.</span>');
  var pr=c.props||[];$("#lProps").innerHTML='<b>Uitrusting per team</b>'+(pr.length?'<div class="chips">'+pr.map(function(k){var p=Puz.PROPS[k];return p?"<i>"+p.i+" "+esc(p.n)+"</i>":""}).join("")+'</div>':'<span>Dit spel gebruikt geen uitrusting.</span>')+'<span>Elk team heeft dit bij zich. <a href="gezocht-kaart.html" target="_blank" rel="noopener">Uitrusting en dossier</a></span>';
  $("#lStart").hidden=!host;$("#lStart").textContent=o&&on(o)?"Start ronde 1":"Start ronde 1 (het andere team is er nog niet)";
  $("#lMap").hidden=!host;$("#lMap").textContent="Bekijk de kaart en verleg punten"}
function share(){var url=location.origin+location.pathname+"#c="+G.code,txt="Doe mee met Gezocht, de jacht op "+alias(C().name)+". Spelcode "+Net.show(G.code);
  if(navigator.share){navigator.share({title:"Gezocht",text:txt,url:url}).catch(function(){})}else{try{navigator.clipboard.writeText(txt+" "+url);Wk.toast("Uitnodiging gekopieerd")}catch(e){Wk.toast(Net.show(G.code))}}}

/* ---------- rondes (host is de baas) ---------- */
function startRound(r){var c=C();c.round=r;c.phase="play";c.t0=now();c.pauseAt=null;bump();beginRound()}
function beginRound(){var c=C(),me=role();G.loc.snap=null;G.loc.pk=0;G.loc.tips=[];G.loc.wait=0;G.loc.cool=0;G.loc.inv={smoke:0,decoy:0,scan:0,jam:0,tip:0};G.loc.warn={};G.loc.nearOn=0;G.loc.pingAt=0;
  G.sl.smokeU=0;G.sl.decoy=null;G.sl.jamU=0;G.sl.freezeU=0;G.sl.immuneU=0;G.sl.catchReq=null;save();
  callOff();closePz();Wk.closeSheet();$("#hold").hidden=true;showScreen("play");fitMap();paint();pushSlice(true);
  var o=story(),L;
  cine("Zaak 1223 · de florijnenroof","Ronde "+(c.round+1),me==="fox"?"Jullie zijn de crew":me==="hun"?"Jullie zijn de recherche":"Regie",c.n+" kluizen · "+c.dur+" minuten · "+(c.ping?"peiling elke "+c.ping+" min":"live in beeld"),me);preload(roundArt(me));
  if(me==="fox"){L=(c.round?TXT.foxBrief2:TXT.foxBrief).slice();call(L.map(function(x){return fill(x,o)}))}
  else if(me==="hun")call((c.round?TXT.hunBrief2:TXT.hunBrief).map(function(x){return fill(x,o)}))}
function endRound(why){var c=C();if(c.phase!=="play")return;c.why=why;c.endAt=now();c.phase=(c.swap&&c.round===0)?"break":"end";bump();roundOver()}
function roundOver(quiet){var c=C(),sc=scores();closePz();callQ=[];cineOff();
  var fin=c.phase==="end",me=G.role==="gm"?-1:G.team,h=$("#hold"),w=sc.pts[0]===sc.pts[1]?-1:sc.pts[0]>sc.pts[1]?0:1;h.hidden=false;h.dataset.k="over";h.className=fin?"fin":"";
  var lines='<div class="sc">'+[0,1].map(function(t){return'<div class="'+(fin&&w===t?"win":"")+'"><b>'+fl(sc.pts[t])+'</b><span>'+esc(tname(t))+'</span></div>'}).join("<i>:</i>")+'</div>'+
    sc.det.map(function(x){return'<p class="rl">Ronde '+(x.r+1)+' · crew: '+esc(tname(x.fox))+'<br><b>'+x.pieces+' van de '+c.n+'</b> kluizen leeg'+(x.bonus?" (alles leeg: 2 florijnen extra)":"")+' · <b>'+x.catches+' keer</b> aangehouden</p>'}).join("");
  if(!fin){$("#holdE").textContent="Einde van ronde 1";$("#holdT").textContent="Wisselen";
    $("#holdP").innerHTML=lines+"<p>Kom allemaal terug naar de start. In ronde 2 wisselen jullie van kant: <b>"+esc(tname(1))+"</b> wordt de crew.</p>";
    $("#holdB").innerHTML=G.role==="host"?'<button class="btn" id="hNext">Iedereen is terug: start ronde 2</button>':G.role==="gm"?'<button class="btn" id="hNext">Start ronde 2</button>':'<p class="note">De andere telefoon start ronde 2.</p>';
    var nb=$("#hNext");if(nb)nb.onclick=function(){if(G.role==="host")startRound(1);else gmSend({k:"next"})};
    if(!quiet&&G.role!=="gm")call([BOSS[role()].w+". De ronde zit erop.","Terug naar de start. Daarna wisselen jullie van kant."])}
  else{var ph=LS.get("ss_gz_ph",[])||[];$("#holdE").textContent="De jacht is voorbij";$("#holdT").textContent=w<0?"Gelijkspel":tname(w)+" wint";
    $("#holdP").innerHTML=lines+(w<0?"<p>Gelijk. Dan gaat de kist met de buit samen open.</p>":"<p>"+(me===w?"Jullie krijgen de code van de kist met de buit.":"De code van de kist gaat naar "+esc(tname(w))+".")+" Kom allemaal naar de start.</p>")+
      imgTag("buit","buit")+(c.lock?'<div class="vault" id="vault"><span>De code van de kist</span><div>'+c.lock.split("").map(function(ch,i){return'<b style="animation-delay:'+(1+i*.7)+'s">'+esc(ch)+"</b>"}).join("")+'</div></div>':"<p>De kist staat klaar bij de start.</p>")+
      '<p class="big">Gefeliciteerd, '+esc(c.name)+'</p>'+(ph.length?'<div class="shots"><span>De foto\'s van dit team</span><div>'+ph.map(function(p){return'<img src="'+p+'" alt="Teamfoto">'}).join("")+'</div></div>':"");
    $("#holdB").innerHTML='<button class="btn ghost" id="hDone">'+(G.role==="host"?"Spel afsluiten":"Terug naar het begin")+'</button>';
    $("#hDone").onclick=function(){if(G.role==="host"){C().phase="over";bump()}quitLocal("")};
    if(!quiet){confetti();if(G.role!=="gm")call([BOSS[role()].w+". De jacht is voorbij.",w<0?"Gelijkspel. De kist gaat samen open.":"De meeste florijnen zijn voor "+tname(w)+". Zij krijgen de code van de kist.","Gefeliciteerd, "+c.name+"."])}}
  paint()}
function confetti(){var h=$("#hold");for(var i=0;i<44;i++){var s=document.createElement("i");s.className="cf"+(i%3===0?" coin":"");s.style.left=Math.random()*100+"%";s.style.background=["#ffcf3f","#4aa8ff","#4dffa1","#fff","#ff3d8b"][i%5];s.style.animationDelay=Math.random()*1.5+"s";h.appendChild(s);setTimeout(function(x){x.remove()},5000,s)}}

/* ---------- aangehouden ---------- */
function holdArt(){var A=$("#holdA"),i=A.firstChild;if(!i.getAttribute("src")){i.onerror=function(){A.hidden=true};i.src=art("gepakt")}}
function askCaught(c){if(G.sl.freezeU>now())return;var h=$("#hold");h.hidden=false;h.dataset.k="catch";h.className="catch";holdArt();$("#holdE").textContent="De recherche meldt";$("#holdT").textContent="Getikt?";
  $("#holdP").innerHTML="<p>Zijn jullie echt aangeraakt? Eerlijk zeggen.</p>";$("#holdB").innerHTML='<button class="btn red" id="hYes">Ja, we zijn getikt</button><button class="btn ghost" id="hNo">Nee, niet getikt</button>';
  beep(200,.4);Wk.buzz([200,100,200]);closePz();
  var done=false,ans=function(ok){if(done)return;done=true;clearTimeout(to);G.sl.catchAns={c:c,ok:ok};if(ok)caught(false);else{h.hidden=true;pushSlice(true)}};
  var to=setTimeout(function(){ans(true)},20000);$("#hYes").onclick=function(){ans(true)};$("#hNo").onclick=function(){ans(false)}}
function caught(byGm){var t=T(),d=G.sl.r[C().round];if(G.sl.freezeU>now())return;var took=d.done.length-tookN(d)>0?1:0;d.caught.push({t:now(),took:took});G.sl.freezeU=now()+t.freeze;G.sl.immuneU=G.sl.freezeU+t.immune;
  if(byGm)G.sl.catchAns={c:"gm"+now(),ok:true,took:took};else if(G.sl.catchAns)G.sl.catchAns.took=took;save();pushSlice(true);closePz();
  var h=$("#hold");h.hidden=false;h.dataset.k="freeze";h.className="catch";holdArt();$("#holdE").textContent="Aangehouden";$("#holdT").textContent=mmss(t.freeze);
  $("#holdP").innerHTML="<p>"+(took?"De recherche neemt <b>één florijn</b> in beslag.":"Jullie hadden nog geen florijn bij je. Er valt niets in beslag te nemen.")+" Blijf staan tot de teller op nul staat. De recherche moet nu afstand nemen.</p>";$("#holdB").innerHTML="";log(took?"Aangehouden. Eén florijn kwijt.":"Aangehouden.","warn","LYNX");paint()}
function tryCatch(){var o=other(),t=T();if(!o||!freshPos(o)){Wk.toast("Geen signaal van de crew.");return}
  if(G.loc.cool>now()){Wk.toast("Even wachten: "+mmss(G.loc.cool-now()));return}
  if(o.freezeU>now()||o.immuneU>now()){Wk.toast("De crew is net aangehouden. Geef ze de ruimte.");return}
  if(dist(P,o)>t.tag){Wk.toast("Jullie zijn nog te ver weg om te tikken.");return}
  G.sl.catchReq={c:rid(),t:now()};G.loc.wait=now()+25000;save();pushSlice(true);Wk.toast("Gemeld. Wachten op de crew…");paint()}

/* ---------- krachten ---------- */
function usePower(k){var inv=G.loc.inv,t=T(),o=other(),c=C();if(!inv[k]){return}
  if(k==="smoke"){G.sl.smokeU=now()+t.smoke;radio("Telefoon uit. "+Math.round(t.smoke/1000)+" seconden niet te peilen.","call")}
  else if(k==="decoy"){var far=c.spots.slice().sort(function(a,b){return dist(b,P)-dist(a,P)})[0];G.sl.decoy={x:far.x+20,y:far.y-15,u:now()+t.decoy};radio("Vals signaal uitgezet bij "+far.name+".","call")}
  else if(k==="scan"){if(!o||!freshPos(o)){Wk.toast("Geen signaal van de crew.");return}if(o.smokeU>now()){Wk.toast("Hun telefoon staat uit. Probeer het zo nog eens.");return}G.loc.snap=shown(o);G.loc.pingAt=now();fxPing();G.sl.scanT=now();radio("Extra peiling. De crew staat op de kaart.","ping")}
  else if(k==="jam"){G.sl.jamU=now()+t.jam;radio("Stoorzender aan. De kaart van de crew valt uit.")}
  else if(k==="tip"){var fx=o&&freshPos(o)?o:P,dn=rd(o).done,left=spotsOf("c").filter(function(s){return dn.indexOf(s.id)<0&&G.loc.tips.indexOf(s.id)<0}).sort(function(a,b){return dist(a,fx)-dist(b,fx)}).slice(0,2);
    if(!left.length){Wk.toast("Er valt niets meer te tippen.");return}left.forEach(function(s){G.loc.tips.push(s.id)});radio("Tip van een informant: bij deze kluizen moet de crew nog zijn. Kijk op de kaart.","","INFORMANT")}
  inv[k]--;save();pushSlice(true);paint()}
function reward(){var c=C(),opts=[["tip",IC.tip,"Tip","Een informant wijst twee kluizen aan waar de crew nog heen moet"],["jam",IC.jam,"Stoorzender","De kaart van de crew valt een tijdje uit"]];if(c.ping)opts.unshift(["scan",IC.scan,"Extra peiling","Zie nu meteen waar de crew is"]);
  var b=Wk.sheet('<span class="eyebrow">Spoor opgelost</span><h2>Wat doe je ermee?</h2><div class="rew">'+opts.map(function(o){return'<button type="button" class="btn ghost dk" data-k="'+o[0]+'"><b>'+o[1]+o[2]+'</b><small>'+o[3]+'</small></button>'}).join("")+"</div>",true);
  b.onclick=function(e){var x=e.target.closest("button[data-k]");if(!x)return;G.loc.inv[x.dataset.k]++;save();Wk.closeSheet();paint();Wk.toast("Gebruik hem met de knop onderaan.")}}

/* ---------- opdrachten ---------- */
function kindOf(sp){var c=C(),p=sp.pz;return Array.isArray(p)?(p[c.round]||p[0]):p}
function openPz(sp){if(pz)return;var c=C(),el=$("#pz"),t0=now(),crew=sp.k==="c";el.hidden=false;el.scrollTop=0;el.className=crew?"crew":"rech";$("#pzE").textContent=(crew?"Kluis · ":"Spoor · ")+sp.name;$("#pzSkip").hidden=!c.demo;$("#pzSkip").textContent=c.demo?"Overslaan (testspel)":"Lukt het echt niet? Overslaan";
  var run=Puz.run(kindOf(sp),(c.seed^(sp.id.charCodeAt(0)*131+sp.id.charCodeAt(1)*7+c.round*977))>>>0,$("#pzB"),function(ok,extra){solved(sp,extra)},{n:G.loc.size||4,name:c.name});
  pz={sp:sp,run:run,iv:setInterval(function(){if(now()-t0>90000)$("#pzSkip").hidden=false},2000)};
  $("#pzN").textContent=Puz.name(run.kind);var nd=Puz.needs(run.kind),N=$("#pzNeed");N.hidden=!nd.length;N.innerHTML=nd.length?"<span>Nodig</span>"+nd.map(function(p){return"<b>"+p.i+" "+esc(p.n)+"</b>"}).join(""):"";
  $("#pzSkip").onclick=function(){pz&&pz.run.solve()};$("#pzX").onclick=function(){closePz()};
  $("#pzRead").onclick=function(){var t=[].map.call($("#pzB").querySelectorAll(".pzI,.pzRules li,.pzSteps li"),function(e){return e.textContent}).join(" ");if(t)say(t)};
  /* het beeld als laatste: dan staan titel en uitrusting er al en klopt de meting of alles op het scherm past */
  pz.art=Puz.banner($("#pzArt"),$("#pzB"),run.kind)}
function closePz(){if(!pz)return;clearInterval(pz.iv);clearTimeout(pz.won);pz.run.stop();if(pz.art)pz.art.stop();var a=pz.after;pz=null;$("#pz").hidden=true;$("#pzB").innerHTML="";try{MMVoice.hush()}catch(e){}if(a)a()}
/* De stand is meteen bijgewerkt; daarna draait nog even de kluisdeur open (of komt het stempel), en dan pas het bericht of de beloning. */
function solved(sp,extra){var c=C(),d=G.sl.r[c.round],kind=pz.run.kind,after;clearInterval(pz.iv);if(pz.art)pz.art.stop();try{MMVoice.hush()}catch(e){}
  if(extra&&extra.photo){var ph=LS.get("ss_gz_ph",[])||[];ph.push(extra.photo);if(ph.length>8)ph.shift();LS.set("ss_gz_ph",ph)}
  if(sp.k==="c"){if(d.done.indexOf(sp.id)<0)d.done.push(sp.id);var n=d.done.length,gift=n%2?"smoke":"decoy";G.loc.inv[gift]++;save();pushSlice(true);
    after=function(){if(C().phase!=="play")return;if(n>=c.n){radio("Alle kluizen leeg. De hele buit is binnen.","win");if(G.role==="host")endRound("all")}
      else radio("Florijn "+n+" van "+c.n+" binnen. Erbij: "+(gift==="smoke"?"één keer telefoon uit":"één vals signaal")+".","win")}}
  else{if(d.masts.indexOf(sp.id)<0)d.masts.push(sp.id);save();pushSlice(true);after=function(){if(C().phase==="play")reward()}}
  $("#pzSkip").hidden=true;$("#pzNeed").hidden=true;Puz.stamp($("#pzB"),kind);
  pz={sp:sp,run:{kind:kind,stop:function(){},solve:function(){}},iv:0,after:after,won:setTimeout(function(){closePz();paint()},1750)};paint()}

/* ---------- wat zie ik van de ander ---------- */
function shown(o){if(!o||!o.pt)return null;if(o.decoy&&o.decoy.u>now())return{x:o.decoy.x,y:o.decoy.y,t:now()};return{x:o.x,y:o.y,t:o.pt}}
function seenOther(){var c=C(),o=other();if(!o||c.phase!=="play")return null;var foxO=role()==="hun";
  if(!c.ping){if(foxO&&o.smokeU>now())return{none:true};var s=shown(o);return s&&now()-s.t<60000?s:s?{x:s.x,y:s.y,t:s.t,old:true}:null}
  return G.loc.snap}
function pingTick(){var c=C();if(!c.ping||!playing()||G.role==="gm")return;var I=c.ping*60000,e=elapsed()-T().head;if(e<0)return;var k=Math.floor(e/I),o=other(),foxO=role()==="hun";
  if(k>G.loc.pk){G.loc.pk=k;if(foxO&&o&&o.smokeU>now()){G.loc.snap={none:true,t:now()};radio("Peiling mislukt: hun telefoon staat uit.","warn")}else{G.loc.snap=o&&freshPos(o)?shown(o):G.loc.snap;G.loc.pingAt=now();fxPing();
      /* de crew hoort wat de recherche op dat moment echt te zien krijgt: niets (telefoon uit), de valse plek (vals signaal) of de echte plek */
      if(foxO)radio("Locatie vrijgegeven. De crew staat op de kaart.","ping");
      else if(G.sl.smokeU>now())radio("Peiling mislukt: je telefoon staat uit. Ze zien jullie niet.","call");
      else if(G.sl.decoy&&G.sl.decoy.u>now())radio("Ze peilen je valse signaal. Ze zoeken op de verkeerde plek.","call");
      else radio("Je telefoon is uitgepeild. Ze weten waar jullie zijn.","ping")}save()}}
function nextPing(){var c=C();if(!c.ping)return 0;var I=c.ping*60000,e=elapsed()-T().head;return e<0?I-e:I-(e%I)}

/* ---------- kaart ----------
   De straten tekent shared/walk.js. Dit spel tekent zelf eerst de onderlaag (mapUnder: raster, radar en gloed onder de
   hoofdwegen; de kaartkleur `bg` is daarom doorzichtig en de grond zelf is de achtergrond van #map in game.css), dan als eerste
   punt een middenlaag (mapMid: licht dat over de hoofdwegen loopt, het speelgebied, het zoeklicht) en daarna de punten en de
   teams. Het stipje van walk.js zelf is doorzichtig: het team staat op de kaart met zijn embleem. Wie op zijn telefoon "minder
   beweging" heeft aanstaan, krijgt de kaart zonder de animaties.
   Zuinig tekenen: de kaart tekent zo'n 30 keer per seconde (zie de lus in ensureMap) en per beeldje staat er geen verloop over
   het hele scherm meer in. fxOff = 1: het toestel haalt het tekenen bij lange na niet, de bewegende extra's (radar, raster,
   gloed en licht op de wegen, zoeklicht) blijven dan weg. */
var COL={fox:"#4dffa1",hun:"#4aa8ff",gold:"#ffcf3f",edge:"#0b1035",dim:"#6f7bb5",red:"#ff3d8b"},RGB={gold:"255,207,63",fox:"77,255,161",hun:"74,168,255",red:"255,61,139",white:"215,228,255"};
function label(cx,X,Y,t,col){cx.font="700 12px 'Barlow Condensed','Arial Narrow','Segoe UI',sans-serif";cx.textAlign="center";t=String(t).toUpperCase();var w=cx.measureText(t).width+14;cx.fillStyle="rgba(11,16,53,.92)";cx.fillRect(X-w/2,Y-9,w,18);cx.fillStyle=col;cx.fillRect(X-w/2,Y-9,2.5,18);cx.fillText(t,X+1,Y+4.5)}
/* plaatjes op de kaart (de florijn en de twee emblemen), één keer verkleind. Tot ze er zijn tekent de kaart de oude tekens. */
var SPR={},GLW={},SWP=null,fxOff=0;
function sprite(n){var s=SPR[n];if(s)return s.cv;s=SPR[n]={cv:null};var im=new Image();im.onload=function(){try{var z=Math.round(40*Math.min(3,window.devicePixelRatio||1)),cv=document.createElement("canvas");cv.width=cv.height=z;cv.getContext("2d").drawImage(im,0,0,z,z);s.cv=cv}catch(e){}};im.src=art(n);return null}
/* zachte gloed: één keer getekend per kleur en daarna als plaatje neergezet (scheelt een verloop per punt per beeldje) */
function glowSpr(rgb){if(GLW[rgb])return GLW[rgb];var cv=document.createElement("canvas");cv.width=cv.height=96;var q=cv.getContext("2d"),g=q.createRadialGradient(48,48,0,48,48,48);g.addColorStop(0,"rgba("+rgb+",.9)");g.addColorStop(.35,"rgba("+rgb+",.36)");g.addColorStop(1,"rgba("+rgb+",0)");q.fillStyle=g;q.fillRect(0,0,96,96);return GLW[rgb]=cv}
function halo(cx,X,Y,r,rgb,a){if(!(r>0))return;var k=cx.globalAlpha;cx.globalAlpha=k*a;cx.drawImage(glowSpr(rgb),X-r,Y-r,r*2,r*2);cx.globalAlpha=k}
/* de radarbundel: één keer als plaatje gemaakt (een kwart cirkel die naar achteren uitdooft) en daarna alleen nog gedraaid
   neergezet. Scheelt per beeldje een verloop over het hele speelgebied en werkt ook op telefoons die geen kegelverloop kennen.
   Linksonder in het plaatje is het midden, de onderrand is de voorkant van de bundel. */
function sweepSpr(){if(SWP)return SWP;var n=256,cv=document.createElement("canvas");cv.width=cv.height=n;
  var q=cv.getContext("2d"),im=q.createImageData(n,n),d=im.data,x,y,i,fx,fy,r,a;
  for(y=0;y<n;y++)for(x=0;x<n;x++){fx=(x+.5)/n;fy=(n-y-.5)/n;r=Math.sqrt(fx*fx+fy*fy);a=r>=1?0:Math.max(0,1-Math.atan2(fy,fx)/1.48)*Math.min(1,(1-r)*n/3);
    i=(y*n+x)*4;d[i]=150;d[i+1]=195;d[i+2]=255;d[i+3]=Math.round(51*a)}
  q.putImageData(im,0,0);return SWP=cv}
function tickMark(cx,X,Y){cx.strokeStyle="#fff";cx.lineWidth=2.2;cx.lineCap="round";cx.beginPath();cx.moveTo(X-5,Y);cx.lineTo(X-1,Y+4);cx.lineTo(X+5,Y-4);cx.stroke();cx.lineCap="butt"}
function wayPath(cx,w,sx,sy){var k;cx.beginPath();for(k=0;k<w.p.length;k+=2){if(k)cx.lineTo(sx(w.p[k]),sy(w.p[k+1]));else cx.moveTo(sx(w.p[k]),sy(w.p[k+1]))}}

/* onder de straten: een raster, de radar die rondgaat en een gloed onder de hoofdwegen (de grond zelf: achtergrond van #map) */
function mapUnder(t){var c=C(),cx=map.cx,sz=map.size(),cw=sz[0],ch=sz[1];if(!c||!cw||!ch)return;
  var d=window.devicePixelRatio||1,s=map.V.s,ox=map.sx(0),oy=map.sy(0),R=c.R,rr=R*s,still=map.still,ws=W.ways||[],i,w;
  cx.setTransform(d,0,0,d,0,0);cx.clearRect(0,0,cw,ch);if(fxOff)return;
  /* raster dat met de kaart meeschuift; de maat past zich aan bij in- en uitzoomen */
  var st=[25,50,100,200,400],gs=400;for(i=0;i<st.length;i++)if(st[i]*s>=34){gs=st[i];break}
  var a0=Math.ceil((0-ox)/s/gs),a1=Math.floor((cw-ox)/s/gs),b0=Math.ceil((0-oy)/s/gs),b1=Math.floor((ch-oy)/s/gs),n,p;
  cx.lineWidth=1;
  for(p=0;p<2;p++){cx.strokeStyle=p?"rgba(170,190,255,.13)":"rgba(170,190,255,.06)";cx.beginPath();
    for(n=a0;n<=a1;n++)if(!(n%4)==!!p){var gx=Math.round(ox+n*gs*s)+.5;cx.moveTo(gx,0);cx.lineTo(gx,ch)}
    for(n=b0;n<=b1;n++)if(!(n%4)==!!p){var gy=Math.round(oy+n*gs*s)+.5;cx.moveTo(0,gy);cx.lineTo(cw,gy)}
    cx.stroke()}
  /* radar: een lichtbundel die vanaf de start het speelgebied rondgaat */
  if(rr>20&&ox+rr>0&&ox-rr<cw&&oy+rr>0&&oy-rr<ch){cx.save();cx.translate(ox,oy);cx.rotate(still?-1.2:(t/5200)%(2*Math.PI));cx.drawImage(sweepSpr(),0,-rr,rr,rr);
    cx.strokeStyle="rgba(185,215,255,.42)";cx.lineWidth=1.5;cx.beginPath();cx.moveTo(0,0);cx.lineTo(rr,0);cx.stroke();cx.restore()}
  /* gloed onder de hoofdwegen */
  cx.lineCap="round";cx.lineJoin="round";cx.strokeStyle="rgba(130,150,255,.17)";
  for(i=0;i<ws.length;i++){w=ws[i];if(w.w!==3&&w.w!==4)continue;cx.lineWidth=Math.max(7,(w.w===4?11:9)*s*2.4+5);wayPath(cx,w,map.sx,map.sy);cx.stroke()}}

/* boven de straten, onder de punten: licht dat over de hoofdwegen loopt, buiten het speelgebied donkerder, de rand, het zoeklicht */
function mapMid(cx,ox,oy,t,api){var c=C(),s=api.V.s,rr=c.R*s,sz=api.size(),cw=sz[0],ch=sz[1],ws=W.ways||[],i,w,still=api.still;
  if(!still&&!fxOff){cx.save();cx.lineCap="round";cx.strokeStyle="rgba(255,255,255,.82)";cx.lineWidth=2;cx.setLineDash([9,112]);cx.lineDashOffset=-((t/22)%121);
    for(i=0;i<ws.length;i++){w=ws[i];if(w.w!==3&&w.w!==4)continue;wayPath(cx,w,api.sx,api.sy);cx.stroke()}cx.restore()}
  cx.fillStyle="rgba(6,9,40,.5)";cx.beginPath();cx.rect(0,0,cw,ch);cx.moveTo(ox+rr,oy);cx.arc(ox,oy,rr,0,Math.PI*2);cx.fill("evenodd");
  cx.strokeStyle="rgba(255,207,63,.15)";cx.lineWidth=7;cx.beginPath();cx.arc(ox,oy,rr,0,7);cx.stroke();
  cx.strokeStyle="rgba(255,207,63,.85)";cx.lineWidth=1.6;cx.setLineDash([10,9]);cx.lineDashOffset=still?0:-((t/70)%19);cx.beginPath();cx.arc(ox,oy,rr,0,7);cx.stroke();cx.setLineDash([]);cx.lineDashOffset=0;
  /* het zoeklicht van de politiehelikopter uit het nieuws: een lichtvlek die langzaam over de buurt trekt */
  if(!still&&!fxOff&&c.phase==="play"){cx.globalCompositeOperation="lighter";halo(cx,ox+Math.sin(t/9100)*rr*.55,oy+Math.sin(t/6300+1.3)*rr*.5,Math.max(70,rr*.34),RGB.white,.2);cx.globalCompositeOperation="source-over"}}

/* kluis: de gouden florijn. st = {mine: van mijn team en nog dicht, done: al leeg, dim: van het andere team, ph: eigen maat voor de beweging} */
function coin(cx,X,Y,s,dn){cx.save();cx.translate(X,Y);cx.rotate(Math.PI/4);cx.fillStyle=dn?"rgba(111,123,181,.92)":COL.gold;cx.strokeStyle=dn?"#c9d0ff":"#fff";cx.lineWidth=2;cx.beginPath();cx.rect(-s*.8,-s*.8,s*1.6,s*1.6);cx.fill();cx.stroke();cx.restore();
  cx.fillStyle=dn?"#fff":COL.edge;cx.font="700 "+Math.round(s*1.08)+"px 'JetBrains Mono',Consolas,monospace";cx.textAlign="center";cx.fillText(dn?"✓":"ƒ",X,Y+s*.38)}
function vaultPin(cx,X,Y,t,st){var c=sprite("florijn"),b=st.still?0:Math.sin(t/300+st.ph),z,f;
  if(st.done){cx.globalAlpha=.62;cx.beginPath();cx.arc(X,Y,10,0,7);cx.fillStyle="rgba(128,116,74,.95)";cx.fill();cx.lineWidth=2;cx.strokeStyle="#eadfae";cx.stroke();tickMark(cx,X,Y);cx.globalAlpha=1;return}
  if(st.mine){halo(cx,X,Y,34+5*b,RGB.gold,.78);
    if(!st.still){f=((t/1900+st.ph)%1+1)%1;cx.strokeStyle="rgba(255,207,63,"+(.7*(1-f)).toFixed(3)+")";cx.lineWidth=2;cx.beginPath();cx.arc(X,Y,13+f*21,0,7);cx.stroke()}}
  cx.globalAlpha=st.dim?.72:1;z=st.mine?34:26;
  if(c)cx.drawImage(c,X-z/2,Y-z/2-(st.mine?1.5*b:0),z,z);else coin(cx,X,Y,st.mine?12:10,false);
  cx.globalAlpha=1}
/* spoor: een blauw rondje met een wit vergrootglas. Van je eigen team groot en met een zoekende boog eromheen, van de ander klein en dof. */
function cluePin(cx,X,Y,t,st){var r=st.mine?13:10.5,b=st.still?0:Math.sin(t/300+st.ph),a;
  if(st.done){cx.globalAlpha=.62;cx.beginPath();cx.arc(X,Y,10,0,7);cx.fillStyle="rgba(111,123,181,.92)";cx.fill();cx.lineWidth=2;cx.strokeStyle="#c9d0ff";cx.stroke();tickMark(cx,X,Y);cx.globalAlpha=1;return}
  if(st.mine){halo(cx,X,Y,32+5*b,RGB.hun,.78);
    if(!st.still){a=(t/700+st.ph*6)%(2*Math.PI);cx.strokeStyle="rgba(160,210,255,.92)";cx.lineWidth=2;cx.lineCap="round";cx.beginPath();cx.arc(X,Y,r+6,a,a+1.9);cx.stroke();cx.lineCap="butt"}}
  cx.globalAlpha=st.dim?.62:1;cx.beginPath();cx.arc(X,Y,r,0,7);cx.fillStyle=st.dim?"#27489a":"#1f7bea";cx.fill();cx.lineWidth=2;cx.strokeStyle=st.dim?"#a9c8ff":"#fff";cx.stroke();
  cx.strokeStyle="#fff";cx.lineWidth=Math.max(2,r*.2);cx.lineCap="round";cx.beginPath();cx.arc(X-r*.13,Y-r*.13,r*.36,0,7);cx.moveTo(X+r*.17,Y+r*.17);cx.lineTo(X+r*.52,Y+r*.52);cx.stroke();cx.lineCap="butt";cx.globalAlpha=1}
/* een team op de kaart: het embleem in een ring in de teamkleur. o = {col,rgb,emb,name,sub,old,side,ping,me}
   side: -1 = tekst boven de stip, 1 = tekst eronder (spelleider: zo vallen twee teams op één plek niet over elkaar); ping = moment van de
   laatste peiling: dan lopen er even ringen uit; old = geen verse plek (gestippelde rand, doffer); me = het eigen team (witte rand erbij) */
function teamDot(cx,X,Y,t,o,still){var em=sprite(o.emb),ag=o.ping?now()-o.ping:1e9,q,f,b=still?0:Math.sin(t/300);
  if(ag<8000){cx.strokeStyle=o.col;cx.lineWidth=2;for(q=0;q<3;q++){f=(ag/2600+q/3)%1;cx.globalAlpha=(1-f)*.8;cx.beginPath();cx.arc(X,Y,12+f*84,0,7);cx.stroke()}cx.globalAlpha=1}
  halo(cx,X,Y,36+6*b,o.rgb,o.old?.4:.8);
  cx.globalAlpha=o.old?.72:1;cx.beginPath();cx.arc(X,Y,16,0,7);cx.fillStyle="#0f154b";cx.fill();cx.lineWidth=2.5;cx.strokeStyle=o.col;if(o.old)cx.setLineDash([4,4]);cx.stroke();cx.setLineDash([]);
  if(o.me){cx.lineWidth=1.5;cx.strokeStyle="#fff";cx.beginPath();cx.arc(X,Y,19.5,0,7);cx.stroke()}
  if(em)cx.drawImage(em,X-13,Y-13,26,26);else{cx.beginPath();cx.arc(X,Y,7,0,7);cx.fillStyle=o.col;cx.fill()}
  cx.globalAlpha=1;
  if(o.name)label(cx,X,o.side===1?Y+33:Y-31,o.name,o.col);
  if(o.sub)label(cx,X,o.side===1?Y+52:o.side===-1?Y-50:Y+33,o.sub,"#fff")}
function items(){var c=C(),out=[];if(!c)return out;var me=role(),tm=T();
  out.push({x:0,y:0,tap:false,draw:mapMid});
  out.push({x:0,y:0,tap:false,draw:function(cx,X,Y,t,api){cx.strokeStyle="#fff";cx.lineWidth=1.6;cx.setLineDash([4,5]);cx.lineDashOffset=api.still?0:(t/90)%9;cx.beginPath();cx.arc(X,Y,13,0,7);cx.stroke();cx.setLineDash([]);cx.lineDashOffset=0;
    cx.fillStyle="rgba(255,255,255,.9)";cx.beginPath();cx.arc(X,Y,2.5,0,7);cx.fill();label(cx,X,Y+27,"start","#fff")}});
  var foxS=sliceOf(foxTeam()),hunS=sliceOf(1-foxTeam()),done=rd(foxS).done,masts=rd(hunS).masts;
  /* het dichtstbijzijnde open punt van je eigen team krijgt zijn naam erbij */
  var mineK=me==="fox"?"c":me==="hun"?"m":"",near=null,nd=1e9;
  if(mineK&&c.phase==="play")c.spots.forEach(function(sp){if(sp.k!==mineK||(mineK==="c"?done:masts).indexOf(sp.id)>=0)return;var d=dist(sp,P);if(d<nd){nd=d;near=sp}});
  c.spots.forEach(function(sp){var isC=sp.k==="c",dn=c.phase!=="lobby"&&(isC?done:masts).indexOf(sp.id)>=0,vis=me==="gm"||c.phase==="lobby"||(isC?(me==="fox"||G.loc.tips.indexOf(sp.id)>=0):true);if(!vis)return;
    var mine=(isC&&me==="fox")||(!isC&&me==="hun"),st={mine:mine&&!dn,done:dn,dim:!(mine||me==="gm"||c.phase==="lobby"),ph:(sp.x*.013+sp.y*.007)%6.283,still:false};
    out.push({x:sp.x,y:sp.y,ref:sp,tap:true,draw:function(cx,X,Y,t,api){st.still=api.still;if(isC)vaultPin(cx,X,Y,t,st);else cluePin(cx,X,Y,t,st)}})});
  /* testspel: waar je naartoe loopt */
  if(c.demo&&tgt&&me!=="gm")out.push({x:tgt.x,y:tgt.y,tap:false,draw:function(cx,X,Y,t,api){var px=api.sx(P.x),py=api.sy(P.y);cx.strokeStyle="rgba(255,255,255,.5)";cx.lineWidth=1.3;cx.setLineDash([3,6]);cx.lineDashOffset=api.still?0:-((t/60)%9);cx.beginPath();cx.moveTo(px,py);cx.lineTo(X,Y);cx.stroke();cx.setLineDash([]);cx.lineDashOffset=0;
    cx.beginPath();cx.arc(X,Y,5,0,7);cx.stroke();cx.beginPath();cx.moveTo(X-9,Y);cx.lineTo(X+9,Y);cx.moveTo(X,Y-9);cx.lineTo(X,Y+9);cx.stroke()}});
  var dot=function(p,f,name,sub,side,ping){out.push({x:p.x,y:p.y,tap:false,draw:function(cx,X,Y,t,api){teamDot(cx,X,Y,t,{col:f?COL.fox:COL.hun,rgb:f?RGB.fox:RGB.hun,emb:f?EMB.fox:EMB.hun,name:name,sub:sub,old:p.old,side:side,ping:ping},api.still)}})};
  if(me==="gm"){[0,1].forEach(function(t){var s=G.oth[t];if(s&&s.pt){var f=t===foxTeam();dot({x:s.x,y:s.y,old:!freshPos(s)},f,tname(t)+(f?" (crew)":" (recherche)"),freshPos(s)?(s.freezeU>now()?"aangehouden":s.smokeU>now()?"telefoon uit":""):"laatst gezien "+ago(now()-s.pt)+" geleden",f?-1:1);
      if(s.decoy&&s.decoy.u>now())dot({x:s.decoy.x,y:s.decoy.y,old:true},true,"vals signaal","")}})}
  else{var so=seenOther();if(so&&!so.none){var age=now()-so.t;dot({x:so.x,y:so.y,old:so.old||age>20000},me!=="fox",me==="fox"?"Recherche":"Crew",age>20000?ago(age)+" geleden":"",0,G.loc.pingAt)}
    /* het eigen team, bovenop alles. De gestippelde ring is de afstand waarop de recherche kan aanhouden. */
    out.push({x:P.x,y:P.y,tap:false,draw:function(cx,X,Y,t,api){var f=me==="fox",yy=Y+35;
      if(c.phase==="play"){cx.strokeStyle=f?"rgba(255,61,139,.6)":"rgba(74,168,255,.65)";cx.lineWidth=1.4;cx.setLineDash([3,7]);cx.lineDashOffset=api.still?0:(t/80)%10;cx.beginPath();cx.arc(X,Y,tm.tag*api.V.s,0,7);cx.stroke();cx.setLineDash([]);cx.lineDashOffset=0}
      teamDot(cx,X,Y,t,{col:f?COL.fox:COL.hun,rgb:f?RGB.fox:RGB.hun,emb:f?EMB.fox:EMB.hun,name:"",sub:"",old:false,ping:0,me:true},api.still);
      /* wat de crew heeft aangezet, met de tijd die er nog op staat */
      if(f&&c.phase==="play"){if(G.sl.smokeU>now()){label(cx,X,yy,"telefoon uit · "+mmss(G.sl.smokeU-now()),COL.fox);yy+=19}if(G.sl.decoy&&G.sl.decoy.u>now())label(cx,X,yy,"vals signaal · "+mmss(G.sl.decoy.u-now()),COL.gold)}}})}
  /* de naam van het dichtstbijzijnde punt als laatste: dan ligt hij boven de teams */
  if(near)out.push({x:near.x,y:near.y,tap:false,draw:function(cx,X,Y){label(cx,X,Y+31,near.name,near.k==="c"?COL.gold:COL.hun)}});
  return out}
function ensureMap(){if(map)return;var cv=$("#map"),no="rgba(0,0,0,0)";
  map=Wk.createMap(cv,{player:function(){return P},ways:function(){return W.ways||[]},R:function(){return C()?C().R:350},items:items,
    theme:{bg:no,ring:no,me:no,meHalo:no,meRing:no,water:"#1a45b8",waterEdge:"#6c98ff",ripple:"rgba(200,222,255,.3)",park:"#0e4f49",parkEdge:"#2fa090",river:"#2156cc",major:"#cfd7ff",minor:"#414cba",road:"#7b89f2",label:"#e4e8ff",waterLabel:"#bcd3ff"},
    move:{can:function(){return G&&G.role==="host"&&C().phase==="lobby"},points:function(){return G&&G.role==="host"&&C().phase==="lobby"?C().spots:[]},done:function(){bump();Wk.toast("Punt verlegd")}},
    onTap:function(hit,w){var c=C();if(hit&&hit.ref){var sp=hit.ref,isC=sp.k==="c",me=role(),own=me==="gm"||c.phase==="lobby"||isC===(me==="fox");
        Wk.toast((isC?(own?"Kluis: ":"Kluis van de crew: "):(own?"Spoor: ":"Spoor van de recherche: "))+sp.name+(G.role==="gm"?"":" · "+Math.round(dist(sp,P))+" m"))}
      if(c.demo&&G.role!=="gm"&&(c.phase==="play"||c.phase==="lobby")){tgt=hit&&hit.ref?{x:hit.ref.x,y:hit.ref.y}:{x:w.x,y:w.y}}}});
  $("#zIn").onclick=function(){map.zoom(1.3)};$("#zOut").onclick=function(){map.zoom(1/1.3)};$("#zMe").onclick=function(){map.follow()};
  /* De kaart tekent zo'n 30 keer per seconde: ruim genoeg voor wat er beweegt en de helft van het werk voor de telefoon (tijdens
     het slepen elke keer, dan volgt de kaart je vinger direct). Ligt er een scherm overheen (opdracht, telefoontje, titelkaart,
     aangehouden of een uitklapvel), dan tekent ze niet: het laatste beeld blijft staan. Haalt een toestel het tekenen bij lange
     na niet (een paar seconden achter elkaar minder dan zo'n 11 beeldjes per seconde), dan blijven de bewegende extra's weg (fxOff).
     Pauzes van de browser zelf (ander tabblad, scherm uit) tellen daarbij niet mee. */
  var down=0,last=0,slow=0,cover=["#pz","#cine","#call","#hold","#sheet"].map(function(q){return $(q)});
  cv.addEventListener("pointerdown",function(){down=1});addEventListener("pointerup",function(){down=0});addEventListener("pointercancel",function(){down=0});
  var loop=function(t){requestAnimationFrame(loop);if(!map||!G||!G.cfg||$("#play").hidden)return;step();
    var dt=t-last,i;if(dt<29&&!down)return;for(i=0;i<cover.length;i++)if(cover[i]&&!cover[i].hidden)return;
    if(!fxOff&&!document.hidden){if(dt>90&&dt<300){if(++slow>=36)fxOff=1}else if(dt<60&&slow)slow--}
    last=t;mapUnder(t);map.draw(t)};
  requestAnimationFrame(loop)}
function fitMap(){if(!map)return;map.resize();map.fit(C().R);if(G.role==="gm"){map.V.follow=false;map.V.ox=0;map.V.oy=0}}
var lastStep=0;
function step(){var t=performance.now(),dt=Math.min(.1,(t-(lastStep||t))/1000);lastStep=t;if(!G||!C().demo||!tgt||G.role==="gm")return;
  if(C().phase==="play"&&(G.sl.freezeU>now()||C().pauseAt||(role()==="hun"&&headLeft()>0)))return;
  var d=dist(tgt,P),v=45*dt;if(d<=v){P.x=tgt.x;P.y=tgt.y;tgt=null}else{P.x+=(tgt.x-P.x)/d*v;P.y+=(tgt.y-P.y)/d*v}}

/* ---------- scherm bijwerken (elke seconde) ---------- */
/* korte teamnaam voor het smalle vakje van de spelleider: "Team Floor" wordt "Floor" */
function shortName(i){var n=String(tname(i)).replace(/^(team|de|het)\s+/i,"");return n.length>9?n.slice(0,8)+"…":n}
function paint(){if(!G||!C()||$("#play").hidden)return;var c=C(),me=role(),sc=scores(),t=T(),o=other(),R=$("#mRole");
  R.className="role "+me;R.innerHTML=me==="gm"?"<b>REGIE</b><span>ziet alles</span>":"<b>"+(me==="fox"?"CREW":"RECHERCHE")+"</b><span>"+esc(tname(G.team))+"</span>";
  $("#mT").textContent=c.phase==="play"?mmss(Math.min(remain(),c.dur*60000)):"–";
  var fd=rd(sliceOf(foxTeam()));
  if(me==="gm"){$("#mAl").textContent=shortName(0);$("#mBl").textContent=shortName(1);$("#mA").innerHTML=fl(sc.pts[0]);$("#mB").innerHTML=fl(sc.pts[1])}
  else{$("#mAl").textContent="Wij";$("#mBl").textContent="Zij";$("#mA").innerHTML=fl(sc.pts[G.team]);$("#mB").innerHTML=fl(sc.pts[1-G.team])}
  var jam=me==="fox"&&o&&o.jamU>now()&&c.phase==="play";$("#jam").hidden=!jam;if(jam)$("#jamT").textContent=mmss(o.jamU-now());
  /* stilstaan, voorsprong, pauze */
  var h=$("#hold"),k=h.hidden?"":h.dataset.k;
  if(c.phase==="play"){
    if(k==="freeze"){if(G.sl.freezeU>now())$("#holdT").textContent=mmss(G.sl.freezeU-now());else{h.hidden=true;call(["Lynx. Jullie zijn weer vrij. Wegwezen."])}}
    else if(k==="over"){h.hidden=true}
    else if(k==="head"||k==="pause"||!k){var hl=headLeft();
      if(me==="gm"){if(k)h.hidden=true}
      else if(c.pauseAt){h.hidden=false;h.dataset.k="pause";h.className="";$("#holdE").textContent="Pauze";$("#holdT").textContent="Even wachten";$("#holdP").innerHTML="<p>De spelleider heeft het spel stilgezet. Blijf staan waar je bent.</p>";$("#holdB").innerHTML=G.role==="host"?'<button class="btn" id="hRes">Verder spelen</button>':"";var rb=$("#hRes");if(rb)rb.onclick=function(){c.t0+=now()-c.pauseAt;c.pauseAt=null;bump();paint()}}
      else if(me==="hun"&&hl>0){h.hidden=false;h.dataset.k="head";h.className="";$("#holdE").textContent="Voorsprong voor de crew";$("#holdT").textContent=mmss(hl);$("#holdP").innerHTML="<p>Blijf bij de start en kijk niet waar ze heen gaan. Bij nul begint de jacht.</p>";$("#holdB").innerHTML=""}
      else if(k){h.hidden=true;if(k==="head"){beep(990,.4);Wk.buzz(300);radio("De jacht is geopend.","ping",BOSS.hun.t)}}}}
  /* radarregel */
  var rad=$("#radar"),chip=$("#chip"),near=null;
  if(c.phase!=="play"){rad.textContent=c.phase==="lobby"?(c.demo?"Testspel: tik op de kaart om te lopen.":"Dit is het speelgebied. Wacht op de start."):"";chip.hidden=true}
  else if(me==="gm"){rad.textContent="Crew: "+tname(foxTeam())+" · "+fd.done.length+"/"+c.n+" kluizen · "+fd.caught.length+"× aangehouden"+(c.pauseAt?" · PAUZE":"");chip.hidden=true}
  else{var mineK=me==="fox"?"c":"m",dn=me==="fox"?G.sl.r[c.round].done:G.sl.r[c.round].masts,open=spotsOf(mineK).filter(function(s){return dn.indexOf(s.id)<0}).sort(function(a,b){return dist(a,P)-dist(b,P)});
    near=open[0]&&dist(open[0],P)<=t.near?open[0]:null;
    var pt=c.ping?"peiling over "+mmss(nextPing()):"live";
    rad.textContent=(open[0]?(me==="fox"?"Kluis op ":"Spoor op ")+Math.round(dist(open[0],P))+" m":(me==="fox"?"Alle kluizen leeg":"Alle sporen rond. Erachteraan"))+" · "+(me==="fox"?fd.done.length+"/"+c.n+" binnen · ":"crew: "+fd.done.length+"/"+c.n+" · ")+pt+(c.demo?" · tik op de kaart om te lopen":"");
    if(near&&!pz&&h.hidden){chip.hidden=false;$("#cName").textContent=near.name;$("#cDist").textContent=Math.round(dist(near,P))+" m";$("#cAct").textContent=me==="fox"?"Kraak deze kluis":"Onderzoek dit spoor";$("#cAct").onclick=function(){openPz(near)}}else chip.hidden=true}
  /* knoppen onderaan */
  var a=$("#acts"),inv=G.loc.inv,html="";
  $("#play").classList.toggle("canmove",G.role==="host"&&c.phase==="lobby");
  if(c.phase==="lobby")html='<button type="button" data-a="back">◂ Terug naar de spelcode</button>';
  else if(c.phase==="play"&&me==="fox"){var sm=G.sl.smokeU>now(),dc=G.sl.decoy&&G.sl.decoy.u>now();
    html='<button type="button" data-p="smoke" '+(inv.smoke?"":"disabled")+(sm?' class="on"':"")+'>'+IC.off+'<small>'+(sm?"Uit · "+mmss(G.sl.smokeU-now()):"Telefoon uit")+'</small><i>'+inv.smoke+'</i></button><button type="button" data-p="decoy" '+(inv.decoy?"":"disabled")+(dc?' class="on"':"")+'>'+IC.decoy+'<small>'+(dc?"Vals · "+mmss(G.sl.decoy.u-now()):"Vals signaal")+'</small><i>'+inv.decoy+'</i></button>'+msgBtn()}
  else if(c.phase==="play"&&me==="hun"){var can=o&&freshPos(o)&&dist(P,o)<=t.tag&&!(o.freezeU>now())&&!(o.immuneU>now())&&headLeft()<=0,wait=G.loc.wait>now();
    html='<button type="button" data-a="catch" class="catch'+(can?" hot":"")+'">'+(wait?"Wachten…":"AANHOUDEN")+'</button>'+(c.ping?'<button type="button" data-p="scan" '+(inv.scan?"":"disabled")+'>'+IC.scan+'<small>Peil</small><i>'+inv.scan+'</i></button>':"")+'<button type="button" data-p="tip" '+(inv.tip?"":"disabled")+'>'+IC.tip+'<small>Tip</small><i>'+inv.tip+'</i></button><button type="button" data-p="jam" '+(inv.jam?"":"disabled")+'>'+IC.jam+'<small>Stoor</small><i>'+inv.jam+'</i></button>'+msgBtn()}
  else if(me==="gm"&&c.phase!=="lobby")html='<button type="button" data-a="gcall">'+IC.phone+'<small>Bel</small></button><button type="button" data-a="gpause">'+(c.pauseAt?IC.play+"<small>Verder</small>":IC.pause+"<small>Pauze</small>")+'</button><button type="button" data-a="gaward">'+IC.check+'<small>Aanhouding</small></button><button type="button" data-a="gend">'+IC.stop+'<small>Stop</small></button>';
  if(c.demo&&c.phase==="play"&&me!=="gm")html+='<button type="button" data-a="test" class="tst">'+IC.test+'<small>Test</small></button>';
  if(a.dataset.h!==html){a.innerHTML=html;a.dataset.h=html}
  /* hartslag als de teams dicht bij elkaar zijn; de rand van de kaart klopt dan roze mee */
  var close=0;if(c.phase==="play"&&me!=="gm"&&o&&freshPos(o)&&playing()&&headLeft()<=0&&!(G.sl.freezeU>now())&&!(o.freezeU>now())){var d=dist(P,o);if(d<t.beat){close=1;heartbeat(d);if(!G.loc.nearOn){G.loc.nearOn=1;radio(me==="fox"?"Ze zijn dichtbij. Minder dan "+t.beat+" meter.":"De crew is dichtbij. Minder dan "+t.beat+" meter.","warn")}}else if(d>t.beat*1.8)G.loc.nearOn=0}
  $("#play").classList.toggle("close",!!close)}
/* bij een peiling trekt er één keer een lichtband over de kaart */
function fxPing(){var p=$("#play");p.classList.remove("pinged");void p.offsetWidth;p.classList.add("pinged");clearTimeout(fxPing.t);fxPing.t=setTimeout(function(){p.classList.remove("pinged")},1300)}
function tick(){if(!G||!C())return;var c=C();
  if(G.role==="host"&&c.phase==="play"&&!c.pauseAt){if(remain()<=0)endRound("time");else if(rd(sliceOf(foxTeam())).done.length>=c.n)endRound("all")}
  if(c.phase==="play"&&G.role!=="gm"){pingTick();beats()}
  if(!$("#lobby").hidden&&c.phase==="lobby")lobby();
  pushSlice();pushCfg();paint()}
/* het verhaal loopt mee met de klok: berichten van Lynx, Brandt en het nieuws. Hooguit één per tel. */
function beats(){var c=C(),me=role(),w=G.loc.warn=G.loc.warn||{},rm=remain(),D=c.dur*60000,el=D-rm,boss=BOSS[me].t,n=rd(sliceOf(foxTeam())).done.length,NW=Math.max(2,2*Math.round(c.dur/20)),k=w.nw||0,t;
  if(!playing()||headLeft()>0)return;
  /* halverwege belt Lynx of Brandt met de tussenstand (bij een korte ronde alleen een bericht) */
  if(!w.h&&el>D*.5&&c.dur>6){w.h=1;t=me==="fox"?"Halverwege. "+n+" van de "+c.n+" binnen."+(n<c.n/2?" Dat moet sneller.":" Houd dit vol."):"Halverwege. De crew heeft "+n+" van de "+c.n+" kluizen leeg."+(n<c.n/2?" Houd ze daar.":" Zet ze klem.");
    if(c.dur>=30&&me!=="gm")call([(me==="fox"?"Lynx.":"Brandt.")+" Tussenstand.",t,me==="fox"?"Blijf uit hun handen.":"Blijf ze opjagen."]);else radio(t,"",boss);return}
  /* nieuws en de buurtapp, gelijk verdeeld over de ronde: bij een uur zes keer */
  if(k<NW&&el>D*(k+1)/(NW+1)){w.nw=k+1;radio(TXT.news[(c.seed+c.round*NW+k)%TXT.news.length],"news","NIEUWS");return}
  if(!w.a&&rm<300000&&rm>285000&&c.dur>6){w.a=1;radio(me==="fox"?"Nog vijf minuten. Pak wat je pakken kunt.":"Nog vijf minuten. Nu of nooit.","warn",boss);return}
  if(!w.b&&rm<60000&&rm>45000){w.b=1;radio("Laatste minuut.","warn",boss);return}
  if(c.ping&&me==="fox"){var np=nextPing();if(np<30000&&np>22000&&w.pp!==G.loc.pk){w.pp=G.loc.pk;radio("Peiling over 30 seconden.","warn")}}}

/* ---------- knoppen ---------- */
function gmSend(cmd){cmd.c=rid();cmd.t=now();G.sl.cmds.push(cmd);if(G.sl.cmds.length>6)G.sl.cmds.shift();pushSlice(true)}
/* het berichtenscherm: alles wat binnenkwam, en onderaan een paar korte berichten voor het andere team */
function msgSheet(){var me=role(),f=G.loc.feed||[],L=TXT.msgs[me]||[];G.loc.unread=0;
  var b=Wk.sheet('<span class="eyebrow">Beveiligde lijn</span><h2>Berichten</h2><div class="feed" id="fd">'+f.map(function(m){var fc=m.me?"":faceOf(m.f);return'<div class="msg '+(m.me?"me":esc(m.k||""))+(fc?" pic":"")+'">'+(fc?imgTag(fc,"av"):"")+'<b>'+esc(m.f||"")+"<i>"+hhmm(m.t)+"</i></b><span>"+esc(m.x)+"</span></div>"}).join("")+"</div>"+
    (L.length?'<p class="lbl">Stuur het andere team een bericht</p><div class="rew" id="fdS">'+L.map(function(m,i){return'<button type="button" class="btn ghost dk" data-n="'+i+'">'+esc(m)+"</button>"}).join("")+"</div>":"")+'<button class="btn ghost dk" id="xX">Terug</button>');
  var fd=b.querySelector("#fd"),S=b.querySelector("#fdS");fd.scrollTop=fd.scrollHeight;b.querySelector("#xX").onclick=Wk.closeSheet;
  if(S)S.onclick=function(e){var x=e.target.closest("button");if(!x)return;if(G.loc.msgT&&now()-G.loc.msgT<20000){Wk.toast("Even wachten met het volgende bericht.");return}G.loc.msgT=now();G.sl.msgs.push({c:rid(),n:+x.dataset.n,t:now()});if(G.sl.msgs.length>3)G.sl.msgs.shift();log(L[+x.dataset.n],"","Jullie",true);save();pushSlice(true);Wk.closeSheet();Wk.toast("Verstuurd")};paint()}
function gmCallSheet(){var b=Wk.sheet('<span class="eyebrow">Spelleider</span><h2>Bel een team</h2>'+seg("gTo",[[0,"Crew"],[1,"Recherche"],[2,"Allebei"]],2)+'<div class="rew">'+TXT.gmCalls.map(function(m,i){return'<button type="button" class="btn ghost dk" data-n="'+i+'">'+esc(m)+"</button>"}).join("")+'</div><label class="fld">Of typ zelf wat je wilt zeggen<input class="inp txt" id="gTxt" maxlength="140" autocomplete="off"></label><button class="btn" id="gGo">Bel met deze tekst</button><button class="btn ghost dk" id="xX">Terug</button>');
  bindSegs(b);b.querySelector("#xX").onclick=Wk.closeSheet;var snd=function(text){if(!text)return;gmSend({k:"call",to:+segVal("gTo"),text:text});Wk.closeSheet();Wk.toast("De telefoon gaat over…")};
  b.querySelector(".rew").onclick=function(e){var x=e.target.closest("button");if(x)snd(TXT.gmCalls[+x.dataset.n])};b.querySelector("#gGo").onclick=function(){snd(b.querySelector("#gTxt").value.trim())}}
function menu(){var c=C(),host=G.role==="host";
  var b=Wk.sheet('<span class="eyebrow">Menu</span><h2>Spelcode '+Net.show(G.code)+'</h2><p class="note">'+(netUp?"Verbonden ("+netUp+" van 3 lijnen).":noLine()?NOLINE:"Geen verbinding. Het spel probeert het opnieuw.")+(other()&&other().rx?" Het andere team: "+ago(now()-other().rx)+" geleden gehoord.":"")+'</p>'+
    '<button class="btn ghost dk" id="xS">Stuur de uitnodiging</button><button class="btn ghost dk" id="xSnd">Geluid '+(Wk.sound()?"uit":"aan")+'zetten</button>'+
    (host&&c.phase==="play"?'<button class="btn ghost dk" id="xP">'+(c.pauseAt?"Verder spelen":"Pauze")+'</button><button class="btn ghost dk" id="xE">Ronde nu stoppen</button>':"")+
    '<button class="btn ghost dk" id="xQ">'+(host?"Spel afsluiten":"Dit spel verlaten")+'</button><button class="btn dk" id="xX">Terug</button>');
  b.querySelector("#xX").onclick=Wk.closeSheet;b.querySelector("#xS").onclick=share;b.querySelector("#xSnd").onclick=function(){Wk.sound(!Wk.sound());Wk.closeSheet()};
  var p=b.querySelector("#xP");if(p)p.onclick=function(){if(c.pauseAt){c.t0+=now()-c.pauseAt;c.pauseAt=null}else c.pauseAt=now();bump();Wk.closeSheet();paint()};
  var e=b.querySelector("#xE");if(e)e.onclick=function(){Wk.closeSheet();endRound("host")};
  b.querySelector("#xQ").onclick=function(){if(!confirm(host?"Het spel afsluiten voor iedereen?":"Dit spel verlaten?"))return;Wk.closeSheet();if(host){C().phase="over";bump()}quitLocal("")}}
/* testspel: snel door een ronde heen */
function testSheet(){var c=C(),me=role(),host=G.role==="host",o=other();
  var b=Wk.sheet('<span class="eyebrow">Testspel</span><h2>Snel testen</h2><p class="note">Alleen in het testspel. Tikken op de kaart is lopen; hiermee gaat het sneller.</p><div class="rew">'+
    '<button type="button" class="btn ghost dk" data-t="spot">Spring naar '+(me==="fox"?"de volgende kluis":"het volgende spoor")+'</button>'+
    '<button type="button" class="btn ghost dk" data-t="team">Spring naar het andere team</button>'+
    '<button type="button" class="btn ghost dk" data-t="start">Spring naar de start</button>'+
    (host?'<button type="button" class="btn ghost dk" data-t="head">Voorsprong overslaan</button><button type="button" class="btn ghost dk" data-t="min">Vijf minuten vooruit</button><button type="button" class="btn ghost dk" data-t="end">Ronde nu stoppen</button>':'<p class="note">De klok vooruitzetten en de ronde stoppen kan op de telefoon die het spel heeft gemaakt.</p>')+
    '</div><button class="btn dk" id="xX">Terug</button>');
  b.querySelector("#xX").onclick=Wk.closeSheet;
  b.querySelector(".rew").onclick=function(e){var x=e.target.closest("button");if(!x)return;var k=x.dataset.t,jump=function(p,dx){P.x=p.x+(dx||0);P.y=p.y;tgt=null;if(map)map.follow();pushSlice(true)};
    if(k==="spot"){var dn=me==="fox"?G.sl.r[c.round].done:G.sl.r[c.round].masts,open=spotsOf(me==="fox"?"c":"m").filter(function(s){return dn.indexOf(s.id)<0}).sort(function(a,b){return dist(a,P)-dist(b,P)});if(!open.length){Wk.toast("Alles is al opgelost.");return}jump(open[0],6)}
    else if(k==="team"){if(!o||!o.pt){Wk.toast("Het andere team is nog niet te zien.");return}jump(o,35)}
    else if(k==="start")jump({x:0,y:0},10);
    else if(k==="head"){var hl=headLeft();if(hl>0){c.t0-=hl;bump()}}
    else if(k==="min"){c.t0-=300000;bump()}
    else if(k==="end"){Wk.closeSheet();endRound("host");return}
    Wk.closeSheet();paint()}}
function unlockAudio(){if(audioOk)return;audioOk=true;try{MMVoice.init("gezocht","nl")}catch(e){}beep(1,.01);try{navigator.wakeLock&&navigator.wakeLock.request("screen").catch(function(){})}catch(e){}}
function home(){var d=settings(),nm=(G&&G.cfg&&G.cfg.name)||d.name||"Floor",cd=alias(nm);$("#hCode").textContent=nm;$("#hSub").textContent="het brein achter de florijnenroof";
  $("#hLead").textContent=fill(TXT.lead,{name:nm});
  var can=G&&G.cfg&&G.cfg.phase!=="over"&&now()-G.at<8*3600000;$("#bResume").hidden=!can;$("#bWipe").hidden=!G;if(can)$("#bResume").textContent="Verder met het spel ("+Net.show(G.code)+")"}
function boot(){G=LS.get(KEY,null);if(G&&(!G.sl||!G.code||(G.cfg&&(G.cfg.b||1)!==BUILD))){G=null;LS.del(KEY)}home();
  $("#bNew").onclick=function(){if(G&&!confirm("Er staat nog een spel op deze telefoon. Een nieuw spel maken?"))return;if(G){try{net&&net.close()}catch(e){}net=null;G=null;LS.del(KEY)}newGame()};
  $("#bTest").onclick=function(){if(G&&!confirm("Er staat nog een spel op deze telefoon. Een testspel maken?"))return;if(G){try{net&&net.close()}catch(e){}net=null;G=null;LS.del(KEY)}create(settings(),true)};
  $("#bJoin").onclick=function(){joinSheet(false)};$("#bGm").onclick=function(){joinSheet(true)};
  $("#bHow").onclick=function(){var h=$("#howT");h.hidden=!h.hidden};
  $("#bWipe").onclick=function(){if(confirm("Het spel van deze telefoon wissen?"))quitLocal("")};
  $("#bResume").onclick=function(){unlockAudio();Wk.loading("Verbinden…");connect().then(function(){if(!G.cfg){net.send({k:"hi"});onFirstWait();return}return loadWorld().then(function(){Wk.loading("");enter();if(G.role!=="host")net.send({k:"hi"})})},function(e){Wk.loading("");fail(e)})};
  $("#lShare").onclick=share;$("#lQuit").onclick=function(){if(confirm("Stoppen met dit spel?")){if(G.role==="host"){C().phase="over";bump()}quitLocal("")}};
  $("#lStart").onclick=function(){unlockAudio();startRound(0)};
  $("#lMap").onclick=function(){showScreen("play");fitMap();paint();Wk.toast("Punt op een rare plek? Tik op ✥ en wijs een andere plek aan.")};
  $("#mMenu").onclick=menu;$("#mNet").onclick=function(){Wk.toast(netUp?"Verbonden ("+netUp+" van 3 lijnen)":"Geen verbinding")};
  $("#acts").onclick=function(e){var b=e.target.closest("button");if(!b||!G)return;unlockAudio();var c=C();
    if(b.dataset.p)usePower(b.dataset.p);else if(b.dataset.a==="catch")tryCatch();else if(b.dataset.a==="msg")msgSheet();else if(b.dataset.a==="back")lobby();else if(b.dataset.a==="test")testSheet();
    else if(b.dataset.a==="gcall")gmCallSheet();else if(b.dataset.a==="gpause"){gmSend({k:c.pauseAt?"resume":"pause"});Wk.toast("Doorgegeven")}
    else if(b.dataset.a==="gend"){if(confirm("De ronde nu stoppen?"))gmSend({k:"end"})}else if(b.dataset.a==="gaward"){if(confirm("Een aanhouding toekennen aan de recherche?"))gmSend({k:"award"})}};
  document.addEventListener("pointerdown",unlockAudio,{once:true,capture:true});
  document.addEventListener("visibilitychange",function(){if(!document.hidden&&G){try{navigator.wakeLock&&navigator.wakeLock.request("screen").catch(function(){})}catch(e){}pushSlice(true)}});
  setInterval(tick,1000);
  var viaLink=function(){if(/[#&]c=/.test(location.hash)&&!G&&$("#sheet").hidden)joinSheet(false)};viaLink();addEventListener("hashchange",viaLink);
  if(/[?&]debug\b/.test(location.search))window.GZ_DBG={G:function(){return G},P:P,pz:function(){return pz},solve:function(){pz&&pz.run.solve()},tp:function(x,y){P.x=x;P.y=y;tgt=null;pushSlice(true);paint()},role:role,scores:scores,net:function(){return net},world:function(w){if(w)W=w;return W},frame:function(t){mapUnder(t);map.draw(t)},fx:function(v){if(v!=null)fxOff=v?1:0;return fxOff},tick:tick,T:T,other:other,kindOf:kindOf,warp:function(ms){C().t0-=ms;bump()}}}
function onFirstWait(){Wk.loading("Zoeken naar het spel…");var n=0,iv=setInterval(function(){if(!G||G.cfg||++n>30){clearInterval(iv);if(G&&!G.cfg){Wk.loading("");status("Het spel is niet gevonden. Staat de andere telefoon aan?")}return}net.send({k:"hi"})},1500)}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",boot);else boot();
})();

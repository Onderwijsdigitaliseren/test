/* MiniMystery – Gezocht: jacht voor twee teams met elk een telefoon (à la Jachtseizoen), plus een spelleider-scherm.
   Hoort bij gezocht.html; gebruikt shared/walk.js (kaart, gps), net.js (koppeling met spelcode) en puz.js (de teamopdrachten).

   Verhaal: in de kluisjes van de Florijnbank liggen gouden florijnen. De Hackers (crew van meesterbrein Florijn, de jarige) kraken ze,
   de Agenten van Commissaris Stuiver zitten erachteraan. Knaak belt de Hackers, de Commissaris belt de Agenten. Na de ronde wisselen de kanten.
   Score in florijnen: elk gekraakt kluisje is 1 florijn (alles leeg: 2 extra); een vangst kost de Hackers 1 florijn en levert de Agenten er 1 op.

   Hoe de telefoons samenwerken (geen server met geheugen, dus alles is "stand", geen losse berichten die kwijt kunnen raken):
   - De telefoon die het spel maakt (team 0) is de baas over `cfg`: instellingen, punten, ronde, klok. Hij stuurt cfg om de paar seconden.
   - Elke telefoon stuurt om de 4 seconden zijn eigen `slice`: positie, gekraakte kluisjes, vangsten, rook/dwaalspoor/stoorzender, berichtjes.
   - Wat de ander ziet (peiling of live) bepaalt elke telefoon zelf uit die stand. De spelleider ziet altijd alles.
   In de code heten de Hackers `fox` en de Agenten `hun`. Opslag: localStorage "ss_gz" (herladen = verder spelen), "ss_gz_set" (instellingen),
   "ss_gz_ph" (bewijsfoto's van dit toestel). Testhaak: ?debug → window.GZ_DBG. */
(function(){
"use strict";
var MW=window.MW,LS=MW.LS,Wk=MW.Walk,Net=window.GZNet,Puz=window.GZPuz,esc=MW.esc||function(s){return String(s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})};
var $=function(s){return document.querySelector(s)},KEY="ss_gz",now=function(){return Date.now()};
/* Bouwnummer van de spelregels en opdrachten. Twee telefoons met een ander nummer spelen niet samen: de nieuwste zegt wie moet verversen. */
var BUILD=2;
var G=null,net=null,map=null,W={ways:[]},P={x:0,y:0,acc:0},tgt=null,netUp=0,pz=null,sendT=0,cfgT=0,lastBeat=0,audioOk=false;
var ALLPROPS=Object.keys(Puz.PROPS),DEF={name:"Floor",team:"",dur:25,ping:3,n:5,R:350,swap:1,lock:"",size:4,props:ALLPROPS};
var BOSS={fox:{w:"Knaak",a:"😎"},hun:{w:"Commissaris Stuiver",a:"👮"},gm:{w:"De spelleider",a:"📣"}};
var TXT={
  lead:"In de kluisjes van de Florijnbank liggen gouden florijnen. De Hackers kraken ze open, onder leiding van meesterbrein {code}.{aka} De Agenten van Commissaris Stuiver zitten erachteraan. Elk slot gaat pas open als het hele team meedoet: seinen in morse, een kluis kraken met een blinddoek om, limbo onder de laserstraal door. Na de ronde wisselen jullie van kant. Wie de meeste florijnen heeft, krijgt de sleutel van de schatkist.",
  foxBrief:["Yo, hier Knaak. Luister goed, crew.","In deze buurt staan {k} kluisjes van de Florijnbank. In elk kluisje ligt een gouden florijn.","Zoek de gouden munten op de kaart en kraak de sloten. Dat lukt alleen met het hele team. Tel eerst af: ieder krijgt een nummer.","De Agenten komen eraan. Jullie hebben {h} seconden voorsprong. Word je getikt, dan pakken ze een florijn af."],
  foxLead:"{code}, jij hebt de leiding. Maak me trots.",
  foxBrief2:["Yo, hier Knaak. Groot nieuws: {code} is overgelopen naar de Agenten.","Nu zijn jullie mijn crew. Er staan {k} verse kluisjes klaar, elk met een gouden florijn.","Kraak ze met het hele team. Jullie hebben {h} seconden voorsprong. Wegwezen!"],
  hunBrief:["Commissaris Stuiver hier. Agenten, in de houding!","De crew van {code} kraakt de kluisjes van de Florijnbank. Dat gaat zomaar niet.","Wacht tot de teller op nul staat. Kraak onderweg de blauwe zendmasten: dat geeft een peiling, een tip of een stoorzender. Tel eerst af: ieder krijgt een nummer.","Zie je de Hackers? Tik ze en druk op Gepakt. Dan pak je een florijn af."],
  hunBrief2:["Commissaris Stuiver hier. Verrassing: {code} werkt vanaf nu voor mij.","Welkom bij de Agenten. Wacht tot de teller op nul staat en kraak de blauwe zendmasten.","Zie je de Hackers? Tik ze en druk op Gepakt. Elke vangst is een florijn."],
  msgs:["Jullie zijn koud!","We zien jullie…","Te langzaam, slakken!","Kassa! Weer een florijn.","Wij ruiken goud.","Zoek maar lekker."],
  gmCalls:["Kom allemaal terug naar de start.","Extra opdracht: doe met het hele team tien kikkersprongen.","Drinkpauze. Blijf staan waar je bent.","Nog even volhouden, jullie doen het geweldig.","Blijf op de stoep en loop bij het oversteken."]
};
function fill(s,o){return s.replace(/\{(\w+)\}/g,function(m,k){return o[k]!=null?o[k]:m})}
function alias(n){n=String(n||"Floor").trim()||"Floor";return /^flo/i.test(n)?"Florijn":n}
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
function T(){var c=C();return{head:(c.demo?20:c.head)*1000,freeze:(c.demo?25:120)*1000,immune:(c.demo?25:120)*1000,smoke:(c.demo?45:120)*1000,decoy:(c.demo?60:150)*1000,jam:(c.demo?25:45)*1000,near:c.demo?55:30,tag:c.demo?80:50,beat:c.demo?220:120}}
function elapsed(){var c=C();return c.t0?((c.pauseAt||now())-c.t0):0}
function remain(){return C().dur*60000+T().head-elapsed()}
function headLeft(){return T().head-elapsed()}
function playing(){return C().phase==="play"&&!C().pauseAt}
/* florijnen per team: gekraakte kluisjes min afgepakte florijnen (plus 2 als alles leeg is) voor de Hackers, 1 per vangst voor de Agenten */
function scores(){var c=C(),pts=[0,0],det=[];for(var r=0;r<=c.round&&r<(c.swap?2:1);r++){if(c.phase==="lobby")break;var f=foxTeam(r),d=rd(sliceOf(f),r),pc=d.done.length,bn=pc>=c.n?2:0,ct=d.caught.length,tk=tookN(d);pts[f]+=pc-tk+bn;pts[1-f]+=ct;det.push({r:r,fox:f,pieces:pc,bonus:bn,catches:ct,took:tk})}return{pts:pts,det:det}}
function tname(t){var s=sliceOf(t);return (s&&s.name)||C().tn[t]||("Team "+(t+1))}
function spotsOf(k){return C().spots.filter(function(s){return s.k===k})}
function freshPos(s){return s&&s.pt&&now()-s.pt<(C().demo?20000:45000)}
function dist(a,b){return Math.hypot(a.x-b.x,a.y-b.y)}
function story(){var c=C();return{k:c.n,h:c.demo?20:c.head,code:alias(c.name),name:c.name}}

/* ---------- oproepen (Knaak belt de Hackers, de Commissaris de Agenten), radio, hartslag ---------- */
var callQ=[],callOn=false,ringIv=null,callTo=null;
function say(t){try{window.MMVoice&&MMVoice.say(t)}catch(e){}}
function radio(text,kind){var e=$("#radio");e.textContent=text;e.className=kind||"";e.hidden=false;beep(740,.09);setTimeout(function(){beep(990,.12)},110);Wk.buzz(120);clearTimeout(radio.t);radio.t=setTimeout(function(){e.hidden=true},6500)}
function call(lines,who){if(typeof lines==="string")lines=[lines];var B=BOSS[who||role()]||BOSS.fox;
  if(pz||!$("#hold").hidden&&$("#hold").dataset.k==="catch"){radio(B.w+": "+lines[lines.length>1?1:0],"call");return}callQ.push({l:lines,b:B});if(!callOn)nextCall()}
function nextCall(){var c=callQ.shift();if(!c){callOn=false;$("#call").hidden=true;return}callOn=true;var el=$("#call");el.hidden=false;el.className="ring";$("#callW").textContent=c.b.w;$("#callF").textContent=c.b.a;$("#callT").innerHTML="";$("#callA").textContent="Opnemen";
  var ring=function(){beep(880,.16);setTimeout(function(){beep(660,.16)},190);Wk.buzz([180,120,180])};ring();clearInterval(ringIv);ringIv=setInterval(ring,1300);
  var answer=function(){clearInterval(ringIv);clearTimeout(callTo);el.className="talk";$("#callT").innerHTML=c.l.map(function(x){return"<p>"+esc(x)+"</p>"}).join("");say(c.l.join(" "));$("#callA").textContent="Ophangen";
    $("#callA").onclick=function(){try{MMVoice.hush()}catch(e){}nextCall()}};
  $("#callA").onclick=answer;clearTimeout(callTo);callTo=setTimeout(answer,7000)}
function heartbeat(d){var t=T(),gap=350+850*Math.max(0,Math.min(1,(d-15)/(t.beat-15)));if(now()-lastBeat<gap)return;lastBeat=now();beep(150,.07);setTimeout(function(){beep(120,.09)},130);Wk.buzz([45,90,60]);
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
  (s.msgs||[]).forEach(function(m){if(now()-m.t>60000||did(m.c))return;radio(tname(key)+": "+TXT.msgs[m.n])});
  if(c.phase!=="play")return;var me=role();
  if(me==="fox"){
    if(s.catchReq&&now()-s.catchReq.t<40000&&!did(s.catchReq.c))askCaught(s.catchReq.c);
    if(s.jamU&&s.jamU>now()&&!did("jam"+s.jamU))call(["Hier Knaak.","De Agenten storen jullie kaart. Even op gevoel, crew."]);
    if(s.scanT&&now()-s.scanT<30000&&!did("scan"+s.scanT))call(["Hier Knaak.","Je bent gepeild! Ze weten waar jullie zijn. Verkassen!"]);
    var pm=rd(prev).masts.length,nm=rd(s).masts.length;if(prev&&nm>pm&&!did("mast"+c.round+":"+nm))radio("Knaak: de Agenten hebben een zendmast aan de praat.")}
  else{
    if(s.catchAns&&!did("ans"+s.catchAns.c)){G.loc.wait=0;if(s.catchAns.ok){call(["Commissaris Stuiver hier.",s.catchAns.took?"Vangst! Eén florijn in beslag genomen. Keurig werk.":"Vangst! Ze hadden nog geen florijn bij zich. Daarom krijg je er een van mij.","Loop nu weg en geef ze de ruimte. Regels zijn regels."]);beep(880,.3)}else{G.loc.cool=now()+30000;radio("De Hackers zeggen: niet getikt! Echt tikken.")}}
    var pd=rd(prev).done.length,nd=rd(s).done.length;if(prev&&nd>pd&&!did("pc"+c.round+":"+nd))radio("Alarm! De Hackers hebben kluisje "+nd+" van "+c.n+" gekraakt.","warn");
    if(s.smokeU&&s.smokeU>now()&&!did("smk"+s.smokeU))radio("Rookgordijn! Het signaal van de Hackers valt weg.","warn")}
  save();paint()}
function gmCmd(cmd){var c=C();
  if(cmd.k==="call"){if(G.role==="gm")return;var to=cmd.to;if(to===2||(to===0&&role()==="fox")||(to===1&&role()==="hun"))call(["Hier de spelleider.",cmd.text],"gm")}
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
  else if(!!c.pauseAt!==!!old.pauseAt)radio(c.pauseAt?"Pauze. Blijf staan waar je bent.":"We gaan weer verder!");
  paint();if($("#lobby").hidden===false)lobby()}

/* ---------- wereld ---------- */
var DEMO=[["park","Het Stadsbos"],["kerk","De Oude Toren"],["winkel","De Hoekwinkel"],["halte","Halte Noord"],["school","Het Schoolplein"],["bieb","De Bieb"],["kunst","Het Standbeeld"],["cafe","De Snackbar"],["post","De Brievenbus"],["park","De Speeltuin"],["bankje","Het Bankje"],["tank","De Garage"],["bank","De Florijnbank"]];
function loadWorld(){var c=C();if(c.demo){var d=Wk.demoWorld(DEMO),NL={"Thames":"De Vliet","Strand Lane":"Hackerslaan","Oxbridge Street":"Agentenweg","Shaftesbury Row":"Kluisstraat","Nightingale Road":"Seinpad","Lantern Mews":"Lantaarnsteeg","Embankment":"Kade","Southbank Walk":"Zuidkade","Lantern Bridge":"Lantaarnbrug","Nightingale Bridge":"Seinbrug","Ironmonger Bridge":"Smidsbrug","Borough Road":"Burchtweg","Kennington Lane":"Florijnlaan","Piccadilly Circle":"Het Rondje"};d.ways.forEach(function(w){if(NL[w.n])w.n=NL[w.n]});W={ways:d.ways,pois:d.pois};return Promise.resolve(W)}
  return Wk.fetchWorld({lat:c.origin.lat,lon:c.origin.lon,R:c.R,status:function(){}}).then(function(w){W=w;if(w.later)w.later.then(function(ws){if(ws)W.ways=ws});return W},function(){W={ways:[],pois:[]};return W})}
function makeSpots(seed,n,R,props){var r=Wk.rngOf(seed),sp=Wk.pickSpots(W.pois||[],W.ways||[],R,n+4,r,"Hoek"),ord=Wk.shuffle(sp.map(function(_,i){return i}),r),dl=Puz.deal(props,n,r),NM={kerk:"De kerk",hotel:"Het hotel",bank:"De bank",apotheek:"De apotheek",cafe:"Het café",bieb:"De bieb",park:"Het park",school:"De school",kunst:"Het kunstwerk",tank:"Het tankstation",winkel:"De winkel",halte:"De bushalte",post:"De brievenbus",bankje:"Het bankje",hoek:"De straathoek"};
  return ord.map(function(ix,i){var p=sp[ix],code=i<n,j=code?i:i-n;return{id:(code?"c":"m")+(j+1),k:code?"c":"m",x:p.x,y:p.y,pz:code?[dl[0].c[j],dl[1].c[j]]:[dl[0].m[j%4],dl[1].m[j%4]],name:p.name||NM[p.type]||"Het punt"}})}

/* ---------- start: nieuw spel, meedoen, spelleider ---------- */
function freshG(roleK,code,team,name){return{role:roleK,code:Net.norm(code),team:team,cfg:null,at:now(),sl:{id:rid(),team:team,name:name||"",x:0,y:0,pt:0,r:[{done:[],masts:[],caught:[]},{done:[],masts:[],caught:[]}],msgs:[],cmds:[]},oth:{},seen:{},loc:{inv:{smoke:0,decoy:0,scan:0,jam:0,tip:0},tips:[],snap:null,pk:0,wait:0,cool:0,size:4}}}
function seg(id,opts,val){return'<div class="seg s'+opts.length+'" id="'+id+'">'+opts.map(function(o){return'<button type="button" data-v="'+o[0]+'" aria-pressed="'+(String(o[0])===String(val))+'">'+o[1]+(o[2]?"<small>"+o[2]+"</small>":"")+'</button>'}).join("")+"</div>"}
function segVal(id){var b=document.querySelector("#"+id+' [aria-pressed="true"]');return b?b.dataset.v:null}
function bindSegs(root){root.querySelectorAll(".seg").forEach(function(s){s.onclick=function(e){var b=e.target.closest("button");if(!b)return;[].forEach.call(s.children,function(x){x.setAttribute("aria-pressed",x===b)})}})}
function settings(){var d=LS.get("ss_gz_set",null)||{},o={};Object.keys(DEF).forEach(function(k){o[k]=d[k]!=null?d[k]:DEF[k]});if(!Array.isArray(o.props))o.props=ALLPROPS;return o}
function newGame(){var d=settings();
  var b=Wk.sheet('<span class="eyebrow">Nieuw spel</span><h2>Instellingen</h2><p class="note">Maak het spel op de telefoon van het team van de jarige. Dat team begint als Hackers.</p>'+
    '<label class="fld">Naam van de jarige<input class="inp" id="sName" maxlength="16" value="'+esc(d.name)+'" autocomplete="off"></label>'+
    '<label class="fld">Naam van jullie team<input class="inp" id="sTeam" maxlength="16" value="'+esc(d.team||("Team "+d.name))+'" autocomplete="off"></label>'+
    '<p class="lbl">Met hoeveel kinderen zijn jullie in dit team?</p>'+seg("sSize",[[2,"2"],[3,"3"],[4,"4"],[5,"5"],[6,"6"]],d.size)+
    '<p class="lbl">Wat zit er in de missietas van elk team?</p><div class="chk" id="sProps">'+ALLPROPS.map(function(k){var p=Puz.PROPS[k];return'<label><input type="checkbox" data-p="'+k+'"'+(d.props.indexOf(k)>=0?" checked":"")+'><span>'+p.i+" "+esc(p.n)+'</span></label>'}).join("")+'</div>'+
    '<p class="note">Heb je iets niet? Haal het vinkje weg, dan slaat het spel die opdrachten over. <a href="gezocht-kaart.html" target="_blank" rel="noopener">Bekijk en print de lijst en de codekaart</a>.</p>'+
    '<p class="lbl">Hoe lang duurt een ronde?</p>'+seg("sDur",[[15,"15 min"],[20,"20 min"],[25,"25 min"],[30,"30 min"]],d.dur)+
    '<p class="lbl">Hoe zien de teams elkaar?</p>'+seg("sPing",[[0,"Altijd","live"],[2,"Peiling","elke 2 min"],[3,"Peiling","elke 3 min"],[5,"Peiling","elke 5 min"]],d.ping)+
    '<p class="lbl">Aantal kluisjes (één florijn per kluisje)</p>'+seg("sN",[[4,"4"],[5,"5"],[6,"6"]],d.n)+
    '<p class="lbl">Speelgebied rond de plek waar je nu staat</p>'+seg("sR",[[250,"Klein","±250 m"],[350,"Normaal","±350 m"],[500,"Groot","±500 m"]],d.R)+
    '<p class="lbl">Na de ronde van kant wisselen?</p>'+seg("sSwap",[[1,"Ja","twee rondes"],[0,"Nee","één ronde"]],d.swap)+
    '<label class="fld">Code van het echte slot op de schatkist (mag leeg)<input class="inp" id="sLock" maxlength="8" inputmode="numeric" value="'+esc(d.lock)+'" autocomplete="off" placeholder="bijv. 416"></label>'+
    '<button class="btn" id="sGo">Maak het spel (buiten, met gps)</button><button class="btn ghost dk" id="sDemo">Testspel met deze instellingen (zonder lopen)</button><button class="btn ghost dk" id="sX">Terug</button>');
  bindSegs(b);b.querySelector("#sX").onclick=Wk.closeSheet;
  var go=function(demo){var s={name:(b.querySelector("#sName").value||"Floor").trim()||"Floor",team:b.querySelector("#sTeam").value.trim(),dur:+segVal("sDur"),ping:+segVal("sPing"),n:+segVal("sN"),R:+segVal("sR"),swap:+segVal("sSwap"),lock:b.querySelector("#sLock").value.trim(),size:+segVal("sSize"),
      props:[].map.call(b.querySelectorAll("#sProps input:checked"),function(x){return x.dataset.p})};
    LS.set("ss_gz_set",s);Wk.closeSheet();create(s,demo)};
  b.querySelector("#sGo").onclick=function(){go(false)};b.querySelector("#sDemo").onclick=function(){go(true)}}
function create(s,demo){unlockAudio();var code=Net.newCode();G=freshG("host",code,0,s.team||("Team "+s.name));G.loc.size=s.size||4;LS.del("ss_gz_ph");
  var mk=function(origin){G.cfg={v:1,b:BUILD,name:s.name,dur:s.dur,ping:s.ping,n:s.n,R:demo?450:s.R,swap:!!s.swap,lock:s.lock,demo:!!demo,origin:origin,head:90,seed:(Math.random()*1e9)|0,props:s.props||ALLPROPS,spots:[],phase:"lobby",round:0,t0:0,pauseAt:null,tn:[G.sl.name,""]};
    return loadWorld().then(function(){G.cfg.spots=makeSpots(G.cfg.seed,s.n,G.cfg.R,G.cfg.props);save();Wk.loading("");return connect()}).then(function(){enter()},function(e){Wk.loading("");fail(e)})};
  if(demo){Wk.loading("Het testspel klaarzetten…");mk({lat:0,lon:0,kx:1,ky:1})}
  else{Wk.loading("Wachten op gps…");Wk.locate().then(function(p){var lat=p.coords.latitude,lon=p.coords.longitude;Wk.loading("De kaart ophalen…");mk({lat:lat,lon:lon,kx:111320*Math.cos(lat*Math.PI/180),ky:110540})},function(){Wk.loading("");G=null;status("Geen gps. Zet locatie aan voor deze pagina en probeer het opnieuw, of kies het testspel zonder lopen.")})}}
function fail(e){G=null;LS.del(KEY);status(e&&e.message==="nocrypto"?"Deze browser kan de koppeling niet versleutelen. Open de pagina via https in Chrome of Safari.":"Het spel kon niet worden klaargezet. Probeer het opnieuw.")}
function status(t){$("#status").textContent=t||""}
function joinSheet(gm){var pre=(location.hash.match(/c=([A-Za-z0-9-]+)/)||[])[1]||"";
  var b=Wk.sheet('<span class="eyebrow">'+(gm?"Spelleider":"Meedoen")+'</span><h2>'+(gm?"Meekijken met de spelcode":"Vul de spelcode in")+'</h2>'+
    '<p>De code staat op de telefoon die het spel heeft gemaakt.</p><input class="inp" id="jCode" maxlength="14" value="'+esc(pre?Net.show(pre):"")+'" placeholder="HCK-…-…" autocomplete="off" autocapitalize="characters">'+
    (gm?"":'<label class="fld">Naam van jullie team (jullie beginnen als Agenten)<input class="inp" id="jTeam" maxlength="16" value="De Agenten" autocomplete="off"></label>')+
    (gm?"":'<p class="lbl">Met hoeveel kinderen zijn jullie in dit team?</p>'+seg("jSize",[[2,"2"],[3,"3"],[4,"4"],[5,"5"],[6,"6"]],4))+'<p class="note" id="jMsg"></p><button class="btn" id="jGo">'+(gm?"Meekijken":"Meedoen")+'</button><button class="btn ghost dk" id="jX">Terug</button>');
  bindSegs(b);b.querySelector("#jX").onclick=Wk.closeSheet;
  b.querySelector("#jGo").onclick=function(){var code=Net.norm(b.querySelector("#jCode").value);if(!Net.valid(code)){b.querySelector("#jMsg").textContent="Een spelcode heeft negen tekens, bijvoorbeeld HCK-7K2-M4P.";return}
    unlockAudio();G=freshG(gm?"gm":"join",code,gm?"gm":1,gm?"Spelleider":(b.querySelector("#jTeam").value.trim()||"De Agenten"));if(!gm)G.loc.size=+segVal("jSize")||4;LS.del("ss_gz_ph");save();Wk.closeSheet();Wk.loading("Zoeken naar het spel…");
    connect().then(function(){var tries=0,iv=setInterval(function(){if(!G||G.cfg){clearInterval(iv);return}net.send({k:"hi"});if(++tries>=8)$("#loadT").textContent=noLine()?NOLINE:"Nog geen spel gevonden. Staat de andere telefoon aan, met het spel open?";if(tries>40){clearInterval(iv);var nl=noLine();Wk.loading("");quitLocal(nl?NOLINE:"Geen spel gevonden met deze code.")}},1500);net.send({k:"hi"})},function(e){Wk.loading("");fail(e)})}}
function quitLocal(msg){try{net&&net.close()}catch(e){}net=null;G=null;LS.del(KEY);Wk.stopWatch();closePz();showScreen("home");home();status(msg||"")}

/* ---------- binnenkomen: lobby of meteen het spel ---------- */
function enter(){startGps();ensureMap();var c=C();if(c.phase==="lobby")lobby();else{showScreen("play");if(c.phase==="play")fitMap();paint();if(c.phase!=="play")roundOver(true)}pushSlice(true);pushCfg(true)}
function startGps(){if(G.role==="gm")return;var c=C();if(c.demo){P.ok=true;if(!P.x&&!P.y){P.x=G.team?40:-40;P.y=30}return}
  Wk.watch(c.origin,P,function(){P.ok=true});}
function lobby(){showScreen("lobby");var c=C(),host=G.role==="host";$("#lCode").textContent=Net.show(G.code);
  var o=other(),on=function(s){return s&&s.rx&&now()-s.rx<15000};
  var rows=[0,1].map(function(t){var mine=G.role!=="gm"&&t===G.team,s=sliceOf(t),live=mine||on(s);return'<div class="team '+(t===0?"fox":"hun")+(live?" on":"")+'"><b>'+esc(tname(t)||"Team "+(t+1))+'</b><span>'+(t===0?"begint als Hackers":"begint als Agenten")+(mine?" · dit zijn jullie":live?" · verbonden":" · nog niet verbonden")+'</span></div>'});
  if(G.oth.gm&&on(G.oth.gm))rows.push('<div class="team gm on"><b>Spelleider</b><span>kijkt mee</span></div>');
  $("#lTeams").innerHTML=rows.join("");netDot();
  $("#lInfo").innerHTML='<b>Dit spel</b><span>'+c.n+' kluisjes · ronde van '+c.dur+' minuten'+(c.swap?" · daarna wisselen":"")+' · '+(c.ping?"peiling elke "+c.ping+" minuten":"jullie zien elkaar altijd")+(c.demo?" · testspel zonder lopen":"")+'</span>'+
    (host?'<span>Laat de andere telefoon meedoen met de spelcode. Daarna start jij de ronde. De Hackers krijgen '+(c.demo?20:c.head)+' seconden voorsprong.</span>':G.role==="gm"?'<span>Jij ziet straks beide teams en kunt ze bellen, pauzeren en een vangst toekennen.</span>':'<span>Wacht tot de andere telefoon de ronde start.</span>');
  var pr=c.props||[];$("#lProps").innerHTML='<b>Check de missietas</b>'+(pr.length?'<div class="chips">'+pr.map(function(k){var p=Puz.PROPS[k];return p?"<i>"+p.i+" "+esc(p.n)+"</i>":""}).join("")+'</div>':'<span>Dit spel gebruikt geen attributen.</span>')+'<span>Elk team heeft dit bij zich. <a href="gezocht-kaart.html" target="_blank" rel="noopener">Lijst en codekaart</a></span>';
  $("#lStart").hidden=!host;$("#lStart").textContent=o&&on(o)?"Start ronde 1":"Start ronde 1 (het andere team is er nog niet)";
  $("#lMap").hidden=!host;$("#lMap").textContent="Bekijk de kaart en verleg punten"}
function share(){var url=location.origin+location.pathname+"#c="+G.code,txt="Doe mee met Gezocht: "+alias(C().name)+"! Spelcode "+Net.show(G.code);
  if(navigator.share){navigator.share({title:"Gezocht",text:txt,url:url}).catch(function(){})}else{try{navigator.clipboard.writeText(txt+" "+url);Wk.toast("Uitnodiging gekopieerd")}catch(e){Wk.toast(Net.show(G.code))}}}

/* ---------- rondes (host is de baas) ---------- */
function startRound(r){var c=C();c.round=r;c.phase="play";c.t0=now();c.pauseAt=null;bump();beginRound()}
function beginRound(){var c=C(),me=role();G.loc.snap=null;G.loc.pk=0;G.loc.tips=[];G.loc.wait=0;G.loc.cool=0;G.loc.inv={smoke:0,decoy:0,scan:0,jam:0,tip:0};G.loc.warn={};
  G.sl.smokeU=0;G.sl.decoy=null;G.sl.jamU=0;G.sl.freezeU=0;G.sl.immuneU=0;G.sl.catchReq=null;save();
  closePz();Wk.closeSheet();$("#hold").hidden=true;showScreen("play");fitMap();paint();pushSlice(true);
  var o=story(),L;
  if(me==="fox"){L=(c.round?TXT.foxBrief2:TXT.foxBrief).slice();if(!c.round&&G.team===0)L.push(TXT.foxLead);call(L.map(function(x){return fill(x,o)}))}
  else if(me==="hun")call((c.round?TXT.hunBrief2:TXT.hunBrief).map(function(x){return fill(x,o)}))}
function endRound(why){var c=C();if(c.phase!=="play")return;c.why=why;c.endAt=now();c.phase=(c.swap&&c.round===0)?"break":"end";bump();roundOver()}
function roundOver(quiet){var c=C(),sc=scores();closePz();callQ=[];
  var fin=c.phase==="end",me=G.role==="gm"?-1:G.team,h=$("#hold"),w=sc.pts[0]===sc.pts[1]?-1:sc.pts[0]>sc.pts[1]?0:1;h.hidden=false;h.dataset.k="over";h.className=fin?"fin":"";
  var lines='<div class="sc">'+[0,1].map(function(t){return'<div class="'+(fin&&w===t?"win":"")+'"><b>'+fl(sc.pts[t])+'</b><span>'+esc(tname(t))+'</span></div>'}).join("<i>–</i>")+'</div>'+
    sc.det.map(function(x){return'<p class="rl">Ronde '+(x.r+1)+' · Hackers: '+esc(tname(x.fox))+' · <b>'+x.pieces+' van de '+c.n+'</b> kluisjes gekraakt'+(x.bonus?" (alles leeg: 2 florijnen extra)":"")+' · <b>'+x.catches+' keer</b> gepakt</p>'}).join("");
  if(!fin){$("#holdE").textContent="Einde van ronde 1";$("#holdT").textContent="Wisselen!";
    $("#holdP").innerHTML=lines+"<p>Kom allemaal terug naar de start. In ronde 2 wisselen jullie van kant: <b>"+esc(tname(1))+"</b> wordt de Hackers.</p>";
    $("#holdB").innerHTML=G.role==="host"?'<button class="btn" id="hNext">Iedereen is terug: start ronde 2</button>':G.role==="gm"?'<button class="btn" id="hNext">Start ronde 2</button>':'<p class="note">De andere telefoon start ronde 2.</p>';
    var nb=$("#hNext");if(nb)nb.onclick=function(){if(G.role==="host")startRound(1);else gmSend({k:"next"})};
    if(!quiet&&G.role!=="gm")call([BOSS[role()].w+" hier. De ronde zit erop.","Kom allemaal terug naar de start. Daarna wisselen jullie van kant."])}
  else{var ph=LS.get("ss_gz_ph",[])||[];$("#holdE").textContent="De jacht is voorbij";$("#holdT").textContent=w<0?"Gelijkspel!":"Winnaar: "+tname(w);
    $("#holdP").innerHTML=lines+(w<0?"<p>Gelijk! Dan maken jullie de schatkist samen open.</p>":"<p>"+(me===w?"Jullie krijgen de sleutel van de schatkist.":"De sleutel van de schatkist gaat naar "+esc(tname(w))+".")+" Kom allemaal naar de start.</p>")+
      (c.lock?'<div class="vault" id="vault"><span>De code van de schatkist</span><div>'+c.lock.split("").map(function(ch,i){return'<b style="animation-delay:'+(1+i*.7)+'s">'+esc(ch)+"</b>"}).join("")+'</div></div>':"<p>De schatkist staat klaar bij de start.</p>")+
      '<p class="big">Gefeliciteerd, '+esc(c.name)+'!</p>'+(ph.length?'<div class="shots"><span>De bewijsfoto\'s van dit team</span><div>'+ph.map(function(p){return'<img src="'+p+'" alt="Bewijsfoto">'}).join("")+'</div></div>':"");
    $("#holdB").innerHTML='<button class="btn ghost" id="hDone">'+(G.role==="host"?"Spel afsluiten":"Terug naar het begin")+'</button>';
    $("#hDone").onclick=function(){if(G.role==="host"){C().phase="over";bump()}quitLocal("")};
    if(!quiet){confetti();if(G.role!=="gm")call([BOSS[role()].w+" hier. De jacht is voorbij.",w<0?"Het is gelijkspel. Maak de schatkist samen open.":"De meeste florijnen zijn voor "+tname(w)+". Zij krijgen de sleutel van de schatkist.","Gefeliciteerd, "+c.name+"!"])}}
  paint()}
function confetti(){var h=$("#hold");for(var i=0;i<44;i++){var s=document.createElement("i");s.className="cf"+(i%3===0?" coin":"");s.style.left=Math.random()*100+"%";s.style.background=["#ffc531","#34d8ff","#b6ff3c","#fff","#ff5c9a"][i%5];s.style.animationDelay=Math.random()*1.5+"s";h.appendChild(s);setTimeout(function(x){x.remove()},5000,s)}}

/* ---------- gepakt ---------- */
function askCaught(c){if(G.sl.freezeU>now())return;var h=$("#hold");h.hidden=false;h.dataset.k="catch";h.className="catch";$("#holdE").textContent="De Agenten melden";$("#holdT").textContent="Gepakt?";
  $("#holdP").innerHTML="<p>Zijn jullie echt getikt? Eerlijk zeggen.</p>";$("#holdB").innerHTML='<button class="btn red" id="hYes">Ja, we zijn gepakt</button><button class="btn ghost" id="hNo">Nee, niet getikt</button>';
  beep(200,.4);Wk.buzz([200,100,200]);closePz();
  var done=false,ans=function(ok){if(done)return;done=true;clearTimeout(to);G.sl.catchAns={c:c,ok:ok};if(ok)caught(false);else{h.hidden=true;pushSlice(true)}};
  var to=setTimeout(function(){ans(true)},20000);$("#hYes").onclick=function(){ans(true)};$("#hNo").onclick=function(){ans(false)}}
function caught(byGm){var t=T(),d=G.sl.r[C().round];if(G.sl.freezeU>now())return;var took=d.done.length-tookN(d)>0?1:0;d.caught.push({t:now(),took:took});G.sl.freezeU=now()+t.freeze;G.sl.immuneU=G.sl.freezeU+t.immune;
  if(byGm)G.sl.catchAns={c:"gm"+now(),ok:true,took:took};else if(G.sl.catchAns)G.sl.catchAns.took=took;save();pushSlice(true);closePz();
  var h=$("#hold");h.hidden=false;h.dataset.k="freeze";h.className="catch";$("#holdE").textContent="Gepakt";$("#holdT").textContent=mmss(t.freeze);
  $("#holdP").innerHTML="<p>"+(took?"De Agenten pakken <b>één florijn</b> af.":"Jullie hadden nog geen florijn bij je. Geluk gehad!")+" Blijf staan tot de teller op nul staat. De Agenten moeten nu weglopen.</p>";$("#holdB").innerHTML="";paint()}
function tryCatch(){var o=other(),t=T();if(!o||!freshPos(o)){Wk.toast("Geen signaal van de Hackers.");return}
  if(G.loc.cool>now()){Wk.toast("Even wachten: "+mmss(G.loc.cool-now()));return}
  if(o.freezeU>now()||o.immuneU>now()){Wk.toast("De Hackers zijn net gepakt. Geef ze even de ruimte.");return}
  if(dist(P,o)>t.tag){Wk.toast("Jullie zijn nog te ver weg om te tikken.");return}
  G.sl.catchReq={c:rid(),t:now()};G.loc.wait=now()+25000;save();pushSlice(true);Wk.toast("Gemeld! Wachten op de Hackers…");paint()}

/* ---------- krachten ---------- */
function usePower(k){var inv=G.loc.inv,t=T(),o=other(),c=C();if(!inv[k]){return}
  if(k==="smoke"){G.sl.smokeU=now()+t.smoke;radio("Rookgordijn aan: "+Math.round(t.smoke/1000)+" seconden onzichtbaar.")}
  else if(k==="decoy"){var far=c.spots.slice().sort(function(a,b){return dist(b,P)-dist(a,P)})[0];G.sl.decoy={x:far.x+20,y:far.y-15,u:now()+t.decoy};radio("Dwaalspoor uitgezet bij "+far.name+".")}
  else if(k==="scan"){if(!o||!freshPos(o)){Wk.toast("Geen signaal van de Hackers.");return}if(o.smokeU>now()){Wk.toast("Rookgordijn! Probeer het zo nog eens.");return}G.loc.snap=shown(o);G.sl.scanT=now();radio("Peiling! De Hackers staan op de kaart.")}
  else if(k==="jam"){G.sl.jamU=now()+t.jam;radio("Stoorzender aan. De kaart van de Hackers valt uit.")}
  else if(k==="tip"){var fx=o&&freshPos(o)?o:P,dn=rd(o).done,left=spotsOf("c").filter(function(s){return dn.indexOf(s.id)<0&&G.loc.tips.indexOf(s.id)<0}).sort(function(a,b){return dist(a,fx)-dist(b,fx)}).slice(0,2);
    if(!left.length){Wk.toast("Er valt niets meer te tippen.");return}left.forEach(function(s){G.loc.tips.push(s.id)});radio("Tip: bij deze kluisjes moeten de Hackers nog zijn. Kijk op de kaart.")}
  inv[k]--;save();pushSlice(true);paint()}
function reward(){var c=C(),opts=[["tip","💡","Tip","Twee kluisjes waar de Hackers nog heen moeten"],["jam","⚡","Stoorzender","De kaart van de Hackers valt uit"]];if(c.ping)opts.unshift(["scan","📡","Extra peiling","Zie nu meteen waar de Hackers zijn"]);
  var b=Wk.sheet('<span class="eyebrow">Zendmast gekraakt</span><h2>Kies je beloning</h2><div class="rew">'+opts.map(function(o){return'<button type="button" class="btn ghost dk" data-k="'+o[0]+'"><b>'+o[1]+" "+o[2]+'</b><small>'+o[3]+'</small></button>'}).join("")+"</div>",true);
  b.onclick=function(e){var x=e.target.closest("button[data-k]");if(!x)return;G.loc.inv[x.dataset.k]++;save();Wk.closeSheet();paint();Wk.toast("Gebruik hem met de knop onderaan.")}}

/* ---------- opdrachten ---------- */
function kindOf(sp){var c=C(),p=sp.pz;return Array.isArray(p)?(p[c.round]||p[0]):p}
function openPz(sp){if(pz)return;var c=C(),el=$("#pz"),t0=now();el.hidden=false;el.scrollTop=0;$("#pzE").textContent=(sp.k==="c"?"Kluisje · ":"Zendmast · ")+sp.name;$("#pzSkip").hidden=!c.demo;$("#pzSkip").textContent=c.demo?"Overslaan (testspel)":"Lukt het echt niet? Overslaan";
  var run=Puz.run(kindOf(sp),(c.seed^(sp.id.charCodeAt(0)*131+sp.id.charCodeAt(1)*7+c.round*977))>>>0,$("#pzB"),function(ok,extra){solved(sp,extra)},{n:G.loc.size||4,name:c.name});
  pz={sp:sp,run:run,iv:setInterval(function(){if(now()-t0>90000)$("#pzSkip").hidden=false},2000)};
  $("#pzN").textContent=Puz.name(run.kind);var nd=Puz.needs(run.kind),N=$("#pzNeed");N.hidden=!nd.length;N.innerHTML=nd.length?"<span>Uit de missietas:</span>"+nd.map(function(p){return"<b>"+p.i+" "+esc(p.n)+"</b>"}).join(""):"";
  $("#pzSkip").onclick=function(){pz&&pz.run.solve()};$("#pzX").onclick=function(){closePz()};
  $("#pzRead").onclick=function(){var t=[].map.call($("#pzB").querySelectorAll(".pzI,.pzRules li"),function(e){return e.textContent}).join(" ");if(t)say(t)}}
function closePz(){if(!pz)return;clearInterval(pz.iv);pz.run.stop();pz=null;$("#pz").hidden=true;$("#pzB").innerHTML="";try{MMVoice.hush()}catch(e){}}
function solved(sp,extra){var c=C(),d=G.sl.r[c.round];clearInterval(pz.iv);pz=null;$("#pz").hidden=true;$("#pzB").innerHTML="";try{MMVoice.hush()}catch(e){}
  if(extra&&extra.photo){var ph=LS.get("ss_gz_ph",[])||[];ph.push(extra.photo);if(ph.length>8)ph.shift();LS.set("ss_gz_ph",ph)}
  if(sp.k==="c"){if(d.done.indexOf(sp.id)<0)d.done.push(sp.id);var n=d.done.length,gift=n%2?"smoke":"decoy";G.loc.inv[gift]++;save();pushSlice(true);
    if(n>=c.n){radio("Alle kluisjes leeg. Jullie zijn goud waard!","win");if(G.role==="host")endRound("all")}
    else radio("Kassa! Florijn "+n+" van "+c.n+" binnen. Erbij: "+(gift==="smoke"?"een rookgordijn":"een dwaalspoor")+".","win")}
  else{if(d.masts.indexOf(sp.id)<0)d.masts.push(sp.id);save();pushSlice(true);reward()}
  paint()}

/* ---------- wat zie ik van de ander ---------- */
function shown(o){if(!o||!o.pt)return null;if(o.decoy&&o.decoy.u>now())return{x:o.decoy.x,y:o.decoy.y,t:now()};return{x:o.x,y:o.y,t:o.pt}}
function seenOther(){var c=C(),o=other();if(!o||c.phase!=="play")return null;var foxO=role()==="hun";
  if(!c.ping){if(foxO&&o.smokeU>now())return{none:true};var s=shown(o);return s&&now()-s.t<60000?s:s?{x:s.x,y:s.y,t:s.t,old:true}:null}
  return G.loc.snap}
function pingTick(){var c=C();if(!c.ping||!playing()||G.role==="gm")return;var I=c.ping*60000,e=elapsed()-T().head;if(e<0)return;var k=Math.floor(e/I),o=other(),foxO=role()==="hun";
  if(k>G.loc.pk){G.loc.pk=k;if(foxO&&o&&o.smokeU>now()){G.loc.snap={none:true,t:now()};radio("Peiling mislukt: rookgordijn.","warn")}else{G.loc.snap=o&&freshPos(o)?shown(o):G.loc.snap;radio(foxO?"Peiling! De Hackers staan op de kaart.":"Peiling! De Agenten hebben jullie gezien. Verkassen!",foxO?"":"warn")}save()}}
function nextPing(){var c=C();if(!c.ping)return 0;var I=c.ping*60000,e=elapsed()-T().head;return e<0?I-e:I-(e%I)}

/* ---------- kaart ---------- */
var COL={fox:"#b6ff3c",hun:"#34d8ff",gold:"#ffc531",edge:"#1e0b52",dim:"#7d6bc4"};
function label(cx,X,Y,t,col){cx.font="13px 'Lilita One','Arial Black','Segoe UI',sans-serif";cx.textAlign="center";var w=cx.measureText(t).width+12;cx.fillStyle="rgba(30,11,82,.88)";cx.beginPath();cx.rect(X-w/2,Y-9,w,18);cx.fill();cx.fillStyle=col;cx.fillText(t,X,Y+5)}
function coin(cx,X,Y,s,dn){cx.beginPath();cx.arc(X,Y,s,0,7);cx.fillStyle=dn?COL.dim:COL.gold;cx.fill();cx.lineWidth=3;cx.strokeStyle=COL.edge;cx.stroke();cx.beginPath();cx.arc(X,Y,s-4.5,0,7);cx.strokeStyle=dn?"rgba(255,255,255,.35)":"#ffe98a";cx.lineWidth=1.6;cx.stroke();
  cx.fillStyle=dn?"#fff":COL.edge;cx.font=(dn?"700 ":"italic 700 ")+Math.round(s*1.15)+"px Georgia,'Times New Roman',serif";cx.textAlign="center";cx.fillText(dn?"✓":"ƒ",X,Y+s*.4)}
function mast(cx,X,Y,s,dn){cx.beginPath();cx.arc(X,Y,s,0,7);cx.fillStyle=dn?COL.dim:"#12305f";cx.fill();cx.lineWidth=3;cx.strokeStyle=dn?"#cfc4ff":COL.hun;cx.stroke();cx.strokeStyle=dn?"#fff":COL.hun;cx.lineWidth=2.4;cx.lineCap="round";cx.beginPath();
  if(dn){cx.moveTo(X-5,Y);cx.lineTo(X-1,Y+4);cx.lineTo(X+5,Y-4)}else{cx.moveTo(X,Y+6);cx.lineTo(X,Y-2);cx.moveTo(X-4,Y+6);cx.lineTo(X,Y-2);cx.lineTo(X+4,Y+6);cx.moveTo(X-5,Y-5);cx.arc(X,Y-2,5.5,Math.PI*1.15,Math.PI*1.85)}cx.stroke();cx.lineCap="butt"}
function items(){var c=C(),out=[];if(!c)return out;var me=role();
  out.push({x:0,y:0,tap:false,draw:function(cx,X,Y){cx.strokeStyle="#fff";cx.lineWidth=2;cx.setLineDash([3,4]);cx.beginPath();cx.arc(X,Y,12,0,7);cx.stroke();cx.setLineDash([]);label(cx,X,Y+26,"START","#fff")}});
  var foxS=sliceOf(foxTeam()),hunS=sliceOf(1-foxTeam()),done=rd(foxS).done,masts=rd(hunS).masts;
  c.spots.forEach(function(sp){var isC=sp.k==="c",dn=c.phase!=="lobby"&&(isC?done:masts).indexOf(sp.id)>=0,vis=me==="gm"||c.phase==="lobby"||(isC?(me==="fox"||G.loc.tips.indexOf(sp.id)>=0):true);if(!vis)return;
    var mine=(isC&&me==="fox")||(!isC&&me==="hun");
    out.push({x:sp.x,y:sp.y,ref:sp,tap:true,draw:function(cx,X,Y,t){var pulse=mine&&!dn?1+.12*Math.sin(t/260):1;cx.globalAlpha=dn?.6:mine||me==="gm"||c.phase==="lobby"?1:.6;
      if(isC){if(mine&&!dn){cx.fillStyle="rgba(255,197,49,.22)";cx.beginPath();cx.arc(X,Y,22+4*Math.sin(t/260),0,7);cx.fill()}coin(cx,X,Y,13*pulse,dn)}else mast(cx,X,Y,12*pulse,dn);cx.globalAlpha=1}})});
  /* side: -1 = alles boven de stip, 1 = alles eronder (spelleider: zo vallen twee teams op één plek niet over elkaar) */
  var dot=function(p,col,name,sub,side){out.push({x:p.x,y:p.y,tap:false,draw:function(cx,X,Y,t){var rr=16+6*Math.sin(t/300);cx.fillStyle=col;cx.globalAlpha=.25;cx.beginPath();cx.arc(X,Y,rr+8,0,7);cx.fill();cx.globalAlpha=p.old?.55:1;cx.beginPath();cx.arc(X,Y,10,0,7);cx.fill();cx.strokeStyle=COL.edge;cx.lineWidth=3;cx.stroke();cx.globalAlpha=1;label(cx,X,side===1?Y+28:Y-24,name,col);if(sub)label(cx,X,side===1?Y+47:side===-1?Y-43:Y+28,sub,"#fff")}})};
  if(me==="gm"){[0,1].forEach(function(t){var s=G.oth[t];if(s&&s.pt){var f=t===foxTeam();dot({x:s.x,y:s.y,old:!freshPos(s)},f?COL.fox:COL.hun,tname(t)+(f?" (Hackers)":" (Agenten)"),freshPos(s)?(s.freezeU>now()?"gepakt":s.smokeU>now()?"rook":""):"laatst gezien "+ago(now()-s.pt)+" geleden",f?-1:1);if(s.decoy&&s.decoy.u>now())dot({x:s.decoy.x,y:s.decoy.y,old:true},COL.fox,"dwaalspoor","")}})}
  else{var so=seenOther();if(so&&!so.none){var age=now()-so.t;dot(so,me==="fox"?COL.hun:COL.fox,me==="fox"?"AGENTEN":"HACKERS",age>20000?ago(age)+" geleden":"")}}
  return out}
function ensureMap(){if(map)return;var cv=$("#map");
  map=Wk.createMap(cv,{player:function(){return P},ways:function(){return W.ways||[]},R:function(){return C()?C().R:350},items:items,
    theme:{bg:"#2a1763",water:"#2243b8",waterEdge:"#4f7dff",ripple:"rgba(190,210,255,.2)",park:"#1c6460",parkEdge:"#2f8f84",river:"#2a52cc",major:"#b3a2ff",minor:"#4a39a3",road:"#7a66dc",label:"#ddd3ff",waterLabel:"#a9c5ff",ring:"rgba(255,197,49,.6)",me:"#fff",meHalo:"rgba(255,255,255,.14)",meRing:"rgba(255,255,255,.6)"},
    move:{can:function(){return G&&G.role==="host"&&C().phase==="lobby"},points:function(){return G&&G.role==="host"&&C().phase==="lobby"?C().spots:[]},done:function(){bump();Wk.toast("Punt verlegd")}},
    onTap:function(hit,w){var c=C();if(hit&&hit.ref){var sp=hit.ref;Wk.toast((sp.k==="c"?"Kluisje: ":"Zendmast: ")+sp.name+(G.role==="gm"?"":" · "+Math.round(dist(sp,P))+" m"))}
      if(c.demo&&G.role!=="gm"&&(c.phase==="play"||c.phase==="lobby")){tgt=hit&&hit.ref?{x:hit.ref.x,y:hit.ref.y}:{x:w.x,y:w.y}}}});
  $("#zIn").onclick=function(){map.zoom(1.3)};$("#zOut").onclick=function(){map.zoom(1/1.3)};$("#zMe").onclick=function(){map.follow()};
  var loop=function(t){if(map&&G&&G.cfg&&!$("#play").hidden){step();map.draw(t)}requestAnimationFrame(loop)};requestAnimationFrame(loop)}
function fitMap(){if(!map)return;map.resize();map.fit(C().R);if(G.role==="gm"){map.V.follow=false;map.V.ox=0;map.V.oy=0}}
var lastStep=0;
function step(){var t=performance.now(),dt=Math.min(.1,(t-(lastStep||t))/1000);lastStep=t;if(!G||!C().demo||!tgt||G.role==="gm")return;
  if(C().phase==="play"&&(G.sl.freezeU>now()||C().pauseAt||(role()==="hun"&&headLeft()>0)))return;
  var d=dist(tgt,P),v=45*dt;if(d<=v){P.x=tgt.x;P.y=tgt.y;tgt=null}else{P.x+=(tgt.x-P.x)/d*v;P.y+=(tgt.y-P.y)/d*v}}

/* ---------- scherm bijwerken (elke seconde) ---------- */
/* korte teamnaam voor het smalle vakje van de spelleider: "Team Floor" wordt "Floor" */
function shortName(i){var n=String(tname(i)).replace(/^(team|de|het)\s+/i,"");return n.length>9?n.slice(0,8)+"…":n}
function paint(){if(!G||!C()||$("#play").hidden)return;var c=C(),me=role(),sc=scores(),t=T(),o=other(),R=$("#mRole");
  R.className="role "+me;R.innerHTML=me==="gm"?"<b>LEIDER</b><span>ziet alles</span>":"<b>"+(me==="fox"?"HACKER":"AGENT")+"</b><span>"+esc(tname(G.team))+"</span>";
  $("#mT").textContent=c.phase==="play"?mmss(Math.min(remain(),c.dur*60000)):"–";
  var fd=rd(sliceOf(foxTeam()));
  if(me==="gm"){$("#mAl").textContent=shortName(0);$("#mBl").textContent=shortName(1);$("#mA").innerHTML=fl(sc.pts[0]);$("#mB").innerHTML=fl(sc.pts[1])}
  else{$("#mAl").textContent="Wij";$("#mBl").textContent="Zij";$("#mA").innerHTML=fl(sc.pts[G.team]);$("#mB").innerHTML=fl(sc.pts[1-G.team])}
  var jam=me==="fox"&&o&&o.jamU>now()&&c.phase==="play";$("#jam").hidden=!jam;if(jam)$("#jamT").textContent=mmss(o.jamU-now());
  /* stilstaan, voorsprong, pauze */
  var h=$("#hold"),k=h.hidden?"":h.dataset.k;
  if(c.phase==="play"){
    if(k==="freeze"){if(G.sl.freezeU>now())$("#holdT").textContent=mmss(G.sl.freezeU-now());else{h.hidden=true;call(["Hier Knaak. Jullie mogen weer. Rennen… nee, snel lopen!"])}}
    else if(k==="over"){h.hidden=true}
    else if(k==="head"||k==="pause"||!k){var hl=headLeft();
      if(me==="gm"){if(k)h.hidden=true}
      else if(c.pauseAt){h.hidden=false;h.dataset.k="pause";h.className="";$("#holdE").textContent="Pauze";$("#holdT").textContent="Even wachten";$("#holdP").innerHTML="<p>De spelleider heeft het spel stilgezet. Blijf staan waar je bent.</p>";$("#holdB").innerHTML=G.role==="host"?'<button class="btn" id="hRes">Verder spelen</button>':"";var rb=$("#hRes");if(rb)rb.onclick=function(){c.t0+=now()-c.pauseAt;c.pauseAt=null;bump();paint()}}
      else if(me==="hun"&&hl>0){h.hidden=false;h.dataset.k="head";h.className="";$("#holdE").textContent="Voorsprong voor de Hackers";$("#holdT").textContent=mmss(hl);$("#holdP").innerHTML="<p>Blijf bij de start en kijk niet waar ze heen gaan. Bij nul begint de jacht.</p>";$("#holdB").innerHTML=""}
      else if(k){h.hidden=true;if(k==="head"){beep(990,.4);Wk.buzz(300);radio("De jacht is geopend!")}}}}
  /* radarregel */
  var rad=$("#radar"),chip=$("#chip"),near=null;
  if(c.phase!=="play"){rad.textContent=c.phase==="lobby"?(c.demo?"Testspel: tik op de kaart om te lopen.":"Dit is het speelgebied. Wacht op de start."):"";chip.hidden=true}
  else if(me==="gm"){rad.textContent="Hackers: "+tname(foxTeam())+" · "+fd.done.length+"/"+c.n+" kluisjes · "+fd.caught.length+"× gepakt"+(c.pauseAt?" · PAUZE":"");chip.hidden=true}
  else{var mineK=me==="fox"?"c":"m",dn=me==="fox"?G.sl.r[c.round].done:G.sl.r[c.round].masts,open=spotsOf(mineK).filter(function(s){return dn.indexOf(s.id)<0}).sort(function(a,b){return dist(a,P)-dist(b,P)});
    near=open[0]&&dist(open[0],P)<=t.near?open[0]:null;
    var pt=c.ping?"peiling over "+mmss(nextPing()):"live";
    rad.textContent=(open[0]?(me==="fox"?"Kluisje op ":"Zendmast op ")+Math.round(dist(open[0],P))+" m":(me==="fox"?"Alle kluisjes leeg!":"Alle zendmasten gekraakt. Erachteraan!"))+" · "+(me==="fox"?fd.done.length+"/"+c.n+" gekraakt · ":"Hackers: "+fd.done.length+"/"+c.n+" · ")+pt+(c.demo?" · tik op de kaart om te lopen":"");
    if(near&&!pz&&h.hidden){chip.hidden=false;$("#cName").textContent=near.name;$("#cDist").textContent=Math.round(dist(near,P))+" m";$("#cAct").textContent=me==="fox"?"Kraak dit kluisje":"Kraak deze zendmast";$("#cAct").onclick=function(){openPz(near)}}else chip.hidden=true}
  /* knoppen onderaan */
  var a=$("#acts"),inv=G.loc.inv,html="";
  $("#play").classList.toggle("canmove",G.role==="host"&&c.phase==="lobby");
  if(c.phase==="lobby")html='<button type="button" data-a="back">◂ Terug naar de spelcode</button>';
  else if(c.phase==="play"&&me==="fox")html='<button type="button" data-p="smoke" '+(inv.smoke?"":"disabled")+'>🌫 Rook<i>'+inv.smoke+'</i></button><button type="button" data-p="decoy" '+(inv.decoy?"":"disabled")+'>🎭 Dwaal<i>'+inv.decoy+'</i></button><button type="button" data-a="msg">💬</button>';
  else if(c.phase==="play"&&me==="hun"){var can=o&&freshPos(o)&&dist(P,o)<=t.tag&&!(o.freezeU>now())&&!(o.immuneU>now())&&headLeft()<=0,wait=G.loc.wait>now();
    html='<button type="button" data-a="catch" class="catch'+(can?" hot":"")+'">'+(wait?"Wachten…":"GEPAKT!")+'</button>'+(c.ping?'<button type="button" data-p="scan" '+(inv.scan?"":"disabled")+'>📡<small>Peil</small><i>'+inv.scan+'</i></button>':"")+'<button type="button" data-p="tip" '+(inv.tip?"":"disabled")+'>💡<small>Tip</small><i>'+inv.tip+'</i></button><button type="button" data-p="jam" '+(inv.jam?"":"disabled")+'>⚡<small>Stoor</small><i>'+inv.jam+'</i></button><button type="button" data-a="msg">💬</button>'}
  else if(me==="gm"&&c.phase!=="lobby")html='<button type="button" data-a="gcall">📞 Bel</button><button type="button" data-a="gpause">'+(c.pauseAt?"▶ Verder":"⏸ Pauze")+'</button><button type="button" data-a="gaward">✔ Vangst</button><button type="button" data-a="gend">⏹ Stop</button>';
  if(c.demo&&c.phase==="play"&&me!=="gm")html+='<button type="button" data-a="test" class="tst">🧪</button>';
  if(a.dataset.h!==html){a.innerHTML=html;a.dataset.h=html}
  /* hartslag als de teams dicht bij elkaar zijn */
  if(c.phase==="play"&&me!=="gm"&&o&&freshPos(o)&&playing()&&headLeft()<=0&&!(G.sl.freezeU>now())&&!(o.freezeU>now())){var d=dist(P,o);if(d<t.beat)heartbeat(d)}}
function tick(){if(!G||!C())return;var c=C();
  if(G.role==="host"&&c.phase==="play"&&!c.pauseAt){if(remain()<=0)endRound("time");else if(rd(sliceOf(foxTeam())).done.length>=c.n)endRound("all")}
  if(c.phase==="play"&&G.role!=="gm"){pingTick();var rm=remain();G.loc.warn=G.loc.warn||{};if(rm<300000&&rm>290000&&c.dur>6&&!G.loc.warn.a){G.loc.warn.a=1;radio("Nog vijf minuten!")}if(rm<60000&&rm>50000&&!G.loc.warn.b){G.loc.warn.b=1;radio("Laatste minuut!","warn")}}
  if(!$("#lobby").hidden&&c.phase==="lobby")lobby();
  pushSlice();pushCfg();paint()}

/* ---------- knoppen ---------- */
function gmSend(cmd){cmd.c=rid();cmd.t=now();G.sl.cmds.push(cmd);if(G.sl.cmds.length>6)G.sl.cmds.shift();pushSlice(true)}
function msgSheet(){var b=Wk.sheet('<span class="eyebrow">Radio</span><h2>Stuur een berichtje</h2><div class="rew">'+TXT.msgs.map(function(m,i){return'<button type="button" class="btn ghost dk" data-n="'+i+'">'+esc(m)+"</button>"}).join("")+'</div><button class="btn ghost dk" id="xX">Terug</button>');
  b.querySelector("#xX").onclick=Wk.closeSheet;b.querySelector(".rew").onclick=function(e){var x=e.target.closest("button");if(!x)return;if(G.loc.msgT&&now()-G.loc.msgT<20000){Wk.toast("Even wachten met het volgende bericht.");return}G.loc.msgT=now();G.sl.msgs.push({c:rid(),n:+x.dataset.n,t:now()});if(G.sl.msgs.length>3)G.sl.msgs.shift();pushSlice(true);Wk.closeSheet();Wk.toast("Verstuurd")}}
function gmCallSheet(){var b=Wk.sheet('<span class="eyebrow">Spelleider</span><h2>Bel een team</h2>'+seg("gTo",[[0,"Hackers"],[1,"Agenten"],[2,"Allebei"]],2)+'<div class="rew">'+TXT.gmCalls.map(function(m,i){return'<button type="button" class="btn ghost dk" data-n="'+i+'">'+esc(m)+"</button>"}).join("")+'</div><label class="fld">Of typ zelf wat je wilt zeggen<input class="inp txt" id="gTxt" maxlength="140" autocomplete="off"></label><button class="btn" id="gGo">Bel met deze tekst</button><button class="btn ghost dk" id="xX">Terug</button>');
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
    '<button type="button" class="btn ghost dk" data-t="spot">Spring naar '+(me==="fox"?"het volgende kluisje":"de volgende zendmast")+'</button>'+
    '<button type="button" class="btn ghost dk" data-t="team">Spring naar het andere team</button>'+
    '<button type="button" class="btn ghost dk" data-t="start">Spring naar de start</button>'+
    (host?'<button type="button" class="btn ghost dk" data-t="head">Voorsprong overslaan</button><button type="button" class="btn ghost dk" data-t="min">Vijf minuten vooruit</button><button type="button" class="btn ghost dk" data-t="end">Ronde nu stoppen</button>':'<p class="note">De klok vooruitzetten en de ronde stoppen kan op de telefoon die het spel heeft gemaakt.</p>')+
    '</div><button class="btn dk" id="xX">Terug</button>');
  b.querySelector("#xX").onclick=Wk.closeSheet;
  b.querySelector(".rew").onclick=function(e){var x=e.target.closest("button");if(!x)return;var k=x.dataset.t,jump=function(p,dx){P.x=p.x+(dx||0);P.y=p.y;tgt=null;if(map)map.follow();pushSlice(true)};
    if(k==="spot"){var dn=me==="fox"?G.sl.r[c.round].done:G.sl.r[c.round].masts,open=spotsOf(me==="fox"?"c":"m").filter(function(s){return dn.indexOf(s.id)<0}).sort(function(a,b){return dist(a,P)-dist(b,P)});if(!open.length){Wk.toast("Alles is al gekraakt.");return}jump(open[0],6)}
    else if(k==="team"){if(!o||!o.pt){Wk.toast("Het andere team is nog niet te zien.");return}jump(o,35)}
    else if(k==="start")jump({x:0,y:0},10);
    else if(k==="head"){var hl=headLeft();if(hl>0){c.t0-=hl;bump()}}
    else if(k==="min"){c.t0-=300000;bump()}
    else if(k==="end"){Wk.closeSheet();endRound("host");return}
    Wk.closeSheet();paint()}}
function unlockAudio(){if(audioOk)return;audioOk=true;try{MMVoice.init("gezocht","nl")}catch(e){}beep(1,.01);try{navigator.wakeLock&&navigator.wakeLock.request("screen").catch(function(){})}catch(e){}}
function home(){var d=settings(),nm=(G&&G.cfg&&G.cfg.name)||d.name||"Floor",cd=alias(nm);$("#hCode").textContent=cd;$("#hSub").textContent=(cd!==nm?"alias "+nm+" · ":"")+"vandaag jarig";
  $("#hLead").textContent=fill(TXT.lead,{code:cd,aka:cd!==nm?" Zo heet "+nm+" vandaag.":""});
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
    else if(b.dataset.a==="gend"){if(confirm("De ronde nu stoppen?"))gmSend({k:"end"})}else if(b.dataset.a==="gaward"){if(confirm("Een vangst toekennen aan de Agenten?"))gmSend({k:"award"})}};
  document.addEventListener("pointerdown",unlockAudio,{once:true,capture:true});
  document.addEventListener("visibilitychange",function(){if(!document.hidden&&G){try{navigator.wakeLock&&navigator.wakeLock.request("screen").catch(function(){})}catch(e){}pushSlice(true)}});
  setInterval(tick,1000);
  var viaLink=function(){if(/[#&]c=/.test(location.hash)&&!G&&$("#sheet").hidden)joinSheet(false)};viaLink();addEventListener("hashchange",viaLink);
  if(/[?&]debug\b/.test(location.search))window.GZ_DBG={G:function(){return G},P:P,pz:function(){return pz},solve:function(){pz&&pz.run.solve()},tp:function(x,y){P.x=x;P.y=y;tgt=null;pushSlice(true);paint()},role:role,scores:scores,net:function(){return net},tick:tick,T:T,other:other,kindOf:kindOf,warp:function(ms){C().t0-=ms;bump()}}}
function onFirstWait(){Wk.loading("Zoeken naar het spel…");var n=0,iv=setInterval(function(){if(!G||G.cfg||++n>30){clearInterval(iv);if(G&&!G.cfg){Wk.loading("");status("Het spel is niet gevonden. Staat de andere telefoon aan?")}return}net.send({k:"hi"})},1500)}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",boot);else boot();
})();

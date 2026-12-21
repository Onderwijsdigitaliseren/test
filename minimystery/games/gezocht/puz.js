/* MiniMystery – Gezocht: de acht kraak-opdrachten. Allemaal groepsopdrachten: één telefoon, het hele team is nodig.
   De teamleden tellen af (speler 1, 2, 3…); het spel weet met hoeveel ze zijn (opt.n, 2 tot en met 6).
   GZPuz.run(soort, seed, element, klaar, {n}) → {stop(), solve()}   GZPuz.kinds, GZPuz.name(soort)
   Geluid en trillen lopen via GZPuz.fx (zet het spel). Teksten staan hier bij de opdracht zelf. */
(function(){
"use strict";
var FX={beep:function(){},buzz:function(){}};
function rngOf(seed){var a=seed>>>0;return function(){a=(a+0x6D2B79F5)>>>0;var t=a;t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return((t^(t>>>14))>>>0)/4294967296}}
function shuf(a,r){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(r()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a}
function bad(el){if(!el)return;el.classList.remove("pzBad");void el.offsetWidth;el.classList.add("pzBad");FX.beep(140,.25);FX.buzz([60,40,60])}
function good(){FX.beep(660,.12);setTimeout(function(){FX.beep(880,.18)},120);FX.buzz(80)}
function clamp(v,a,b){return Math.max(a,Math.min(b,v))}
var TOUCH=("ontouchstart" in window)||navigator.maxTouchPoints>0;
var COL=["#ff8a3c","#4fd1e8","#c6f432","#ef4b5a","#b78cff","#ffd23f"];
var NAMES={vingers:"De vingerscanner",sync:"De kluis met sleutels",reeks:"Het toetsenpaneel",deel:"De code in stukken",rij:"De stille rij",draad:"De blinde knipper",laser:"Samen door het laserveld",stem:"Het stemslot"};
var P={};

/* de telefoon gaat rond: elke speler ziet alleen zijn eigen geheim */
function passRound(el,n,intro,secret,then){var i=0;
  function ask(){el.innerHTML='<p class="pzI">'+intro+'</p><div class="pzPass"><span>Geef de telefoon aan</span><b>Speler '+(i+1)+'</b><span>Alleen speler '+(i+1)+' kijkt. De rest draait zich om.</span></div><button type="button" class="btn" id="pzShow">Ik ben speler '+(i+1)+': laat zien</button>';
    el.querySelector("#pzShow").onclick=function(){FX.beep(520,.05);el.innerHTML='<div class="pzPass sec"><span>Alleen voor speler '+(i+1)+'</span>'+secret(i)+'</div><button type="button" class="btn" id="pzHide">Onthouden. Verberg het</button>';
      el.querySelector("#pzHide").onclick=function(){i++;if(i<n)ask();else then()}}}
  ask()}

/* 1. vingers: iedereen tegelijk een vinger op een scanner, twee rondes */
P.vingers=function(r,el,done,o){var np=clamp(o.n,3,6),stage=0,act={},raf=0,on=true,held=0,last=0;
  function build(){act={};held=0;var pos=shuf([[10,6],[62,4],[36,34],[6,60],[64,58],[36,78]],r).slice(0,np);
    el.innerHTML='<p class="pzI"><b>Iedereen doet mee.</b> Leg op elke scanner tegelijk een vinger en houd vast tot de balk vol is. Laat er één los, dan loopt de balk leeg. Ronde '+(stage+1)+' van 2.</p>'+
      '<div class="pzPads">'+pos.map(function(p,i){return'<button type="button" data-i="'+i+'" style="left:'+p[0]+'%;top:'+p[1]+'%" aria-label="Scanner '+(i+1)+'"></button>'}).join("")+'</div><div class="pzBar"><i id="pzP"></i></div>'+
      (TOUCH?"":'<p class="note">Zonder aanraakscherm: klik de scanners één voor één aan.</p>');
    var pads=el.querySelector(".pzPads");
    function upd(){[].forEach.call(pads.children,function(b){b.classList.toggle("on",!!act[b.dataset.i])})}
    pads.addEventListener("pointerdown",function(e){var b=e.target.closest("button");if(!b)return;e.preventDefault();
      if(e.pointerType==="mouse"||!TOUCH){act[b.dataset.i]=act[b.dataset.i]?0:1}else{act[b.dataset.i]=e.pointerId+1;try{b.setPointerCapture(e.pointerId)}catch(x){}}FX.beep(380+60*b.dataset.i,.05);upd()});
    var rel=function(e){if(e.pointerType==="mouse"||!TOUCH)return;for(var k in act)if(act[k]===e.pointerId+1)act[k]=0;upd()};
    pads.addEventListener("pointerup",rel);pads.addEventListener("pointercancel",rel);pads.addEventListener("contextmenu",function(e){e.preventDefault()})}
  function loop(now){if(!on)return;var dt=Math.min(100,now-(last||now));last=now;var c=0;for(var k in act)if(act[k])c++;
    if(c>=np)held+=dt;else held=Math.max(0,held-dt*2);var p=el.querySelector("#pzP");if(p)p.style.width=Math.min(100,held/30)+"%";
    if(held>=3000){good();stage++;if(stage>=2){on=false;done(true);return}build()}
    raf=requestAnimationFrame(loop)}
  build();raf=requestAnimationFrame(loop);
  return function(){on=false;cancelAnimationFrame(raf)}};

/* 2. sync: ieder een sleutel, allemaal precies tegelijk omdraaien, drie keer en steeds strakker */
P.sync=function(r,el,done,o){var n=clamp(o.n,2,6),round=0,WIN=[450,350,260],t={},to=null;
  function build(){t={};el.innerHTML='<p class="pzI"><b>Ieder teamlid heeft een eigen sleutel.</b> De kluis gaat alleen open als jullie alle sleutels precies tegelijk omdraaien. Tel hardop af: drie, twee, één, nu! Slot '+(round+1)+' van 3.</p>'+
      '<div class="pzGrid g'+n+'">'+Array.apply(null,Array(n)).map(function(_,i){return'<button type="button" class="pzKey" data-i="'+i+'" style="--c:'+COL[i]+'"><span>🔑</span><b>'+(i+1)+'</b></button>'}).join("")+'</div><p class="pzSt" id="pzSt">Vinger klaar boven je eigen sleutel…</p>';
    el.querySelector(".pzGrid").addEventListener("pointerdown",function(e){var b=e.target.closest("button");if(!b)return;e.preventDefault();t[b.dataset.i]=performance.now();b.classList.add("on");FX.beep(300+50*b.dataset.i,.05);check()})}
  function reset(msg){t={};[].forEach.call(el.querySelectorAll(".pzKey"),function(b){b.classList.remove("on")});var s=el.querySelector("#pzSt");if(s&&msg)s.textContent=msg}
  function check(){clearTimeout(to);var ks=Object.keys(t);if(ks.length<n){to=setTimeout(function(){reset("Te langzaam: niet iedereen draaide. Opnieuw aftellen!")},1500);return}
    var mn=Infinity,mx=0;ks.forEach(function(k){mn=Math.min(mn,t[k]);mx=Math.max(mx,t[k])});var d=mx-mn;
    if(d<=WIN[round]){good();round++;if(round>=3){done(true);return}setTimeout(build,600)}
    else{bad(el.querySelector(".pzGrid"));setTimeout(function(){reset("Niet tegelijk: "+(d/1000).toFixed(1).replace(".",",")+" seconde verschil. Opnieuw!")},500)}}
  build();return function(){clearTimeout(to)}};

/* 3. reeks: ieder zijn eigen kleur, samen de reeks natikken */
P.reeks=function(r,el,done,o){var n=clamp(o.n,3,6),F=[330,392,494,587,659,784],len=4,seq=[],inp=0,busy=true,ts=[];
  el.innerHTML='<p class="pzI"><b>Ieder teamlid krijgt een eigen kleur</b> en tikt alleen die. Het paneel laat een reeks zien. Tik hem samen precies na: wie aan de beurt is, tikt. Drie reeksen, steeds eentje langer.</p>'+
    '<div class="pzGrid g'+n+' simon">'+Array.apply(null,Array(n)).map(function(_,i){return'<button type="button" data-i="'+i+'" style="--c:'+COL[i]+'" aria-label="Kleur '+(i+1)+'"><b>'+(o.n>=n?i+1:(i%o.n)+1)+'</b></button>'}).join("")+'</div><p class="pzSt" id="pzSt"></p>';
  var pads=el.querySelectorAll(".simon button"),ST=el.querySelector("#pzSt");
  function lit(i,d){pads[i].classList.add("on");FX.beep(F[i],d/1000);ts.push(setTimeout(function(){pads[i].classList.remove("on")},d))}
  function show(){busy=true;inp=0;ST.textContent="Kijk…";seq.forEach(function(i,k){ts.push(setTimeout(function(){lit(i,400)},700+k*620))});ts.push(setTimeout(function(){busy=false;ST.textContent="Nu jullie! ("+seq.length+" tikken)"},700+seq.length*620))}
  function next(){seq=[];for(var i=0;i<len;i++)seq.push(Math.floor(r()*n));show()}
  el.querySelector(".simon").onclick=function(e){var b=e.target.closest("button");if(!b||busy)return;var i=+b.dataset.i;lit(i,200);
    if(i!==seq[inp]){busy=true;bad(el.querySelector(".simon"));ST.textContent="Fout. Nog een keer kijken.";ts.push(setTimeout(show,900));return}
    inp++;if(inp>=seq.length){busy=true;if(len>=6){good();done(true)}else{len++;good();ST.textContent="Goed!";ts.push(setTimeout(next,700))}}};
  next();return function(){ts.forEach(clearTimeout)}};

/* 4. deel: de kluiscode is verdeeld; ieder ziet alleen zijn eigen stukje */
P.deel=function(r,el,done,o){var n=clamp(o.n,2,6),L=Math.max(4,n),code=[],g=[];for(var i=0;i<L;i++)code.push(Math.floor(r()*10));
  function mine(p){var h="";for(var k=0;k<L;k++)if(k%n===p)h+='<div class="pzPiece"><span>Plek '+(k+1)+'</span><b>'+code[k]+'</b></div>';return h}
  function entry(){g=[];el.innerHTML='<p class="pzI">Nu samen. Zet de code van '+L+' cijfers in elkaar: ieder zegt zijn eigen cijfer en de plek. Niemand kent de hele code.</p><div class="pzSlots" id="pzS"></div>'+
      '<div class="pzKeys ten">'+[1,2,3,4,5,6,7,8,9,0].map(function(k){return'<button type="button" data-k="'+k+'">'+k+'</button>'}).join("")+'<button type="button" data-k="x" aria-label="Wis">⌫</button></div><button type="button" class="btn ghost" id="pzAgain">Vergeten? Laat ieder zijn stukje nog eens zien</button>';
    var S=el.querySelector("#pzS");function slots(){var h="";for(var k=0;k<L;k++)h+="<span>"+(g[k]!=null?g[k]:"")+"</span>";S.innerHTML=h}slots();
    el.querySelector("#pzAgain").onclick=start;
    el.querySelector(".pzKeys").onclick=function(e){var b=e.target.closest("button");if(!b)return;if(b.dataset.k==="x")g.pop();else if(g.length<L)g.push(+b.dataset.k);FX.beep(440,.03);slots();
      if(g.length===L){if(g.join("")===code.join("")){good();done(true)}else{bad(S);setTimeout(function(){g=[];slots()},700)}}}}
  function start(){passRound(el,n,"<b>De code is in stukken geknipt.</b> Ieder teamlid krijgt een eigen stukje te zien. Onthoud je cijfer en op welke plek het hoort.",mine,entry)}
  start();return function(){}};

/* 5. rij: ieder een geheim getal, zonder praten op volgorde gaan staan en zo tikken */
P.rij=function(r,el,done,o){var n=clamp(o.n,2,6),nums=shuf(Array.apply(null,Array(40)).map(function(_,i){return i+3}),r).slice(0,n),step=0;
  var order=nums.map(function(v,i){return i}).sort(function(a,b){return nums[a]-nums[b]});
  function line(){step=0;var lay=shuf(order,r);
    el.innerHTML='<p class="pzI"><b>Vanaf nu mag niemand praten.</b> Ga in een rij staan, van het laagste getal naar het hoogste. Gebaren mag, je getal laten zien met je vingers ook. Staat de rij? Tik dan om de beurt je eigen knop: de laagste eerst.</p>'+
      '<div class="pzGrid g'+n+'">'+lay.map(function(i){return'<button type="button" class="pzKey" data-i="'+i+'" style="--c:'+COL[i]+'"><span>Speler</span><b>'+(i+1)+'</b></button>'}).join("")+'</div><p class="pzSt" id="pzSt">🤫</p><button type="button" class="btn ghost" id="pzAgain">Getal vergeten? Telefoon nog eens rond</button>';
    el.querySelector("#pzAgain").onclick=start;
    el.querySelector(".pzGrid").onclick=function(e){var b=e.target.closest("button");if(!b||b.classList.contains("on"))return;
      if(+b.dataset.i===order[step]){b.classList.add("on");FX.beep(400+70*step,.08);step++;if(step>=n){good();done(true)}}
      else{bad(el.querySelector(".pzGrid"));el.querySelector("#pzSt").textContent="Fout! De rij klopt niet. Opnieuw, en nog steeds niet praten.";step=0;[].forEach.call(el.querySelectorAll(".pzKey"),function(x){x.classList.remove("on")})}}}
  function start(){passRound(el,n,"<b>Ieder teamlid krijgt een geheim getal.</b> Onthoud het en zeg het tegen niemand.",function(p){return'<div class="pzPiece big"><span>Jouw geheime getal</span><b>'+nums[p]+'</b></div>'},line)}
  start();return function(){}};

/* 6. draad: de knipper ziet de regels niet, de rest ziet de draden niet meer */
P.draad=function(r,el,done,o){var n=clamp(o.n,2,6),C=[["rood","#e5484d","de kleur van een brandweerauto"],["blauw","#3b82f6","de kleur van de lucht op een zonnige dag"],["geel","#facc15","de kleur van een banaan"],["groen","#22c55e","de kleur van gras"],["wit","#f8fafc","de kleur van sneeuw"]],ORD=["bovenste","tweede","middelste","vierde","onderste"],iv=null,left=60,order,step,wires,txt,cutter;
  function make(){wires=shuf(C,r);order=shuf([0,1,2,3,4],r).slice(0,3);step=0;left=60;cutter=1+Math.floor(r()*n);
    var kinds=shuf(["pos","rid","mid"],r);txt=order.map(function(ix,k){var kd=kinds[k];if(kd==="mid"&&(ix===0||ix===4))kd="pos";
      return kd==="pos"?"de <b>"+ORD[ix]+"</b> draad"+(ix===1||ix===3?" van boven":""):kd==="rid"?"de draad met <b>"+wires[ix][2]+"</b>":"de draad <b>tussen "+wires[ix-1][0]+" en "+wires[ix+1][0]+"</b>"})}
  function rules(){clearInterval(iv);el.innerHTML='<p class="pzI"><b>Speler '+cutter+' is de knipper</b> en draait zich nu om. De rest leest de regels en onthoudt ze. Straks ziet alleen de knipper de draden, en hij kent de regels niet.</p>'+
      '<ol class="pzSteps">'+txt.map(function(t){return"<li>Knip "+t+".</li>"}).join("")+'</ol><p class="note">Let op: de knipper ziet straks kleuren en plekken. Spreek af wie welke regel onthoudt.</p><button type="button" class="btn" id="pzGo">Geef de telefoon aan speler '+cutter+'</button>';
    el.querySelector("#pzGo").onclick=cut}
  function cut(){el.innerHTML='<p class="pzI"><b>Alleen speler '+cutter+' raakt de telefoon aan.</b> De rest roept wat er geknipt moet worden, in de goede volgorde. Fout kost 10 seconden.</p><div class="pzClock" id="pzT">'+left+'</div>'+
      '<div class="pzWires">'+wires.map(function(w,ix){return'<button type="button" data-i="'+ix+'" aria-label="'+w[0]+'e draad" style="--c:'+w[1]+'"><i></i><i></i></button>'}).join("")+'</div><button type="button" class="btn ghost" id="pzAgain">Regels kwijt? Knipper omdraaien en opnieuw lezen</button>';
    order.slice(0,step).forEach(function(ix){el.querySelector('.pzWires [data-i="'+ix+'"]').classList.add("cut")});
    el.querySelector("#pzAgain").onclick=rules;
    el.querySelector(".pzWires").onclick=function(e){var b=e.target.closest("button");if(!b||b.classList.contains("cut"))return;var ix=+b.dataset.i;
      if(ix===order[step]){b.classList.add("cut");FX.beep(520,.08);FX.buzz(40);step++;if(step>=3){clearInterval(iv);good();done(true)}}else{left-=10;bad(el.querySelector("#pzT"));tick()}};
    clearInterval(iv);iv=setInterval(function(){left--;tick();if(left>0&&left<=10)FX.beep(800,.04)},1000)}
  function tick(){var T=el.querySelector("#pzT");if(!T)return;T.textContent=Math.max(0,left);if(left<=10)T.classList.add("low");if(left<=0){FX.beep(110,.5);FX.buzz(300);make();rules()}}
  make();rules();return function(){clearInterval(iv)}};

/* 7. laser: de een stuurt links-rechts, de ander omhoog-omlaag */
P.laser=function(r,el,done,o){el.innerHTML='<p class="pzI"><b>Twee stuurlui.</b> De een stuurt met de balk onderaan naar links en rechts, de ander met de balk opzij omhoog en omlaag. De rest kijkt en roept. Raak je een laserstraal, dan begin je opnieuw.</p>'+
    '<div class="pzSteer"><canvas class="pzCv" id="pzC" width="600" height="720"></canvas><div class="pzSy" id="pzSy"><i></i><span>↕</span></div><div class="pzSx" id="pzSx"><i></i><span>↔</span></div></div>';
  var cv=el.querySelector("#pzC"),c=cv.getContext("2d"),W=300,H=360,raf=0,on=true,D={x:W/2,y:H-28,tx:W/2,ty:H-28},flash=0,t0=performance.now(),last=0,SX=el.querySelector("#pzSx"),SY=el.querySelector("#pzSy");
  var B=[0,1,2,3].map(function(i){return{y:70+i*68,a:55+r()*40,sp:(.45+r()*.4)*(i%2?1:-1),ph:r()*6.28,g:84-i*4}});
  function gx(b,t){return W/2+b.a*Math.sin(t*b.sp+b.ph)}
  function knobs(){SX.firstChild.style.left=(D.tx/W*100)+"%";SY.firstChild.style.top=(D.ty/H*100)+"%"}
  function bind(s,f){var mv=function(e){e.preventDefault();var q=s.getBoundingClientRect();f(q,e);knobs()};s.addEventListener("pointerdown",function(e){try{s.setPointerCapture(e.pointerId)}catch(x){}mv(e)});s.addEventListener("pointermove",function(e){if(e.buttons||e.pointerType!=="mouse")mv(e)})}
  bind(SX,function(q,e){D.tx=clamp((e.clientX-q.left)/q.width*W,12,W-12)});bind(SY,function(q,e){D.ty=clamp((e.clientY-q.top)/q.height*H,12,H-12)});knobs();
  function loop(now){if(!on)return;var t=(now-t0)/1000,dt=Math.min(.05,(now-(last||now))/1000),i,b;last=now;
    var v=150*dt;D.x+=clamp(D.tx-D.x,-v,v);D.y+=clamp(D.ty-D.y,-v,v);
    c.setTransform(2,0,0,2,0,0);c.fillStyle="#0c2233";c.fillRect(0,0,W,H);c.fillStyle="rgba(198,244,50,.18)";c.fillRect(0,0,W,40);c.fillStyle="#c6f432";c.font="700 15px sans-serif";c.textAlign="center";c.fillText("OVERKANT",W/2,26);
    for(i=0;i<B.length;i++){b=B[i];var g=gx(b,t),l=g-b.g/2,rr=g+b.g/2;c.strokeStyle="#ff4d5e";c.lineWidth=4;c.shadowColor="#ff4d5e";c.shadowBlur=12;c.beginPath();c.moveTo(0,b.y);c.lineTo(l,b.y);c.moveTo(rr,b.y);c.lineTo(W,b.y);c.stroke();c.shadowBlur=0;
      if(Math.abs(D.y-b.y)<13&&(D.x-11<l||D.x+11>rr)){D.x=D.tx=W/2;D.y=D.ty=H-28;knobs();flash=1;FX.beep(140,.25);FX.buzz([80,40,80])}}
    c.fillStyle="#ff8a3c";c.beginPath();c.arc(D.x,D.y,12,0,7);c.fill();c.strokeStyle="#fff";c.lineWidth=2;c.stroke();
    if(flash>0){c.fillStyle="rgba(255,77,94,"+flash*.5+")";c.fillRect(0,0,W,H);flash-=.05}
    if(window.GZ_TEST)cv.dataset.g=JSON.stringify(B.map(function(b){return[Math.round(gx(b,t)),b.y,b.g]}).concat([[Math.round(D.x),Math.round(D.y)]]));
    if(D.y<40){on=false;good();done(true);return}raf=requestAnimationFrame(loop)}
  raf=requestAnimationFrame(loop);
  return function(){on=false;cancelAnimationFrame(raf)}};

/* 8. stem: samen brullen, samen muisstil, samen brullen. Zonder microfoon: samen trommelen op het scherm */
P.stem=function(r,el,done,o){var stream=null,ac=null,an=null,buf=null,raf=0,on=false,lvl=0,taps=[],mode="",stage=0,acc=0,last=0,ST=[["BRUL!","Roep met z'n allen zo hard als je kunt: OPEN!",1,2000],["MUISSTIL","Nu helemaal stil. Niemand beweegt.",0,3000],["BRUL!","En nog één keer, alles wat je hebt!",1,2000]];
  el.innerHTML='<p class="pzI"><b>Het stemslot luistert naar het hele team.</b> Eerst samen brullen, dan samen muisstil, dan nog een keer brullen. Eén stem is niet genoeg. De microfoon meet alleen hoe hard het is; er wordt niets opgenomen.</p>'+
    '<button type="button" class="btn" id="pzMic">Start het stemslot</button><button type="button" class="btn ghost" id="pzTap">Liever zonder geluid: samen trommelen</button>';
  function ui(){el.innerHTML='<div class="pzStem"><span class="eyebrow">Stap '+(stage+1)+' van 3</span><b id="pzW">'+ST[stage][0]+'</b><p id="pzD">'+(mode==="tap"&&ST[stage][2]?"Trommel met z'n allen zo snel je kunt op het scherm!":mode==="tap"?"Handen los. Niemand raakt het scherm aan.":ST[stage][1])+'</p><div class="pzVu"><i id="pzL"></i></div><div class="pzBar"><i id="pzP"></i></div></div>'+(mode==="tap"?'<div class="pzDrum" id="pzDr">TROMMEL HIER</div>':"");
    var d=el.querySelector("#pzDr");if(d)d.addEventListener("pointerdown",function(e){e.preventDefault();taps.push(performance.now());FX.beep(200+Math.random()*200,.03)})}
  function level(){if(mode==="mic"&&an){an.getByteTimeDomainData(buf);var s=0;for(var i=0;i<buf.length;i++){var v=(buf[i]-128)/128;s+=v*v}return clamp(Math.sqrt(s/buf.length)*3.2,0,1)}
    var now=performance.now();taps=taps.filter(function(t){return now-t<1000});return clamp(taps.length/(3+clamp(o.n,2,6)*1.5),0,1)}
  function loop(now){if(!on)return;var dt=Math.min(100,now-(last||now));last=now;lvl+=(level()-lvl)*.35;var s=ST[stage],ok=s[2]?lvl>.55:lvl<.12;
    if(ok)acc+=dt;else acc=s[2]?Math.max(0,acc-dt*.5):0;
    var L=el.querySelector("#pzL"),Pb=el.querySelector("#pzP");if(L){L.style.width=(lvl*100)+"%";L.className=ok?"ok":""}if(Pb)Pb.style.width=Math.min(100,acc/s[3]*100)+"%";
    if(acc>=s[3]){good();stage++;acc=0;if(stage>=3){stop();done(true);return}ui()}
    raf=requestAnimationFrame(loop)}
  function go(m){mode=m;on=true;stage=0;acc=0;ui();raf=requestAnimationFrame(loop)}
  function stop(){on=false;cancelAnimationFrame(raf);try{stream&&stream.getTracks().forEach(function(t){t.stop()})}catch(e){}try{ac&&ac.close()}catch(e){}}
  el.querySelector("#pzTap").onclick=function(){go("tap")};
  el.querySelector("#pzMic").onclick=function(){var md=navigator.mediaDevices;if(!md||!md.getUserMedia){go("tap");return}
    md.getUserMedia({audio:true}).then(function(s){stream=s;ac=new (window.AudioContext||window.webkitAudioContext)();an=ac.createAnalyser();an.fftSize=1024;buf=new Uint8Array(an.fftSize);ac.createMediaStreamSource(s).connect(an);go("mic")},function(){go("tap")})};
  return stop};

function run(kind,seed,el,done,opt){var fin=false,o={n:clamp((opt&&opt.n)||4,2,6)},stop=(P[kind]||P.sync)(rngOf(seed),el,function(ok){if(fin)return;fin=true;done(ok)},o);
  return{stop:function(){fin=true;try{stop&&stop()}catch(e){}},solve:function(){if(fin)return;fin=true;try{stop&&stop()}catch(e){}done(true)}}}
window.GZPuz={run:run,kinds:Object.keys(P),name:function(k){return NAMES[k]||k},fx:FX,rngOf:rngOf,shuf:shuf};
})();

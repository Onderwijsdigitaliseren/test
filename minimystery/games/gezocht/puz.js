/* MiniMystery – Gezocht: de acht kraak-opdrachten (escape-puzzels).
   GZPuz.run(soort, seed, element, klaar) → {stop(), solve()}   GZPuz.kinds, GZPuz.name(soort)
   Geluid en trillen lopen via GZPuz.fx (zet het spel). Teksten staan hier bij de puzzel zelf. */
(function(){
"use strict";
var FX={beep:function(){},buzz:function(){}};
function rngOf(seed){var a=seed>>>0;return function(){a=(a+0x6D2B79F5)>>>0;var t=a;t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return((t^(t>>>14))>>>0)/4294967296}}
function shuf(a,r){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(r()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a}
function pick(a,r){return a[Math.floor(r()*a.length)]}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function bad(el){el.classList.remove("pzBad");void el.offsetWidth;el.classList.add("pzBad");FX.beep(140,.25);FX.buzz([60,40,60])}
function good(){FX.beep(660,.12);setTimeout(function(){FX.beep(880,.18)},120);FX.buzz(80)}
var NAMES={morse:"Het seinlicht",kluis:"Het kluisslot",draad:"De draden",laser:"Het laserveld",geheim:"De codeschijf",vingers:"De vingerscanner",reeks:"Het toetsenpaneel",hack:"Kraak de code"};

var P={};

/* 1. morse: het lampje seint een woord van drie letters */
var MORSE={A:".-",B:"-...",D:"-..",E:".",G:"--.",K:"-.-",M:"--",N:"-.",O:"---",R:".-.",S:"...",T:"-",U:"..-",V:"...-"};
P.morse=function(r,el,done){var words=shuf(["VOS","BUS","DAK","GAT","MOS","NET","TOR","RAT","BOM","MUG","KAR","DOM","BAK","ROK","DAG","BES"],r).slice(0,4),w=words[0],opts=shuf(words,r),ts=[],lock=false;
  el.innerHTML='<p class="pzI">Het lampje seint een woord in morse. Kort is een punt, lang is een streep. Welk woord is het?</p>'+
    '<div class="pzLamp" id="pzL"></div><button type="button" class="btn ghost" id="pzPlay">▶ Sein opnieuw</button>'+
    '<div class="pzMorse">'+Object.keys(MORSE).map(function(k){return'<span><b>'+k+'</b>'+MORSE[k].replace(/\./g,"●").replace(/-/g,"▬")+'</span>'}).join("")+'</div>'+
    '<div class="pzOpts">'+opts.map(function(o){return'<button type="button" class="btn" data-w="'+o+'">'+o+'</button>'}).join("")+'</div>';
  var L=el.querySelector("#pzL");
  function play(){ts.forEach(clearTimeout);ts=[];L.classList.remove("on");var t=400;
    w.split("").forEach(function(ch){MORSE[ch].split("").forEach(function(s){var d=s==="."?220:660;
        ts.push(setTimeout(function(){L.classList.add("on");FX.beep(620,d/1000)},t));ts.push(setTimeout(function(){L.classList.remove("on")},t+d));t+=d+240});t+=700})}
  el.querySelector("#pzPlay").onclick=play;
  el.querySelector(".pzOpts").onclick=function(e){var b=e.target.closest("button");if(!b||lock)return;
    if(b.dataset.w===w){good();done(true)}else{bad(b);b.disabled=true;lock=true;setTimeout(function(){lock=false},1500)}};
  ts.push(setTimeout(play,500));
  return function(){ts.forEach(clearTimeout)}};

/* 2. kluis: draai tot de meter uitslaat, drie getallen */
P.kluis=function(r,el,done){var N=20,tg=[],i,st=0,v=0;while(tg.length<3){i=Math.floor(r()*N);if(tg.indexOf(i)<0&&i!==0)tg.push(i)}
  el.innerHTML='<p class="pzI">Draai aan het slot en let op de meter. Slaat hij uit? Dan zit je goed: zet het getal vast. Drie getallen.</p>'+
    '<div class="pzDial"><div class="pzKnob" id="pzK"><b id="pzV">0</b></div><div class="pzMeter"><i id="pzM"></i></div></div>'+
    '<div class="pzRow"><button type="button" class="btn ghost" id="pzDn">◀</button><input type="range" id="pzR" min="0" max="'+(N-1)+'" value="0" aria-label="Slot"><button type="button" class="btn ghost" id="pzUp">▶</button></div>'+
    '<div class="pzSlots" id="pzS"><span>?</span><span>?</span><span>?</span></div><button type="button" class="btn" id="pzOk">Zet vast</button>';
  var K=el.querySelector("#pzK"),V=el.querySelector("#pzV"),M=el.querySelector("#pzM"),R=el.querySelector("#pzR"),S=el.querySelector("#pzS");
  function set(n){v=(n+N)%N;R.value=v;V.textContent=v;K.style.transform="rotate("+(v*18)+"deg)";V.style.transform="rotate("+(-v*18)+"deg)";
    var hit=v===tg[st];M.style.height=(hit?96:8+Math.floor(Math.random()*16))+"%";M.className=hit?"hit":"";FX.beep(hit?940:300,hit?.16:.04);if(hit)FX.buzz(90)}
  R.oninput=function(){set(+R.value)};el.querySelector("#pzDn").onclick=function(){set(v-1)};el.querySelector("#pzUp").onclick=function(){set(v+1)};
  el.querySelector("#pzOk").onclick=function(){if(v===tg[st]){S.children[st].textContent=v;S.children[st].className="ok";st++;good();if(st>=3)done(true);else M.style.height="8%"}else bad(S)};
  set(0);return function(){}};

/* 3. draad: knip drie draden in de goede volgorde, de klok loopt */
P.draad=function(r,el,done){var C=[["rood","#e5484d","de kleur van een brandweerauto"],["blauw","#3b82f6","de kleur van de lucht op een zonnige dag"],["geel","#facc15","de kleur van een banaan"],["groen","#22c55e","de kleur van gras"],["wit","#f8fafc","de kleur van sneeuw"]],ORD=["bovenste","tweede","middelste","vierde","onderste"],iv=null,left,order,step,wires;
  function build(){wires=shuf(C,r);order=shuf([0,1,2,3,4],r).slice(0,3);step=0;left=50;
    var kinds=shuf(["pos","rid","mid"],r),txt=order.map(function(ix,n){var k=kinds[n];if(k==="mid"&&(ix===0||ix===4))k="pos";
      return k==="pos"?"de <b>"+ORD[ix]+"</b> draad"+(ix===1||ix===3?" van boven":""):k==="rid"?"de draad met <b>"+wires[ix][2]+"</b>":"de draad <b>tussen "+wires[ix-1][0]+" en "+wires[ix+1][0]+"</b>"});
    el.innerHTML='<p class="pzI">Knip drie draden door, precies in deze volgorde. Een verkeerde draad kost 10 seconden.</p>'+
      '<div class="pzClock" id="pzT">50</div><ol class="pzSteps">'+txt.map(function(t){return"<li>Knip "+t+".</li>"}).join("")+'</ol>'+
      '<div class="pzWires">'+wires.map(function(w,ix){return'<button type="button" data-i="'+ix+'" aria-label="'+w[0]+'e draad" style="--c:'+w[1]+'"><i></i><i></i></button>'}).join("")+'</div>';
    el.querySelector(".pzWires").onclick=function(e){var b=e.target.closest("button");if(!b||b.classList.contains("cut"))return;var ix=+b.dataset.i;
      if(ix===order[step]){b.classList.add("cut");FX.beep(520,.08);FX.buzz(40);el.querySelectorAll(".pzSteps li")[step].className="ok";step++;if(step>=3){clearInterval(iv);good();done(true)}}
      else{left-=10;bad(el.querySelector("#pzT"));tick()}}}
  function tick(){var T=el.querySelector("#pzT");if(!T)return;T.textContent=Math.max(0,left);if(left<=10)T.classList.add("low");if(left<=0){FX.beep(110,.5);FX.buzz(300);build()}}
  build();iv=setInterval(function(){left--;tick();if(left>0&&left<=10)FX.beep(800,.04)},1000);
  return function(){clearInterval(iv)}};

/* 4. laser: sleep de stip door de gaten in de laserstralen */
P.laser=function(r,el,done){el.innerHTML='<p class="pzI">Sleep de stip naar de overkant. Raak geen laserstraal: dan begin je opnieuw.</p><canvas class="pzCv" id="pzC" width="600" height="720"></canvas>';
  var cv=el.querySelector("#pzC"),c=cv.getContext("2d"),W=300,H=360,raf=0,on=true,D={x:W/2,y:H-28},drag=null,flash=0,t0=performance.now();
  var B=[0,1,2,3].map(function(i){return{y:70+i*68,a:60+r()*45,sp:(.7+r()*.6)*(i%2?1:-1),ph:r()*6.28,g:78-i*5}});
  function gx(b,t){return W/2+b.a*Math.sin(t*b.sp+b.ph)}
  function pos(e){var q=cv.getBoundingClientRect();return{x:(e.clientX-q.left)/q.width*W,y:(e.clientY-q.top)/q.height*H}}
  cv.addEventListener("pointerdown",function(e){var p=pos(e);if(Math.hypot(p.x-D.x,p.y-D.y)<46){drag={dx:D.x-p.x,dy:D.y-p.y};try{cv.setPointerCapture(e.pointerId)}catch(x){}}});
  cv.addEventListener("pointermove",function(e){if(!drag)return;var p=pos(e);D.x=Math.max(12,Math.min(W-12,p.x+drag.dx));D.y=Math.max(12,Math.min(H-12,p.y+drag.dy))});
  cv.addEventListener("pointerup",function(){drag=null});cv.addEventListener("pointercancel",function(){drag=null});
  function loop(now){if(!on)return;var t=(now-t0)/1000,i,b;c.setTransform(2,0,0,2,0,0);c.fillStyle="#0c2233";c.fillRect(0,0,W,H);
    c.fillStyle="rgba(198,244,50,.18)";c.fillRect(0,0,W,40);c.fillStyle="#c6f432";c.font="700 15px sans-serif";c.textAlign="center";c.fillText("OVERKANT",W/2,26);
    for(i=0;i<B.length;i++){b=B[i];var g=gx(b,t),l=g-b.g/2,rr=g+b.g/2;c.strokeStyle="#ff4d5e";c.lineWidth=4;c.shadowColor="#ff4d5e";c.shadowBlur=12;
      c.beginPath();c.moveTo(0,b.y);c.lineTo(l,b.y);c.moveTo(rr,b.y);c.lineTo(W,b.y);c.stroke();c.shadowBlur=0;
      if(Math.abs(D.y-b.y)<14&&(D.x-11<l||D.x+11>rr)){D.x=W/2;D.y=H-28;drag=null;flash=1;FX.beep(140,.25);FX.buzz([80,40,80])}}
    c.fillStyle="#ff8a3c";c.beginPath();c.arc(D.x,D.y,12,0,7);c.fill();c.strokeStyle="#fff";c.lineWidth=2;c.stroke();
    if(flash>0){c.fillStyle="rgba(255,77,94,"+flash*.5+")";c.fillRect(0,0,W,H);flash-=.05}
    if(window.GZ_TEST)cv.dataset.g=JSON.stringify(B.map(function(b){return[Math.round(gx(b,t)),b.y]}).concat([[Math.round(D.x),Math.round(D.y)]]));
    if(D.y<40){on=false;good();done(true);return}raf=requestAnimationFrame(loop)}
  raf=requestAnimationFrame(loop);
  return function(){on=false;cancelAnimationFrame(raf)}};

/* 5. geheim: codeschijf (Caesar), woord terugvertalen */
P.geheim=function(r,el,done){var AB="ABCDEFGHIJKLMNOPQRSTUVWXYZ",w=pick(["KLUIS","SPOOR","RADAR","SCHAT","VLUCHT","TUNNEL","GEHEIM","ALARM","SLEUTEL","VOSSEN"],r),s=1+Math.floor(r()*5),off=0,ans="";
  var enc=w.split("").map(function(ch){return AB[(AB.indexOf(ch)+s)%26]}).join("");
  var extra=shuf(AB.split("").filter(function(ch){return w.indexOf(ch)<0}),r).slice(0,4),keys=shuf(w.split("").filter(function(ch,i,a){return a.indexOf(ch)===i}).concat(extra),r);
  el.innerHTML='<p class="pzI">Geheimschrift. De sleutel: <b>A wordt '+AB[s]+'</b>. Draai de onderste rij tot de '+AB[s]+' onder de A staat. Zoek daarna elke geheime letter in de onderste rij: de echte letter staat erboven.</p>'+
    '<div class="pzCode">'+esc(enc)+'</div><div class="pzStrip" id="pzStrip"></div>'+
    '<div class="pzRow"><button type="button" class="btn ghost" id="pzDn">◀ Draai</button><button type="button" class="btn ghost" id="pzUp">Draai ▶</button></div>'+
    '<div class="pzAns" id="pzAns"></div><div class="pzKeys">'+keys.map(function(k){return'<button type="button" data-k="'+k+'">'+k+'</button>'}).join("")+'<button type="button" data-k="⌫" aria-label="Wis">⌫</button></div>';
  var ST=el.querySelector("#pzStrip"),AN=el.querySelector("#pzAns");
  function strip(){var h="";for(var half=0;half<2;half++){var a="",b="";for(var i=half*13;i<half*13+13;i++){a+="<span>"+AB[i]+"</span>";b+='<span'+(off===s&&enc.indexOf(AB[(i+off)%26])>=0?' class="hl"':"")+'>'+AB[(i+off)%26]+"</span>"}h+='<div class="rowA">'+a+'</div><div class="rowB">'+b+"</div>"}ST.innerHTML=h}
  function show(){var h="";for(var i=0;i<w.length;i++)h+="<span>"+(ans[i]||"")+"</span>";AN.innerHTML=h}
  el.querySelector("#pzDn").onclick=function(){off=(off+25)%26;FX.beep(300,.03);strip()};el.querySelector("#pzUp").onclick=function(){off=(off+1)%26;FX.beep(300,.03);strip()};
  el.querySelector(".pzKeys").onclick=function(e){var b=e.target.closest("button");if(!b)return;var k=b.dataset.k;if(k==="⌫")ans=ans.slice(0,-1);else if(ans.length<w.length)ans+=k;FX.beep(440,.03);show();
    if(ans.length===w.length){if(ans===w){good();done(true)}else{bad(AN);setTimeout(function(){ans="";show()},600)}}};
  strip();show();return function(){}};

/* 6. vingers: samen tegelijk op alle scanners, twee rondes */
P.vingers=function(r,el,done){var stage=0,need=[3,4],act={},raf=0,on=true,held=0,last=0,touch=("ontouchstart" in window)||navigator.maxTouchPoints>0;
  function build(){act={};held=0;var n=need[stage],pos=shuf([[12,10],[62,8],[36,36],[8,62],[64,60],[38,80]],r).slice(0,n);
    el.innerHTML='<p class="pzI">De vingerscanner. Leg op <b>elke</b> scanner tegelijk een vinger en houd vast tot de balk vol is. Samenwerken dus. Ronde '+(stage+1)+' van 2.</p>'+
      '<div class="pzPads">'+pos.map(function(p,i){return'<button type="button" data-i="'+i+'" style="left:'+p[0]+'%;top:'+p[1]+'%" aria-label="Scanner '+(i+1)+'"></button>'}).join("")+'</div><div class="pzBar"><i id="pzP"></i></div>'+
      (touch?"":'<p class="note">Zonder aanraakscherm: klik de scanners één voor één aan.</p>');
    var pads=el.querySelector(".pzPads");
    function upd(){[].forEach.call(pads.children,function(b){b.classList.toggle("on",!!act[b.dataset.i])})}
    pads.addEventListener("pointerdown",function(e){var b=e.target.closest("button");if(!b)return;e.preventDefault();
      if(e.pointerType==="mouse"||!touch){act[b.dataset.i]=act[b.dataset.i]?0:1}else{act[b.dataset.i]=e.pointerId+1;try{b.setPointerCapture(e.pointerId)}catch(x){}}FX.beep(380+60*b.dataset.i,.05);upd()});
    var rel=function(e){if(e.pointerType==="mouse"||!touch)return;for(var k in act)if(act[k]===e.pointerId+1)act[k]=0;upd()};
    pads.addEventListener("pointerup",rel);pads.addEventListener("pointercancel",rel);
    pads.addEventListener("contextmenu",function(e){e.preventDefault()})}
  function loop(now){if(!on)return;var dt=Math.min(100,now-(last||now));last=now;var n=need[stage],c=0;for(var k in act)if(act[k])c++;
    if(c>=n)held+=dt;else held=Math.max(0,held-dt*2);var p=el.querySelector("#pzP");if(p)p.style.width=Math.min(100,held/25)+"%";
    if(held>=2500){good();stage++;if(stage>=2){on=false;done(true);return}build()}
    raf=requestAnimationFrame(loop)}
  build();raf=requestAnimationFrame(loop);
  return function(){on=false;cancelAnimationFrame(raf)}};

/* 7. reeks: onthoud en tik de reeks na (3, 4, 5) */
P.reeks=function(r,el,done){var F=[330,392,494,587],len=3,seq=[],inp=0,busy=true,ts=[];
  el.innerHTML='<p class="pzI">Het paneel laat een reeks zien. Kijk en luister goed, en tik hem daarna precies na. Drie reeksen, steeds eentje langer.</p>'+
    '<div class="pzSimon">'+[0,1,2,3].map(function(i){return'<button type="button" data-i="'+i+'" aria-label="Knop '+(i+1)+'"></button>'}).join("")+'</div><p class="pzSt" id="pzSt"></p>';
  var pads=el.querySelectorAll(".pzSimon button"),ST=el.querySelector("#pzSt");
  function lit(i,d){pads[i].classList.add("on");FX.beep(F[i],d/1000);ts.push(setTimeout(function(){pads[i].classList.remove("on")},d))}
  function show(){busy=true;inp=0;ST.textContent="Kijk…";seq.forEach(function(i,n){ts.push(setTimeout(function(){lit(i,380)},600+n*560))});ts.push(setTimeout(function(){busy=false;ST.textContent="Nu jullie! ("+seq.length+" tikken)"},600+seq.length*560))}
  function next(){seq=[];for(var i=0;i<len;i++)seq.push(Math.floor(r()*4));show()}
  el.querySelector(".pzSimon").onclick=function(e){var b=e.target.closest("button");if(!b||busy)return;var i=+b.dataset.i;lit(i,200);
    if(i!==seq[inp]){busy=true;bad(el.querySelector(".pzSimon"));ST.textContent="Fout. Nog een keer kijken.";ts.push(setTimeout(show,900));return}
    inp++;if(inp>=seq.length){busy=true;if(len>=5){good();done(true)}else{len++;good();ST.textContent="Goed!";ts.push(setTimeout(next,700))}}};
  next();return function(){ts.forEach(clearTimeout)}};

/* 8. hack: mastermind met drie cijfers */
P.hack=function(r,el,done){var code,g=[],tries;
  function fresh(){code=shuf([1,2,3,4,5,6],r).slice(0,3);tries=0;g=[];el.querySelector("#pzH").innerHTML="";slots()}
  el.innerHTML='<p class="pzI">Kraak de code van drie cijfers (1 tot en met 6, elk cijfer hooguit één keer). Na elke poging zie je: 🟢 goed cijfer op de goede plek, 🟡 goed cijfer op de verkeerde plek. Zeven pogingen.</p>'+
    '<div class="pzHist" id="pzH"></div><div class="pzSlots" id="pzS"></div>'+
    '<div class="pzKeys num">'+[1,2,3,4,5,6].map(function(k){return'<button type="button" data-k="'+k+'">'+k+'</button>'}).join("")+'<button type="button" data-k="⌫" aria-label="Wis">⌫</button></div><button type="button" class="btn" id="pzOk">Probeer</button>';
  var S=el.querySelector("#pzS"),Hh=el.querySelector("#pzH");
  function slots(){S.innerHTML=[0,1,2].map(function(i){return"<span>"+(g[i]||"")+"</span>"}).join("")}
  el.querySelector(".pzKeys").onclick=function(e){var b=e.target.closest("button");if(!b)return;var k=b.dataset.k;if(k==="⌫")g.pop();else if(g.length<3&&g.indexOf(+k)<0)g.push(+k);FX.beep(440,.03);slots()};
  el.querySelector("#pzOk").onclick=function(){if(g.length<3){bad(S);return}var a=0,b=0;g.forEach(function(d,i){if(code[i]===d)a++;else if(code.indexOf(d)>=0)b++});
    if(a===3){good();done(true);return}tries++;
    Hh.insertAdjacentHTML("beforeend",'<div><b>'+g.join(" ")+'</b><span>'+(new Array(a+1).join("🟢")+new Array(b+1).join("🟡")||"✖")+'</span></div>');Hh.scrollTop=1e4;FX.beep(240,.1);g=[];slots();
    if(tries>=7){bad(Hh);setTimeout(function(){fresh();Hh.insertAdjacentHTML("beforeend",'<div><span>Nieuwe code. Opnieuw!</span></div>')},700)}};
  fresh();return function(){}};

function run(kind,seed,el,done){var fin=false,stop=(P[kind]||P.hack)(rngOf(seed),el,function(ok){if(fin)return;fin=true;done(ok)});
  return{stop:function(){fin=true;try{stop&&stop()}catch(e){}},solve:function(){if(fin)return;fin=true;try{stop&&stop()}catch(e){}done(true)}}}
window.GZPuz={run:run,kinds:Object.keys(P),name:function(k){return NAMES[k]||k},fx:FX,rngOf:rngOf,shuf:shuf};
})();

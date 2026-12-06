/* MiniMystery Educatie – de 3D-laag van de oefenspelletjes (6 dec 2026). Hoort bij shared/speel.js; three.js (r149) wordt pas geladen als het nodig is.
   Kellie: 3D, filmisch en geanimeerd, maar het leren blijft de kern. Daarom is in elk 3D-spel het antwoord kiezen de spelhandeling zelf:
     pad  = stapstenen over het water: spring naar de steen met het goede antwoord (alle "kies"- en "som"-inhoud)
     tel  = zwevende dingen in de ruimte: aantikken telt hardop mee, kies daarna het getal
     mik  = sorteren: gooi het ding in de goede mand
   Filmisch: intro (vlucht over het eiland bij de start van een zaak), chest (schatkist na een plek), lock (het slot als finale).
   De knoppen zijn gewone HTML-knoppen die over de 3D-dingen meebewegen: groot genoeg voor kleine vingers en testbaar.
   Geen WebGL of laden mislukt → speel.js valt terug op de platte spelletjes. Uitzetten voor een test: window.MW_NO3D=true. */
(function(){
"use strict";
var MW=window.MW=window.MW||{},T3=null,state=0,waiters=[],G3={};
var ROOT=(function(){var sc=document.currentScript;return sc&&sc.src?sc.src.replace(/speel3d\.js.*$/,""):"shared/"})();
function can(){if(can.v!=null)return can.v;try{var c=document.createElement("canvas");can.v=!!(window.WebGLRenderingContext&&(c.getContext("webgl")||c.getContext("experimental-webgl")))}catch(e){can.v=false}return can.v}
function ready(cb){if(state===2)return cb(true);if(state===3)return cb(false);waiters.push(cb);if(state===1)return;state=1;
  function fin(ok){T3=window.THREE;state=ok?2:3;waiters.splice(0).forEach(function(f){try{f(ok)}catch(e){console.error(e)}})}
  if(window.THREE)return fin(true);
  var s=document.createElement("script");s.src=ROOT+"lib/three.min.js";s.onload=function(){fin(!!window.THREE)};s.onerror=function(){fin(false)};document.head.appendChild(s)}
function eio(k){return k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2}
function eout(k){return 1-Math.pow(1-k,3)}
function back(k){var c=1.70158;return 1+(c+1)*Math.pow(k-1,3)+c*Math.pow(k-1,2)}

/* ---------- het toneel ---------- */
function Stage(host,h,o){o=o||{};var S=this,W=host.clientWidth||340;h=h||300;
  var wrap=document.createElement("div");wrap.className="sp-3d"+(o.cls?" "+o.cls:"");wrap.style.height=h+"px";host.appendChild(wrap);
  var r;try{r=new T3.WebGLRenderer({antialias:true,alpha:true})}catch(e){wrap.remove();S.dead=true;return}
  r.setPixelRatio(Math.min(window.devicePixelRatio||1,2));r.setSize(W,h);wrap.appendChild(r.domElement);
  var ov=document.createElement("div");ov.className="sp-3o";wrap.appendChild(ov);
  S.wrap=wrap;S.ov=ov;S.W=W;S.H=h;S.scene=new T3.Scene();S.cam=new T3.PerspectiveCamera(o.fov||50,W/h,.1,300);
  S.scene.add(new T3.HemisphereLight(0xffffff,0x8fb4d9,.72));var d=new T3.DirectionalLight(0xfff2d0,.5);d.position.set(4,9,6);S.scene.add(d);
  if(o.fog)S.scene.fog=new T3.Fog(o.fog,o.fogN||14,o.fogF||40);
  var tw=[],fr=[],pj=[],raf=0,t0=performance.now(),last=t0,alive=true,v=new T3.Vector3();
  S.tween=function(ms,fn,done,ease){tw.push({t:0,ms:ms,fn:fn,done:done,e:ease||eio});return S};
  S.after=function(ms,fn){tw.push({t:0,ms:ms,fn:function(){},done:fn,e:eio})};
  S.frame=function(fn){fr.push(fn)};
  S.pin=function(obj,el,dy){pj.push({o:obj,el:el,dy:dy||0});ov.appendChild(el);return el};
  S.unpin=function(el){pj=pj.filter(function(p){return p.el!==el});if(el.parentNode)el.parentNode.removeChild(el)};
  S.kill=function(obj){if(!obj)return;S.scene.remove(obj);obj.traverse(function(m){if(m.geometry)m.geometry.dispose();if(m.material){if(m.material.map)m.material.map.dispose();m.material.dispose()}})};
  function loop(now){if(!alive)return;if(!wrap.isConnected)return S.dispose();raf=requestAnimationFrame(loop);var dt=Math.min(60,now-last);last=now;var T=(now-t0)/1000,i;
    for(i=tw.length-1;i>=0;i--){var a=tw[i];a.t+=dt;var k=Math.min(1,a.t/a.ms);a.fn(a.e(k),k);if(k>=1){tw.splice(tw.indexOf(a),1);if(a.done)a.done()}}
    for(i=0;i<fr.length;i++)fr[i](T,dt/1000);
    r.render(S.scene,S.cam);
    for(i=0;i<pj.length;i++){var p=pj[i];if(p.o.isVector3)v.copy(p.o);else p.o.getWorldPosition(v);v.y+=p.dy;v.project(S.cam);
      p.el.style.transform="translate(-50%,-50%) translate("+((v.x*.5+.5)*W).toFixed(1)+"px,"+((-v.y*.5+.5)*h).toFixed(1)+"px)";p.el.style.visibility=v.z>1?"hidden":""}}
  raf=requestAnimationFrame(loop);
  S.dispose=function(){if(!alive)return;alive=false;cancelAnimationFrame(raf);try{S.scene.traverse(function(m){if(m.geometry)m.geometry.dispose();if(m.material){if(m.material.map)m.material.map.dispose();m.material.dispose()}});r.dispose();if(r.forceContextLoss)r.forceContextLoss()}catch(e){}}}

/* ---------- bouwstenen ---------- */
function mat(c,o){var m=new T3.MeshLambertMaterial({color:c,flatShading:true});if(o)for(var k in o)m[k]=o[k];return m}
function mesh(geo,c,x,y,z,o){var m=new T3.Mesh(geo,mat(c,o));m.position.set(x||0,y||0,z||0);return m}
function rr(g,x,y,w,h,r){g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()}
var FONT="Fredoka,'Arial Rounded MT Bold','Apple Color Emoji','Segoe UI Emoji','Noto Color Emoji',sans-serif";
/* plaatje of woord als bordje dat altijd naar de camera kijkt */
function sprite(o){o=o||{};var plate=o.plate!==false&&(o.plate||o.t),cw=256,ch=192,c=document.createElement("canvas");if(!plate){cw=192}c.width=cw;c.height=ch;var g=c.getContext("2d");
  if(plate){g.fillStyle=o.bg||"#ffffff";rr(g,6,6,cw-12,ch-12,38);g.fill();g.lineWidth=9;g.strokeStyle=o.bd||"#2b3a67";g.stroke()}
  g.textAlign="center";g.textBaseline="middle";g.fillStyle=o.col||"#2b3a67";var e=o.e||"",t=o.t||"";
  function fit(s,w,px){g.font="700 "+px+"px "+FONT;while(g.measureText(s).width>w&&px>18){px-=4;g.font="700 "+px+"px "+FONT}}
  if(e&&t){fit(e,cw-30,92);g.fillText(e,cw/2,ch*.37);fit(t,cw-36,46);g.fillText(t,cw/2,ch*.79)}
  else if(e){fit(e,cw-24,plate?112:150);g.fillText(e,cw/2,ch/2+8)}
  else{fit(t,cw-40,104);g.fillText(t,cw/2,ch/2+6)}
  var sp=new T3.Sprite(new T3.SpriteMaterial({map:new T3.CanvasTexture(c),transparent:true,depthWrite:false})),s=o.s||1.3;sp.scale.set(s*cw/ch,s,1);sp.userData.s=s;sp.userData.a=cw/ch;return sp}
function setS(sp,k){sp.scale.set(sp.userData.s*sp.userData.a*k,sp.userData.s*k,1)}
function glow(col,s){var c=document.createElement("canvas");c.width=c.height=128;var g=c.getContext("2d"),gr=g.createRadialGradient(64,64,4,64,64,64);gr.addColorStop(0,col||"rgba(255,230,120,1)");gr.addColorStop(1,"rgba(255,230,120,0)");g.fillStyle=gr;g.fillRect(0,0,128,128);
  var sp=new T3.Sprite(new T3.SpriteMaterial({map:new T3.CanvasTexture(c),transparent:true,depthWrite:false,blending:T3.AdditiveBlending}));sp.scale.set(s||3,s||3,1);return sp}
function btn(cls,html){var b=document.createElement("button");b.type="button";b.className="sp-3b"+(cls?" "+cls:"");if(html)b.innerHTML=html;return b}
/* het springfiguurtje */
function hero(col){var g=new T3.Group(),b=new T3.Mesh(new T3.SphereGeometry(.46,14,10),mat(col||0xff8a3d));b.scale.y=1.12;g.add(b);
  [-.17,.17].forEach(function(x){var w=mesh(new T3.SphereGeometry(.13,8,8),0xffffff,x,.16,.37);g.add(w);g.add(mesh(new T3.SphereGeometry(.065,8,8),0x1c2440,x,.16,.48))});
  g.add(mesh(new T3.ConeGeometry(.2,.34,7),0x3a6fd8,0,.62,0));[-.2,.2].forEach(function(x){g.add(mesh(new T3.SphereGeometry(.14,8,6),0x2b3a67,x,-.5,.1))});return g}
function burst(S,pos,list){(list||["⭐","✨","⭐","✨","💫"]).forEach(function(e,i){var sp=sprite({e:e,plate:false,s:.55});sp.position.copy(pos);S.scene.add(sp);var a=i/5*Math.PI*2+Math.random(),d=1.1+Math.random()*.8;
  S.tween(800,function(k){sp.position.set(pos.x+Math.cos(a)*d*k,pos.y+Math.sin(a)*d*k+.9*Math.sin(k*Math.PI),pos.z+.2);sp.material.opacity=1-k*k},function(){S.kill(sp)},eout)})}
var COL=[0xff6b6b,0x4d96ff,0x6bcb77,0xffb020,0xb983ff],HERO={rk:0xff8a3d,nt:0xffc400,tl:0xb983ff,tr:0x4d96ff,en:0xff6b6b,vm:0x6bcb77,kl:0xff8a3d};

/* ================= pad: stapstenen over het water ================= */
G3.pad=function(c,x){var I=MW.Speel._i,host=x.el;host.innerHTML="";var S=new Stage(host,300,{fog:0xbfe3ff,fogN:11,fogF:32,cls:"sea"});if(S.dead)return MW.Speel.games[c.g](c,x);
  var isSom=c.g==="som",rs=isSom?null:(c.keep?c.R.slice(0,x.R):I.shuf(c.R,x.r).slice(0,x.R)),total=isSom?x.R:rs.length,k=0,seen={},lab=c.lab!=null?c.lab:x.tier!=="k";
  var water=mesh(new T3.PlaneGeometry(90,120),0x3fa9f5,0,-.42,-20);water.rotation.x=-Math.PI/2;S.scene.add(water);
  for(var i=0;i<14;i++){var lp=mesh(new T3.CylinderGeometry(.5+Math.random()*.4,.5,.06,7),0x58c46a,(Math.random()<.5?-1:1)*(4.5+Math.random()*5),-.36,-Math.random()*(total*3.6+8)+3);S.scene.add(lp)}
  [-9,10,-12].forEach(function(xx,j){var m=mesh(new T3.ConeGeometry(3+j,4+j*1.5,6),0x7fc98a,xx,1.2,-(total*3.6)-10-j*5);S.scene.add(m)});
  var start=mesh(new T3.CylinderGeometry(1,1.1,.5,8),0xf2d9a0,0,-.05,0);S.scene.add(start);
  var H=hero(0xff8a3d);H.position.set(0,.72,0);S.scene.add(H);
  var goal=new T3.Group();goal.add(mesh(new T3.CylinderGeometry(2.2,2.5,.6,10),0x8bd17c,0,0,0));goal.add(mesh(new T3.CylinderGeometry(.05,.05,2.2,6),0x7a5230,0,1.3,0));var fl=sprite({e:"🚩",plate:false,s:1});fl.position.set(.35,2.3,0);goal.add(fl);goal.position.set(0,0,-(total+1)*3.6);S.scene.add(goal);
  var camT=new T3.Vector3(),look=new T3.Vector3(0,.6,-3);S.cam.position.set(0,7,9);
  S.frame(function(T){camT.set(H.position.x*.3,5.3,H.position.z+5.4);S.cam.position.lerp(camT,.07);look.lerp(new T3.Vector3(H.position.x*.3,1.1,H.position.z-3.6),.08);S.cam.lookAt(look);
    if(!H.userData.hop)H.position.y=.72+Math.sin(T*3.6)*.04;water.material.color.setHSL(.57,.8,.56+Math.sin(T*.9)*.02)});
  var row=[];
  function nextQ(){if(isSom){var s,g=0;do{s=I.somGen(c,x)}while(seen[s.q]&&g++<30);seen[s.q]=1;var os={};os[s.a]=1;var cand=I.shuf([s.a+1,s.a-1,s.a+2,s.a-2,s.a+10,s.a-10,s.a+3].filter(function(v){return v>=0}),x.r);while(Object.keys(os).length<3)os[cand.shift()]=1;
      return{q:s.q+(/…/.test(s.q)||/[a-z]/i.test(s.q)?"":" = ?"),os:I.shuf(Object.keys(os).map(Number),x.r).map(function(v){return{e:"",t:(s.pre||"")+v,ok:v===s.a}})}}
    var R=rs[k];return{q:R[0],os:I.shuf(R.slice(1).map(I.opt),x.r)}}
  function hop(to,done){H.userData.hop=1;var from=H.position.clone();S.tween(520,function(e,kk){H.position.set(from.x+(to.x-from.x)*e,.72+Math.sin(kk*Math.PI)*1.5,from.z+(to.z-from.z)*e);H.rotation.x=-kk*Math.PI*2;H.scale.y=1+.18*Math.sin(kk*Math.PI)},function(){H.rotation.x=0;H.scale.y=1;H.userData.hop=0;if(done)done()})}
  function round(){var Q=nextQ(),z=-(k+1)*3.6,n=Q.os.length,wr=0;row=[];x.ask(Q.q);
    Q.os.forEach(function(o,i){var px=(i-(n-1)/2)*2.5,st=mesh(new T3.CylinderGeometry(1,1.12,.5,7),COL[(k+i)%5],px,-1.6,z);S.scene.add(st);
      var sp=sprite({e:o.e,t:(lab||!o.e)?o.t:"",plate:true,s:1.72});sp.position.set(px,2,z);sp.material.opacity=0;S.scene.add(sp);
      var b=btn("",'');b.setAttribute("aria-label",o.t||o.e);if(o.ok)x.mark(b);S.pin(sp,b,-.5);
      S.tween(450+i*90,function(e){st.position.y=-1.6+1.55*e;sp.material.opacity=e},null,back);
      S.frame(function(T){if(sp.parent)sp.position.y=2+Math.sin(T*2+i)*.06+(st.position.y+.05)});
      var it={st:st,sp:sp,b:b,o:o};row.push(it);
      b.onclick=function(){if(x.lock||b.disabled)return;if(c.so&&o.t)x.say(o.t,c.so,true);
        if(o.ok){x.ok();hop(st.position.clone().setY(0),function(){burst(S,new T3.Vector3(px,1.1,z))});x.cheer();
          row.forEach(function(q){S.unpin(q.b);if(q!==it){S.tween(500,function(e){q.st.position.y=-.05-1.6*e;q.sp.material.opacity=1-e},function(){S.kill(q.st);S.kill(q.sp)})}else S.tween(350,function(e){q.sp.material.opacity=1-e;q.sp.position.y+=.03},function(){S.kill(q.sp)})});
          x.win(function(){if(++k>=total){hop(goal.position.clone().setY(.3),function(){burst(S,new T3.Vector3(0,1.6,goal.position.z),["🎉","⭐","✨","🎉","⭐"])});S.after(700,function(){x.end()})}else round()},c.so?1350:950)}
        else{x.bad(b);b.disabled=true;S.tween(500,function(e){st.position.y=-.05-1.3*e;sp.material.opacity=1-.75*e});
          if(++wr>=2)row.forEach(function(q){if(q.o.ok)q.b.classList.add("hint")})}}})}
  round()};

/* ================= tel: zwevende dingen tellen ================= */
G3.tel=function(c,x){var I=MW.Speel._i,es=[].concat(c.e),min=c.min||1,max=c.max||5,used={},k=0;
  x.el.innerHTML='<div class="sp-3h"></div><div class="sp-nums"></div>';var S=new Stage(x.el.firstChild,236,{cls:"meadow"});if(S.dead)return MW.Speel.games.tel(c,x);
  var nums=x.el.querySelector(".sp-nums");S.scene.add(mesh(new T3.CylinderGeometry(6.5,7,.5,18),0x8bd17c,0,-.25,0));
  [[-5,-3],[5.2,-2.5],[-4.4,2],[4.6,2.4]].forEach(function(p,i){S.scene.add(mesh(new T3.CylinderGeometry(.12,.16,.9,6),0x8a5a2b,p[0],.45,p[1]));S.scene.add(mesh(new T3.ConeGeometry(.8,1.6,7),i%2?0x3fae5a:0x56c271,p[0],1.6,p[1]))});
  S.frame(function(T){S.cam.position.set(Math.sin(T*.35)*1.3,3.1,6.6);S.cam.lookAt(0,1.25,0)});var objs=[];
  function round(){objs.forEach(function(q){S.unpin(q.b);S.kill(q.g)});objs=[];var n,g=0;do{n=I.ri(x.r,min,max)}while(used[n]&&g++<20);used[n]=1;var e=I.pick(es,x.r),cnt=0,cols=Math.ceil(Math.sqrt(n*1.7)),rows=Math.ceil(n/cols);
    for(var i=0;i<n;i++)(function(i){var G=new T3.Group(),cx=(i%cols-(cols-1)/2)*(5.6/Math.max(cols,2))+(x.r()-.5)*.5,cz=(Math.floor(i/cols)-(rows-1)/2)*1.7+(x.r()-.5)*.4,by=.95+x.r()*.7;
      var sp=sprite({e:e,plate:false,s:1.5});G.add(sp);var sh=mesh(new T3.CircleGeometry(.36,12),0x2b3a67,0,0,0,{transparent:true,opacity:.18});sh.rotation.x=-Math.PI/2;G.add(sh);G.position.set(cx,0,cz);S.scene.add(G);
      sp.position.y=6;S.tween(500+i*80,function(ee){sp.position.y=6-(6-by)*ee},null,back);S.frame(function(T){if(sp.position.y<3)sp.position.y=by+Math.sin(T*1.8+i*1.3)*.13});
      var b=btn("sm");S.pin(sp,b,0);var q={g:G,b:b};objs.push(q);
      b.onclick=function(){if(b.disabled)return;b.disabled=true;cnt++;var lb=sprite({t:String(cnt),plate:true,bg:"#ff6b6b",bd:"#ffffff",col:"#ffffff",s:.55});lb.position.set(.45,by+.55,.1);G.add(lb);S.frame(function(){lb.position.y=sp.position.y+.55});
        S.tween(260,function(ee,kk){setS(sp,1+.35*Math.sin(kk*Math.PI))});x.say(x.num(cnt),null,true);try{navigator.vibrate&&navigator.vibrate(12)}catch(er){}}})(i);
    var os={};os[n]=1;var cand=I.shuf([n-1,n+1,n-2,n+2,n+3].filter(function(v){return v>=1}),x.r);while(Object.keys(os).length<3)os[cand.shift()]=1;
    nums.innerHTML=Object.keys(os).map(Number).sort(function(a,b){return a-b}).map(function(v){return '<button type="button" data-v="'+v+'">'+v+'</button>'}).join("");
    x.ask((c.q||x.t.tel).replace("{nm}",c.nm||""));var wr=0;
    [].forEach.call(nums.querySelectorAll("button"),function(b){if(+b.dataset.v===n)x.mark(b);b.onclick=function(){if(x.lock)return;
      if(+b.dataset.v===n){x.ok(b);x.cheer();x.say(x.num(n)+"!");objs.forEach(function(q,j){S.tween(500,function(ee,kk){q.g.position.y=Math.sin(kk*Math.PI)*.8})});x.win(function(){++k>=x.R?x.end():round()},950)}
      else{x.bad(b);b.disabled=true;if(++wr>=1)x.say(x.t.telTap)}}})}
  round()};

/* ================= mik: sorteren in twee manden ================= */
G3.mik=function(c,x){var I=MW.Speel._i,A=I.opt(c.a),B=I.opt(c.b),n={k:5,"3":6,"4":7,"5":8,"7":8}[x.tier],its=I.shuf(c.it.map(I.opt),x.r).slice(0,n),k=0,cur=null,shown=false;
  x.el.innerHTML="";var S=new Stage(x.el,300,{cls:"meadow"});if(S.dead)return MW.Speel.games.sort(c,x);
  S.scene.add(mesh(new T3.CylinderGeometry(7,7.5,.5,18),0x8bd17c,0,-.25,0));S.cam.position.set(0,3.9,7.6);S.cam.lookAt(0,1.15,0);
  var bas=[A,B].map(function(o,i){var g=new T3.Group(),col=i?0x4d96ff:0xffb020;g.add(mesh(new T3.CylinderGeometry(1.05,.78,1.15,12,1,true),col,0,.58,0,{side:T3.DoubleSide}));g.add(mesh(new T3.CylinderGeometry(.78,.78,.08,12),col,0,.04,0));
    var ring=mesh(new T3.TorusGeometry(1.05,.07,6,18),0xffffff,0,1.15,0);ring.rotation.x=Math.PI/2;g.add(ring);var sp=sprite({e:o.e,t:o.t,plate:true,s:1.5});sp.position.set(0,2.55,0);g.add(sp);g.position.set(i?2.05:-2.05,0,-1);S.scene.add(g);
    var b=btn("big");b.dataset.b=i;S.pin(g,b,1.3);return{g:g,b:b,n:0}});
  function show(){var o=its[k];cur=sprite({e:o.e,t:(x.tier!=="k"||!o.e)?o.t:"",plate:!o.e||x.tier!=="k",s:1.55});cur.position.set(0,1.75,2.3);S.scene.add(cur);var me=cur;S.tween(380,function(e){setS(me,e)},null,back);S.frame(function(T){if(me===cur&&!me.userData.fly)me.position.y=1.75+Math.sin(T*2.4)*.1});
    shown=true;x.mark(bas[0].b,o.b?false:"1");x.mark(bas[1].b,o.b?"1":false);if(x.tier==="k"&&o.t)x.say(o.t,null,k>0)}
  bas.forEach(function(ba,i){ba.b.onclick=function(){if(x.lock||!shown)return;var o=its[k];if(!o)return;
    if((i===1)===!!o.b){shown=false;x.ok();var me=cur,from=me.position.clone(),to=new T3.Vector3(ba.g.position.x,.7,-1);me.userData.fly=1;
      S.tween(520,function(e,kk){me.position.set(from.x+(to.x-from.x)*e,from.y+(to.y-from.y)*e+Math.sin(kk*Math.PI)*1.6,from.z+(to.z-from.z)*e);setS(me,1-.6*e)},function(){S.kill(me);S.tween(260,function(e,kk){ba.g.scale.setScalar(1+.12*Math.sin(kk*Math.PI))});burst(S,new T3.Vector3(to.x,1.5,-1),["✨","⭐","✨"])});
      if(++k>=its.length){x.cheer();x.win(x.end,1000)}else S.after(560,show)}
    else{x.bad(ba.b);var me2=cur,x0=me2.position.x;S.tween(360,function(e,kk){me2.position.x=x0+Math.sin(kk*Math.PI*4)*.25})}}});
  x.ask(c.q);S.after(x.voice()?1400:200,show)};


/* ================= steek: veilig oversteken ================= */
/* Links, rechts, links kijken (de camera kijkt mee) en dan pas oversteken als het vrij is, of als het licht groen is (c.licht). Te vroeg = "Wacht!" en opnieuw kijken. Geen botsingen in beeld. */
G3.steek=function(c,x){var need=c.n||{k:2,"3":3,"4":3,"5":3,"7":3}[x.tier]||3,got=0,light=!!c.licht,side=1,step=0,cross=false,green=false,lt=0;
  x.el.innerHTML='<div class="sp-3h"></div><div class="sp-cross"><button type="button" data-a="L">'+x.t.steekL+'</button><button type="button" data-a="R">'+x.t.steekR+'</button><button type="button" data-a="G" class="go">'+x.t.steekGo+'</button></div>';
  var S=new Stage(x.el.firstChild,250,{cls:"meadow",fov:58});if(S.dead)return MW.Speel.games.kies({g:"kies",R:c.fb||x.t.steekFb,lab:true},x);
  var gr=mesh(new T3.PlaneGeometry(80,40),0x8bd17c,0,-.02,0);gr.rotation.x=-Math.PI/2;S.scene.add(gr);var rd=mesh(new T3.PlaneGeometry(80,5),0x5c6470,0,0,0);rd.rotation.x=-Math.PI/2;S.scene.add(rd);
  [-3.2,3.2].forEach(function(z){var pv=mesh(new T3.BoxGeometry(80,.14,1.3),0xd9d3c4,0,.07,z);S.scene.add(pv)});
  for(var i=-9;i<=9;i++){if(Math.abs(i)<1&&(c.zebra||light))continue;var ln=mesh(new T3.PlaneGeometry(1.6,.14),0xffffff,i*4,.01,0);ln.rotation.x=-Math.PI/2;S.scene.add(ln)}
  if(c.zebra||light)for(i=-3;i<=3;i++){var zb=mesh(new T3.PlaneGeometry(1.9,.42),0xffffff,0,.012,i*.68);zb.rotation.x=-Math.PI/2;S.scene.add(zb)}
  [[-7,-6],[8,-7],[-10,6.5],[6,7],[14,-6]].forEach(function(p,j){S.scene.add(mesh(new T3.CylinderGeometry(.14,.18,1,6),0x8a5a2b,p[0],.5,p[1]));S.scene.add(mesh(new T3.ConeGeometry(.9,1.9,7),j%2?0x3fae5a:0x56c271,p[0],1.8,p[1]))});
  [[-4,-6.5,0xffd166],[4.5,7,0xff8a80]].forEach(function(h){S.scene.add(mesh(new T3.BoxGeometry(2.4,1.8,2),h[2],h[0],.9,h[1]));var rf=mesh(new T3.ConeGeometry(2,1.1,4),0xc0503a,h[0],2.35,h[1]);rf.rotation.y=Math.PI/4;S.scene.add(rf)});
  var lamp=null;if(light){S.scene.add(mesh(new T3.CylinderGeometry(.07,.07,2.4,6),0x2b3a67,1.6,1.2,-2.8));S.scene.add(mesh(new T3.CylinderGeometry(.07,.07,2.4,6),0x2b3a67,1.6,1.2,2.8));lamp=[sprite({e:"🔴",plate:true,bg:"#1c2440",bd:"#1c2440",s:.9}),sprite({e:"🔴",plate:true,bg:"#1c2440",bd:"#1c2440",s:.9})];lamp[0].position.set(1.6,2.6,-2.8);lamp[1].position.set(1.6,2.6,2.8);S.scene.add(lamp[0]);S.scene.add(lamp[1]);var lampG=[sprite({e:"🟢",plate:true,bg:"#1c2440",bd:"#1c2440",s:.9}),sprite({e:"🟢",plate:true,bg:"#1c2440",bd:"#1c2440",s:.9})];lampG[0].position.copy(lamp[0].position);lampG[1].position.copy(lamp[1].position);S.scene.add(lampG[0]);S.scene.add(lampG[1]);lamp.g=lampG}
  var H=hero(HERO.rk);H.position.set(0,.72,3.2);H.rotation.y=Math.PI;S.scene.add(H);
  var cars=[],CC=[0xff6b6b,0x4d96ff,0xffb020,0xb983ff,0xffffff],next=[.6,1.6],gapUntil=[0,0];
  function car(dir){var g=new T3.Group(),col=CC[Math.floor(x.r()*5)],bus=x.r()<.2;g.add(mesh(new T3.BoxGeometry(bus?3.4:2.2,.7,1.2),col,0,.6,0));g.add(mesh(new T3.BoxGeometry(bus?3:1.2,.55,1.05),bus?col:0xdff3ff,bus?0:-.1,1.2,0));
    [-.7,.7].forEach(function(wx){[-.55,.55].forEach(function(wz){var w=mesh(new T3.CylinderGeometry(.26,.26,.2,10),0x1c2440,wx*(bus?1.6:1),.26,wz);w.rotation.x=Math.PI/2;g.add(w)})});
    g.position.set(-dir*22,0,dir>0?1.15:-1.15);if(dir<0)g.rotation.y=Math.PI;S.scene.add(g);cars.push({g:g,dir:dir,v:(x.tier==="k"?5:6.5)+x.r()*1.5})}
  function safe(){if(light&&!green)return false;for(var i=0;i<cars.length;i++){var q=cars[i],px=q.g.position.x*q.dir;if(px<1.8&&px>(light?-3.2:-q.v*2.6))return false}return true}
  var camX=0,camTo=0,bs=[].slice.call(x.el.querySelectorAll(".sp-cross button"));
  function mk(){var want=cross?null:(step===0||step===2)?"L":step===1?"R":(safe()?"G":null);bs.forEach(function(b){x.mark(b,b.dataset.a===want?"1":false);b.classList.toggle("nx",b.dataset.a===(step<3?(step===1?"R":"L"):"G"))})}
  S.frame(function(T,dt){lt+=dt;if(light){var ph=lt%9;green=ph>4.2&&ph<8.2;lamp[0].visible=lamp[1].visible=!green;lamp.g[0].visible=lamp.g[1].visible=green}
    for(var l=0;l<2;l++){next[l]-=dt;if(next[l]<=0&&!(light&&green)){if(T>gapUntil[l]){car(l?-1:1);next[l]=1.3+x.r()*1.6;if(x.r()<.34){gapUntil[l]=T+4.2+x.r();next[l]=4.4}}else next[l]=.3}}
    for(var i=cars.length-1;i>=0;i--){var q=cars[i],px=q.g.position.x*q.dir,stop=light&&green&&px<-3.2&&px>-5.5,blocked=false;
      for(var j=0;j<cars.length;j++){var o=cars[j];if(o!==q&&o.dir===q.dir){var d=o.g.position.x*o.dir-px;if(d>0&&d<3.6)blocked=true}}
      if(!stop&&!blocked&&!(cross&&px<-2.2&&px>-6))q.g.position.x+=q.dir*q.v*dt;if(px>24){S.kill(q.g);cars.splice(i,1)}}
    camX+=(camTo-camX)*.12;var hz=H.position.z,back=side>0?1:-1;S.cam.position.set(H.position.x+camX*.6,2.5,hz+back*4.4);S.cam.lookAt(H.position.x+camX*7,1,hz-back*(6-Math.abs(camX)*5));
    if(!cross)mk()});
  x.ask(light?x.t.steekRedQ:x.t.steekQ);
  function look(dirn,then){camTo=dirn*side;S.after(650,function(){camTo=0;if(then)then()})}
  bs.forEach(function(b){b.onclick=function(){if(x.lock||cross)return;var a=b.dataset.a;
    if(a==="L"||a==="R"){var exp=(step===0||step===2)?"L":step===1?"R":null;if(a===exp){step++;x.ok(b)}else if(step>=3){step=a==="L"?1:0}else{x.bad(b);x.say(x.t.steekL+", "+x.t.steekR+", "+x.t.steekL)}look(a==="L"?-1:1);return}
    if(step<3){x.bad(b);x.say(x.t.steekLook);return}
    if(!safe()){x.bad(b);step=0;x.say(light?x.t.steekRed:x.t.steekWait);var q=x.el.parentNode.querySelector(".sp-q span");if(q)q.textContent=light?x.t.steekRed:x.t.steekWait;S.tween(380,function(e,kk){H.rotation.z=Math.sin(kk*Math.PI*4)*.25},function(){H.rotation.z=0});return}
    cross=true;bs.forEach(function(bb){x.mark(bb,false)});x.ok(b);var z0=H.position.z,z1=-z0;
    S.tween(1500,function(e,kk){H.position.z=z0+(z1-z0)*e;H.position.y=.72+Math.abs(Math.sin(kk*Math.PI*5))*.12},function(){burst(S,new T3.Vector3(0,1.6,z1));side=-side;H.rotation.y=side>0?Math.PI:0;cross=false;step=0;got++;x.cheer();
      var q=x.el.parentNode.querySelector(".sp-q span");if(q)q.textContent=light?x.t.steekRedQ:x.t.steekQ;if(got>=need)x.win(x.end,800)},function(k){return k})}})};

/* ================= filmpje: de schatkist ================= */
function chest(o,cb){var box=o.box,doneOnce=false;function fin(){if(doneOnce)return;doneOnce=true;cb()}
  box.innerHTML='<div class="speel d3 tk"><div class="sp-play"></div></div>';var host=box.querySelector(".sp-play"),S=new Stage(host,270,{cls:"night"});if(S.dead)return fin();
  S.wrap.onclick=fin;S.scene.add(mesh(new T3.CylinderGeometry(3.4,3.8,.4,16),0x7a5cc7,0,-.2,0));
  var C=new T3.Group(),base=mesh(new T3.BoxGeometry(1.9,1,1.25),0x9a5b2a,0,.5,0);C.add(base);[-.6,.6].forEach(function(xx){C.add(mesh(new T3.BoxGeometry(.16,1.04,1.29),0xf5b800,xx,.5,0))});C.add(mesh(new T3.BoxGeometry(.3,.34,.1),0xf5b800,0,.78,.66));
  var lid=new T3.Group();lid.position.set(0,1,-.625);var lm=mesh(new T3.BoxGeometry(1.9,.42,1.25),0xb06a32,0,.21,.625);lid.add(lm);[-.6,.6].forEach(function(xx){lid.add(mesh(new T3.BoxGeometry(.16,.46,1.29),0xf5b800,xx,.21,.625))});C.add(lid);
  C.position.y=5;S.scene.add(C);var gl=glow(null,.1);gl.position.set(0,1.1,0);S.scene.add(gl);var star=sprite({e:o.prize||"⭐",plate:false,s:.1});star.position.set(0,1,0);S.scene.add(star);
  S.cam.position.set(0,3.4,7.4);S.frame(function(){S.cam.lookAt(0,1.1,0)});
  try{o.beep&&o.beep(330,.1)}catch(e){}
  S.tween(520,function(e){C.position.y=5-5*e},function(){try{o.buzz&&o.buzz(30)}catch(e){}
    S.tween(650,function(e){lid.rotation.x=-1.9*e;S.cam.position.z=7.4-1.9*e;S.cam.position.y=3.4-.5*e},function(){try{o.beep&&o.beep(784,.12);setTimeout(function(){o.beep&&o.beep(1047,.22)},120)}catch(e){}
      burst(S,new T3.Vector3(0,1.6,.2),["✨","⭐","✨","💫","⭐"]);
      S.tween(900,function(e,kk){star.position.y=1+1.5*e;star.userData.s=.1+1.3*e;setS(star,1);star.material.rotation=(1-e)*6;gl.scale.setScalar(.1+5.5*e);gl.material.opacity=1-.35*kk},function(){S.after(650,fin)},eout)},back)},eout)}

/* ================= finale: het slot ================= */
function lock(o){var box=o.box,t=o.t,keys=o.keys||[],n=0,lang=o.lang==="en"?"en":"nl";
  box.innerHTML='<div class="speel d3 tk"><div class="sp-q"><button type="button" class="sp-spk">🔊</button><span></span></div><div class="sp-play"></div></div>';box.querySelector(".sp-q span").textContent=t.fin;
  var host=box.querySelector(".sp-play"),S=new Stage(host,330,{cls:"night"});if(S.dead)return MW.Speel.finale(o);
  o.speak(t.fin,lang);box.querySelector(".sp-spk").onclick=function(){o.speak(t.fin,lang)};
  S.scene.add(mesh(new T3.CylinderGeometry(4.6,5,.4,18),0x7a5cc7,0,-.2,0));
  var L=new T3.Group(),body=mesh(new T3.BoxGeometry(1.9,1.6,.75),0xf5b800,0,.95,0);L.add(body);var hole=mesh(new T3.CylinderGeometry(.2,.2,.08,12),0x2b3a67,0,1.05,.4);hole.rotation.x=Math.PI/2;L.add(hole);L.add(mesh(new T3.BoxGeometry(.14,.4,.06),0x2b3a67,0,.78,.4));
  var sh=new T3.Group();sh.position.set(.58,1.75,0);var tor=mesh(new T3.TorusGeometry(.58,.15,8,18,Math.PI),0xc9d2e3,-.58,0,0);sh.add(tor);sh.add(mesh(new T3.CylinderGeometry(.15,.15,.5,8),0xc9d2e3,0,-.2,0));sh.add(mesh(new T3.CylinderGeometry(.15,.15,.5,8),0xc9d2e3,-1.16,-.2,0));L.add(sh);S.scene.add(L);
  var gl=glow(null,.1);gl.position.set(0,1.2,-.5);gl.material.opacity=0;S.scene.add(gl);
  var camR=8.4,camY=3.6;S.frame(function(T){S.cam.position.set(Math.sin(T*.25)*1.2,camY,camR);S.cam.lookAt(0,1.25,0);L.rotation.y=Math.sin(T*.8)*.12});
  var ks=keys.map(function(kx,i){var sp=sprite({e:"🗝️",t:String(kx),plate:true,s:1.05}),a0=i/keys.length*Math.PI*2,q={sp:sp,a:a0,on:true};S.scene.add(sp);var b=btn("");x_mark(b);S.pin(sp,b,0);q.b=b;
    b.onclick=function(){if(!q.on)return;q.on=false;S.unpin(b);n++;try{o.beep&&o.beep(440+n*50,.1);o.buzz&&o.buzz(20)}catch(e){}o.speak(o.num[n]||String(n),lang);var from=sp.position.clone();
      S.tween(520,function(e,kk){sp.position.set(from.x*(1-e),from.y+(1.05-from.y)*e+Math.sin(kk*Math.PI)*.9,from.z+(.6-from.z)*e);setS(sp,1-.8*e);sp.material.rotation=e*5},function(){S.kill(sp);S.tween(240,function(e,kk){L.scale.setScalar(1+.1*Math.sin(kk*Math.PI))});
        if(n>=keys.length)open()})};return q});
  S.frame(function(T){var R=keys.length>6?3.3:2.9;ks.forEach(function(q,i){if(q.on)q.sp.position.set(Math.cos(q.a+T*.35)*R,1.3+Math.sin(T*1.5+i)*.25+Math.sin(q.a+T*.35)*.5,Math.sin(q.a+T*.35)*1.6+.4)})});
  function x_mark(b){if(window.MW_SPEEL_TEST)b.setAttribute("data-ok","1")}
  function open(){S.after(350,function(){if(!box.isConnected)return;try{o.beep&&o.beep(660,.15);setTimeout(function(){o.beep&&o.beep(990,.3)},160);o.buzz&&o.buzz([60,40,200])}catch(e){}o.speak(t.finOk,lang);box.querySelector(".sp-q span").textContent=t.finOk;
    S.tween(900,function(e){sh.position.y=1.75+.55*e;sh.rotation.y=-1.25*e;gl.material.opacity=e;gl.scale.setScalar(.1+8*e);camR=8.4-2.2*e;camY=3.6-.8*e},function(){burst(S,new T3.Vector3(0,2.2,.4),["🎉","⭐","✨","🎉","💫"]);o.confetti(box.querySelector(".speel"));setTimeout(o.done,1500)},back)})}}

/* ================= filmische opening: vlucht over het eiland ================= */
var THEME={rk:{m:"🔢",f:["1","2","3","4","5","7","9","+"]},nt:{m:"🌻",f:["🐝","🐝","🌸","🌼","🦋","🐞","🐝","🌷"]},tl:{m:"✉️",f:["a","b","k","s","m","e","r","?"]},tr:{m:"🕰️",f:["🏰","🦣","🚂","⛵","🏛️","📺","⏳","🏹"]},
  en:{m:"🐕",f:["🦴","👋","🐾","🎾","❤️","🐾","🦴","👋"]},vm:{m:"🚲",f:["🔒","3","7","⭐","5","🗝️","2","9"]},rb:{m:"🤖",f:["💡","⚙️","🔋","💾","🖥️","⌨️","🕹️","📡"]},
  tp:{m:"⚙️",f:["🔧","💡","🧲","🔩","🎈","🔋","📏","🪁"]},
  ko:{m:"🧭",f:["🗺️","N","O","Z","W","💰","⛰️","📍"]},
  vk:{m:"🚦",f:["🚲","🚗","🛑","⚠️","🚌","🦓","🚸","⛑️"]},
  kk:{m:"🕰️",f:["🐦","🕐","🕒","🕕","🕘","⏰","🪶","⌛"]},
  kl:{m:"🏫",f:["🕰️","🔎","a","5","🚦","📸","🔔","k"]}};
function intro(o){var th=THEME[o.subj]||THEME.rk,t=o.t,ov=document.createElement("div");ov.className="sp-cine";
  var ttl=(document.getElementById("ttl")||{}).textContent||document.title.split(/[–|]/)[0];
  ov.innerHTML='<div class="cv"></div><button type="button" class="skip">'+t.cineSkip+' ✕</button><div class="cap"><h2></h2><p></p><button type="button" class="go">'+t.cineGo+'</button></div>';
  ov.querySelector("h2").textContent=ttl.trim();ov.querySelector("p").textContent=o.text;document.body.appendChild(ov);
  var host=ov.querySelector(".cv"),S=new Stage(host,Math.round((window.innerHeight||700)*.6),{fog:0xcfeaff,fogN:20,fogF:60,cls:"sky",fov:46});
  function close(){try{window.speechSynthesis&&window.speechSynthesis.cancel()}catch(e){}if(!S.dead)S.dispose();if(ov.parentNode)ov.parentNode.removeChild(ov)}
  ov.querySelector(".go").onclick=close;ov.querySelector(".skip").onclick=close;if(S.dead)return close();
  var sea=mesh(new T3.PlaneGeometry(200,200),0x3fa9f5,0,-.9,0);sea.rotation.x=-Math.PI/2;S.scene.add(sea);
  S.scene.add(mesh(new T3.CylinderGeometry(8,8.8,1.2,22),0x8bd17c,0,-.6,0));S.scene.add(mesh(new T3.CylinderGeometry(8.9,9.6,.5,22),0xf2d9a0,0,-.95,0));
  var path=mesh(new T3.BoxGeometry(1.1,.06,13),0xe9d3a3,0,.02,0);path.rotation.y=.5;S.scene.add(path);
  var rnd=(function(){var a=7;return function(){a=(a*16807)%2147483647;return a/2147483647}})();
  for(var i=0;i<11;i++){var an=rnd()*6.28,rd=3.6+rnd()*3.6,tx=Math.cos(an)*rd,tz=Math.sin(an)*rd,hh=1.4+rnd()*1.2;S.scene.add(mesh(new T3.CylinderGeometry(.13,.18,.9,6),0x8a5a2b,tx,.45,tz));S.scene.add(mesh(new T3.ConeGeometry(.85,hh,7),i%2?0x3fae5a:0x56c271,tx,.9+hh/2,tz));S.scene.add(mesh(new T3.ConeGeometry(.6,hh*.7,7),i%2?0x56c271:0x6fd389,tx,1.3+hh*.75,tz))}
  [[-3.6,-1.5,0xff8a80],[3.4,-2.2,0xffd166],[2.6,2.8,0x9bd0ff],[-2.8,3.1,0xffb3de]].forEach(function(h,i){S.scene.add(mesh(new T3.BoxGeometry(1.5,1.2,1.4),h[2],h[0],.6,h[1]));var rf=mesh(new T3.ConeGeometry(1.25,.9,4),0xc0503a,h[0],1.65,h[1]);rf.rotation.y=Math.PI/4;S.scene.add(rf);S.scene.add(mesh(new T3.BoxGeometry(.34,.6,.05),0x7a5230,h[0],.3,h[1]+.72))});
  S.scene.add(mesh(new T3.CylinderGeometry(1.1,1.3,.5,10),0xffffff,0,.25,0));var main=sprite({e:th.m,plate:false,s:2.4});main.position.set(0,2.1,0);S.scene.add(main);var gl=glow("rgba(255,255,255,.9)",5);gl.position.set(0,2,-.3);S.scene.add(gl);
  var fly=th.f.map(function(e,i){var isE=/[^\u0000-ɏ]/.test(e),sp=sprite(isE?{e:e,plate:false,s:1}:{t:e,plate:true,bg:["#ff6b6b","#4d96ff","#6bcb77","#ffb020"][i%4],bd:"#ffffff",col:"#ffffff",s:.85});S.scene.add(sp);return{sp:sp,a:i/th.f.length*6.28,r:3+(i%3)*1.3,h:2.6+(i%4)*.9,v:.25+(i%3)*.08}});
  [[-14,9,-20],[10,11,-26],[18,8,-8],[-20,10,6]].forEach(function(p,i){var cl=new T3.Group();[[0,0,0,1.6],[1.4,.2,0,1.2],[-1.3,.1,.2,1.1]].forEach(function(q){cl.add(mesh(new T3.SphereGeometry(q[3],8,6),0xffffff,q[0],q[1],q[2]))});cl.position.set(p[0],p[1],p[2]);S.scene.add(cl);S.frame(function(T){cl.position.x=p[0]+Math.sin(T*.1+i)*2})});
  S.frame(function(T){var k=Math.min(1,T/6.5),e=eio(k),ang=-1.5+2.1*e+Math.max(0,T-6.5)*.07,R=31-16.5*e,Y=17-10.5*e;S.cam.position.set(Math.sin(ang)*R,Y,Math.cos(ang)*R);S.cam.lookAt(0,1.4+.4*e,0);
    main.position.y=2.1+Math.sin(T*1.6)*.15;gl.material.opacity=.55+.25*Math.sin(T*2);
    fly.forEach(function(f,i){var a=f.a+T*f.v;f.sp.position.set(Math.cos(a)*f.r,f.h+Math.sin(T*1.3+i)*.35,Math.sin(a)*f.r)})});
  setTimeout(function(){ov.classList.add("on");if(o.voice)o.speak(o.text,o.lang)},900)}

MW.Speel3D={can:can,ready:ready,games:G3,chest:chest,lock:lock,intro:intro};
})();

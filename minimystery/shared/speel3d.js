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
function ready(cb){var st=window.__mw3||(window.__mw3={s:0,w:[]});
  if(window.THREE){st.s=2;T3=window.THREE;return cb(true)}if(st.s===3)return cb(false);
  st.w.push(function(ok){T3=window.THREE;cb(ok)});if(st.s===1)return;st.s=1;
  function fin(ok){st.s=ok?2:3;st.w.splice(0).forEach(function(f){try{f(ok)}catch(e){console.error(e)}})}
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
    if(!alive)return;for(i=0;i<fr.length;i++)fr[i](T,dt/1000);
    if(!alive)return;r.render(S.scene,S.cam);
    for(i=0;i<pj.length;i++){var p=pj[i];if(p.o.isVector3)v.copy(p.o);else p.o.getWorldPosition(v);v.y+=p.dy;v.project(S.cam);
      p.el.style.transform="translate(-50%,-50%) translate("+((v.x*.5+.5)*W).toFixed(1)+"px,"+((-v.y*.5+.5)*h).toFixed(1)+"px)";p.el.style.visibility=v.z>1?"hidden":""}}
  raf=requestAnimationFrame(loop);
  S.dispose=function(){if(!alive)return;alive=false;cancelAnimationFrame(raf);try{S.scene.traverse(function(m){if(m.geometry)m.geometry.dispose();if(m.material){if(m.material.map)m.material.map.dispose();m.material.dispose()}});r.dispose();if(r.forceContextLoss)r.forceContextLoss()}catch(e){}}}

/* ---------- bouwstenen ---------- */
function mat(c,o){var m=new T3.MeshLambertMaterial({color:c,flatShading:true});if(o)for(var k in o)m[k]=o[k];return m}
function mesh(geo,c,x,y,z,o){var m=new T3.Mesh(geo,mat(c,o));m.position.set(x||0,y||0,z||0);return m}
function rr(g,x,y,w,h,r){g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()}
var FONT="Fredoka,'Arial Rounded MT Bold',Nunito,'Trebuchet MS',Arial,sans-serif,'Apple Color Emoji','Segoe UI Emoji','Noto Color Emoji'";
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

/* ================= bouwsteentjes voor de nieuwe 3D-spellen (9 dec 2026) ================= */
function bx(w,h,d,c,x,y,z,o){return mesh(new T3.BoxGeometry(w,h,d),c,x,y,z,o)}
function cy(rt,rb,h,sg,c,x,y,z,o){return mesh(new T3.CylinderGeometry(rt,rb,h,sg),c,x,y,z,o)}
function cn(r,h,sg,c,x,y,z){return mesh(new T3.ConeGeometry(r,h,sg),c,x,y,z)}
function disc(r,c,x,y,z,o){return mesh(new T3.CircleGeometry(r,22),c,x,y,z,o)}
function roof(w,d,h,c){var g=new T3.Group(),m=cn(w/Math.SQRT2,h,4,c,0,0,0);m.rotation.y=Math.PI/4;g.add(m);g.scale.z=d/w;return g}
function gearGeo(N,r0,r1,depth){var sh=new T3.Shape(),st=Math.PI*2/N,i,first=true;
  for(i=0;i<N;i++){var a=i*st;[[a-st*.3,r0],[a-st*.15,r1],[a+st*.15,r1],[a+st*.3,r0]].forEach(function(q){var X=Math.cos(q[0])*q[1],Y=Math.sin(q[0])*q[1];if(first){sh.moveTo(X,Y);first=false}else sh.lineTo(X,Y)})}
  sh.closePath();var g=new T3.ExtrudeGeometry(sh,{depth:depth,bevelEnabled:false,curveSegments:4});g.translate(0,0,-depth/2);return g}
/* Robot Bliep (voorkant = +z) */
function bot(){var g=new T3.Group();g.add(bx(.5,.42,.42,0xf5b800,0,.42,0));
  var head=new T3.Group();head.position.set(0,.84,0);head.add(bx(.58,.4,.46,0x3a9be6,0,0,0));
  [-.14,.14].forEach(function(xx){head.add(mesh(new T3.SphereGeometry(.09,10,8),0xffffff,xx,.03,.23));head.add(mesh(new T3.SphereGeometry(.046,8,6),0x13304f,xx,.03,.3))});
  head.add(bx(.2,.04,.02,0x13304f,0,-.11,.235));head.add(cy(.02,.02,.2,6,0x13304f,0,.3,0));var bulb=mesh(new T3.SphereGeometry(.07,8,6),0xe0584f,0,.43,0);head.add(bulb);g.add(head);
  [-.29,.29].forEach(function(xx){var w=cy(.15,.15,.1,12,0x13304f,xx,.15,0);w.rotation.z=Math.PI/2;g.add(w)});
  [-.33,.33].forEach(function(xx){g.add(bx(.1,.3,.12,0x3a9be6,xx,.44,0))});
  [-.1,0,.1].forEach(function(xx,i){g.add(mesh(new T3.SphereGeometry(.04,6,5),[0xe0584f,0xffffff,0x6bcb77][i],xx,.46,.215))});
  var nose=cn(.08,.2,6,0xff6b6b,0,.1,.4);nose.rotation.x=Math.PI/2;g.add(nose);
  g.userData.head=head;g.userData.bulb=bulb;return g}

/* ================= robot: het programmeerbord in 3D ================= */
/* De spelregels staan in speel.js (GAMES.robot); dit is alleen het beeld: bord, obstakels, de ster en Bliep die stap voor stap rijdt en draait. */
function botView(host,o){var S=new Stage(host,250,{cls:"sea",fov:44});if(S.dead)return null;var n=o.n,half=(n-1)/2,U=1.12;
  function P(cx,cy){return new T3.Vector3((cx-half)*U,0,(cy-half)*U)}
  S.scene.add(bx(n*U+.5,.34,n*U+.5,0x2b3a67,0,-.23,0));
  for(var yy=0;yy<n;yy++)for(var xx=0;xx<n;xx++){var p=P(xx,yy);S.scene.add(bx(U*.93,.12,U*.93,(xx+yy)%2?0xdfe7ff:0xf5f8ff,p.x,0,p.z))}
  Object.keys(o.blk).forEach(function(key){var q=key.split(","),p=P(+q[0],+q[1]),e=o.blk[key],g=new T3.Group();
    if(e==="🌳"){g.add(cy(.09,.12,.4,6,0x8a5a2b,0,.2,0));g.add(cn(.38,.8,7,0x3fae5a,0,.78,0))}
    else if(e==="🪨"){var r=mesh(new T3.DodecahedronGeometry(.4,0),0x8d97ad,0,.26,0);r.scale.y=.7;g.add(r)}
    else if(e==="🧱"){g.add(bx(.86,.52,.42,0xc0503a,0,.26,0));g.add(bx(.9,.06,.46,0xe8dccb,0,.27,0))}
    else g.add(bx(.62,.62,.62,0xd9a25f,0,.31,0));
    g.position.set(p.x,.06,p.z);S.scene.add(g)});
  var gp=P(o.tx,o.ty);S.scene.add(cy(.42,.42,.05,20,0xffd45c,gp.x,.085,gp.z));var star=sprite({e:"⭐",plate:false,s:.85});star.position.set(gp.x,.9,gp.z);S.scene.add(star);var gl=glow(null,1.7);gl.position.set(gp.x,.5,gp.z);S.scene.add(gl);
  var B=bot(),th=o.rel?Math.PI-o.s0[2]*Math.PI/2:0,p0=P(o.s0[0],o.s0[1]),done=false;B.position.set(p0.x,.06,p0.z);B.rotation.y=th;S.scene.add(B);
  S.cam.position.set(0,1.55+n*.76,1.75+n*.8);S.cam.lookAt(0,0,.3);
  S.frame(function(T){S.cam.position.x=Math.sin(T*.45)*.45;S.cam.lookAt(0,0,.3);B.userData.bulb.material.color.setHex(Math.floor(T*2.5)%2?0xe0584f:0xffb3a8);if(!done){star.position.y=.9+Math.sin(T*2.6)*.08;gl.material.opacity=.5+.3*Math.sin(T*3)}});
  function turn(th1){var d=((th1-th+Math.PI)%(Math.PI*2)+Math.PI*2)%(Math.PI*2)-Math.PI,f=th;th=f+d;return{from:f,d:d}}
  return{
    set:function(c,ev){var to=P(c[0],c[1]);if(ev==="reset"){th=o.rel?Math.PI-c[2]*Math.PI/2:0;B.position.set(to.x,.06,to.z);B.rotation.set(0,th,0);return}
      var from=B.position.clone(),mv=Math.abs(to.x-from.x)+Math.abs(to.z-from.z)>.01,tr=turn(o.rel?Math.PI-c[2]*Math.PI/2:(mv?Math.atan2(to.x-from.x,to.z-from.z):th));
      if(!mv&&Math.abs(tr.d)<.01)return;
      S.tween(400,function(e,k){B.position.x=from.x+(to.x-from.x)*e;B.position.z=from.z+(to.z-from.z)*e;B.position.y=.06+(mv?Math.sin(k*Math.PI)*.3:0);B.rotation.y=tr.from+tr.d*Math.min(1,e*1.5)})},
    bump:function(m,c){var d=o.rel?c[2]:+m,dx=[0,1,0,-1][d],dz=[-1,0,1,0][d],q=B.position.clone();if(!o.rel){var tr=turn(Math.atan2(dx,dz));B.rotation.y=tr.from+tr.d}
      S.tween(450,function(e,k){var w=Math.sin(k*Math.PI);B.position.x=q.x+dx*.32*w;B.position.z=q.z+dz*.32*w;B.rotation.z=Math.sin(k*Math.PI*6)*.14},function(){B.rotation.z=0})},
    oops:function(){var h=B.userData.head;S.tween(600,function(e,k){h.rotation.y=Math.sin(k*Math.PI*4)*.55},function(){h.rotation.y=0})},
    win:function(){done=true;var f=th;S.tween(950,function(e,k){B.position.y=.06+Math.sin(k*Math.PI)*.75;B.rotation.y=f+e*Math.PI*2},function(){B.rotation.y=f});burst(S,new T3.Vector3(gp.x,1,gp.z),["⭐","✨","🎉","✨","⭐"]);
      S.tween(500,function(e){setS(star,1+e*1.2);star.material.opacity=1-e;gl.scale.setScalar(1.7+e*3)})},
    dispose:function(){S.dispose()}}}
G3.robot=function(c,x){var c2={},k;for(k in c)c2[k]=c[k];c2._v3=botView;MW.Speel.games.robot(c2,x)};

/* ================= kaart: met noord, oost, zuid en west over het eiland naar de schat ================= */
function mapView(host,o){var S=new Stage(host,245,{cls:"sea",fov:46});if(S.dead)return null;var n=o.n,half=(n-1)/2,U=1.06;
  function P(cx,cy){return new T3.Vector3((cx-half)*U,0,(cy-half)*U)}
  var sea=mesh(new T3.PlaneGeometry(70,70),0x3fa9f5,0,-.55,0);sea.rotation.x=-Math.PI/2;S.scene.add(sea);
  S.scene.add(cy(n*U*.9,n*U*.98,.5,26,0xf2d9a0,0,-.37,0));
  for(var yy=0;yy<n;yy++)for(var xx=0;xx<n;xx++){var p=P(xx,yy);S.scene.add(bx(U*.95,.16,U*.95,(xx+yy)%2?0x8bd17c:0x7cc66e,p.x,-.02,p.z))}
  var R=(half+1.02)*U;[[-R,-R*.45,0],[R,-R*.25,1],[-R,R*.5,1],[R,R*.62,0],[-R*.55,-R,2],[R*.58,-R,0]].forEach(function(q,i){var g=new T3.Group();
    if(q[2]===1){g.add(bx(.66,.5,.66,i%2?0xffd166:0xff8a80,0,.25,0));var rf=roof(.85,.85,.42,0xc0503a);rf.position.y=.71;g.add(rf)}
    else if(q[2]===2){g.add(cn(.72,1.15,5,0x9aa3b5,0,.57,0));g.add(cn(.3,.42,5,0xffffff,0,.98,0))}
    else{g.add(cy(.08,.1,.36,6,0x8a5a2b,0,.18,0));g.add(cn(.36,.8,7,i%2?0x3fae5a:0x56c271,0,.72,0))}
    g.position.set(q[0],-.1,q[1]);S.scene.add(g)});
  var nz=-(half+1)*U,ns=sprite({t:o.N,plate:true,bg:"#ff6b6b",bd:"#ffffff",col:"#ffffff",s:.62});ns.position.set(0,1,nz-.25);S.scene.add(ns);var ar=cn(.2,.5,4,0xff6b6b,0,.12,nz+.3);ar.rotation.x=-Math.PI/2;ar.scale.z=.4;S.scene.add(ar);
  var tp=P(o.tx,o.ty),ch=new T3.Group();ch.add(bx(.5,.3,.36,0x9a5b2a,0,.15,0));ch.add(bx(.54,.1,.4,0xb06a32,0,.35,0));ch.add(bx(.1,.42,.38,0xf5b800,0,.2,0));ch.position.set(tp.x,.06,tp.z);S.scene.add(ch);
  var coin=sprite({e:"💰",plate:false,s:.7});coin.position.set(tp.x,1.05,tp.z);S.scene.add(coin);
  var H=hero(0xff8a3d);H.scale.setScalar(.6);var sp0=P(o.sx,o.sy),done=false;H.position.set(sp0.x,.44,sp0.z);H.rotation.y=Math.PI;S.scene.add(H);
  S.cam.position.set(0,1.6+n*.82,2+n*.84);S.cam.lookAt(0,0,.15);
  S.frame(function(T){S.cam.position.x=Math.sin(T*.4)*.4;S.cam.lookAt(0,0,.15);if(!done)coin.position.y=1.05+Math.sin(T*2.6)*.08;sea.material.color.setHSL(.57,.8,.56+Math.sin(T*.9)*.02)});
  return{
    set:function(px,py){var to=P(px,py),from=H.position.clone();if(Math.abs(to.x-from.x)+Math.abs(to.z-from.z)<.01)return;H.rotation.y=Math.atan2(to.x-from.x,to.z-from.z);
      S.tween(300,function(e,k){H.position.set(from.x+(to.x-from.x)*e,.44+Math.sin(k*Math.PI)*.45,from.z+(to.z-from.z)*e)})},
    no:function(d){var dx=d==="E"?1:d==="W"?-1:0,dz=d==="S"?1:d==="N"?-1:0,q=H.position.clone();H.rotation.y=Math.atan2(dx,dz);
      S.tween(360,function(e,k){var w=Math.sin(k*Math.PI);H.position.x=q.x+dx*.25*w;H.position.z=q.z+dz*.25*w;H.rotation.z=Math.sin(k*Math.PI*6)*.15},function(){H.rotation.z=0})},
    win:function(){done=true;burst(S,new T3.Vector3(tp.x,1,tp.z),["💰","✨","⭐","✨","💎"]);S.after(310,function(){S.tween(700,function(e,k){coin.position.y=1.05+e*1.2;setS(coin,1+e);coin.material.opacity=1-k*k;H.position.y=.44+Math.sin(k*Math.PI)*.6})})},
    dispose:function(){S.dispose()}}}
G3.kaart=function(c,x){var c2={},k;for(k in c)c2[k]=c[k];c2._v3=mapView;MW.Speel.games.kaart(c2,x)};

/* ================= tandwiel: echte tandwielen die in elkaar grijpen ================= */
G3.tandwiel=function(c,x){var I=MW.Speel._i,k=0,last=0,rng=c.n||{k:[2,3],"3":[2,3],"4":[2,4],"5":[3,5],"7":[3,6]}[x.tier],N=10,D=1.74;
  x.el.innerHTML='<div class="sp-3h"></div><div class="sp-two2 tx"><button type="button" data-a="1">↻<small>'+x.t.cw+'</small></button><button type="button" data-a="0">↺<small>'+x.t.ccw+'</small></button></div>';
  var S=new Stage(x.el.firstChild,225,{cls:"night",fov:40});if(S.dead)return MW.Speel.games.tandwiel(c,x);
  var bts=[].slice.call(x.el.querySelectorAll(".sp-two2 button")),gears=[],spin=0,on=false,arrow=null,qm=null;
  S.frame(function(T,dt){if(on)spin+=dt*2.3;gears.forEach(function(g,i){g.rotation.z=(i%2?1:-1)*spin+(i%2?Math.PI/N:0)});if(arrow)arrow.material.rotation=-T*2.6;if(qm)qm.position.y=1.6+Math.sin(T*3)*.08});
  function round(){gears.forEach(function(g){S.kill(g)});gears=[];if(arrow){S.kill(arrow);arrow=null}if(qm){S.kill(qm);qm=null}on=false;spin=0;
    var n,g=0;do{n=I.ri(x.r,rng[0],rng[1])}while(n===last&&g++<9);last=n;var same=n%2===1,x0=-(n-1)/2*D;
    for(var i=0;i<n;i++){var m=new T3.Mesh(gearGeo(N,.74,1,.34),mat(i===0?0xff6b6b:i===n-1?0x4d96ff:0xc3cbdd));m.position.set(x0+i*D,0,0);var hub=cy(.2,.2,.44,12,0x2b3a67,0,0,0);hub.rotation.x=Math.PI/2;m.add(hub);
      for(var h=0;h<4;h++){var dot=cy(.085,.085,.38,8,h?0x2b3a67:0xffffff,Math.cos(h*Math.PI/2)*.46,Math.sin(h*Math.PI/2)*.46,0);dot.rotation.x=Math.PI/2;m.add(dot)}S.scene.add(m);gears.push(m)}
    arrow=sprite({t:"↻",plate:false,col:"#ffffff",s:1});arrow.position.set(x0,1.55,.3);S.scene.add(arrow);
    qm=sprite({t:"?",plate:true,bg:"#4d96ff",bd:"#ffffff",col:"#ffffff",s:.7});qm.position.set(x0+(n-1)*D,1.6,.3);S.scene.add(qm);
    S.cam.position.set(0,.55,3.4+n*1.32);S.cam.lookAt(0,.38,0);x.ask(c.q||x.t.tandQ);
    bts.forEach(function(bt){bt.classList.remove("sp-ok","sp-no");var good=(bt.dataset.a==="1")===same;x.mark(bt,good?"1":false);bt.onclick=function(){if(x.lock)return;
      if(good){on=true;x.ok(bt);x.cheer();if(qm){var p=qm.position.clone();S.kill(qm);qm=null;burst(S,p,["✨","⭐","✨"])}x.win(function(){++k>=x.R?x.end():round()},1900)}
      else{x.bad(bt);S.tween(380,function(e,kk){gears.forEach(function(gg){gg.position.y=Math.sin(kk*Math.PI*6)*.06})})}}})}
  round()};

/* ================= wip: de hefboom met echte blokken ================= */
G3.wip=function(c,x){var I=MW.Speel._i,ri=I.ri,zwaar=c.m==="zwaar"||(c.m==null&&(x.tier==="k"||x.tier==="3")),spiegel=c.m==="spiegel"||(c.m==null&&x.tier==="4"),k=0,last="",SL=.98;
  x.el.innerHTML='<div class="sp-3h"></div>'+(zwaar?'<div class="sp-two2"><button type="button" data-s="l">⬅️</button><button type="button" data-s="r">➡️</button></div>':'');
  var S=new Stage(x.el.firstChild,zwaar?215:270,{cls:"meadow",fov:42});if(S.dead)return MW.Speel.games.wip(c,x);
  S.scene.add(cy(5.2,5.6,.4,22,0x8bd17c,0,-.2,0));var piv=cy(.06,.62,.86,4,0x2b3a67,0,.43,0);piv.rotation.y=Math.PI/4;S.scene.add(piv);
  var B=new T3.Group();B.position.set(0,.93,0);S.scene.add(B);B.add(bx(7,.14,1,0xb9793f,0,0,0));
  [1,2,3].forEach(function(i){[-1,1].forEach(function(sd){B.add(cy(.3,.3,.03,16,0xe9c48f,sd*i*SL,.085,0));var lb=sprite({t:String(i),plate:false,col:"#7a5230",s:.36});lb.position.set(sd*i*SL,.12,.66);B.add(lb)})});
  S.cam.position.set(0,4.3,zwaar?6.2:6.7);S.cam.lookAt(0,zwaar?.85:1.3,0);
  var rot=0,things=[],pins=[],loose=null,fl=false;
  function stack(nb,col){var g=new T3.Group();for(var i=0;i<nb;i++)g.add(bx(.5,.34,.5,col,0,.17+i*.36,0));return g}
  function tilt(to,ms,done){var from=rot;rot=to;S.tween(ms||600,function(e){B.rotation.z=from+(to-from)*e},done,back)}
  function clear(){things.forEach(function(g){if(g.parent)g.parent.remove(g);S.kill(g)});things=[];pins.forEach(function(b){S.unpin(b)});pins=[];if(loose){if(loose.parent)loose.parent.remove(loose);S.kill(loose);loose=null}fl=false}
  S.frame(function(T){if(fl&&loose)loose.position.y=3.15+Math.sin(T*2.4)*.07});
  function round(){clear();var L,a,Rw,b,g=0,key;
    do{if(zwaar){a=b=2;L=ri(x.r,1,x.tier==="k"?4:6);do{Rw=ri(x.r,1,x.tier==="k"?4:6)}while(Rw===L)}
      else if(spiegel){L=Rw=ri(x.r,1,4);a=b=ri(x.r,1,3)}
      else{do{b=ri(x.r,1,3);Rw=ri(x.r,1,4);a=ri(x.r,1,3);L=Rw*b/a}while(L!==Math.floor(L)||L>6||(a===b&&g++<20))}
      key=L+"."+a+"."+Rw+"."+b}while(key===last&&g++<30);last=key;
    var ls=stack(L,0xff8c42);ls.position.set(-a*SL,.07,0);B.add(ls);things.push(ls);B.rotation.z=rot=0;
    if(zwaar){var rs=stack(Rw,0x4d96ff);rs.position.set(b*SL,.07,0);B.add(rs);things.push(rs);x.ask(x.t.wipQ0);var ans=L>Rw?"l":"r";
      [].forEach.call(x.el.querySelectorAll(".sp-two2 button"),function(bt){bt.classList.remove("sp-ok","sp-no");x.mark(bt,bt.dataset.s===ans?"1":false);bt.onclick=function(){if(x.lock)return;
        if(bt.dataset.s===ans){tilt(ans==="l"?.2:-.2,700);x.ok(bt);x.cheer();x.win(function(){++k>=x.R?x.end():round()},1350)}else x.bad(bt)}});return}
    tilt(.2,500);loose=stack(Rw,0x4d96ff);loose.position.set(2.3,3.15,0);S.scene.add(loose);fl=true;var home=loose.position.clone(),busy=false;x.ask(c.q||x.t.wipQ);
    [1,2,3].forEach(function(i){var an=new T3.Object3D();an.position.set(i*SL,.32,0);B.add(an);things.push(an);var bt=btn("sm","");bt.setAttribute("aria-label",String(i));if(i===b)x.mark(bt);S.pin(an,bt,0);pins.push(bt);
      bt.onclick=function(){if(x.lock||busy||!loose)return;busy=true;fl=false;var wp=new T3.Vector3();an.getWorldPosition(wp);var from=loose.position.clone(),me=loose;
        S.tween(380,function(e,kk){me.position.set(from.x+(wp.x-from.x)*e,from.y+(wp.y-.25-from.y)*e+Math.sin(kk*Math.PI)*.5,0)},function(){S.scene.remove(me);me.position.set(i*SL,.07,0);B.add(me);
          if(i===b){pins.forEach(function(q){S.unpin(q)});pins=[];loose=null;things.push(me);tilt(0,800);x.ok();x.cheer();burst(S,new T3.Vector3(0,2.5,.5),["⭐","✨","⭐"]);x.win(function(){++k>=x.R?x.end():round()},1500)}
          else{x.bad(bt);tilt(Rw*i>L*a?-.2:.2,500,function(){S.after(420,function(){if(loose!==me)return;B.remove(me);me.position.copy(home);S.scene.add(me);fl=true;tilt(.2,450);busy=false})})}})}})}
  round()};

/* ================= kompas: de windroos als echt kompas ================= */
G3.kompas=function(c,x){var I=MW.Speel._i,eight=c.d8!=null?c.d8:(x.tier==="5"||x.tier==="7"),KEYS=eight?["N","NE","E","SE","S","SW","W","NW"]:["N","E","S","W"],k=0,last="",lab=c.lab!=null?c.lab:(x.tier==="k"||x.tier==="3"),n=KEYS.length,W4=["N","E","S","W"];
  x.el.innerHTML="";var S=new Stage(x.el,300,{cls:"sea",fov:46});if(S.dead)return MW.Speel.games.kompas(c,x);
  var sea=mesh(new T3.PlaneGeometry(60,60),0x3fa9f5,0,-.6,0);sea.rotation.x=-Math.PI/2;S.scene.add(sea);
  S.scene.add(cy(3.05,3.2,.5,40,0x2b3a67,0,-.25,0));S.scene.add(cy(2.8,2.8,.52,40,0xfffaf0,0,-.24,0));var ring=mesh(new T3.TorusGeometry(2.92,.13,8,44),0xf5b800,0,.03,0);ring.rotation.x=Math.PI/2;S.scene.add(ring);
  for(var i=0;i<16;i++){var a=i/16*Math.PI*2,tk=bx(.07,.03,i%4?.22:.42,i%4?0x9aa5c8:0x2b3a67,Math.sin(a)*2.45,.035,-Math.cos(a)*2.45);tk.rotation.y=-a;S.scene.add(tk)}
  var Nd=new T3.Group();Nd.position.y=.2;var nn=cn(.26,1.75,4,0xff6b6b,0,0,-.88);nn.rotation.x=-Math.PI/2;nn.scale.z=.3;Nd.add(nn);var ss=cn(.26,1.75,4,0x2b3a67,0,0,.88);ss.rotation.x=Math.PI/2;ss.scale.z=.3;Nd.add(ss);Nd.add(mesh(new T3.SphereGeometry(.2,12,8),0xf5b800,0,.05,0));S.scene.add(Nd);
  var H=null;if(c.draai){H=hero(0xff8a3d);H.scale.setScalar(.85);H.position.set(0,.62,0);S.scene.add(H);Nd.visible=false}
  S.cam.position.set(0,6.5,5.7);S.frame(function(T){S.cam.position.x=Math.sin(T*.4)*.4;S.cam.lookAt(0,0,.4);sea.material.color.setHSL(.57,.8,.56+Math.sin(T*.9)*.02)});
  var items=[];
  function round(){items.forEach(function(q){S.unpin(q.b);S.kill(q.sp)});items=[];var ans,q,tt=0;
    if(c.draai){var a0=I.ri(x.r,0,3);tt=I.pick([1,2,3],x.r);ans=W4[(a0+tt)%4];q=x.t.draaiQ.replace("{a}",x.t.wind[W4[a0]]).replace("{t}",x.t.turn[tt]);if(H)H.rotation.y=Math.PI-a0*Math.PI/2}
    else{var g=0;do{ans=I.pick(KEYS,x.r)}while(ans===last&&g++<9);q=(c.q||x.t.kompasQ).replace("{d}",x.t.wind[ans])}last=ans;
    KEYS.forEach(function(d,i){var ang=i/n*Math.PI*2,show=lab||d==="N",small=d.length>1,sp=sprite({t:show?x.t.windL[d]:" ",plate:true,bg:d==="N"?"#ff6b6b":small?"#8fb8ff":"#4d96ff",bd:"#ffffff",col:"#ffffff",s:small?.6:.82});
      sp.position.set(Math.sin(ang)*2.05,.62,-Math.cos(ang)*2.05);S.scene.add(sp);var b=btn(small?"sm":"");b.setAttribute("aria-label",x.t.wind[d]);if(d===ans)x.mark(b);S.pin(sp,b,0);items.push({sp:sp,b:b});
      b.onclick=function(){if(x.lock)return;var from=Nd.rotation.y,dd=((-ang-from+Math.PI)%(Math.PI*2)+Math.PI*2)%(Math.PI*2)-Math.PI;S.tween(450,function(e){Nd.rotation.y=from+dd*e},null,back);
        if(d===ans){x.ok();x.cheer();burst(S,sp.position.clone().setY(1.3),["⭐","✨","⭐"]);
          if(!show){var s2=sprite({t:x.t.windL[d],plate:true,bg:"#6bcb77",bd:"#ffffff",col:"#ffffff",s:small?.6:.82});s2.position.copy(sp.position);sp.visible=false;S.scene.add(s2);items.push({sp:s2,b:document.createElement("i")})}
          if(H){var r0=H.rotation.y,dr=tt===3?Math.PI/2:-tt*Math.PI/2;S.tween(750,function(e,kk){H.rotation.y=r0+dr*e;H.position.y=.62+Math.sin(kk*Math.PI)*.25})}
          x.win(function(){++k>=x.R?x.end():round()},H?1300:950)}
        else x.bad(b)}});
    x.ask(q)}
  round()};

/* ================= bit: lampjes die echt gaan branden ================= */
G3.bit=function(c,x){var I=MW.Speel._i,tel=c.m==="tel"||(c.m==null&&(x.tier==="k"||x.tier==="3")),nb=c.n||{k:4,"3":5,"4":3,"5":4,"7":5}[x.tier],k=0,last=-1,tg=0,st=[],L=[],D=1.3;
  x.el.innerHTML='<div class="sp-3h"></div><div class="sp-bitsum">'+(tel?'':'= <b>0</b>')+'</div>';var S=new Stage(x.el.firstChild,205,{cls:"night",fov:40});if(S.dead)return MW.Speel.games.bit(c,x);
  var sum=x.el.querySelector(".sp-bitsum b"),x0=-(nb-1)/2*D;S.scene.add(bx(nb*D+.9,.7,1.7,0x2b3a67,0,-.35,0));
  function val(){var s=0;for(var j=0;j<nb;j++)if(st[j])s+=tel?1:1<<(nb-1-j);return s}
  function paint(){L.forEach(function(q,j){q.bulb.material.color.setHex(st[j]?0xffe27a:0x59618a);q.bulb.material.emissive.setHex(st[j]?0xb08a00:0);q.gl.material.opacity=st[j]?.95:0});if(sum)sum.textContent=val();
    var on=val(),done=false;L.forEach(function(q,j){var w=tel?(on<tg?!st[j]:on>tg?!!st[j]:false):((!!st[j])!==!!(tg&(1<<(nb-1-j))));if(w&&!done){x.mark(q.b,"1");done=true}else x.mark(q.b,false)})}
  for(var i=0;i<nb;i++)(function(i){var g=new T3.Group(),v=1<<(nb-1-i);g.position.set(x0+i*D,0,0);g.add(cy(.2,.27,.32,10,0x9aa5c8,0,.16,0));var bulb=mesh(new T3.SphereGeometry(.44,14,10),0x59618a,0,.76,0);g.add(bulb);
    var gl=glow("rgba(255,222,90,1)",2.4);gl.position.set(0,.78,.12);gl.material.opacity=0;g.add(gl);if(!tel){var lb=sprite({t:String(v),plate:false,col:"#ffffff",s:.86});lb.position.set(0,-.33,.9);g.add(lb)}
    S.scene.add(g);var b=btn("sm");b.setAttribute("aria-label",tel?String(i+1):String(v));S.pin(bulb,b,0);st.push(0);L.push({bulb:bulb,gl:gl,b:b});
    b.onclick=function(){if(x.lock)return;st[i]=st[i]?0:1;S.tween(200,function(e,kk){bulb.scale.setScalar(1+.15*Math.sin(kk*Math.PI))});paint();try{navigator.vibrate&&navigator.vibrate(8)}catch(e){}
      if(val()===tg){x.ok();x.cheer();x.win(function(){++k>=x.R?x.end():round()},1000)}}})(i);
  S.cam.position.set(0,1.5,5.3+nb*.44);S.cam.lookAt(0,.3,0);
  function round(){var g=0;do{tg=tel?I.ri(x.r,1,nb):I.ri(x.r,1,(1<<nb)-1)}while(tg===last&&g++<9);last=tg;for(var j=0;j<nb;j++)st[j]=0;paint();x.ask((tel?(c.q||x.t.bitQ0):(c.q||x.t.bitQ)).replace("{n}",tg))}
  round()};

/* ================= vang: de goede dingen uit de lucht tikken ================= */
G3.vang=function(c,x){var I=MW.Speel._i,need=c.n||{k:5,"3":6,"4":8,"5":8,"7":8}[x.tier],got=0,good=c.good.map(I.opt),bad=c.bad.map(I.opt),slow=x.tier==="k"?9:x.tier==="3"?7.5:6,since=0,lane=0,live=[];
  x.el.innerHTML='<div class="sp-3h"></div><div class="sp-bar"><i></i></div>';var S=new Stage(x.el.firstChild,285,{cls:"meadow",fov:50});if(S.dead)return MW.Speel.games.vang(c,x);
  var bar=x.el.querySelector(".sp-bar i");S.scene.add(cy(10,10.5,.5,22,0x8bd17c,0,-.25,-2.5));
  [[-5.2,-4],[5.4,-3.5],[-3.4,-6],[3.6,-6.5]].forEach(function(q,i){S.scene.add(cy(.12,.16,.9,6,0x8a5a2b,q[0],.45,q[1]));S.scene.add(cn(.85,1.7,7,i%2?0x3fae5a:0x56c271,q[0],1.65,q[1]))});
  S.cam.position.set(0,2.7,7.4);S.cam.lookAt(0,2.5,0);
  function spawn(){if(!x.alive()||got>=need)return;var isG=since>=2||x.r()<.5;since=isG?0:since+1;var o=I.pick(isG?good:bad,x.r);lane=(lane+1+Math.floor(x.r()*2))%4;
    var lab=x.tier!=="k"||!o.e,sp=sprite({e:o.e,t:lab?o.t:"",plate:true,s:1.22}),px=(lane-1.5)*1.5+(x.r()-.5)*.4,b=btn("");sp.position.set(px,-.3,-x.r()*2.4);S.scene.add(sp);S.pin(sp,b,0);b.setAttribute("aria-label",o.t||o.e);if(isG)x.mark(b);
    var q={sp:sp,b:b,t:0,dur:(slow+x.r()*2)*.85,px:px,ph:x.r()*6,dead:false};live.push(q);
    b.onclick=function(){if(x.lock||q.dead)return;
      if(isG){q.dead=true;b.removeAttribute("data-ok");S.unpin(b);x.ok();got++;bar.style.width=Math.round(got/need*100)+"%";burst(S,sp.position.clone(),["✨","⭐","✨"]);S.tween(300,function(e){setS(sp,1+e*.6);sp.material.opacity=1-e},function(){S.kill(sp)});if(got>=need){x.cheer();x.win(x.end,900)}}
      else{x.bad(b);S.tween(350,function(e,kk){sp.material.rotation=Math.sin(kk*Math.PI*4)*.3},function(){sp.material.rotation=0})}};
    x.later(spawn,x.tier==="k"?1500:1150)}
  S.frame(function(T,dt){for(var i=live.length-1;i>=0;i--){var q=live[i];if(q.dead){live.splice(i,1);continue}q.t+=dt;var kk=q.t/q.dur;q.sp.position.y=-.3+kk*7.2;q.sp.position.x=q.px+Math.sin(T*1.3+q.ph)*.25;if(kk>=1){q.dead=true;S.unpin(q.b);S.kill(q.sp);live.splice(i,1)}}});
  x.ask(c.q);x.later(spawn,x.voice()?1200:200)};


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
    /* de kist wiebelt en wacht tot hij wordt opengetikt (na een paar tellen gaat hij vanzelf open) */
    var opened=false,b=btn("big"),tip=sprite({e:"👆",plate:false,s:.9});tip.position.set(0,2.5,.4);S.scene.add(tip);if(window.MW_SPEEL_TEST)b.setAttribute("data-ok","1");S.pin(C,b,.7);
    S.frame(function(T){if(!opened){tip.position.y=2.45+Math.abs(Math.sin(T*4))*.3;C.rotation.z=Math.sin(T*9)*.035}});
    function open(ev){if(ev&&ev.stopPropagation)ev.stopPropagation();if(opened)return;opened=true;S.unpin(b);S.kill(tip);C.rotation.z=0;
      S.tween(650,function(e){lid.rotation.x=-1.9*e;S.cam.position.z=7.4-1.9*e;S.cam.position.y=3.4-.5*e},function(){try{o.beep&&o.beep(784,.12);setTimeout(function(){o.beep&&o.beep(1047,.22)},120)}catch(e){}
        burst(S,new T3.Vector3(0,1.6,.2),["✨","⭐","✨","💫","⭐"]);
        S.tween(900,function(e,kk){star.position.y=1+1.5*e;star.userData.s=.1+1.3*e;setS(star,1);star.material.rotation=(1-e)*6;gl.scale.setScalar(.1+5.5*e);gl.material.opacity=1-.35*kk},function(){S.after(650,fin)},eout)},back)}
    b.onclick=open;S.after(2600,open)},eout)}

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

/* ================= per spel een bouwsel in het midden van het eiland (opening en slot) ================= */
/* tick(T,ok): ok=false is de opening (het gaat mis rond T=1,6), ok=true is het slot (alles doet het weer) */
var LAND={};
function school(kind){var g=new T3.Group();g.add(bx(2.6,1.3,1.5,0xffe6b3,0,.65,0));var rf=roof(2.95,1.85,.85,0xc0503a);rf.position.y=1.72;g.add(rf);
  g.add(bx(.46,.7,.06,0x7a5230,0,.35,.77));[-.85,.85].forEach(function(xx){g.add(bx(.42,.42,.06,0x9bd0ff,xx,.78,.77))});
  g.add(disc(.36,kind===0?0x2b3a67:0xffffff,0,1.7,.6));g.userData.h=2.1;return g}
LAND.rk=function(){return school(1)};
LAND.kl=function(){var g=school(0);g.add(bx(.5,.7,.5,0xffe6b3,.9,2.2,-.2));var r=roof(.7,.7,.5,0xc0503a);r.position.set(.9,2.8,-.2);g.add(r);g.userData.h=3;return g};
LAND.vm=function(){var g=new T3.Group();[-.9,0,.9].forEach(function(xx){g.add(mesh(new T3.TorusGeometry(.42,.06,6,14,Math.PI),0x9aa5c8,xx,.02,-.6))});
  var L=new T3.Group();L.add(bx(1.2,1,.55,0xf5b800,0,.5,0));var sh=mesh(new T3.TorusGeometry(.4,.11,8,16,Math.PI),0xc9d2e3,0,1,0);L.add(sh);var kh=cy(.11,.11,.06,10,0x2b3a67,0,.55,.29);kh.rotation.x=Math.PI/2;L.add(kh);L.position.set(0,.05,.2);g.add(L);
  g.userData.h=1.6;g.userData.tick=function(T,ok){sh.position.y=ok?1.25:1;sh.rotation.y=ok?.9:0};return g};
LAND.nt=function(){var g=new T3.Group();[[.95,.5,.25],[.85,.5,.72],[.65,.45,1.16],[.38,.35,1.52]].forEach(function(q,i){g.add(cy(q[0]*.8,q[0],q[1],12,i%2?0xf2b705:0xffc933,0,q[2],0))});g.add(disc(.2,0x5a3a10,0,.4,.97));
  [[-1.5,.4],[1.5,-.2],[-1.2,-.9],[1.3,.9]].forEach(function(q,i){g.add(cy(.04,.04,.7,5,0x3fae5a,q[0],.35,q[1]));g.add(mesh(new T3.SphereGeometry(.2,8,6),[0xff6b6b,0xffd23f,0xff9f43,0xb983ff][i],q[0],.78,q[1]))});g.userData.h=1.8;return g};
LAND.tl=function(){var g=new T3.Group();g.add(cy(.12,.14,1,8,0x7a5230,0,.5,0));g.add(bx(1.3,.8,.8,0xe0584f,0,1.4,0));var top=cy(.4,.4,1.3,14,0xe0584f,0,1.8,0);top.rotation.z=Math.PI/2;g.add(top);
  g.add(bx(.7,.08,.04,0x13304f,0,1.55,.41));g.add(bx(.06,.5,.06,0xffd23f,.72,1.75,0));g.add(bx(.3,.2,.04,0xffd23f,.86,1.9,0));var en=bx(.7,.46,.05,0xffffff,-.3,.95,.95);en.rotation.x=-.5;en.rotation.z=.3;g.add(en);g.userData.h=2.3;return g};
LAND.tr=function(){var g=new T3.Group();g.add(mesh(new T3.TorusGeometry(1.15,.16,10,30),0xf5b800,0,1.4,0));var in1=disc(1.05,0x4d96ff,0,1.4,0,{transparent:true,opacity:.5,side:T3.DoubleSide});g.add(in1);g.add(bx(1.7,.2,.9,0x9aa5c8,0,.1,0));
  var sw=sprite({e:"🌀",plate:false,s:1.5});sw.position.set(0,1.4,.06);g.add(sw);g.userData.h=2.6;g.userData.tick=function(T){sw.material.rotation=-T*1.6;in1.material.opacity=.4+.2*Math.sin(T*3)};return g};
LAND.en=function(){var g=new T3.Group();g.add(bx(1.5,1.1,1.5,0xe0584f,0,.55,0));var r=roof(1.95,1.95,.8,0x7a5230);r.position.y=1.5;g.add(r);g.add(disc(.36,0x2b1a0a,0,.5,.76));g.add(bx(.72,.5,.02,0x2b1a0a,0,.25,.76));
  var bone=new T3.Group();bone.add(cy(.07,.07,.6,6,0xffffff,0,0,0));[-1,1].forEach(function(sd){[-.08,.08].forEach(function(zz){bone.add(mesh(new T3.SphereGeometry(.1,6,5),0xffffff,zz,sd*.3,0))})});bone.rotation.z=Math.PI/2;bone.rotation.y=.5;bone.position.set(1.35,.14,.75);g.add(bone);g.userData.h=1.9;return g};
LAND.kk=function(){var g=new T3.Group();g.add(bx(1.4,2.3,1.2,0xb9793f,0,1.15,0));var r=roof(2,1.75,.9,0x7a3b2e);r.position.y=2.75;g.add(r);g.add(disc(.5,0xfffaf0,0,1.25,.61));var h1=bx(.05,.36,.02,0x13304f,0,1.4,.63),h2=bx(.26,.05,.02,0xe0584f,.11,1.25,.63);g.add(h1);g.add(h2);
  g.add(bx(.44,.44,.04,0x3a2a14,0,2.05,.61));var pend=new T3.Group();pend.position.set(0,.66,.64);pend.add(bx(.04,.5,.02,0xf5b800,0,-.25,0));pend.add(disc(.12,0xf5b800,0,-.52,.01));g.add(pend);
  g.userData.h=3.2;g.userData.tick=function(T,ok){var run=ok||T<1.6;pend.rotation.z=run?Math.sin(T*3)*.4:.12;h1.visible=h2.visible=run};return g};
LAND.vk=function(){var g=new T3.Group();g.add(bx(4.2,.06,1.7,0x5c6470,0,.03,0));for(var i=-2;i<=2;i++)g.add(bx(.4,.02,1.4,0xffffff,i*.75,.07,0));
  g.add(cy(.07,.07,2,6,0x2b3a67,1.9,1,-1.1));g.add(bx(.44,1.1,.36,0x1c2440,1.9,2.2,-1.1));var Ls=[0xff3b3b,0xffb020,0x3fdc6a].map(function(c,i){var b=mesh(new T3.SphereGeometry(.13,8,6),c,1.9,2.52-i*.32,-.9);g.add(b);return b});
  g.userData.h=2.6;g.userData.tick=function(T){var on=Math.floor(T*.9)%3;Ls.forEach(function(b,i){b.material.emissive.setHex(i===on?[0xaa0000,0xaa6600,0x008833][i]:0);b.scale.setScalar(i===on?1.3:1)})};return g};
LAND.ko=function(){var g=new T3.Group(),C=[0xff6b6b,0xffd23f,0x4d96ff,0x6bcb77];g.add(cy(.09,.11,2.4,8,0x7a5230,0,1.2,0));
  [0,1,2,3].forEach(function(i){var b=new T3.Group();b.add(bx(.9,.26,.07,C[i],.55,0,0));var tip=cn(.2,.26,4,C[i],1.08,0,0);tip.rotation.z=-Math.PI/2;tip.scale.z=.3;b.add(tip);b.rotation.y=i*Math.PI/2;b.position.y=2.2-i*.36;g.add(b)});
  var ch=new T3.Group();ch.add(bx(.7,.42,.5,0x9a5b2a,0,.21,0));ch.add(bx(.74,.14,.54,0xb06a32,0,.49,0));ch.add(bx(.14,.58,.52,0xf5b800,0,.28,0));ch.position.set(1.2,0,.9);ch.rotation.y=-.4;g.add(ch);g.userData.h=2.5;return g};
LAND.tp=function(){var g=new T3.Group();g.add(bx(2.2,1.4,1.3,0x7d8fb3,0,.7,0));g.add(cy(.22,.26,1,8,0x59618a,-.7,1.9,-.2));var lamp=mesh(new T3.SphereGeometry(.2,8,6),0xffd45c,.5,1.6,0);g.add(lamp);g.add(bx(.5,.3,.05,0x13304f,-.55,1,.66));
  var g1=new T3.Mesh(gearGeo(10,.42,.56,.16),mat(0xf5b800));g1.position.set(.35,.8,.74);g.add(g1);var g2=new T3.Mesh(gearGeo(8,.3,.42,.16),mat(0xe0584f));g2.position.set(1.07,.4,.74);g.add(g2);
  g.userData.h=2.3;g.userData.tick=function(T,ok){var w=ok?T*3:Math.min(T,1.6)*3;g1.rotation.z=-w;g2.rotation.z=w*1.25+.2;lamp.material.emissive.setHex(ok||T<1.6?0x9a7a00:0)};return g};
LAND.rb=function(){var g=new T3.Group(),b=bot();b.scale.setScalar(2.1);g.add(b);g.userData.h=2.5;g.userData.tick=function(T,ok){var run=ok||T<1.6;b.userData.bulb.material.color.setHex(run&&Math.floor(T*4)%2?0xff8a80:0x8a3a36);b.userData.head.rotation.z=run?0:.28;if(ok)b.rotation.y=Math.sin(T*2)*.5};return g};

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
  for(var i=0;i<11;i++){var an=rnd()*6.28,rd=4.6+rnd()*2.8,tx=Math.cos(an)*rd,tz=Math.sin(an)*rd,hh=1.4+rnd()*1.2;S.scene.add(mesh(new T3.CylinderGeometry(.13,.18,.9,6),0x8a5a2b,tx,.45,tz));S.scene.add(mesh(new T3.ConeGeometry(.85,hh,7),i%2?0x3fae5a:0x56c271,tx,.9+hh/2,tz));S.scene.add(mesh(new T3.ConeGeometry(.6,hh*.7,7),i%2?0x56c271:0x6fd389,tx,1.3+hh*.75,tz))}
  [[-4.6,-2,0xff8a80],[4.4,-3,0xffd166],[6.2,-.4,0x9bd0ff],[-3.6,4.2,0xffb3de]].forEach(function(h,i){S.scene.add(mesh(new T3.BoxGeometry(1.5,1.2,1.4),h[2],h[0],.6,h[1]));var rf=mesh(new T3.ConeGeometry(1.25,.9,4),0xc0503a,h[0],1.65,h[1]);rf.rotation.y=Math.PI/4;S.scene.add(rf);S.scene.add(mesh(new T3.BoxGeometry(.34,.6,.05),0x7a5230,h[0],.3,h[1]+.72))});
  var Lm=null;try{Lm=LAND[o.subj]?LAND[o.subj]():null}catch(e){Lm=null}var lh=Lm?(Lm.userData.h||2)*1.4:0;if(Lm)Lm.scale.setScalar(1.4);
  S.scene.add(mesh(new T3.CylinderGeometry(Lm?3.4:1.1,Lm?3.6:1.3,Lm?.24:.5,18),Lm?0xfff3d6:0xffffff,0,Lm?.1:.25,0));if(Lm){Lm.position.y=.22;S.scene.add(Lm)}
  var main=sprite({e:th.m,plate:false,s:Lm?1.5:2.4});main.position.set(0,Lm?lh+1.3:2.1,0);S.scene.add(main);var gl=glow("rgba(255,255,255,.9)",5);gl.position.set(0,Lm?lh+1.1:2,-.3);S.scene.add(gl);
  var fly=th.f.map(function(e,i){var isE=/[^\u0000-ɏ]/.test(e),sp=sprite(isE?{e:e,plate:false,s:1}:{t:e,plate:true,bg:["#ff6b6b","#4d96ff","#6bcb77","#ffb020"][i%4],bd:"#ffffff",col:"#ffffff",s:.85});S.scene.add(sp);return{sp:sp,a:i/th.f.length*6.28,r:3+(i%3)*1.3,h:2.6+(i%4)*.9,v:.25+(i%3)*.08}});
  [[-14,9,-20],[10,11,-26],[18,8,-8],[-22,11,-14]].forEach(function(p,i){var cl=new T3.Group();[[0,0,0,1.6],[1.4,.2,0,1.2],[-1.3,.1,.2,1.1]].forEach(function(q){cl.add(mesh(new T3.SphereGeometry(q[3],8,6),0xffffff,q[0],q[1],q[2]))});cl.position.set(p[0],p[1],p[2]);S.scene.add(cl);S.frame(function(T){cl.position.x=p[0]+Math.sin(T*.1+i)*2})});
  S.frame(function(T){var k=Math.min(1,T/6.5),e=eio(k),ang=-1.5+2.1*e+Math.max(0,T-6.5)*.07,R=31-16.5*e,Y=17-10.5*e;S.cam.position.set(Math.sin(ang)*R,Y,Math.cos(ang)*R);S.cam.lookAt(0,1.4+.4*e,0);
    main.position.y=(Lm?lh+1.3:2.1)+Math.sin(T*1.6)*.15;gl.material.opacity=.55+.25*Math.sin(T*2);
    /* het verhaal in beeld: rond T=1,6 gaat het mis en vliegt alles uit het bouwsel weg, daarna cirkelt het om het eiland */
    var h0=lh*.55+.5;fly.forEach(function(f,i){var tt=T-1.7-i*.11,e=tt<=0?0:eout(Math.min(1,tt/1.1)),a=f.a+T*f.v;f.sp.visible=tt>0;f.sp.position.set(Math.cos(a)*f.r*e,h0+(f.h-h0)*e+Math.sin(T*1.3+i)*.35*e,Math.sin(a)*f.r*e);setS(f.sp,Math.min(1,.25+e*1.1))});
    if(Lm){Lm.rotation.z=T>1.45&&T<2.3?Math.sin((T-1.45)*32)*.045:0;if(Lm.userData.tick)Lm.userData.tick(T,false)}});
  setTimeout(function(){ov.classList.add("on");if(o.voice)o.speak(o.text,o.lang)},900)}

/* ================= slotfilmpje (groep 4 t/m 8): alle sleutels vliegen samen, het bouwsel komt terug ================= */
function outro(o){var th=THEME[o.subj]||THEME.rk,t=o.t,ov=document.createElement("div"),fin=false;ov.className="sp-cine out";
  ov.innerHTML='<div class="cv"></div><button type="button" class="skip">'+t.cineSkip+' ✕</button><div class="cap"><h2></h2></div>';ov.querySelector("h2").textContent=o.text||"";document.body.appendChild(ov);
  var host=ov.querySelector(".cv"),S=new Stage(host,Math.round((window.innerHeight||700)*.72),{cls:"night",fov:46});
  function close(){if(fin)return;fin=true;try{if(!S.dead)S.dispose()}catch(e){}if(ov.parentNode)ov.parentNode.removeChild(ov);try{o.done&&o.done()}catch(e){console.error(e)}}
  ov.querySelector(".skip").onclick=close;if(S.dead)return close();
  S.scene.add(cy(5,5.4,.4,22,0x7a5cc7,0,-.2,0));
  var real=!!(o.keys&&o.keys.length),keys=(real?o.keys:th.f).slice(0,12),orb=glow("rgba(255,240,170,1)",.3);orb.position.set(0,2,0);S.scene.add(orb);
  var ks=keys.map(function(kx,i){var sp=sprite(real?{e:"🗝️",t:String(kx).slice(0,10),plate:true,s:1}:{e:String(kx),plate:false,s:.9});S.scene.add(sp);return{sp:sp,a:i/keys.length*Math.PI*2,h:2+((i%3)-1)*.55,k:0}});
  var camR=13,camY=4.6,osz=.3;
  S.frame(function(T){S.cam.position.set(Math.sin(T*.3)*1.6,camY,camR);S.cam.lookAt(0,2,0);
    ks.forEach(function(q,i){var tt=T-.9-i*.22,e=tt<=0?0:Math.min(1,tt/.75),ee=e*e,a=q.a+T*1.1+ee*3,R=2.7*(1-ee);q.sp.visible=e<1;q.sp.position.set(Math.cos(a)*R,q.h+(2-q.h)*ee+Math.sin(T*2+i)*.15*(1-ee),Math.sin(a)*R);setS(q.sp,1-ee*.85);
      if(e>=1&&!q.k){q.k=1;osz+=.5;try{o.beep&&o.beep(520+i*45,.07)}catch(er){}}});
    if(osz>0)orb.scale.setScalar(osz+Math.sin(T*8)*.08)});
  var total=.9+keys.length*.22+.85;
  S.after(total*1000,function(){if(fin)return;try{o.beep&&o.beep(660,.15);setTimeout(function(){o.beep&&o.beep(990,.3)},160);o.buzz&&o.buzz([60,40,200])}catch(e){}
    var Lm=null;try{Lm=LAND[o.subj]?LAND[o.subj]():null}catch(e){Lm=null}var main=sprite({e:th.m,plate:false,s:.2}),ry=glow("rgba(255,255,255,.95)",2);ry.position.set(0,2,-.5);S.scene.add(ry);
    if(Lm){Lm.position.set(0,.02,0);Lm.scale.setScalar(.01);S.scene.add(Lm);if(Lm.userData.tick)S.frame(function(T){Lm.userData.tick(T,true)})}
    main.position.set(0,Lm?(Lm.userData.h||2)*1.05+1.1:2.2,0);S.scene.add(main);var o0=osz;osz=-1;
    S.tween(900,function(e,k){orb.scale.setScalar(Math.max(.01,o0*(1-k)));orb.material.opacity=1-k;ry.scale.setScalar(2+13*e);ry.material.opacity=1-k*.6;main.userData.s=.2+(Lm?1.15:2.4)*e;setS(main,1);if(Lm)Lm.scale.setScalar(.01+1.04*e);camR=13-2.6*e;camY=4.6-.9*e},function(){
      burst(S,new T3.Vector3(0,3.2,.6),["🎉","⭐","✨","🎉","💫"]);burst(S,new T3.Vector3(-1.8,2.2,.6),["✨","⭐","✨"]);burst(S,new T3.Vector3(1.8,2.2,.6),["✨","⭐","✨"]);ov.classList.add("on");if(o.voice&&o.text)o.speak(o.text,o.lang);
      S.after(o.hold||2400,close)},back)});
  setTimeout(close,(total+9)*1000)}

MW.Speel3D={can:can,ready:ready,games:G3,chest:chest,lock:lock,intro:intro,outro:outro,emblem:function(sj){return (THEME[sj]||{}).m||"⭐"}};
})();

/* MiniMystery – gedeelde 3D- en filmeffecten (9 dec 2026) voor álle wandelingen: de feestwandelingen en Educatie.
   Kellie: "3D-effecten erbij en gaver maken, echt animatic". Dit bestand voegt alleen momenten toe; de spellen zelf en hun eigen filmpjes blijven zoals ze zijn.
     MW.FX.collect(o,cb)  een gevonden ding draait in 3D het beeld in (munt, edelsteen, ster, kaart, sleutel, hoefijzer, scherf, verkeersbord, tandwiel, codeblok, sneeuwster) en vliegt naar de balk bovenin
     MW.FX.win(o,cb)      het winmoment: vuurwerk en een gouden beker in 3D, sterren en titel erbij
     automatisch          de kaart vliegt filmisch binnen als #play in beeld komt; de openingsfilmpjes (#cine) krijgen een filmkader en een langzame camerabeweging
   three.js (r149, shared/lib) wordt pas geladen als een zaak begint. Geen WebGL, laden mislukt of "minder beweging" aan → het effect wordt overgeslagen en cb loopt meteen.
   Aanraken mag: het gevonden ding draait mee met je vinger en je tikt het aan om het te pakken (gebeurt anders vanzelf); bij de beker schiet elke tik vuurwerk af.
   Uitzetten voor een test: window.MW_NOFX=true. */
(function(){
"use strict";
var MW=window.MW=window.MW||{},T3=null,still=false,FX={};
try{still=matchMedia("(prefers-reduced-motion: reduce)").matches}catch(e){}
var ROOT=(function(){var sc=document.currentScript;return sc&&sc.src?sc.src.replace(/fx3d\.js.*$/,""):"shared/"})();
function can(){if(window.MW_NOFX||still)return false;if(can.v!=null)return can.v;try{var c=document.createElement("canvas");can.v=!!(window.WebGLRenderingContext&&(c.getContext("webgl")||c.getContext("experimental-webgl")))}catch(e){can.v=false}return can.v}
/* één gedeelde lader voor three.js (speel3d.js gebruikt dezelfde wachtrij in window.__mw3) */
function load(cb){var st=window.__mw3||(window.__mw3={s:0,w:[]});
  if(window.THREE){st.s=2;T3=window.THREE;return cb(true)}if(st.s===3)return cb(false);
  st.w.push(function(ok){T3=window.THREE;cb(ok)});if(st.s===1)return;st.s=1;
  function fin(ok){st.s=ok?2:3;st.w.splice(0).forEach(function(f){try{f(ok)}catch(e){console.error(e)}})}
  var s=document.createElement("script");s.src=ROOT+"lib/three.min.js";s.onload=function(){fin(!!window.THREE)};s.onerror=function(){fin(false)};document.head.appendChild(s)}
function eio(k){return k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2}
function eout(k){return 1-Math.pow(1-k,3)}
function ein(k){return k*k*k}
function back(k){var c=1.70158;return 1+(c+1)*Math.pow(k-1,3)+c*Math.pow(k-1,2)}
function lin(k){return k}

/* ---------- opmaak (één keer in de pagina gezet) ---------- */
var CSS=".mwfx{position:fixed;top:0;right:0;bottom:0;left:0;z-index:9500;overflow:hidden;opacity:0;transition:opacity .28s;font-family:'Fredoka','Barlow Condensed','Arial Rounded MT Bold',system-ui,sans-serif;-webkit-tap-highlight-color:transparent;touch-action:none;cursor:pointer;user-select:none;-webkit-user-select:none}"+
".mwfx.on{opacity:1}.mwfx canvas{position:absolute;top:0;right:0;bottom:0;left:0;width:100%!important;height:100%!important;display:block}"+
/* de donkere achtergrond staat los, zodat het ding bij het wegvliegen zichtbaar blijft terwijl het spel eronder terugkomt */
".mwfx.col::before{content:'';position:absolute;top:0;right:0;bottom:0;left:0;background:radial-gradient(circle at 50% 44%,rgba(24,28,70,.62),rgba(6,8,24,.92) 72%);transition:opacity .3s}.mwfx.col.fly::before,.mwfx.fly .mwfx-cap{opacity:0}"+
".mwfx.win{background:radial-gradient(circle at 50% 40%,#2c3187,#0a0d2b 74%)}"+
".mwfx-cap{position:absolute;left:16px;right:16px;bottom:15%;text-align:center;color:#fff;text-shadow:0 2px 14px rgba(0,0,0,.75);pointer-events:none;transition:opacity .25s}"+
".mwfx-cap b{display:block;font-size:clamp(26px,8vw,42px);font-weight:700;line-height:1.1;transform:scale(.6);opacity:0;transition:transform .45s cubic-bezier(.3,1.6,.5,1) .3s,opacity .3s .3s;text-wrap:balance}"+
".mwfx.on .mwfx-cap b{transform:none;opacity:1}"+
".mwfx-cap span{display:block;margin-top:8px;font-size:clamp(15px,4.4vw,21px);font-weight:600;opacity:.9;text-wrap:balance}"+
".mwfx-pips{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin-top:14px}.mwfx-pips i{width:13px;height:13px;border-radius:50%;background:rgba(255,255,255,.25)}"+
".mwfx-pips i.on{background:#ffd45c;box-shadow:0 0 10px #ffd45c}.mwfx-pips i.new{animation:mwfxPip .6s .7s cubic-bezier(.3,1.9,.5,1) both}"+
"@keyframes mwfxPip{from{transform:scale(0)}60%{transform:scale(1.7)}to{transform:scale(1)}}"+
".mwfx-tap{position:absolute;left:50%;top:69%;width:48px;margin-left:-24px;text-align:center;font-size:36px;line-height:1;opacity:0;pointer-events:none;transition:opacity .3s}"+
".mwfx.win .mwfx-tap{left:76%;top:31%}.mwfx.rdy .mwfx-tap{opacity:1;animation:mwfxTap 1s ease-in-out infinite}.mwfx.used .mwfx-tap{opacity:0;animation:none}"+
"@keyframes mwfxTap{0%,100%{transform:translateY(0)}50%{transform:translateY(-12px)}}"+
".mwfx-go{position:absolute;left:50%;bottom:calc(4% + env(safe-area-inset-bottom,0px));min-width:132px;height:54px;margin-left:-66px;padding:0 24px;border:0;border-radius:30px;background:#ffd45c;color:#1a1640;font:700 24px/54px inherit;box-shadow:0 5px 0 #b98a00,0 10px 24px rgba(0,0,0,.4);opacity:0;transform:scale(.6);pointer-events:none;transition:opacity .3s,transform .35s cubic-bezier(.3,1.6,.5,1);-webkit-appearance:none;appearance:none}"+
".mwfx.rdy .mwfx-go{opacity:1;transform:none;pointer-events:auto}.mwfx-go:active{transform:translateY(3px);box-shadow:0 2px 0 #b98a00}"+
".mwfx-st{position:absolute;left:0;right:0;top:8%;text-align:center;font-size:clamp(44px,14vw,70px);letter-spacing:.06em;color:#ffd45c;text-shadow:0 0 18px rgba(255,212,92,.85);pointer-events:none;line-height:1}"+
".mwfx-st i{display:inline-block;font-style:normal;transform:scale(0) rotate(-140deg);opacity:0}"+
".mwfx-st i.on{transform:none;opacity:1;transition:transform .5s cubic-bezier(.3,1.7,.5,1),opacity .2s}.mwfx-st i.off{color:rgba(255,255,255,.22);text-shadow:none}"+
/* de kaart vliegt binnen: schuin van ver, landt plat */
"@keyframes mwfxFly{0%{transform:perspective(1000px) rotateX(60deg) scale(2.2) translateY(20%);opacity:0;filter:blur(3px)}35%{opacity:1}70%{filter:blur(0)}100%{transform:perspective(1000px) rotateX(0deg) scale(1) translateY(0);opacity:1;filter:blur(0)}}"+
"#play.mwfx-fly #kmBox{overflow:hidden}#play.mwfx-fly #kmC,#play.mwfx-fly>#map{animation:mwfxFly 1.5s cubic-bezier(.2,.8,.2,1) both;transform-origin:50% 62%;pointer-events:none}"+
"@keyframes mwfxHud{from{transform:translateY(-40px);opacity:0}to{transform:none;opacity:1}}#play.mwfx-fly #mhud{animation:mwfxHud .6s .9s ease-out both}"+
/* filmkader voor de openingsfilmpjes van de feestwandelingen */
"#cine>#cineC{z-index:0}#cine>#cineT,#cine>#cineX{z-index:3}"+
"#cine:not([hidden])::before{content:'';position:absolute;top:0;right:0;bottom:0;left:0;z-index:1;pointer-events:none;background:radial-gradient(ellipse at 50% 44%,rgba(0,0,0,0) 50%,rgba(0,0,0,.46) 100%);animation:mwfxVig 1.2s ease-out both}"+
"#cine:not([hidden])::after{content:'';position:absolute;left:0;right:0;top:0;height:calc(4.5vh + env(safe-area-inset-top,0px));z-index:2;pointer-events:none;background:#000;animation:mwfxBar .8s ease-out both;box-shadow:0 calc(95.5vh - env(safe-area-inset-top,0px)) 0 0 #000}"+
"@keyframes mwfxVig{from{opacity:0}to{opacity:1}}@keyframes mwfxBar{from{transform:translateY(-100%)}to{transform:none}}"+
"@keyframes mwfxPush{from{transform:scale(1.14)}to{transform:scale(1)}}#cine:not([hidden]):not(.fin)>#cineC{animation:mwfxPush 9s cubic-bezier(.2,.6,.2,1) both;transform-origin:50% 60%}"+
"@media (prefers-reduced-motion:reduce){#play.mwfx-fly #kmC,#play.mwfx-fly>#map,#play.mwfx-fly #mhud,#cine>#cineC{animation:none!important}}";
function css(){if(document.getElementById("mwfxCss"))return;var s=document.createElement("style");s.id="mwfxCss";s.textContent=CSS;document.head.appendChild(s)}

/* ---------- het toneel ---------- */
function Stage(host,o){o=o||{};var S=this,W=host.clientWidth||window.innerWidth||360,H=host.clientHeight||window.innerHeight||640,r;
  try{r=new T3.WebGLRenderer({antialias:true,alpha:true})}catch(e){S.dead=true;return}
  r.setPixelRatio(Math.min(window.devicePixelRatio||1,1.75));r.setSize(W,H);host.insertBefore(r.domElement,host.firstChild);
  S.W=W;S.H=H;S.scene=new T3.Scene();S.cam=new T3.PerspectiveCamera(o.fov||42,W/H,.1,200);S.cam.position.set(0,0,o.z||9);
  S.scene.add(new T3.HemisphereLight(0xffffff,0x7a6a58,.56));var d=new T3.DirectionalLight(0xfff4d6,.78);d.position.set(3,6,8);S.scene.add(d);S.light=d;
  var tw=[],fr=[],raf=0,t0=performance.now(),last=t0,alive=true;
  S.tween=function(ms,fn,done,ease){tw.push({t:0,ms:ms,fn:fn,done:done,e:ease||eio});return S};
  S.after=function(ms,fn){tw.push({t:0,ms:ms,fn:function(){},done:fn,e:lin})};
  S.frame=function(fn){fr.push(fn)};
  function loop(now){if(!alive)return;if(!host.isConnected)return S.dispose();raf=requestAnimationFrame(loop);var dt=Math.min(60,now-last);last=now;var T=(now-t0)/1000,i;
    try{for(i=tw.length-1;i>=0;i--){var a=tw[i];a.t+=dt;var k=Math.min(1,a.t/a.ms);a.fn(a.e(k),k);if(k>=1){tw.splice(tw.indexOf(a),1);if(a.done)a.done()}}
      if(!alive)return;for(i=0;i<fr.length;i++)fr[i](T,dt/1000);if(!alive)return;r.render(S.scene,S.cam)}catch(e){console.error(e);S.dispose();if(o.fail)o.fail()}}
  raf=requestAnimationFrame(loop);
  S.dispose=function(){if(!alive)return;alive=false;cancelAnimationFrame(raf);try{S.scene.traverse(function(m){if(m.geometry)m.geometry.dispose();if(m.material){[].concat(m.material).forEach(function(q){if(q.map)q.map.dispose();q.dispose()})}});r.dispose();if(r.forceContextLoss)r.forceContextLoss();if(r.domElement.parentNode)r.domElement.parentNode.removeChild(r.domElement)}catch(e){}}}
/* schermpunt → plek in de wereld op het vlak z=0 (om iets naar een knop of balk te laten vliegen) */
function worldAt(S,px,py){var v=new T3.Vector3(px/S.W*2-1,-(py/S.H*2-1),.5).unproject(S.cam),d=v.sub(S.cam.position).normalize(),k=-S.cam.position.z/d.z;return S.cam.position.clone().add(d.multiplyScalar(k))}

/* ---------- kleuren en plaatjes ---------- */
function rgb(h){h=String(h||"#888").replace("#","");if(h.length===3)h=h.split("").map(function(c){return c+c}).join("");var n=parseInt(h,16)||0;return[(n>>16)&255,(n>>8)&255,n&255]}
function mix(h,f){var c=rgb(h);return"rgb("+c.map(function(v){return Math.max(0,Math.min(255,Math.round(f<0?v*(1+f):v+(255-v)*f)))}).join(",")+")"}
function rgba(h,a){var c=rgb(h);return"rgba("+c[0]+","+c[1]+","+c[2]+","+a+")"}
function num(h,f){var c=rgb(h);if(f)c=c.map(function(v){return Math.max(0,Math.min(255,Math.round(f<0?v*(1+f):v+(255-v)*f)))});return(c[0]<<16)|(c[1]<<8)|c[2]}
function cvs(w,h){var c=document.createElement("canvas");c.width=w;c.height=h||w;return c}
/* gewone letters eerst: staat een emoji-lettertype vooraan, dan tekent Android er de cijfers mee (breed en grijs) */
var FONT="Fredoka,'Arial Rounded MT Bold',Nunito,'Trebuchet MS',Arial,sans-serif,'Apple Color Emoji','Segoe UI Emoji','Noto Color Emoji'";
function mat(col,sh,flat){return new T3.MeshPhongMaterial({color:num(col),emissive:num(col,-.84),shininess:sh==null?80:sh,specular:0x777777,flatShading:!!flat})}
/* wat er óp het ding staat: een plaatje (canvas of img), een tekst (cijfer, letter) of een emoji; een plaatje dat nog laadt wordt later bijgetekend */
function inside(g,o,cx,cy,r,ink,tx){var im=o.img;if(typeof im==="string"){var el=new Image();el.onload=function(){try{o.img=el;inside(g,o,cx,cy,r,ink,null);tx&&(tx.t.needsUpdate=true)}catch(e){}};el.src=im;im=null}
  if(im&&(im.width||im.naturalWidth)){var iw=im.naturalWidth||im.width,ih=im.naturalHeight||im.height,s=Math.max(2*r/iw,2*r/ih);if(o.fit==="in")s=Math.min(2*r/iw,2*r/ih)*.92;g.save();g.beginPath();g.arc(cx,cy,r,0,7);g.clip();try{g.drawImage(im,cx-iw*s/2,cy-ih*s/2,iw*s,ih*s)}catch(e){}g.restore();return}
  var s2=o.label!=null&&o.label!==""?String(o.label):(o.emoji||"");if(!s2)return;g.textAlign="center";g.textBaseline="middle";var px=Math.round(r*1.5);g.font="700 "+px+"px "+FONT;while(g.measureText(s2).width>r*1.7&&px>14){px-=4;g.font="700 "+px+"px "+FONT}
  if(o.label!=null&&o.label!==""){g.fillStyle="rgba(255,255,255,.55)";g.fillText(s2,cx+2,cy+5);g.fillStyle=ink;g.fillText(s2,cx,cy+2)}else g.fillText(s2,cx,cy+4)}
function tex(c){var t=new T3.CanvasTexture(c);t.anisotropy=4;return t}
function sprite(txt,size,col){var c=cvs(192),g=c.getContext("2d");g.textAlign="center";g.textBaseline="middle";var px=140;g.font="700 "+px+"px "+FONT;while(g.measureText(txt).width>176&&px>16){px-=6;g.font="700 "+px+"px "+FONT}if(col){while(g.measureText(txt).width>158&&px>16){px-=6;g.font="700 "+px+"px "+FONT}g.lineJoin="round";g.lineWidth=Math.max(8,px*.17);g.strokeStyle="rgba(22,16,44,.82)";g.strokeText(txt,96,104);g.fillStyle=col}g.fillText(txt,96,104);
  var sp=new T3.Sprite(new T3.SpriteMaterial({map:tex(c),transparent:true,depthWrite:false}));sp.scale.set(size||1,size||1,1);return sp}
function glow(col,s,a){var c=cvs(128),g=c.getContext("2d"),gr=g.createRadialGradient(64,64,3,64,64,64);gr.addColorStop(0,rgba(col||"#ffe678",a==null?1:a));gr.addColorStop(1,rgba(col||"#ffe678",0));g.fillStyle=gr;g.fillRect(0,0,128,128);
  var sp=new T3.Sprite(new T3.SpriteMaterial({map:tex(c),transparent:true,depthWrite:false,blending:T3.AdditiveBlending}));sp.scale.set(s||3,s||3,1);return sp}
function rays(col,s){var c=cvs(256),g=c.getContext("2d");g.translate(128,128);for(var i=0;i<14;i++){g.rotate(Math.PI*2/14);var gr=g.createLinearGradient(0,0,0,-128);gr.addColorStop(0,rgba(col,.5));gr.addColorStop(1,rgba(col,0));g.fillStyle=gr;g.beginPath();g.moveTo(0,0);g.lineTo(-12,-128);g.lineTo(12,-128);g.closePath();g.fill()}
  var sp=new T3.Sprite(new T3.SpriteMaterial({map:tex(c),transparent:true,depthWrite:false,blending:T3.AdditiveBlending}));sp.scale.set(s||8,s||8,1);return sp}

/* ---------- de dingen ---------- */
var MAKE={};
MAKE.coin=function(o){var col=o.color||"#f5b800",G=new T3.Group(),rim=new T3.Mesh(new T3.CylinderGeometry(1.28,1.28,.22,56,1,true),mat(col,110));rim.rotation.x=Math.PI/2;G.add(rim);
  var c=cvs(256),g=c.getContext("2d"),gr=g.createRadialGradient(96,84,10,128,128,130);gr.addColorStop(0,mix(col,.55));gr.addColorStop(.65,mix(col,0));gr.addColorStop(1,mix(col,-.28));g.fillStyle=gr;g.beginPath();g.arc(128,128,128,0,7);g.fill();
  g.lineWidth=9;g.strokeStyle=mix(col,-.32);g.beginPath();g.arc(128,128,113,0,7);g.stroke();g.lineWidth=3;g.strokeStyle=mix(col,.6);g.beginPath();g.arc(128,128,103,0,7);g.stroke();
  var hold={};inside(g,o,128,128,o.img?98:84,mix(col,-.5),hold);var t=tex(c);hold.t=t;
  [1,-1].forEach(function(s){var f=new T3.Mesh(new T3.CircleGeometry(1.28,56),new T3.MeshPhongMaterial({map:t,emissive:0x1a1300,shininess:100,specular:0x999999}));f.position.z=.11*s;if(s<0)f.rotation.y=Math.PI;G.add(f)});return G};
MAKE.gem=function(o){var col=o.color||"#39e6ff",G=new T3.Group(),m=new T3.Mesh(new T3.OctahedronGeometry(1.2,0),new T3.MeshPhongMaterial({color:num(col),emissive:num(col,-.55),shininess:140,specular:0xffffff,flatShading:true,transparent:true,opacity:.92}));m.scale.y=1.32;G.add(m);
  var core=new T3.Mesh(new T3.OctahedronGeometry(.62,0),new T3.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.38}));core.scale.y=1.32;core.rotation.y=.6;G.add(core);var ed=new T3.LineSegments(new T3.EdgesGeometry(m.geometry),new T3.LineBasicMaterial({color:0xffffff,transparent:true,opacity:.75}));ed.scale.y=1.32;G.add(ed);return G};
MAKE.star=function(o){var col=o.color||"#ffd23f",sh=new T3.Shape(),i;for(i=0;i<10;i++){var a=i/10*Math.PI*2-Math.PI/2,r=i%2?.58:1.36;sh[i?"lineTo":"moveTo"](Math.cos(a)*r,-Math.sin(a)*r)}sh.closePath();
  var geo=new T3.ExtrudeGeometry(sh,{depth:.34,bevelEnabled:true,bevelThickness:.09,bevelSize:.09,bevelSegments:2});geo.center();return new T3.Mesh(geo,mat(col,110))};
MAKE.card=function(o){var col=o.color||"#fff7e0",ac=o.color2||"#e0584f",G=new T3.Group();G.add(new T3.Mesh(new T3.BoxGeometry(1.76,2.36,.09),mat(col,30)));
  var c=cvs(256,344),g=c.getContext("2d");g.fillStyle=col;g.fillRect(0,0,256,344);g.lineWidth=14;g.strokeStyle=ac;g.strokeRect(13,13,230,318);g.lineWidth=3;g.strokeStyle=mix(ac,.5);g.strokeRect(27,27,202,290);
  var hold={},lb=o.label!=null&&o.label!==""&&!o.img?String(o.label):"";
  if(lb){g.textAlign="center";g.textBaseline="middle";var px=124;g.font="700 "+px+"px "+FONT;while(g.measureText(lb).width>186&&px>14){px-=4;g.font="700 "+px+"px "+FONT}g.fillStyle=mix(ac,-.35);g.fillText(lb,128,176)}else inside(g,o,128,172,o.img?108:86,mix(ac,-.35),hold);var t=tex(c);hold.t=t;
  [1,-1].forEach(function(s){var f=new T3.Mesh(new T3.PlaneGeometry(1.64,2.24),new T3.MeshPhongMaterial({map:t,shininess:50,specular:0x555555}));f.position.z=.05*s;if(s<0)f.rotation.y=Math.PI;G.add(f)});return G};
MAKE.key=function(o){var m=mat(o.color||"#f5b800",110),G=new T3.Group(),ring=new T3.Mesh(new T3.TorusGeometry(.56,.17,10,30),m);ring.position.x=-.95;G.add(ring);
  var sh=new T3.Mesh(new T3.CylinderGeometry(.14,.14,1.95,12),m);sh.rotation.z=Math.PI/2;sh.position.x=.55;G.add(sh);
  [[1.32,.4],[.96,.28]].forEach(function(p){var t=new T3.Mesh(new T3.BoxGeometry(.18,p[1],.14),m);t.position.set(p[0],-p[1]/2-.08,0);G.add(t)});G.rotation.z=.5;var H=new T3.Group();H.add(G);return H};
MAKE.shoe=function(o){var m=mat(o.color||"#f5b800",120),G=new T3.Group(),arc=new T3.Mesh(new T3.TorusGeometry(.98,.25,10,34,Math.PI*1.4),m);arc.rotation.z=-Math.PI*.2;arc.scale.z=.6;G.add(arc);
  for(var i=0;i<6;i++){var a=-Math.PI*.2+(.14+i*.224)*Math.PI,h=new T3.Mesh(new T3.CylinderGeometry(.075,.075,.34,8),new T3.MeshBasicMaterial({color:0x3a2a00}));h.rotation.x=Math.PI/2;h.position.set(Math.cos(a)*.98,Math.sin(a)*.98,0);G.add(h)}G.position.y=-.15;var H=new T3.Group();H.add(G);return H};
MAKE.shard=function(o){var sh=new T3.Shape();[[0,1.5],[.92,.38],[.55,-1.3],[-.4,-.95],[-.98,.22]].forEach(function(p,i){sh[i?"lineTo":"moveTo"](p[0],p[1])});sh.closePath();
  var geo=new T3.ExtrudeGeometry(sh,{depth:.3,bevelEnabled:true,bevelThickness:.12,bevelSize:.14,bevelSegments:1});geo.center();var col=o.color||"#bfeaff",G=new T3.Group();
  G.add(new T3.Mesh(geo,new T3.MeshPhongMaterial({color:num(col),emissive:num(col,-.62),shininess:170,specular:0xffffff,transparent:true,opacity:.9,flatShading:true})));
  G.add(new T3.LineSegments(new T3.EdgesGeometry(geo,20),new T3.LineBasicMaterial({color:0xffffff,transparent:true,opacity:.8})));return G};
/* verkeersbord: wit met rode rand en het getal erop */
MAKE.sign=function(o){var col=o.color||"#e3262b",G=new T3.Group(),rim=new T3.Mesh(new T3.CylinderGeometry(1.3,1.3,.16,56,1,true),mat("#c9ced6",90));rim.rotation.x=Math.PI/2;G.add(rim);
  var c=cvs(256),g=c.getContext("2d");g.fillStyle="#ffffff";g.beginPath();g.arc(128,128,128,0,7);g.fill();g.lineWidth=30;g.strokeStyle=col;g.beginPath();g.arc(128,128,111,0,7);g.stroke();
  var hold={};inside(g,o,128,128,o.img?92:70,"#16181d",hold);var t=tex(c);hold.t=t;
  [1,-1].forEach(function(s){var f=new T3.Mesh(new T3.CircleGeometry(1.3,56),new T3.MeshPhongMaterial({map:t,emissive:0x151515,shininess:60,specular:0x666666}));f.position.z=.08*s;if(s<0)f.rotation.y=Math.PI;G.add(f)});return G};
/* tandwiel: draait ook om zijn eigen as */
MAKE.gear=function(o){var col=o.color||"#f0a23a",N=o.teeth||10,sh=new T3.Shape(),i,st=Math.PI*2/N,first=true;
  for(i=0;i<N;i++){[[0,1.02],[.16,1.02],[.24,1.34],[.52,1.34],[.6,1.02]].forEach(function(q){var a=(i+q[0])*st;sh[first?"moveTo":"lineTo"](Math.cos(a)*q[1],Math.sin(a)*q[1]);first=false})}sh.closePath();
  var hole=new T3.Path();hole.absarc(0,0,.34,0,Math.PI*2,true);sh.holes.push(hole);
  var geo=new T3.ExtrudeGeometry(sh,{depth:.34,bevelEnabled:true,bevelThickness:.05,bevelSize:.05,bevelSegments:1,curveSegments:18});geo.center();
  var G=new T3.Group(),m=mat(col,120);G.add(new T3.Mesh(geo,m));[.21,-.21].forEach(function(z){var hub=new T3.Mesh(new T3.TorusGeometry(.52,.09,8,28),m);hub.position.z=z;G.add(hub)});
  var H=new T3.Group();H.add(G);H.userData.tick=function(T){G.rotation.z=T*1.3};return H};
/* codeblok: een opdrachtblok met een nop, de tekst staat erop */
MAKE.block=function(o){var col=o.color||"#2f6fed",G=new T3.Group(),m=mat(col,70);G.add(new T3.Mesh(new T3.BoxGeometry(2.5,1.2,.4),m));
  var nub=new T3.Mesh(new T3.CylinderGeometry(.27,.27,.4,20),m);nub.rotation.x=Math.PI/2;nub.position.set(-.72,.6,0);G.add(nub);
  var c=cvs(320,154),g=c.getContext("2d");g.fillStyle=mix(col,0);g.fillRect(0,0,320,154);g.lineWidth=10;g.strokeStyle=mix(col,.45);g.strokeRect(9,9,302,136);
  var s2=String(o.label!=null&&o.label!==""?o.label:(o.emoji||""));g.textAlign="center";g.textBaseline="middle";var px=92;g.font="700 "+px+"px "+FONT;while(g.measureText(s2).width>266&&px>16){px-=4;g.font="700 "+px+"px "+FONT}
  g.fillStyle="rgba(0,0,0,.3)";g.fillText(s2,162,84);g.fillStyle="#ffffff";g.fillText(s2,160,81);var t=tex(c);
  [1,-1].forEach(function(s){var f=new T3.Mesh(new T3.PlaneGeometry(2.42,1.12),new T3.MeshPhongMaterial({map:t,shininess:50,specular:0x555555}));f.position.z=.205*s;if(s<0)f.rotation.y=Math.PI;G.add(f)});return G};
/* sneeuwster: zes armen met veertjes, van ijs (Operatie Kerstavond) */
MAKE.flake=function(o){var col=o.color||"#bfeaff",G=new T3.Group(),m=new T3.MeshPhongMaterial({color:num(col),emissive:num(col,-.62),shininess:170,specular:0xffffff,flatShading:true}),i;
  for(i=0;i<3;i++){var arm=new T3.Mesh(new T3.BoxGeometry(2.7,.2,.2),m);arm.rotation.z=i*Math.PI/3;G.add(arm)}
  for(i=0;i<6;i++)(function(a){var ca=Math.cos(a),sa=Math.sin(a);[1,-1].forEach(function(s){var d=a+s*Math.PI/3,b=new T3.Mesh(new T3.BoxGeometry(.52,.15,.15),m);b.position.set(ca*.78+Math.cos(d)*.26,sa*.78+Math.sin(d)*.26,0);b.rotation.z=d;G.add(b)});
    var tip=new T3.Mesh(new T3.OctahedronGeometry(.17,0),m);tip.position.set(ca*1.4,sa*1.4,0);G.add(tip)})(i*Math.PI/3);
  var hub=new T3.Mesh(new T3.CylinderGeometry(.36,.36,.28,6),m);hub.rotation.x=Math.PI/2;G.add(hub);
  var core=new T3.Mesh(new T3.OctahedronGeometry(.2,0),new T3.MeshBasicMaterial({color:0xffffff}));core.position.z=.16;G.add(core);var core2=core.clone();core2.position.z=-.16;G.add(core2);return G};
/* aanraken: slepen = draaien, kort tikken = onTap; zonder Pointer Events telt alleen de tik */
function touch(ov,onTap){var st={vel:0,add:0,drag:null,last:0,moved:0};
  if(!window.PointerEvent){ov.onclick=function(e){st.last=Date.now();onTap&&onTap(e)};return st}
  ov.addEventListener("pointerdown",function(e){st.drag={x:e.clientX};st.moved=0;st.last=Date.now()});
  ov.addEventListener("pointermove",function(e){if(!st.drag)return;var dx=e.clientX-st.drag.x;st.drag.x=e.clientX;st.moved+=Math.abs(dx);if(st.moved>8){st.add+=dx*.012;st.vel=Math.max(-24,Math.min(24,dx*.8));st.last=Date.now();ov.classList.add("used")}});
  ov.addEventListener("pointerup",function(e){var d=st.drag;st.drag=null;if(d&&st.moved<=8){st.last=Date.now();onTap&&onTap(e)}});
  ov.addEventListener("pointercancel",function(){st.drag=null});return st}
function vib(ms){try{if(navigator.vibrate)navigator.vibrate(ms)}catch(e){}}
function overlay(cls){css();var ov=document.createElement("div");ov.className="mwfx "+cls;document.body.appendChild(ov);return ov}
function esc(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function sparks(S,x,y,z,col,n,spread){for(var i=0;i<(n||10);i++)(function(i){var sp=glow(i%3?col:"#ffffff",.34+Math.random()*.3),a=Math.random()*6.283,d=(spread||2.6)*(.5+Math.random()*.7),vy=Math.random()*1.2;sp.position.set(x,y,z);S.scene.add(sp);
    S.tween(700+Math.random()*500,function(e,k){sp.position.set(x+Math.cos(a)*d*e,y+Math.sin(a)*d*e+vy*Math.sin(k*Math.PI)-k*k*.8,z+.2);sp.material.opacity=1-k*k},function(){S.scene.remove(sp);sp.material.map.dispose();sp.material.dispose()},eout)})(i)}

/* ================= collect: het gevonden ding ================= */
/* o: {kind:"coin|gem|star|card|key|shoe|shard|sign|gear|block|flake", label:"7", emoji:"🧩", img:canvas|img|url (fit:"in" = heel plaatje), color:"#f5b800", color2,
       title:"…", sub:"…", n:3, total:8 (bolletjes, t/m 14), to:"#hS" (waar het heen vliegt; anders midden bovenin), hold:ms (hoe lang het blijft hangen)}
   Slepen draait het ding, een tik pakt het; onaangeraakt pakt het zichzelf na ruim twee tellen. */
FX.collect=function(o,cb){o=o||{};var fin=false,ov=null,S=null,tm=0;
  function end(){if(fin)return;fin=true;clearTimeout(tm);try{if(S&&!S.dead)S.dispose()}catch(e){}if(ov&&ov.parentNode)ov.parentNode.removeChild(ov);try{cb&&cb()}catch(e){console.error(e)}}
  if(!can())return end();var t0=Date.now();tm=setTimeout(end,1600);   /* three.js laadt te traag: niet op wachten */
  load(function(ok){if(fin)return;clearTimeout(tm);if(!ok||Date.now()-t0>1500)return end();
    try{ov=overlay("col");var col=o.color||"#f5b800",pips="";if(o.total&&o.total<=14){for(var i=0;i<o.total;i++)pips+='<i class="'+(i<o.n?"on":"")+(i===o.n-1?" new":"")+'"></i>'}
      ov.innerHTML='<div class="mwfx-tap">👆</div><div class="mwfx-cap">'+(o.title?'<b>'+esc(o.title)+'</b>':'')+(o.sub?'<span>'+esc(o.sub)+'</span>':'')+(pips?'<div class="mwfx-pips">'+pips+'</div>':'')+'</div>';
      S=new Stage(ov,{z:9,fail:end});if(S.dead)return end();
      var H=new T3.Group(),P=(MAKE[o.kind]||MAKE.coin)(o);H.add(P);var front=null,lab=o.label!=null&&o.label!=="";
      if(/^(gem|star|shard|shoe|key|gear)$/.test(o.kind)&&(lab||o.emoji)){front=sprite(String(lab?o.label:o.emoji),lab?1.15:1.25,lab?"#ffffff":null);front.position.set(0,o.kind==="shoe"?-.22:0,1.5);H.add(front)}
      var ry=rays(col,9.5),gl=glow(col,6.5,.7);ry.position.set(0,.5,-1.2);gl.position.set(0,.5,-1);ry.material.opacity=0;gl.material.opacity=0;S.scene.add(ry);S.scene.add(gl);
      /* op een smal scherm past het ding nog steeds: nooit breder dan ruim driekwart van het beeld */
      var bw=1;try{bw=Math.max(1,new T3.Box3().setFromObject(P).getSize(new T3.Vector3()).x)}catch(e){}
      var vw=2*S.cam.position.z*Math.tan(S.cam.fov*Math.PI/360)*S.cam.aspect,sc=Math.min(1.12,.8*vw/bw);
      H.position.set(0,-6,0);H.scale.setScalar(sc*.45);S.scene.add(H);var spin=0,busy=true,gone=false,tc;
      /* pakken: het ding vliegt naar de balk (of naar o.to) en het spel gaat verder */
      function grab(){if(fin||gone)return;gone=true;busy=true;var tgt=null;try{var el=o.to&&(typeof o.to==="string"?document.querySelector(o.to):o.to),r=el&&el.offsetParent!==null?el.getBoundingClientRect():null;tgt=r&&r.width?worldAt(S,r.left+r.width/2,r.top+r.height/2):worldAt(S,S.W*.5,S.H*.045)}catch(e){tgt=new T3.Vector3(0,5,0)}
        var from=H.position.clone(),s0=H.scale.x;ov.classList.add("fly");ov.classList.add("used");
        S.tween(330,function(e){H.position.set(from.x+(tgt.x-from.x)*e,from.y+(tgt.y-from.y)*e,0);H.scale.setScalar(s0*(1-.9*e));ry.material.opacity=.9*(1-e);gl.material.opacity=.75*(1-e)},end,ein)}
      tc=touch(ov,function(){if(gone||Date.now()-t0<450)return;vib(14);sparks(S,H.position.x,H.position.y,.5,col,12,2.6);H.scale.setScalar(sc*1.16);grab()});
      S.frame(function(T,dt){ry.material.rotation=T*.5;spin+=dt*((busy?9:2.2)+tc.vel)+tc.add;tc.add=0;tc.vel*=Math.max(0,1-dt*2.4);P.rotation.y=spin;if(P.userData.tick)P.userData.tick(T);if(!busy)H.position.y=.5+Math.sin(T*2.6)*.1;S.light.position.x=3+Math.sin(T*2)*3});
      S.tween(560,function(e,k){H.position.y=-6+6.5*e;H.scale.setScalar(sc*(.45+.55*e));ry.material.opacity=k*.9;gl.material.opacity=k*.75},function(){busy=false;sparks(S,0,.5,.4,col,14,3);if(!gone)ov.classList.add("rdy")},back);
      requestAnimationFrame(function(){ov.classList.add("on")});
      /* niet aangeraakt: na een paar tellen pakt het ding zichzelf; wie aan het draaien is krijgt even de tijd */
      (function wait(ms){S.after(ms,function(){if(fin||gone)return;if((tc.drag||Date.now()-tc.last<700)&&Date.now()-t0<6500)return wait(300);grab()})})(o.hold||2100);
      tm=setTimeout(end,8000)}catch(e){console.error(e);end()}})};

/* ================= win: vuurwerk en de beker ================= */
/* o: {title:"Zaak opgelost!", sub:"…", stars:3, colors:["#ff6b6b",…], badge:"🧭" (op de beker), cup:"#f5b800", hold:ms}
   Elke tik schiet vuurwerk af op die plek, slepen draait de beker; de knop ▶ (of even wachten) gaat verder. */
function trophy(o){var col=o.cup||"#f5b800",m=mat(col,120),G=new T3.Group(),pts=[[0,0],[.58,0],[.62,.1],[.22,.2],[.13,.55],[.18,.68],[.66,1.05],[.84,1.6],[.86,1.86],[.78,1.86],[.75,1.6],[.58,1.12],[0,.98]].map(function(p){return new T3.Vector2(p[0],p[1])});
  var cup=new T3.Mesh(new T3.LatheGeometry(pts,36),m);m.side=T3.DoubleSide;G.add(cup);
  [-1,1].forEach(function(s){var h=new T3.Mesh(new T3.TorusGeometry(.33,.065,8,20,Math.PI),m);h.position.set(s*.8,1.42,0);h.rotation.z=-s*Math.PI/2;G.add(h)});
  var base=new T3.Mesh(new T3.BoxGeometry(1.3,.26,1.3),new T3.MeshPhongMaterial({color:0x2b3a67,shininess:40}));base.position.y=-.13;G.add(base);
  return G}
function firework(S,x,y,z,col,n){n=n||72;var pos=new Float32Array(n*3),vel=[],geo=new T3.BufferGeometry(),i;
  for(i=0;i<n;i++){var a=Math.random()*6.283,b=Math.acos(2*Math.random()-1),sp=2.4+Math.random()*2.6;vel.push([Math.sin(b)*Math.cos(a)*sp,Math.sin(b)*Math.sin(a)*sp,Math.cos(b)*sp*.5]);pos[i*3]=x;pos[i*3+1]=y;pos[i*3+2]=z}
  geo.setAttribute("position",new T3.BufferAttribute(pos,3));var m=new T3.PointsMaterial({color:num(col),size:.42,map:S.dot,transparent:true,depthWrite:false,blending:T3.AdditiveBlending}),P=new T3.Points(geo,m);P.frustumCulled=false;S.scene.add(P);
  var fl=glow(col,3.4,.9);fl.position.set(x,y,z);S.scene.add(fl);
  S.tween(1500,function(e,k){var tt=k*1.5,dr=1-Math.exp(-tt*2.6);for(i=0;i<n;i++){pos[i*3]=x+vel[i][0]*dr;pos[i*3+1]=y+vel[i][1]*dr-tt*tt*.6;pos[i*3+2]=z+vel[i][2]*dr}geo.attributes.position.needsUpdate=true;m.opacity=k<.55?1:1-(k-.55)/.45;m.size=.42*(1-k*.45);fl.material.opacity=Math.max(0,.9-k*5);fl.scale.setScalar(3.4+k*6)},
    function(){S.scene.remove(P);S.scene.remove(fl);geo.dispose();m.dispose();fl.material.map.dispose();fl.material.dispose()},lin)}
FX.win=function(o,cb){o=o||{};var fin=false,ov=null,S=null,tm=0;
  function end(){if(fin)return;fin=true;clearTimeout(tm);try{if(S&&!S.dead)S.dispose()}catch(e){}if(ov&&ov.parentNode)ov.parentNode.removeChild(ov);try{cb&&cb()}catch(e){console.error(e)}}
  function out(){if(fin||!ov)return;ov.classList.remove("on");setTimeout(end,300)}
  if(!can())return end();var t0=Date.now();tm=setTimeout(end,2600);   /* three.js laadt te traag: de uitslag mag nooit blijven hangen */
  load(function(ok){if(fin)return;clearTimeout(tm);if(!ok||Date.now()-t0>2500)return end();
    try{ov=overlay("win");var st=o.stars==null?0:Math.max(0,Math.min(3,o.stars)),sh="";if(o.stars!=null)for(var i=0;i<3;i++)sh+='<i class="'+(i<st?"":"off")+'">★</i>';
      var nl=/^nl/i.test(document.documentElement.lang||"nl");
      ov.innerHTML=(sh?'<div class="mwfx-st">'+sh+'</div>':'')+'<div class="mwfx-tap">👆</div><div class="mwfx-cap">'+(o.title?'<b>'+esc(o.title)+'</b>':'')+(o.sub?'<span>'+esc(o.sub)+'</span>':'')+'</div><button type="button" class="mwfx-go" aria-label="'+(nl?"Verder":"Next")+'">▶</button>';
      S=new Stage(ov,{z:10,fov:44,fail:end});if(S.dead)return end();
      var dc=cvs(64),dg=dc.getContext("2d"),gr=dg.createRadialGradient(32,32,1,32,32,32);gr.addColorStop(0,"rgba(255,255,255,1)");gr.addColorStop(.4,"rgba(255,255,255,.75)");gr.addColorStop(1,"rgba(255,255,255,0)");dg.fillStyle=gr;dg.fillRect(0,0,64,64);S.dot=tex(dc);
      var cols=o.colors||["#ff6b6b","#ffd23f","#6bcb77","#4d96ff","#b983ff","#ff9f43"],cup=o.cup||"#f5b800";
      var ry=rays(cup,12),gl=glow(cup,8,.6);ry.position.set(0,.2,-2);gl.position.set(0,.2,-1.8);ry.material.opacity=0;gl.material.opacity=0;S.scene.add(ry);S.scene.add(gl);
      var Tr=trophy(o);Tr.position.set(0,-8,0);Tr.scale.setScalar(1.25);S.scene.add(Tr);var up=false,spin=0,nf=0,bd=null,tc;
      if(o.badge){bd=sprite(o.badge,1.05);S.scene.add(bd)}
      tc=touch(ov,function(e){if(fin||(e.target&&e.target.closest&&e.target.closest(".mwfx-go")))return;ov.classList.add("used");if(nf>40)return;nf++;vib(8);var w=worldAt(S,e.clientX,e.clientY);firework(S,w.x,w.y,-.5,cols[(nf+3)%cols.length],56)});
      S.frame(function(T,dt){ry.material.rotation=T*.4;spin+=dt*(1.5+tc.vel)+tc.add;tc.add=0;tc.vel*=Math.max(0,1-dt*2.4);Tr.rotation.y=spin;if(up)Tr.position.y=-1.35+Math.sin(T*2.2)*.08;if(bd)bd.position.set(0,Tr.position.y+1.82,1.25);S.light.position.x=3+Math.sin(T*1.7)*4});
      S.tween(800,function(e,k){Tr.position.y=-8+6.65*e;ry.material.opacity=k*.85;gl.material.opacity=k*.7},function(){up=true;sparks(S,0,.4,.6,cup,16,3.4);ov.classList.add("rdy")},back);
      for(var f=0;f<9;f++)(function(f){S.after(150+f*310+Math.random()*120,function(){firework(S,(Math.random()-.5)*6.4,1.2+Math.random()*3.4,-3+Math.random()*1.6,cols[f%cols.length])})})(f);
      var sts=[].slice.call(ov.querySelectorAll(".mwfx-st i"));sts.forEach(function(el,i){setTimeout(function(){el.classList.add("on")},850+i*260)});
      ov.querySelector(".mwfx-go").onclick=function(e){e.stopPropagation();out()};
      requestAnimationFrame(function(){ov.classList.add("on")});
      /* gaat vanzelf verder; wie vuurwerk aan het afsteken is krijgt de tijd (hooguit een kwart minuut) */
      (function wait(ms){S.after(ms,function(){if(fin)return;if((tc.drag||Date.now()-tc.last<1700)&&Date.now()-t0<14000)return wait(400);out()})})(o.hold||4300);tm=setTimeout(end,17000)}catch(e){console.error(e);end()}})};

/* ================= automatisch: kaart vliegt binnen, three.js alvast laden ================= */
function flyIn(play){if(still||window.MW_NOFX)return;css();play.classList.remove("mwfx-fly");void play.offsetWidth;play.classList.add("mwfx-fly");setTimeout(function(){play.classList.remove("mwfx-fly")},1750)}
function watch(){css();var play=document.getElementById("play"),brief=document.getElementById("brief"),warmed=false;
  function warm(){if(warmed)return;warmed=true;if(can())setTimeout(function(){load(function(){})},400)}
  if(!window.MutationObserver)return;
  if(play){var was=play.hidden;new MutationObserver(function(){var h=play.hidden;if(was&&!h){flyIn(play);warm()}was=h}).observe(play,{attributes:true,attributeFilter:["hidden"]});if(!was)warm()}
  if(brief){new MutationObserver(function(){if(!brief.hidden)warm()}).observe(brief,{attributes:true,attributeFilter:["hidden"]})}}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",watch);else watch();

FX.can=can;FX.load=load;FX.flyIn=flyIn;FX.kinds=Object.keys(MAKE);
MW.FX=FX;
})();

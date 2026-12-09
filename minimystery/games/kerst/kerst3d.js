/* Operatie Kerstavond – de 3D-laag. three.js (r149, shared/lib) komt via de lader van shared/fx3d.js en wordt pas geladen als een zaak begint.
   Dit bestand is alleen beeld; de spelregels staan in game.js, dat voor elk onderdeel ook een platte versie heeft.
     KA3D.intro(host,{n})                 openingsfilm: vlucht over het kerstdorp, de slee, Flits niest, de sneeuwsterren vallen → {beat(i), dispose()}
     KA3D.globe(host,{n})                 de sneeuwbol van de finale → {add(sx,sy), energy(e), storm(cb), dispose()}
     KA3D.tree(host,{seq,gaps,colors})    kerstboom met een slinger van kerstballen → {focus(i), put(i,c), done(), dispose()}
     KA3D.flight(host)                    de sleevlucht, getekend vanuit de spelstand van game.js → {draw(st,dt,ts), dispose()}
   Geen WebGL, "minder beweging" aan of three.js laadt te traag → KA3D.ready geeft false en game.js tekent plat.
   Uitzetten voor een test: window.KA_NO3D=true. */
(function(){
"use strict";
var T3=null,still=false;try{still=matchMedia("(prefers-reduced-motion: reduce)").matches}catch(e){}
function can(){if(window.KA_NO3D||window.MW_NOFX||still)return false;try{return !!(window.MW&&MW.FX&&MW.FX.can&&MW.FX.can())}catch(e){return false}}
function ready(cb,ms){if(!can())return cb(false);var fin=false,tm=setTimeout(function(){if(fin)return;fin=true;cb(false)},ms||1500);
  try{MW.FX.load(function(ok){if(fin)return;fin=true;clearTimeout(tm);T3=window.THREE||null;cb(!!ok&&!!T3)})}catch(e){if(!fin){fin=true;clearTimeout(tm);cb(false)}}}
function eio(k){return k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2}
function eout(k){return 1-Math.pow(1-k,3)}
function back(k){var c=1.70158;return 1+(c+1)*Math.pow(k-1,3)+c*Math.pow(k-1,2)}
function clamp(v,a,b){return v<a?a:v>b?b:v}
function rnd(seed){var a=seed>>>0;return function(){a=(a+0x6D2B79F5)>>>0;var t=a;t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return((t^(t>>>14))>>>0)/4294967296}}

/* ---------- het toneel ---------- */
/* o: {fov, far, h (vaste hoogte), manual (game.js roept zelf step() aan), replace (canvas dat vervangen wordt), id} */
function Stage(host,o){o=o||{};var S=this,r;
  try{r=new T3.WebGLRenderer({antialias:true,alpha:true})}catch(e){S.dead=true;return}
  var cv=r.domElement;cv.dataset.gl="1";cv.className="k3d";if(o.id)cv.id=o.id;
  if(o.replace&&o.replace.parentNode)o.replace.parentNode.replaceChild(cv,o.replace);else host.insertBefore(cv,host.firstChild);
  S.r=r;S.cv=cv;S.host=host;S.scene=new T3.Scene();S.cam=new T3.PerspectiveCamera(o.fov||45,1,.1,o.far||400);
  var tw=[],fr=[],raf=0,t0=performance.now(),last=t0,alive=true;
  /* de telefoon neemt de 3D-context af (te vol, app naar de achtergrond): opruimen en het spel zijn platte versie laten tonen */
  cv.addEventListener("webglcontextlost",function(e){if(!alive)return;try{e.preventDefault()}catch(x){}S.dispose();if(o.fail)o.fail()});
  function size(){var W=host.clientWidth||window.innerWidth||360,H=host.clientHeight||300;if(o.fill){W=window.innerWidth;H=window.innerHeight}S.W=W;S.H=H;r.setPixelRatio(Math.min(window.devicePixelRatio||1,1.75));r.setSize(W,H,false);S.cam.aspect=W/H;S.cam.updateProjectionMatrix();if(S.onSize)S.onSize(W,H)}
  S.resize=size;window.addEventListener("resize",size);
  S.tween=function(ms,fn,done,ease){tw.push({t:0,ms:ms,fn:fn,done:done,e:ease||eio});return S};
  S.after=function(ms,fn){tw.push({t:0,ms:ms,fn:function(){},done:fn,e:eio})};
  S.frame=function(fn){fr.push(fn)};
  S.step=function(now){if(!alive)return;var dt=Math.min(60,now-last);last=now;var T=(now-t0)/1000,i;
    try{for(i=tw.length-1;i>=0;i--){var a=tw[i];a.t+=dt;var k=Math.min(1,a.t/a.ms);a.fn(a.e(k),k);if(k>=1){tw.splice(tw.indexOf(a),1);if(a.done)a.done()}}
      if(!alive)return;for(i=0;i<fr.length;i++)fr[i](T,dt/1000);if(!alive)return;r.render(S.scene,S.cam)}catch(e){console.error(e);S.dispose();if(o.fail)o.fail()}};
  function loop(now){if(!alive)return;if(!cv.isConnected)return S.dispose();raf=requestAnimationFrame(loop);S.step(now)}
  S.start=function(){size();if(!o.manual)raf=requestAnimationFrame(loop)};
  S.dispose=function(){if(!alive)return;alive=false;cancelAnimationFrame(raf);window.removeEventListener("resize",size);
    try{S.scene.traverse(function(m){if(m.geometry)m.geometry.dispose();if(m.material){[].concat(m.material).forEach(function(q){if(q.map)q.map.dispose();q.dispose()})}});r.dispose();if(r.forceContextLoss)r.forceContextLoss();if(cv.parentNode)cv.parentNode.removeChild(cv)}catch(e){}};
  S.alive=function(){return alive}}
/* schermpunt → plek in de wereld op het vlak z=zp */
function worldAt(S,px,py,zp){var b=S.cv.getBoundingClientRect(),v=new T3.Vector3((px-b.left)/b.width*2-1,-((py-b.top)/b.height*2-1),.5).unproject(S.cam),d=v.sub(S.cam.position).normalize(),k=((zp||0)-S.cam.position.z)/d.z;return S.cam.position.clone().add(d.multiplyScalar(k))}

/* ---------- materiaal, plaatjes, bouwstenen ---------- */
function M(col,o){o=o||{};return new T3.MeshPhongMaterial({color:col,flatShading:!!o.flat,shininess:o.sh==null?24:o.sh,specular:o.spec==null?0x333333:o.spec,emissive:o.em||0x000000,transparent:!!o.tr,opacity:o.op==null?1:o.op,side:o.side||T3.FrontSide})}
function mesh(geo,mat,x,y,z){var m=new T3.Mesh(geo,mat);m.position.set(x||0,y||0,z||0);return m}
function cvs(w,h){var c=document.createElement("canvas");c.width=w;c.height=h||w;return c}
function tex(c){var t=new T3.CanvasTexture(c);t.anisotropy=4;return t}
function dotTex(){var c=cvs(64),g=c.getContext("2d"),gr=g.createRadialGradient(32,32,1,32,32,32);gr.addColorStop(0,"rgba(255,255,255,1)");gr.addColorStop(.45,"rgba(255,255,255,.7)");gr.addColorStop(1,"rgba(255,255,255,0)");g.fillStyle=gr;g.fillRect(0,0,64,64);return tex(c)}
function glowTex(col){var c=cvs(128),g=c.getContext("2d"),gr=g.createRadialGradient(64,64,3,64,64,64);gr.addColorStop(0,col);gr.addColorStop(.35,col);gr.addColorStop(1,"rgba(0,0,0,0)");g.globalAlpha=.9;g.fillStyle=gr;g.fillRect(0,0,128,128);return tex(c)}
/* sneeuwster: zes armen met veertjes, met een zachte gloed */
function flakeTex(){var c=cvs(160),g=c.getContext("2d");g.translate(80,80);var gr=g.createRadialGradient(0,0,2,0,0,78);gr.addColorStop(0,"rgba(159,216,255,.75)");gr.addColorStop(1,"rgba(159,216,255,0)");g.fillStyle=gr;g.fillRect(-80,-80,160,160);
  g.strokeStyle="#ffffff";g.lineCap="round";g.lineWidth=7;for(var i=0;i<6;i++){g.rotate(Math.PI/3);g.beginPath();g.moveTo(0,0);g.lineTo(0,-58);g.moveTo(0,-30);g.lineTo(-16,-46);g.moveTo(0,-30);g.lineTo(16,-46);g.stroke()}g.fillStyle="#fff";g.beginPath();g.arc(0,0,9,0,7);g.fill();return tex(c)}
function spr(t,size,o){o=o||{};var m=new T3.SpriteMaterial({map:t,transparent:true,depthWrite:false,opacity:o.op==null?1:o.op,color:o.col==null?0xffffff:o.col,blending:o.add===false?T3.NormalBlending:T3.AdditiveBlending,fog:o.fog===true});var s=new T3.Sprite(m);s.scale.set(size,size,1);return s}
function starGeo(r,d){var sh=new T3.Shape(),i;for(i=0;i<10;i++){var a=i/10*Math.PI*2-Math.PI/2,q=i%2?r*.45:r;sh[i?"lineTo":"moveTo"](Math.cos(a)*q,-Math.sin(a)*q)}sh.closePath();var g=new T3.ExtrudeGeometry(sh,{depth:d||r*.3,bevelEnabled:false});g.center();return g}
function pine(h){var G=new T3.Group();G.add(mesh(new T3.CylinderGeometry(h*.05,h*.07,h*.22,6),M(0x6b4322,{flat:1}),0,h*.11,0));
  [[.36,.5,.2],[.28,.42,.46],[.19,.36,.7]].forEach(function(q,i){G.add(mesh(new T3.ConeGeometry(h*q[0],h*q[1],9),M([0x1f6b46,0x257a50,0x2b8a5a][i],{flat:1}),0,h*(q[2]+q[1]/2),0));
    G.add(mesh(new T3.ConeGeometry(h*q[0]*.58,h*q[1]*.54,9),M(0xf4f9ff,{flat:1}),0,h*(q[2]+q[1]*.735)+.01,0))});return G}
var HCOL=[0xc8433e,0xe8b44c,0x8aa6d6,0x7fb7a4,0xd98c6a,0xb07cc6,0xd94f4f];
function house(w,h,d,col){var G=new T3.Group();G.add(mesh(new T3.BoxGeometry(w,h,d),M(col,{flat:1}),0,h/2,0));
  var sh=new T3.Shape();sh.moveTo(-w*.6,0);sh.lineTo(0,w*.5);sh.lineTo(w*.6,0);sh.closePath();var rg=new T3.ExtrudeGeometry(sh,{depth:d*1.1,bevelEnabled:false});rg.translate(0,0,-d*.55);G.add(mesh(rg,M(0xf2f7ff,{flat:1}),0,h,0));
  G.add(mesh(new T3.BoxGeometry(w*1.18,h*.06,d*1.12),M(0x7a2e2a,{flat:1}),0,h,0));
  var wm=new T3.MeshBasicMaterial({color:0xffe08a});
  [-.24,.24].forEach(function(k){var p=new T3.Mesh(new T3.PlaneGeometry(w*.2,h*.28),wm);p.position.set(w*k,h*.56,d/2+.02);G.add(p);var q=new T3.Mesh(new T3.PlaneGeometry(w*.2,h*.28),wm);q.position.set(w*k,h*.56,-d/2-.02);q.rotation.y=Math.PI;G.add(q)});
  [-1,1].forEach(function(s){var p=new T3.Mesh(new T3.PlaneGeometry(d*.26,h*.28),wm);p.rotation.y=s*Math.PI/2;p.position.set(s*(w/2+.02),h*.56,0);G.add(p)});
  G.add(mesh(new T3.BoxGeometry(w*.14,w*.34,w*.14),M(0x8b3a34,{flat:1}),w*.28,h+w*.3,0));G.add(mesh(new T3.BoxGeometry(w*.2,w*.06,w*.2),M(0xffffff,{flat:1}),w*.28,h+w*.49,0));
  G.userData.win=wm;return G}
/* de slee: voorkant naar +x */
function sleigh(){var G=new T3.Group(),red=M(0xc1121f,{sh:60}),gold=M(0xf2b705,{sh:110,spec:0x888888}),skin=M(0xf6d7b0),white=M(0xffffff);
  G.add(mesh(new T3.BoxGeometry(2.2,.55,1.15),red,0,.6,0));G.add(mesh(new T3.BoxGeometry(.22,1.05,1.15),red,-1.0,1.05,0));var fr=mesh(new T3.BoxGeometry(.2,.7,1.15),red,1.08,.86,0);fr.rotation.z=-.35;G.add(fr);
  G.add(mesh(new T3.BoxGeometry(2.26,.08,1.2),gold,0,.9,0));
  [-.52,.52].forEach(function(z){G.add(mesh(new T3.BoxGeometry(2.9,.07,.08),gold,.1,.08,z));var c=mesh(new T3.TorusGeometry(.32,.04,6,12,Math.PI/2),gold,1.55,.4,z);G.add(c);[-.7,.7].forEach(function(x){G.add(mesh(new T3.BoxGeometry(.06,.28,.06),gold,x,.22,z))})});
  G.add(mesh(new T3.SphereGeometry(.58,10,8),M(0x7a4a1e,{flat:1}),-.5,1.2,0));
  /* de Kerstman */G.add(mesh(new T3.SphereGeometry(.44,12,10),red,.28,1.2,0));G.add(mesh(new T3.SphereGeometry(.25,12,10),skin,.34,1.8,0));var bd=mesh(new T3.SphereGeometry(.22,10,8),white,.46,1.66,0);bd.scale.set(.8,1,1.05);G.add(bd);
  var hat=mesh(new T3.ConeGeometry(.24,.5,10),red,.28,2.16,0);hat.rotation.z=.35;G.add(hat);var rim=mesh(new T3.TorusGeometry(.24,.06,6,14),white,.33,1.96,0);rim.rotation.x=Math.PI/2;G.add(rim);G.add(mesh(new T3.SphereGeometry(.09,8,6),white,.14,2.38,0));
  /* Twinkel met de sneeuwbol */G.add(mesh(new T3.SphereGeometry(.22,10,8),M(0x2fae6a),.86,1.06,.28));G.add(mesh(new T3.SphereGeometry(.15,10,8),skin,.88,1.4,.28));var eh=mesh(new T3.ConeGeometry(.15,.34,8),M(0x2fae6a),.86,1.66,.28);eh.rotation.z=.25;G.add(eh);
  var gb=mesh(new T3.SphereGeometry(.17,12,10),new T3.MeshBasicMaterial({color:0xbfeaff,transparent:true,opacity:.85}),1.06,1.2,.5);G.add(gb);G.userData.globe=gb;return G}
function deer(){var G=new T3.Group(),br=M(0x9b6a3a,{flat:1}),dk=M(0x6e4520,{flat:1}),an=M(0xd9b98a,{flat:1}),legs=[];
  var body=mesh(new T3.SphereGeometry(.5,10,8),br,0,1.05,0);body.scale.set(1.5,.85,.8);G.add(body);
  var neck=mesh(new T3.CylinderGeometry(.16,.22,.62,8),br,.62,1.42,0);neck.rotation.z=-.55;G.add(neck);
  var head=mesh(new T3.SphereGeometry(.26,10,8),br,.88,1.78,0);head.scale.set(1.25,.9,.85);G.add(head);
  G.add(mesh(new T3.SphereGeometry(.08,8,6),M(0x3a2414),1.19,1.74,0));[-1,1].forEach(function(s){G.add(mesh(new T3.SphereGeometry(.04,6,6),M(0x111111),1.02,1.87,s*.15));
    var a=mesh(new T3.CylinderGeometry(.025,.035,.62,5),an,.8,2.22,s*.16);a.rotation.x=s*.4;a.rotation.z=.15;G.add(a);var t=mesh(new T3.CylinderGeometry(.02,.025,.32,5),an,.93,2.3,s*.24);t.rotation.z=-.9;t.rotation.x=s*.35;G.add(t)});
  [[-.45,-.22],[-.45,.22],[.45,-.22],[.45,.22]].forEach(function(p){var l=mesh(new T3.CylinderGeometry(.075,.05,.82,6),dk,p[0],.42,p[1]);G.add(l);legs.push(l)});
  G.add(mesh(new T3.SphereGeometry(.11,8,6),M(0xffffff),-.76,1.2,0));G.add(mesh(new T3.SphereGeometry(.09,8,6),M(0xf2b705,{sh:120}),.6,1.12,0));
  G.userData.legs=legs;return G}
/* de slee met twee rendieren ervoor (Flits voorop) */
function team(){var G=new T3.Group(),sl=sleigh(),d1=deer(),d2=deer();d1.position.x=3.3;d2.position.x=5.7;d1.scale.setScalar(.95);d2.scale.setScalar(.95);G.add(sl);G.add(d1);G.add(d2);
  var gold=new T3.MeshBasicMaterial({color:0xf2b705});[-.2,.2].forEach(function(z){var ln=mesh(new T3.CylinderGeometry(.018,.018,5.4,4),gold,3.9,1.12,z);ln.rotation.z=Math.PI/2;G.add(ln)});
  G.userData={sl:sl,deer:[d1,d2],globe:sl.userData.globe};
  G.userData.gallop=function(T){[d1,d2].forEach(function(d,k){d.userData.legs.forEach(function(l,i){l.rotation.z=Math.sin(T*9+i*1.6+k)*.55});d.position.y=Math.sin(T*9+k*1.3)*.08})};return G}
function snowPoints(n,box,size,dot){var pos=new Float32Array(n*3),i;for(i=0;i<n;i++){pos[i*3]=(Math.random()*2-1)*box[0];pos[i*3+1]=Math.random()*box[1];pos[i*3+2]=(Math.random()*2-1)*box[2]}
  var g=new T3.BufferGeometry();g.setAttribute("position",new T3.BufferAttribute(pos,3));var p=new T3.Points(g,new T3.PointsMaterial({color:0xffffff,size:size,map:dot,transparent:true,opacity:.9,depthWrite:false}));p.frustumCulled=false;p.userData={pos:pos,n:n,box:box};return p}

/* ================= de openingsfilm ================= */
function intro(host,o){if(!T3)return null;o=o||{};var old=host.querySelector("#cineC"),S=new Stage(host,{fov:50,far:420,id:"cineC",replace:old,fill:true,fail:o.fail});if(S.dead)return null;
  var N=o.n||8,R=rnd(77),beat=0,tb=0,dot=dotTex(),i;S.resize();var ASP=S.W/S.H,NARROW=ASP<.85;
  S.scene.fog=new T3.Fog(0x16204a,55,170);S.scene.add(new T3.HemisphereLight(0x8fa8ec,0x18204c,.62));var dl=new T3.DirectionalLight(0xbcd0ff,.34);dl.position.set(24,40,-30);S.scene.add(dl);
  /* het besneeuwde land */var gg=new T3.PlaneGeometry(320,320,30,30);gg.rotateX(-Math.PI/2);var gp=gg.attributes.position;for(i=0;i<gp.count;i++){var gx=gp.getX(i),gz=gp.getZ(i),far=Math.max(0,Math.hypot(gx,gz)-34);gp.setY(i,Math.sin(gx*.07)*Math.cos(gz*.06)*far*.09+far*.03)}gg.computeVertexNormals();
  S.scene.add(mesh(gg,M(0xdfe9fb,{flat:1,sh:8})));
  /* de vijver */var pond=mesh(new T3.CircleGeometry(7,26),M(0xbfe6ff,{sh:160,spec:0xffffff}),13,.07,11);pond.rotation.x=-Math.PI/2;S.scene.add(pond);
  /* het dorp rond het plein */var spots=[[-13,-4],[-8,-13],[2,-15],[12,-11],[17,-2],[-17,6],[-10,14],[0,17],[22,9],[-22,-6],[8,20],[-3,-24],[24,-13],[-24,15]];
  spots.forEach(function(p,k){var w=3.4+R()*1.6,h=2.6+R()*1.4,hs=house(w,h,3+R()*1.2,HCOL[k%HCOL.length]);hs.position.set(p[0],0,p[1]);hs.rotation.y=Math.atan2(p[0],p[1])+Math.PI+(R()-.5)*.5;S.scene.add(hs)});
  /* de kerk */var ch=house(4.4,4,6,0xd9c7a3);ch.position.set(-4,0,-8);ch.rotation.y=.3;S.scene.add(ch);var tw2=mesh(new T3.BoxGeometry(2.2,7.5,2.2),M(0xd9c7a3,{flat:1}),-6.6,3.75,-9.4);S.scene.add(tw2);var sp=mesh(new T3.ConeGeometry(1.9,3.4,4),M(0xf2f7ff,{flat:1}),-6.6,9.2,-9.4);sp.rotation.y=Math.PI/4;S.scene.add(sp);
  var cw=new T3.Mesh(new T3.CircleGeometry(.6,16),new T3.MeshBasicMaterial({color:0xffe08a}));cw.position.set(-6.6,6,-8.28);S.scene.add(cw);
  /* dennen */for(i=0;i<26;i++){var a=R()*6.283,rd=26+R()*44,pn=pine(4+R()*4);pn.position.set(Math.cos(a)*rd,0,Math.sin(a)*rd);S.scene.add(pn)}
  /* de grote kerstboom op het plein, met lichtjes en een ster */var big=pine(11);S.scene.add(big);var LC=[[1,.36,.36],[1,.82,.25],[.35,.85,.56],[.36,.7,1],[1,.55,.88]],ln=70,lp=new Float32Array(ln*3),lc=new Float32Array(ln*3);
  for(i=0;i<ln;i++){var k2=i/ln,ly=2.4+k2*7.2,lr=(1-k2)*3.6+.35,la=i*2.4;lp[i*3]=Math.cos(la)*lr;lp[i*3+1]=ly;lp[i*3+2]=Math.sin(la)*lr;var c3=LC[i%5];lc[i*3]=c3[0];lc[i*3+1]=c3[1];lc[i*3+2]=c3[2]}
  var lg=new T3.BufferGeometry();lg.setAttribute("position",new T3.BufferAttribute(lp,3));lg.setAttribute("color",new T3.BufferAttribute(lc,3));var lights=new T3.Points(lg,new T3.PointsMaterial({size:.95,map:dot,vertexColors:true,transparent:true,depthWrite:false,blending:T3.AdditiveBlending}));S.scene.add(lights);
  var gold=glowTex("rgba(255,214,90,1)"),top=mesh(starGeo(.9,.3),new T3.MeshBasicMaterial({color:0xffd23f}),0,11.6,0);S.scene.add(top);var topG=spr(gold,5.5,{op:.8});topG.position.set(0,11.6,0);S.scene.add(topG);
  /* lantaarns */[[6,6],[-6,6],[6,-5],[-7,-3],[11,2],[-12,1],[1,10],[3,-9]].forEach(function(p){S.scene.add(mesh(new T3.CylinderGeometry(.07,.09,2.6,5),M(0x2b2b36),p[0],1.3,p[1]));var gl=spr(gold,2.6,{op:.6});gl.position.set(p[0],2.7,p[1]);S.scene.add(gl)});
  /* sneeuwpop bij de vijver */var sm=new T3.Group(),wh=M(0xffffff);sm.add(mesh(new T3.SphereGeometry(.9,12,10),wh,0,.8,0));sm.add(mesh(new T3.SphereGeometry(.66,12,10),wh,0,2,0));sm.add(mesh(new T3.SphereGeometry(.46,12,10),wh,0,2.9,0));var nose=mesh(new T3.ConeGeometry(.09,.5,6),M(0xf28c28),0,2.9,.6);nose.rotation.x=Math.PI/2;sm.add(nose);sm.add(mesh(new T3.CylinderGeometry(.34,.34,.5,10),M(0x1b2550),0,3.5,0));sm.position.set(7,0,5);S.scene.add(sm);
  /* maan en sterren */var moon=spr(glowTex("rgba(255,243,196,1)"),46,{op:.95,fog:false});moon.position.set(42,58,-150);S.scene.add(moon);var md=spr(dot,17,{add:false,col:0xffeaa3,fog:false});md.position.set(42,58,-149);S.scene.add(md);
  var sn=220,spos=new Float32Array(sn*3);for(i=0;i<sn;i++){var sa=R()*6.283,se=.12+R()*1.1;spos[i*3]=Math.cos(sa)*Math.cos(se)*260;spos[i*3+1]=Math.sin(se)*260;spos[i*3+2]=Math.sin(sa)*Math.cos(se)*260-40}
  var sg=new T3.BufferGeometry();sg.setAttribute("position",new T3.BufferAttribute(spos,3));var skyP=new T3.Points(sg,new T3.PointsMaterial({color:0xffffff,size:1.8,sizeAttenuation:false,transparent:true,opacity:.85,depthWrite:false,fog:false}));skyP.frustumCulled=false;S.scene.add(skyP);
  /* sneeuw */var snow=snowPoints(520,[55,46,55],.55,dot);S.scene.add(snow);
  /* de slee */var tm=team();tm.scale.setScalar(1.15);S.scene.add(tm);var sx=NARROW?-30:-52,sy=21,sz=-3,vx=NARROW?4.4:6.4,puffs=[];
  /* de sneeuwsterren en waar ze landen */var ft=flakeTex(),blue=glowTex("rgba(159,216,255,1)"),stars=[];
  for(i=0;i<N;i++){var ta=i/N*6.283+R()*.5,tr=NARROW?6+R()*8:9+R()*15,st=spr(ft,4),hal=spr(blue,5,{op:0});st.visible=false;hal.visible=false;S.scene.add(st);S.scene.add(hal);stars.push({s:st,h:hal,to:new T3.Vector3(Math.cos(ta)*tr,1.3,Math.sin(ta)*tr),from:null,d:i*.14,ph:R()*6})}
  var cp=new T3.Vector3(0,16,62),cl=new T3.Vector3(0,12,0),wp=new T3.Vector3(),wl=new T3.Vector3(),tmp=new T3.Vector3();S.cam.position.copy(cp);S.cam.lookAt(cl);
  S.frame(function(T,dt){tb+=dt;var k,shake=0;
    /* de slee vliegt; in het laatste shot verdwijnt hij richting de maan */
    if(beat<3){sx+=vx*dt*(beat===1?.45:beat===2?.7:1);if(sx>30)sx=30;sy=21+Math.sin(T*1.1)*.7}else{sx+=(46-sx)*dt*.5;sy+=(52-sy)*dt*.35;sz+=(-140-sz)*dt*.3}
    if(beat===1&&tb<1.5){shake=Math.sin(tb*34)*(1.5-tb)/1.5;tm.rotation.z=shake*.22;tm.position.set(sx,sy+shake*.5,sz)}else{tm.rotation.z=Math.sin(T*1.1)*.04;tm.position.set(sx,sy,sz)}
    tm.userData.gallop(T);
    for(k=puffs.length-1;k>=0;k--){var pf=puffs[k];pf.t+=dt;pf.s.position.addScaledVector(pf.v,dt);pf.s.scale.setScalar(1+pf.t*4.5);pf.s.material.opacity=Math.max(0,.9-pf.t);if(pf.t>.9){S.scene.remove(pf.s);pf.s.material.dispose();puffs.splice(k,1)}}
    /* camera per shot, met een zachte overgang */
    var asp=S.W/S.H,nar=asp<.85;if(beat===0){if(nar){wp.set(sx*.5,15,66);wl.set(sx*.6,8.5,0)}else{wp.set(sx*.12,15-Math.min(3,tb*.5),60-Math.min(9,tb*1.4));wl.set(sx*.3,13,0)}}
    else if(beat===1){var dz=Math.max(12.5,5.8/(.466*asp));wp.set(sx+3.7+dz*.22,sy+2.4,sz+dz);wl.set(sx+3.7,sy+1.2,sz)}
    else if(beat===2){wp.set(sx*.45,22,nar?64:50);wl.set(sx*.4,nar?5:9,0)}
    else{wp.set(0,(nar?64:50)-Math.min(6,tb),nar?56:46);wl.set(0,1,nar?6:-3)}
    var f=1-Math.exp(-dt*(beat===1?3.2:2.2));cp.lerp(wp,f);cl.lerp(wl,f);S.cam.position.copy(cp);if(shake)S.cam.position.x+=shake*.35;S.cam.lookAt(cl);
    /* lichtjes en sneeuw */lights.material.size=.85+.25*Math.sin(T*5);topG.material.opacity=.65+.25*Math.sin(T*3);top.rotation.y=T;
    var sp2=snow.userData.pos;for(k=0;k<snow.userData.n;k++){sp2[k*3+1]-=dt*(2.2+(k%5)*.5);sp2[k*3]+=Math.sin(T+k)*dt*.5;if(sp2[k*3+1]<0)sp2[k*3+1]=46}snow.geometry.attributes.position.needsUpdate=true;snow.position.set(cp.x*.6,0,cp.z*.4);
    /* de sneeuwsterren vallen in een boog naar hun plek en blijven daar twinkelen */
    if(beat>=2)stars.forEach(function(q,j){if(!q.from)return;var p=clamp(((beat===2?tb:9)-q.d)/2.6,0,1),e=eout(p);q.s.visible=true;tmp.lerpVectors(q.from,q.to,e);tmp.y=q.from.y+(q.to.y-q.from.y)*p*p+Math.sin(p*Math.PI)*2;tmp.x+=Math.sin(p*9+j)*1.6*(1-p);q.s.position.copy(tmp);q.s.material.rotation=T*1.4+j;q.s.scale.setScalar(3.6+Math.sin(T*4+q.ph)*.7);q.h.visible=true;q.h.position.copy(tmp);q.h.material.opacity=p>=1?.6+.3*Math.sin(T*3+q.ph):.5;q.h.scale.setScalar(p>=1?8+Math.sin(T*2+q.ph)*1.6:5)})});
  S.start();
  return{beat:function(b){beat=b;tb=0;
      if(b===1){var nose=new T3.Vector3(sx+7.9,sy+2,sz);for(var k=0;k<14;k++){var s2=spr(dot,.7,{op:.9});s2.position.copy(nose);S.scene.add(s2);puffs.push({s:s2,t:0,v:new T3.Vector3(3+Math.random()*5,(Math.random()-.4)*3,(Math.random()-.5)*4)})}}
      if(b>=2)stars.forEach(function(q){if(!q.from)q.from=new T3.Vector3(sx+1.2,sy+1.3,sz+.6)})},
    dispose:function(){S.dispose()}}}

/* ================= de sneeuwbol ================= */
function globe(host,o){if(!T3)return null;o=o||{};var S=new Stage(host,{fov:38,fail:o.fail});if(S.dead)return null;var N=o.n||8,n=0,RG=1.6,CY=.3,lit=0,wob=0,stormT=0,stormCb=null,flash=null,i,dot=dotTex();
  S.scene.add(new T3.HemisphereLight(0xdde8ff,0x223366,.8));var d=new T3.DirectionalLight(0xffffff,.75);d.position.set(3,6,7);S.scene.add(d);var pl=new T3.PointLight(0xbfe6ff,0,7);pl.position.set(0,CY+.2,0);S.scene.add(pl);
  var Gp=new T3.Group();S.scene.add(Gp);
  /* gloed erachter */var halo=spr(glowTex("rgba(120,190,255,1)"),8.5,{op:0});halo.position.set(0,CY,-1.5);S.scene.add(halo);
  /* de voet */var pts=[[0,0],[1.5,0],[1.56,.1],[1.4,.28],[1.44,.4],[1.22,.6],[1.1,.74],[0,.74]].map(function(p){return new T3.Vector2(p[0],p[1])}),base=mesh(new T3.LatheGeometry(pts,44),M(0xa3182c,{sh:70,spec:0x666666}),0,-1.84,0);Gp.add(base);
  var ring=mesh(new T3.TorusGeometry(1.16,.06,8,44),M(0xf2b705,{sh:120,spec:0x999999}),0,-1.12,0);ring.rotation.x=Math.PI/2;Gp.add(ring);var ring2=mesh(new T3.TorusGeometry(1.5,.05,8,44),M(0xf2b705,{sh:120,spec:0x999999}),0,-1.76,0);ring2.rotation.x=Math.PI/2;Gp.add(ring2);
  /* binnenin: sneeuwheuvel, huisje, boompje */var FY=-.92,mound=mesh(new T3.SphereGeometry(1,30,12,0,Math.PI*2,0,Math.PI/2),M(0xf4f9ff,{sh:10}),0,FY,0);mound.scale.y=.42;Gp.add(mound);
  var hs=house(.62,.42,.5,0xc8433e);hs.position.set(-.36,FY+.34,.05);hs.rotation.y=.5;Gp.add(hs);hs.userData.win.color.setHex(0x39436a);
  var tr=pine(1.05);tr.position.set(.42,FY+.3,-.12);Gp.add(tr);var tl=[],LC=[0xff5d5d,0xffd23f,0x59d98e,0x5db2ff,0xff8be0];
  for(i=0;i<7;i++){var k=i/7,b=mesh(new T3.SphereGeometry(.035,6,6),new T3.MeshBasicMaterial({color:0x4a5578}),.42+Math.cos(i*2.3)*(.3-k*.2),FY+.56+k*.6,-.12+Math.sin(i*2.3)*(.3-k*.2));Gp.add(b);tl.push(b)}
  var gift=mesh(new T3.BoxGeometry(.18,.16,.18),M(0x3a86ff),.05,FY+.48,.5);Gp.add(gift);
  /* sneeuw in de bol */var SN=300,pos=new Float32Array(SN*3),vel=new Float32Array(SN*3);
  function floorY(x,z){var q=1-Math.min(1,x*x+z*z);return FY+.42*Math.sqrt(Math.max(0,q))+.02}
  for(i=0;i<SN;i++){var a=Math.random()*6.283,rr=Math.sqrt(Math.random())*.94;pos[i*3]=Math.cos(a)*rr;pos[i*3+2]=Math.sin(a)*rr;pos[i*3+1]=floorY(pos[i*3],pos[i*3+2])}
  var sg=new T3.BufferGeometry();sg.setAttribute("position",new T3.BufferAttribute(pos,3));var snow=new T3.Points(sg,new T3.PointsMaterial({color:0xffffff,size:.075,map:dot,transparent:true,opacity:.95,depthWrite:false}));snow.frustumCulled=false;Gp.add(snow);
  /* het glas */var glass=mesh(new T3.SphereGeometry(RG,44,30),new T3.MeshPhongMaterial({color:0xbfe6ff,transparent:true,opacity:.15,shininess:240,specular:0xffffff,depthWrite:false}),0,CY,0);glass.renderOrder=5;Gp.add(glass);
  var inner=mesh(new T3.SphereGeometry(RG*.985,36,24),new T3.MeshBasicMaterial({color:0x0c1436,transparent:true,opacity:.5,side:T3.BackSide,depthWrite:false}),0,CY,0);inner.renderOrder=1;Gp.add(inner);
  var shine=spr(dot,1.3,{op:.42,add:false});shine.position.set(-.72,CY+.86,1.18);shine.scale.set(.75,1.5,1);shine.material.rotation=.5;shine.renderOrder=6;S.scene.add(shine);
  /* de sneeuwsterren */var ft=flakeTex(),stars=[];
  S.cam.position.set(0,.5,8.4);S.cam.lookAt(0,-.25,0);S.onSize=function(W,H){var need=4.1/(2*Math.tan(38*Math.PI/360)*(W/H));S.cam.position.z=Math.max(8.4,need);S.cam.lookAt(0,-.25,0)};
  S.frame(function(T,dt){var k,sw=stormT>0;wob*=Math.max(0,1-dt*3.2);Gp.rotation.z=Math.sin(T*38)*wob*.12;Gp.position.x=Math.sin(T*31)*wob*.1;Gp.rotation.y=Math.sin(T*.4)*.16;
    for(k=0;k<SN;k++){var x=pos[k*3],y=pos[k*3+1],z=pos[k*3+2],vx=vel[k*3],vy=vel[k*3+1],vz=vel[k*3+2];
      vy-=.55*dt;if(sw){vx+=-z*3.2*dt;vz+=x*3.2*dt;vy+=(.9+Math.sin(k)*.4)*dt}
      var dmp=Math.max(0,1-dt*(sw?.6:1.5));vx*=dmp;vy*=dmp;vz*=dmp;x+=vx*dt;y+=vy*dt;z+=vz*dt;
      var dy=y-CY,dd=Math.sqrt(x*x+dy*dy+z*z),mx=RG-.14;if(dd>mx){var q=mx/dd;x*=q;z*=q;y=CY+dy*q;vx*=-.3;vy*=-.3;vz*=-.3}
      var fy=floorY(x,z);if(y<fy){y=fy;if(vy<0)vy=0;vx*=.6;vz*=.6}
      pos[k*3]=x;pos[k*3+1]=y;pos[k*3+2]=z;vel[k*3]=vx;vel[k*3+1]=vy;vel[k*3+2]=vz}
    sg.attributes.position.needsUpdate=true;
    stars.forEach(function(s,j){if(s.fly<1){s.fly=Math.min(1,s.fly+dt/.75);var e=eout(s.fly);s.sp.position.set(s.from.x+(s.tx(T)-s.from.x)*e,s.from.y+(s.ty(T)-s.from.y)*e+Math.sin(s.fly*Math.PI)*1.1,s.from.z+(s.tz(T)-s.from.z)*e);s.sp.scale.setScalar(.9-.5*e)}
      else{s.sp.position.set(s.tx(T),s.ty(T),s.tz(T));s.sp.scale.setScalar(.38+.06*Math.sin(T*4+j))}s.sp.material.rotation=T*(sw?6:1.2)+j});
    if(sw){stormT-=dt;lit=Math.min(1,lit+dt*.45);if(stormT<=0){stormT=0;if(stormCb){var f=stormCb;stormCb=null;f()}}}
    pl.intensity=lit*1.9;halo.material.opacity=lit*.6+(sw?.15*Math.sin(T*9):0);inner.material.opacity=.5-lit*.34;
    if(lit>.5){hs.userData.win.color.setHex(0xffe08a);tl.forEach(function(b,j){b.material.color.setHex(Math.sin(T*5+j*2)>-.2?LC[j%5]:0x4a5578)})}
    if(flash){flash.t+=dt;flash.s.scale.setScalar(2+flash.t*16);flash.s.material.opacity=Math.max(0,1-flash.t/.7);if(flash.t>.7){S.scene.remove(flash.s);flash.s.material.dispose();flash=null}}});
  S.start();
  return{add:function(sx,sy){var j=n++,from;try{from=sx!=null?worldAt(S,sx,sy,1.6):new T3.Vector3(0,-3.2,1.6)}catch(e){from=new T3.Vector3(0,-3.2,1.6)}
      var sp=spr(ft,.9),rad=.42+(j%3)*.26,hh=.05+((j*37)%10)/10*.85,spd=.5+(j%4)*.14,ph=j*2.1;sp.renderOrder=3;Gp.add(sp);
      stars.push({sp:sp,fly:sx!=null?0:1,from:from,tx:function(T){return Math.cos(T*spd*(stormT>0?5:1)+ph)*rad*(stormT>0?.6:1)},ty:function(T){return CY+hh-.2+Math.sin(T*1.3+ph)*.12},tz:function(T){return Math.sin(T*spd*(stormT>0?5:1)+ph)*rad*(stormT>0?.6:1)}});
      lit=Math.min(.45,n/N*.45)},
    energy:function(e){wob=Math.min(1.4,wob+e);for(var k=0;k<SN;k++){vel[k*3]+=(Math.random()-.5)*e*3.2;vel[k*3+1]+=Math.random()*e*3.4;vel[k*3+2]+=(Math.random()-.5)*e*3.2}},
    storm:function(cb){stormT=3;stormCb=cb;wob=1.2;for(var k=0;k<SN;k++){vel[k*3+1]+=1+Math.random()*1.6}var fs=spr(glowTex("rgba(255,255,255,1)"),2,{op:1});fs.position.set(0,CY,1.8);S.scene.add(fs);flash={s:fs,t:0}},
    dispose:function(){S.dispose()}}}

/* ================= de kerstboom (proef) ================= */
function tree(host,o){if(!T3)return null;var S=new Stage(host,{fov:40,fail:o.fail});if(S.dead)return null;var seq=o.seq,gaps=o.gaps,cols=o.colors,n=seq.length,dot=dotTex(),i,TG=new T3.Group(),rot=0,man=0,drag=null,target=0,fin=false,spin=0,curI=-1;
  S.scene.add(new T3.HemisphereLight(0xdfe8ff,0x26305c,.95));var d=new T3.DirectionalLight(0xffffff,.7);d.position.set(4,8,7);S.scene.add(d);
  var gr=mesh(new T3.CircleGeometry(5.5,36),M(0xeaf2ff,{sh:6}),0,0,0);gr.rotation.x=-Math.PI/2;S.scene.add(gr);S.scene.add(TG);
  function RAD(y){return 1.75*(1-(y-.5)/4.5)+.1}
  TG.add(mesh(new T3.CylinderGeometry(.2,.28,.7,8),M(0x6b4322,{flat:1}),0,.35,0));
  [[1.85,1.7,.5],[1.5,1.6,1.5],[1.14,1.5,2.5],[.74,1.3,3.45]].forEach(function(q,k){TG.add(mesh(new T3.ConeGeometry(q[0],q[1],14),M([0x1b6140,0x1f6b46,0x257a50,0x2b8a5a][k],{flat:1}),0,q[2]+q[1]/2,0))});
  function P3(t){var y=.95+t/(n-1)*3.05,a=t*2.2,r=RAD(y)*.9+.2;return new T3.Vector3(Math.cos(a)*r,y,Math.sin(a)*r)}
  var pts=[];for(var t=-.3;t<=n-1+.3;t+=.12)pts.push(P3(t).multiplyScalar(1).setY(P3(t).y+.2));
  TG.add(new T3.Mesh(new T3.TubeGeometry(new T3.CatmullRomCurve3(pts),160,.028,5,false),M(0xf2b705,{sh:100,spec:0x777777})));
  var balls=[],rings={},cap=M(0xc9a227,{sh:90});
  function ball(i2,c){var G=new T3.Group(),p=P3(i2);G.add(mesh(new T3.SphereGeometry(.2,18,14),M(new T3.Color(cols[c]).getHex(),{sh:140,spec:0xffffff}),0,0,0));G.add(mesh(new T3.CylinderGeometry(.05,.05,.08,8),cap,0,.22,0));G.position.copy(p);TG.add(G);balls[i2]=G;return G}
  for(i=0;i<n;i++){if(gaps.indexOf(i)>=0){var rg=mesh(new T3.TorusGeometry(.2,.035,8,26),new T3.MeshBasicMaterial({color:0xffffff}),0,0,0),p0=P3(i);rg.position.copy(p0);rg.lookAt(p0.x*3,p0.y,p0.z*3);TG.add(rg);rings[i]=rg}else ball(i,seq[i])}
  var top=mesh(starGeo(.34,.12),new T3.MeshBasicMaterial({color:0x9a7b1e}),0,5.02,0);TG.add(top);var topG=spr(glowTex("rgba(255,214,90,1)"),3.4,{op:0});topG.position.set(0,5.02,0);TG.add(topG);
  /* lichtjes (gaan aan als de boom af is) */var ln=46,lp=new Float32Array(ln*3),lc=new Float32Array(ln*3),LC=[[1,.36,.36],[1,.82,.25],[.35,.85,.56],[.36,.7,1],[1,.55,.88]];
  for(i=0;i<ln;i++){var y2=.8+i/ln*3.7,a2=i*1.7+1,r2=RAD(y2)*.94+.05;lp[i*3]=Math.cos(a2)*r2;lp[i*3+1]=y2;lp[i*3+2]=Math.sin(a2)*r2;var c2=LC[i%5];lc[i*3]=c2[0];lc[i*3+1]=c2[1];lc[i*3+2]=c2[2]}
  var lg=new T3.BufferGeometry();lg.setAttribute("position",new T3.BufferAttribute(lp,3));lg.setAttribute("color",new T3.BufferAttribute(lc,3));var lights=new T3.Points(lg,new T3.PointsMaterial({size:.3,map:dot,vertexColors:true,transparent:true,opacity:0,depthWrite:false,blending:T3.AdditiveBlending}));TG.add(lights);
  var snow=snowPoints(140,[5,7,5],.11,dot);snow.material.opacity=.75;S.scene.add(snow);
  S.cam.position.set(0,3.1,9.2);S.cam.lookAt(0,2.6,0);S.onSize=function(W,H){var a=W/H,z=Math.max(9.2,4.6/(2*Math.tan(40*Math.PI/360)*a));S.cam.position.set(0,3.1,z);S.cam.lookAt(0,2.6,0)};
  var cv=S.cv;cv.style.touchAction="none";
  cv.addEventListener("pointerdown",function(e){drag={x:e.clientX}});cv.addEventListener("pointermove",function(e){if(!drag)return;man+=(e.clientX-drag.x)*.012;drag.x=e.clientX});
  var up=function(){drag=null};cv.addEventListener("pointerup",up);cv.addEventListener("pointercancel",up);cv.addEventListener("pointerleave",up);
  S.frame(function(T,dt){var k;if(!drag)man*=Math.max(0,1-dt*1.6);var want=target+man+spin+Math.sin(T*.7)*.1,df=want-rot;rot+=df*(1-Math.exp(-dt*4.5));TG.rotation.y=rot;
    for(k in rings){var rg2=rings[k],cur=(+k===curI);rg2.scale.setScalar(cur?1.25+Math.sin(T*6)*.18:1);rg2.material.color.setHex(cur?0xffd23f:0xffffff)}
    if(fin){lights.material.opacity=.75+.25*Math.sin(T*6);lights.material.size=.3+.06*Math.sin(T*9);topG.material.opacity=.7+.2*Math.sin(T*4);top.rotation.y=T*2}
    var sp=snow.userData.pos;for(k=0;k<snow.userData.n;k++){sp[k*3+1]-=dt*(.7+(k%4)*.2);if(sp[k*3+1]<0)sp[k*3+1]=7}snow.geometry.attributes.position.needsUpdate=true});
  S.start();
  return{focus:function(i2){curI=i2;var a=i2*2.2;target=a-Math.PI/2;/* de kortste weg erheen */while(target-rot>Math.PI)target-=Math.PI*2;while(target-rot<-Math.PI)target+=Math.PI*2},
    put:function(i2,c){var rg3=rings[i2];if(rg3){TG.remove(rg3);rg3.geometry.dispose();rg3.material.dispose();delete rings[i2]}var b=ball(i2,c),p=P3(i2),y0=p.y+1.6;b.scale.setScalar(.01);
      S.tween(520,function(e,k){b.scale.setScalar(Math.max(.01,e));b.position.y=y0+(p.y-y0)*Math.min(1,k*1.4)},null,back);
      for(var j=0;j<8;j++)(function(j2){var s2=spr(dot,.22,{op:1}),a=j2/8*6.283;s2.position.copy(p);TG.add(s2);S.tween(600,function(e,k){s2.position.set(p.x+Math.cos(a)*e*.8,p.y+Math.sin(a)*e*.8,p.z);s2.material.opacity=1-k},function(){TG.remove(s2);s2.material.dispose()},eout)})(j)},
    done:function(){fin=true;curI=-1;top.material.color.setHex(0xffd23f);S.tween(1700,function(e){spin=e*Math.PI*2})},
    dispose:function(){S.dispose()}}}

/* ================= de sleevlucht (proef) ================= */
function flight(host,o){if(!T3)return null;o=o||{};var S=new Stage(host,{fov:56,far:220,manual:true,fail:o.fail});if(S.dead)return null;var dot=dotTex(),i,R=rnd(31);
  S.scene.fog=new T3.Fog(0x101a44,34,105);S.scene.add(new T3.HemisphereLight(0xbfd2ff,0x1b2550,1));var d=new T3.DirectionalLight(0xfff0d0,.6);d.position.set(-6,10,8);S.scene.add(d);
  var rig=new T3.Group(),inner=team();inner.rotation.y=Math.PI/2;inner.scale.setScalar(.82);rig.add(inner);S.scene.add(rig);
  /* het land ver beneden: donker met lichtjes van huizen die voorbij schuiven */var gnd=mesh(new T3.PlaneGeometry(400,400),new T3.MeshBasicMaterial({color:0x0e1638}),0,-16,-60);gnd.rotation.x=-Math.PI/2;S.scene.add(gnd);
  var hn=240,hp=new Float32Array(hn*3),hc=new Float32Array(hn*3);for(i=0;i<hn;i++){hp[i*3]=(R()*2-1)*70;hp[i*3+1]=-15.5;hp[i*3+2]=-R()*130+12;var w=R()<.75;hc[i*3]=1;hc[i*3+1]=w?.86:1;hc[i*3+2]=w?.5:1}
  var hg=new T3.BufferGeometry();hg.setAttribute("position",new T3.BufferAttribute(hp,3));hg.setAttribute("color",new T3.BufferAttribute(hc,3));var homes=new T3.Points(hg,new T3.PointsMaterial({size:1.5,map:dot,vertexColors:true,transparent:true,depthWrite:false,blending:T3.AdditiveBlending}));homes.frustumCulled=false;S.scene.add(homes);
  var snow=snowPoints(180,[18,12,1],.16,dot);var sp0=snow.userData.pos;for(i=0;i<180;i++){sp0[i*3+1]-=4;sp0[i*3+2]=-R()*60+6}S.scene.add(snow);
  var moon=spr(glowTex("rgba(255,243,196,1)"),30,{op:.95,fog:false});moon.position.set(-26,26,-120);S.scene.add(moon);var md=spr(dot,11,{add:false,col:0xffeaa3,fog:false});md.position.set(-26,26,-119);S.scene.add(md);
  var sGeo=starGeo(.62,.22),sMat=new T3.MeshPhongMaterial({color:0xffd23f,emissive:0x8a5a00,shininess:120,specular:0xffffff}),cGeo=new T3.SphereGeometry(.7,10,8),cMat=M(0xf4f8ff,{flat:1,tr:1,op:.94}),gold=glowTex("rgba(255,214,90,1)"),live={},bursts=[];
  function make(q){var G;if(q.kind==="star"){G=new T3.Group();G.add(new T3.Mesh(sGeo,sMat));var gl=spr(gold,2.4,{op:.6});G.add(gl)}else{G=new T3.Group();[[-.7,0,.9],[0,.25,1.15],[.75,0,.85],[.1,-.2,1]].forEach(function(c){var m=new T3.Mesh(cGeo,cMat);m.position.set(c[0],c[1],0);m.scale.setScalar(c[2]);G.add(m)})}S.scene.add(G);return G}
  S.cam.position.set(0,2.9,8.4);S.cam.lookAt(0,.9,-12);S.onSize=function(W,H){var a=W/H;S.cam.position.set(0,2.9,a<1?8.4+(1-a)*7:8.4);S.cam.lookAt(0,.9,-12)};S.resize();
  return{draw:function(st,dt,ts){var T=ts/1000,seen={},k;
      st.items.forEach(function(q){var G=live[q.id]||(live[q.id]=make(q));seen[q.id]=1;G.position.set(q.x*4.6,q.kind==="star"?1.05+Math.sin(T*3+q.id)*.14:1.25,-q.z*62);if(q.kind==="star")G.rotation.y=T*2.4+q.id;var sc=q.z>.9?(1-q.z)*10:1;G.scale.setScalar(Math.max(.01,sc))});
      for(k in live)if(!seen[k]){S.scene.remove(live[k]);delete live[k]}
      st.fx.splice(0).forEach(function(f){for(var j=0;j<9;j++){var s2=spr(f.kind==="star"?gold:dot,f.kind==="star"?.7:1.2,{op:1,add:f.kind==="star"});s2.position.set(f.x*4.6,1.1,-4.2);S.scene.add(s2);bursts.push({s:s2,t:0,v:new T3.Vector3((Math.random()-.5)*7,Math.random()*5,(Math.random()-.5)*3+4)})}});
      for(k=bursts.length-1;k>=0;k--){var b=bursts[k];b.t+=dt;b.s.position.addScaledVector(b.v,dt);b.s.material.opacity=Math.max(0,1-b.t/.6);if(b.t>.6){S.scene.remove(b.s);b.s.material.dispose();bursts.splice(k,1)}}
      var sh=st.bump>0?Math.sin(T*46)*st.bump*.5:0;rig.position.set(st.x*4.6+sh,.2+Math.sin(T*2.2)*.12,0);rig.rotation.z=clamp((st.x-st.tx)*.9,-.45,.45);rig.rotation.x=Math.sin(T*2.2)*.03;inner.userData.gallop(T);
      var spd=st.on?26:9;for(k=0;k<hn;k++){hp[k*3+2]+=dt*spd;if(hp[k*3+2]>12)hp[k*3+2]-=142}hg.attributes.position.needsUpdate=true;
      var sp=snow.userData.pos;for(k=0;k<snow.userData.n;k++){sp[k*3+2]+=dt*(spd*1.5);sp[k*3+1]-=dt*.8;if(sp[k*3+2]>8){sp[k*3+2]-=66;sp[k*3+1]=Math.random()*12-4}}snow.geometry.attributes.position.needsUpdate=true;
      S.step(ts)},
    dispose:function(){S.dispose()}}}

window.KA3D={can:can,ready:ready,intro:intro,globe:globe,tree:tree,flight:flight};
})();

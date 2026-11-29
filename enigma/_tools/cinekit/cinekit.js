/* Enigma Mystery — CineKit: gedeelde 3D-afwerking voor de three.js-spellen.
   attach(): gloed (bloom), filmische kleur, lichte lensrand en korrel bovenop het bestaande beeld.
   round(): afgeronde randen op blokken, rondere cilinders en bollen.
   env():   zachte reflecties op glanzende materialen.
   figure(): poppetje met armen, benen, gezicht en haar (+ walk/idle om het te laten bewegen).
   Schakelt vanzelf terug op trage apparaten (niveau 2 → 1 → 0 = oorspronkelijk beeld). */
var CINE = (function () {
  'use strict';
  var K = { rmin: .09, rmax: 30, rad: .03 };

  /* ---------- nabewerking ---------- */
  K.attach = function (TH, R, o) {
    o = o || {};
    try {
      var gl = R.getContext();
      if (typeof WebGL2RenderingContext === 'undefined' || !(gl instanceof WebGL2RenderingContext)) return null;
      var has = function (n) { try { return R.extensions.has ? R.extensions.has(n) : !!R.extensions.get(n); } catch (e) { return false; } };
      if (!has('EXT_color_buffer_float') && !has('EXT_color_buffer_half_float')) return null;
      var legacy = !('outputColorSpace' in R), st = { q: window.__q !== undefined ? window.__q : 2, fade: 1, bloom: o.bloom === undefined ? .1 : o.bloom, grade: o.grade === undefined ? 1 : o.grade },
        VS = 'varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}',
        sm = function (fs, u) { u.t = { value: null }; u.px = { value: new TH.Vector2() }; return new TH.ShaderMaterial({ vertexShader: VS, fragmentShader: 'varying vec2 vUv;uniform sampler2D t;uniform vec2 px;' + fs, uniforms: u, depthTest: false, depthWrite: false }); },
        T4 = 'vec3 t4(){return (texture2D(t,vUv+px*vec2(-1.,-1.)).rgb+texture2D(t,vUv+px*vec2(1.,-1.)).rgb+texture2D(t,vUv+px*vec2(-1.,1.)).rgb+texture2D(t,vUv+px*vec2(1.,1.)).rgb)*.25;}',
        pre = sm('uniform float sc;' + T4 + 'void main(){vec3 c=min(t4()*sc,vec3(3.5));float l=max(c.r,max(c.g,c.b)),k=clamp((l-' + (o.threshold || 1.4).toFixed(3) + ')/2.,0.,1.);gl_FragColor=vec4(c*k*k/sc,1.);}', { sc: { value: 1 } }),
        dn = sm(T4 + 'void main(){gl_FragColor=vec4(t4(),1.);}', {}),
        up = sm('uniform sampler2D b;vec3 s(float x,float y){return texture2D(t,vUv+px*vec2(x,y)).rgb;}void main(){vec3 c=s(0.,0.)*4.+(s(-1.,0.)+s(1.,0.)+s(0.,-1.)+s(0.,1.))*2.+s(-1.,-1.)+s(1.,-1.)+s(-1.,1.)+s(1.,1.);gl_FragColor=vec4(texture2D(b,vUv).rgb+c/16.,1.);}', { b: { value: null } }),
        fin = sm('uniform sampler2D b;uniform float time;uniform float fade;uniform float ex;uniform float tm;uniform float bloom;uniform float gr;' +
          'vec3 fit(vec3 v){vec3 a=v*(v+.0245786)-.000090537;vec3 d=v*(.983729*v+.432951)+.238081;return a/d;}' +
          'vec3 aces(vec3 c){c*=ex/.6;c=mat3(.59719,.076,.0284,.35458,.90834,.13383,.04823,.01566,.83777)*c;c=fit(c);c=mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602)*c;return clamp(c,0.,1.);}' +
          'vec3 srgb(vec3 c){return mix(c*12.92,1.055*pow(c,vec3(.41666))-.055,step(.0031308,c));}' +
          'void main(){vec2 d=vUv-.5;float r2=dot(d,d);vec2 o=d*r2*.012*gr;' +
          'vec3 c=vec3(texture2D(t,vUv+o).r,texture2D(t,vUv).g,texture2D(t,vUv-o).b);c+=texture2D(b,vUv).rgb*bloom;' +
          'c=tm>.5?aces(c):clamp(c*ex,0.,1.);' +
          'c=srgb(max(c,0.));float l=dot(c,vec3(.299,.587,.114));c=mix(vec3(l),c,1.+.08*gr);c+=vec3(-.004,.001,.009)*(1.-l)*(1.-l)*gr;c*=mix(vec3(1.),vec3(1.035,1.,.95),smoothstep(.45,1.,l)*gr);' +
          'c*=1.-r2*.42*gr;' +
          'float n=fract(sin(dot(vUv*vec2(1721.,983.)+time*37.,vec2(12.9898,78.233)))*43758.5453);c+=(n-.5)*.024*gr;' +
          'gl_FragColor=vec4(c*fade,1.);}', { b: { value: null }, time: { value: 0 }, fade: { value: 1 }, ex: { value: 1 }, tm: { value: 1 }, bloom: { value: .1 }, gr: { value: 1 } }),
        cam = new TH.OrthographicCamera(-1, 1, 1, -1, 0, 1), fs = new TH.Scene(), quad = new TH.Mesh(new TH.PlaneGeometry(2, 2), fin), rt = null, lv = [], sz = new TH.Vector2(), cw = 0, ch = 0, cq = -1,
        orig = R.render.bind(R), busy = false, tm0 = null, t0 = 0, last = 0, acc = 0, cnt = 0, slow = 0, clock = 0;
      quad.frustumCulled = false; fs.add(quad);
      var alloc = function (w, h) {
        if (rt) { rt.dispose(); lv.forEach(function (l) { l.d.dispose(); l.u.dispose(); }); }
        var k = st.q > 1 ? 1 : .72; w = Math.max(2, Math.floor(w * k)); h = Math.max(2, Math.floor(h * k));
        var op = { type: TH.HalfFloatType, minFilter: TH.LinearFilter, magFilter: TH.LinearFilter };
        if (st.q > 1 && TH.WebGLMultisampleRenderTarget) rt = new TH.WebGLMultisampleRenderTarget(w, h, op); else { if (st.q > 1) op.samples = 4; rt = new TH.WebGLRenderTarget(w, h, op); }
        lv = []; for (var i = 0; i < 5; i++) { w = Math.max(2, w >> 1); h = Math.max(2, h >> 1); var p = { type: TH.HalfFloatType, depthBuffer: false, minFilter: TH.LinearFilter, magFilter: TH.LinearFilter }; lv.push({ d: new TH.WebGLRenderTarget(w, h, p), u: new TH.WebGLRenderTarget(w, h, p), w: w, h: h }); }
      };
      var pass = function (m, src, dst, pw, ph, b) { m.uniforms.t.value = src; m.uniforms.px.value.set(1 / pw, 1 / ph); if (b) m.uniforms.b.value = b; quad.material = m; R.setRenderTarget(dst); orig(fs, cam); };
      var off = function (sc) { st.q = 0; st.offd = 1; if (legacy && tm0 !== null) { R.toneMapping = tm0; sc.traverse(function (x) { var m = x.material; if (m) (Array.isArray(m) ? m : [m]).forEach(function (y) { y.needsUpdate = true; }); }); } };
      R.render = function (sc, ca) {
        if (busy || R.getRenderTarget() !== null || (R.xr && R.xr.isPresenting)) return orig(sc, ca);
        if (st.q < 1) { if (!st.offd && sc && sc.traverse) off(sc); return orig(sc, ca); }
        var now = performance.now(); if (!t0) t0 = now;
        if (window.__q === undefined && now - t0 > 6000 && last) { acc += Math.min(100, now - last); if (++cnt >= 50) { if (acc / cnt > 42) { if (++slow >= 2) { slow = 0; if (st.q > 1) st.q = 1; else { off(sc); last = now; return orig(sc, ca); } } } else slow = 0; acc = cnt = 0; } }
        clock += last ? Math.min(.1, (now - last) / 1000) : 0; last = now; busy = true;
        try {
          R.getDrawingBufferSize(sz); if (sz.x !== cw || sz.y !== ch || cq !== st.q) { cw = sz.x; ch = sz.y; cq = st.q; alloc(cw, ch); }
          if (legacy) { if (R.toneMapping !== TH.NoToneMapping) { tm0 = R.toneMapping; R.toneMapping = TH.NoToneMapping; } } else tm0 = R.toneMapping;
          var tone = tm0 && tm0 !== TH.NoToneMapping, ex = tone ? R.toneMappingExposure : 1, i;
          R.setRenderTarget(rt); orig(sc, ca);
          pre.uniforms.sc.value = ex; pass(pre, rt.texture, lv[0].d, rt.width, rt.height);
          for (i = 1; i < lv.length; i++) pass(dn, lv[i - 1].d.texture, lv[i].d, lv[i - 1].w, lv[i - 1].h);
          var prev = lv[lv.length - 1].d; for (i = lv.length - 2; i >= 0; i--) { pass(up, prev.texture, lv[i].u, prev.width, prev.height, lv[i].d.texture); prev = lv[i].u; }
          fin.uniforms.time.value = clock % 97; fin.uniforms.fade.value = st.fade; fin.uniforms.ex.value = ex; fin.uniforms.tm.value = tone ? 1 : 0; fin.uniforms.bloom.value = st.bloom; fin.uniforms.gr.value = st.grade;
          pass(fin, rt.texture, null, rt.width, rt.height, lv[0].u.texture);
        } catch (e) { busy = false; R.setRenderTarget(null); off(sc); return orig(sc, ca); }
        busy = false;
      };
      return st;
    } catch (e) { return null; }
  };

  /* ---------- zachte reflecties ---------- */
  K.env = function (TH, R, scene, warm) {
    try {
      var pm = new TH.PMREMGenerator(R), es = new TH.Scene(); es.background = new TH.Color(0x030405);
      var pan = function (w, h, x, y, z, r, g, b) { var m = new TH.Mesh(new TH.PlaneGeometry(w, h), new TH.MeshBasicMaterial({ color: new TH.Color(r, g, b), side: TH.DoubleSide })); m.position.set(x, y, z); m.lookAt(0, 0, 0); es.add(m); };
      if (warm) { pan(3, 3, 0, 6, 1, 3.2, 2.3, 1.3); pan(4, 2, -8, 3, -4, .35, .6, 1.2); pan(10, 5, 0, 2, 9, .22, .18, .15); }
      else { pan(6, 6, 0, 9, 0, .3, .42, .75); pan(3, 3, -8, 3, 5, 2.2, 1.5, .8); pan(8, 3, 8, 2, -6, .15, .25, .7); }
      scene.environment = pm.fromScene(es, .035).texture; pm.dispose(); return true;
    } catch (e) { return false; }
  };

  /* ---------- ronde randen en rondere vormen ---------- */
  function roundIt(TH, g, w, h, d) {
    var m = Math.min(w, h, d), r = Math.min(K.rad, m * .2), P = g.attributes.position, N = g.attributes.normal, hx = w / 2 - r, hy = h / 2 - r, hz = d / 2 - r, v = new TH.Vector3(), c = new TH.Vector3();
    var inn = function (a, half, lim) { return Math.abs(a) < half - 1e-5 ? (a > 0 ? lim : -lim) : a; };
    for (var i = 0; i < P.count; i++) { v.set(inn(P.getX(i), w / 2, hx), inn(P.getY(i), h / 2, hy), inn(P.getZ(i), d / 2, hz)); c.set(Math.max(-hx, Math.min(hx, v.x)), Math.max(-hy, Math.min(hy, v.y)), Math.max(-hz, Math.min(hz, v.z))); v.sub(c); if (v.lengthSq() > 1e-10) { v.normalize(); N.setXYZ(i, v.x, v.y, v.z); c.addScaledVector(v, r); } P.setXYZ(i, c.x, c.y, c.z); }
  }
  K.rbox = function (TH, B, w, h, d) { var g = new B(w, h, d, 3, 3, 3); roundIt(TH, g, w, h, d); return g; };
  K.round = function (TH) {
    try {
      var ok = function (n) { var d = Object.getOwnPropertyDescriptor(TH, n); return d && (d.writable || d.set); };
      if (!ok('BoxGeometry')) return false;
      var B = TH.BoxGeometry, C = TH.CylinderGeometry, S = TH.SphereGeometry;
      var RB = function (w, h, d, sw, sh, sd) { w = w === undefined ? 1 : w; h = h === undefined ? 1 : h; d = d === undefined ? 1 : d; if (sw > 1 || sh > 1 || sd > 1 || Math.min(w, h, d) < K.rmin || Math.max(w, h, d) > K.rmax) return new B(w, h, d, sw, sh, sd); return K.rbox(TH, B, w, h, d); };
      RB.prototype = B.prototype; TH.BoxGeometry = RB; if (TH.BoxBufferGeometry && ok('BoxBufferGeometry')) TH.BoxBufferGeometry = RB;
      if (ok('CylinderGeometry')) { var RC = function (a, b, h, rs, hs, oe, ts, tl) { if (rs === undefined) rs = 28; else if (rs >= 8 && rs < 26) rs = 26; return new C(a, b, h, rs, hs, oe, ts, tl); }; RC.prototype = C.prototype; TH.CylinderGeometry = RC; if (TH.CylinderBufferGeometry && ok('CylinderBufferGeometry')) TH.CylinderBufferGeometry = RC; }
      if (ok('SphereGeometry')) { var RS = function (r, ws, hs, a, b, c, d) { if (ws === undefined) ws = 28; else if (ws >= 8 && ws < 24) ws = 24; if (hs === undefined) hs = 18; else if (hs >= 6 && hs < 16) hs = 16; return new S(r, ws, hs, a, b, c, d); }; RS.prototype = S.prototype; TH.SphereGeometry = RS; if (TH.SphereBufferGeometry && ok('SphereBufferGeometry')) TH.SphereBufferGeometry = RS; }
      return true;
    } catch (e) { return false; }
  };

  /* ---------- poppetje ---------- */
  K.figure = function (TH, o) {
    o = o || {};
    var f = new TH.Group(), u = f.userData, body = new TH.Group(), Mat = o.lambert ? TH.MeshLambertMaterial : TH.MeshStandardMaterial,
      mat = function (c, x) { var p = { color: c }; if (!o.lambert) p.roughness = .8; if (x) for (var k in x) p[k] = x[k]; return new Mat(p); },
      skin = o.skin || 0xdba784, pants = o.pants || 0x1b1d23, coat = o.coat || 0x3a342c, hair = o.hair || 0x1f150e, sh = o.shadow !== false,
      add = function (g, geo, c, x, y, z, x2) { var m = new TH.Mesh(geo, typeof c === 'object' ? c : mat(c, x2)); m.position.set(x, y, z); m.castShadow = sh; g.add(m); return m; },
      cap = function (g, r, len, x, y, z, c) { if (TH.CapsuleGeometry) return add(g, new TH.CapsuleGeometry(r, len, 4, 12), c, x, y, z); var q = new TH.Group(); q.position.set(x, y, z); g.add(q); add(q, new TH.CylinderGeometry(r, r, len, 12), c, 0, 0, 0); add(q, new TH.SphereGeometry(r, 12, 8), c, 0, len / 2, 0); add(q, new TH.SphereGeometry(r, 12, 8), c, 0, -len / 2, 0); return q; },
      sph = function (g, r, x, y, z, c, x2) { return add(g, new TH.SphereGeometry(r, 18, 12), c, x, y, z, x2); },
      cyl = function (g, a, b, h, x, y, z, c) { return add(g, new TH.CylinderGeometry(a, b, h, 18), c, x, y, z); },
      box = function (g, w, h, d, x, y, z, c) { return add(g, new TH.BoxGeometry(w, h, d), c, x, y, z); },
      piv = function (g, x, y, z) { var p = new TH.Group(); p.position.set(x, y, z); g.add(p); return p; };
    f.add(body); u.body = body; u.seed = o.seed || 0; u.cine = 1;
    var cm = mat(coat, o.lambert ? { side: TH.DoubleSide } : { side: TH.DoubleSide, roughness: .78 }), pm = mat(pants), skm = mat(skin), hm = mat(hair);
    u.legs = [-1, 1].map(function (s) { var hip = piv(body, s * .095, .9, 0); cap(hip, .078, .3, 0, -.21, 0, pm); var knee = piv(hip, 0, -.43, 0); cap(knee, .062, .3, 0, -.2, 0, pm); box(knee, .1, .09, .26, 0, -.42, .05, 0x0d0c0b); return { hip: hip, knee: knee }; });
    if (o.skirt) { var sk = cyl(body, .17, .3, .62, 0, .62, 0, cm); sk.scale.z = .8; }
    var pv = cyl(body, .17, .16, .16, 0, .9, 0, o.skirt ? cm : pm); pv.scale.z = .72;
    var hem = o.hem === undefined ? .5 : o.hem, pts = [[0, hem], [.2 + (.9 - hem) * .09, hem], [.185, .92], [.168, 1.1], [.2, 1.3], [.19, 1.4], [.085, 1.465], [0, 1.47]].map(function (p) { return new TH.Vector2(p[0], p[1]); });
    var tm = new TH.Mesh(new TH.LatheGeometry(pts, 18), cm); tm.scale.z = .7; tm.castShadow = sh; body.add(tm); u.torso = tm;
    if (o.apron) { var ap = box(body, .26, .5, .02, 0, .95, .135, o.apron); ap.castShadow = false; }
    if (o.collar !== false) box(body, .11, .15, .03, 0, 1.345, .118, 0xeee6d4);
    if (o.tie) box(body, .04, .15, .035, 0, 1.33, .121, o.tie);
    if (o.scarf) { var sc = cyl(body, .1, .11, .07, 0, 1.46, 0, o.scarf); sc.scale.z = .9; }
    u.arms = [-1, 1].map(function (s) { var a = piv(body, s * .228, 1.37, 0); sph(a, .068, 0, 0, 0, cm); cap(a, .058, .2, 0, -.15, 0, cm); var el = piv(a, 0, -.3, 0); cap(el, .05, .18, 0, -.13, 0, cm); sph(el, .05, 0, -.285, 0, skm); a.rotation.z = s * .1; return { sh: a, el: el, s: s }; });
    var head = piv(body, 0, 1.5, 0); u.head = head; cyl(head, .05, .058, .1, 0, 0, 0, skm);
    var sk2 = sph(head, .115, 0, .14, 0, skm); sk2.scale.set(.94, 1.15, 1.02); var jaw = sph(head, .085, 0, .075, .02, skm); jaw.scale.set(.95, .8, .95);
    sph(head, .021, 0, .115, .118, skm); [-1, 1].forEach(function (s) { sph(head, .013, s * .042, .158, .1, 0x15110e).castShadow = false; sph(head, .026, s * .108, .14, -.005, skm); });
    if (!o.bald) { var hg = add(head, new TH.SphereGeometry(.123, 20, 12, 0, Math.PI * 2, 0, Math.PI * .56), hm, 0, .15, -.014); hg.scale.set(.98, 1.15, 1.07); hg.rotation.x = -.38; }
    if (o.style === 'bun') sph(head, .058, 0, .235, -.115, hm);
    if (o.style === 'long') { var lh = cap(head, .1, .15, 0, .03, -.05, hm); lh.scale.set(1.12, 1, .55); }
    if (o.beard) { var bd = sph(head, .088, 0, .07, .026, hm); bd.scale.set(.98, .78, .98); }
    if (o.hat) { cyl(head, .2, .2, .014, 0, .222, 0, o.hat).rotation.x = .07; cyl(head, .108, .126, .12, 0, .285, 0, o.hat); }
    if (o.cap) { var cp = add(head, new TH.SphereGeometry(.126, 18, 10, 0, Math.PI * 2, 0, Math.PI * .42), mat(o.cap), 0, .17, 0); cp.scale.set(1, .9, 1.05); var vz = cyl(head, .1, .1, .012, 0, .19, .1, o.cap); vz.scale.x = .9; }
    if (o.glasses) [-1, 1].forEach(function (s) { var t = new TH.Mesh(new TH.TorusGeometry(.027, .0045, 6, 16), mat(0x15110e)); t.position.set(s * .042, .158, .108); head.add(t); });
    if (o.lantern) { var ln = piv(u.arms[1].el, 0, -.36, .02); box(ln, .09, .13, .09, 0, 0, 0, new TH.MeshBasicMaterial({ color: o.lantern })); cyl(ln, .012, .012, .1, 0, .1, 0, 0x15110e); u.lantern = ln; }
    if (o.pose === 'sit') { u.sit = 1; body.position.y = -.38; u.legs.forEach(function (l) { l.hip.rotation.x = -1.5; l.knee.rotation.x = 1.5; }); u.arms.forEach(function (a) { a.sh.rotation.x = -.8; a.el.rotation.x = -.92; a.sh.rotation.z = a.s * .02; }); }
    if (o.h) f.scale.setScalar(o.h / 1.72);
    return f;
  };
  /* lopen: ph = fase (rad), amt = 0..1 */
  K.walk = function (f, ph, amt) {
    var u = f.userData; if (!u.cine) return; var st = Math.sin(ph) * .55 * amt;
    u.legs[0].hip.rotation.x = st; u.legs[1].hip.rotation.x = -st; u.legs[0].knee.rotation.x = Math.max(0, st) * 1.1; u.legs[1].knee.rotation.x = Math.max(0, -st) * 1.1;
    u.arms[0].sh.rotation.x = -st * .7; u.arms[1].sh.rotation.x = u.lantern ? -.5 : st * .7; u.arms[0].el.rotation.x = -.2 - Math.max(0, st) * .5; u.arms[1].el.rotation.x = u.lantern ? -.7 : -.2 - Math.max(0, -st) * .5; u.body.position.y = -Math.abs(st) * .025;
  };
  /* stilstaan: ademen en rondkijken */
  K.idle = function (f, t) {
    var u = f.userData; if (!u.cine) return; var s = u.seed;
    u.torso.scale.x = 1 + Math.sin(t * 1.6 + s) * .014; u.head.rotation.y = Math.sin(t * .43 + s) * .35 + Math.sin(t * .17 + s * 2) * .15; u.head.rotation.x = Math.sin(t * .31 + s) * .06;
    if (!u.sit) { u.arms[0].sh.rotation.x = Math.sin(t * .7 + s) * .06; if (!u.lantern) u.arms[1].sh.rotation.x = -Math.sin(t * .7 + s) * .06; u.body.rotation.z = Math.sin(t * .5 + s) * .012; }
  };
  return K;
})();

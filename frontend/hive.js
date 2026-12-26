// The Command screen: ASFA as a living mind. The core is texture; every cluster around it is real data from /api/hive.
// Built with:  npx esbuild frontend/hive.js --bundle --minify --format=iife --outfile=static/js/hive.js   (needs three@0.161)
import * as THREE from 'three';

const $ = s => document.querySelector(s), clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const C = h => new THREE.Color(h), ICE = C(0x8fdcf0), PAPER = C(0xf3eee2), GOLD = C(0xffc46b), RED = C(0xe5383b);
// Both of Ronin's ways in end on this page's first frame, so with ?in=expand the core is already formed and waits, still, until
// the desktop says it is on screen. Then your areas grow out of it. Ronin's web/src/mind.js mirrors core() and its shading.
const landed = !still && new URLSearchParams(location.search).get('in') === 'expand'; let hold = landed, quiet = landed;   // quiet: only the brain, until you click
if (landed) { document.body.classList.add('landing'); history.replaceState(null, '', location.pathname); }
let seed = 20261225; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const ball = () => { for (;;) { const v = new THREE.Vector3(rnd() * 2 - 1, rnd() * 2 - 1, rnd() * 2 - 1); if (v.lengthSq() < 1) return v; } };

const canvas = $('#hive');
const gl = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
gl.setClearColor(0x05080d, 1);
const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(38, 1, .1, 80), mind = new THREE.Group(); scene.add(mind);
const U = { uT: { value: 0 }, uIn: { value: still || landed ? 1 : 0 }, uOpen: { value: still ? 1 : 0 }, uPx: { value: 1 }, uFocus: { value: -1 }, uDim: { value: 0 }, uRing: { value: new THREE.Vector4(0, 0, 0, -99) }, uHot: { value: -1 }, uBuzz: { value: 0 }, uAsp: { value: 1 }, uTouch: { value: new THREE.Vector3(9, 9, 0) } };

// Everything flies in from the dark and settles, then breathes. `area` is -1 for the core.
const MOVE = `uniform float uT,uIn,uOpen,uPx,uFocus,uDim,uHot; uniform vec4 uRing; attribute vec3 from; attribute float area,seed,fire;
  vec3 place(vec3 p,vec3 f,float s,float a){ float k=clamp((a<0.?uIn:uOpen)*1.7-s*.7,0.,1.); k=1.-pow(1.-k,4.);
    vec3 w=vec3(sin(uT*.42+s*31.),cos(uT*.37+s*47.),sin(uT*.33+s*23.))*(a<0.?.035:.05); return mix(f,p+w,k); }
  float ring(vec3 p){ float d=length(p-uRing.xyz),r=(uT-uRing.w)*3.4; return exp(-pow((d-r)*2.6,2.))*exp(-(uT-uRing.w)*.7)*step(0.,uT-uRing.w); }
  // a nerve firing: a hard flash, a quick fall, and a faint afterglow
  float zap(){ float d=uT-fire; return step(0.,d)*(exp(-d*11.)+.28*exp(-d*2.6)); }
  // the pointer: cells near it wake up, brightest on the side facing you
  uniform vec3 uTouch; uniform float uAsp;
  float touch(vec4 g,float mz){ vec2 d=(g.xy/g.w-uTouch.xy)*vec2(uAsp,1.); float r=dot(d,d); return uTouch.z*(exp(-r*95.)+.3*exp(-r*20.))*smoothstep(-13.4,-10.4,mz); }
  float lit(float a){ return mix(1.,(a==uFocus)?1.25:(a<0.?.3:.12),uDim); }`;
const add = { transparent: true, depthWrite: false, depthTest: false, blending: THREE.AdditiveBlending };
const dotMat = new THREE.ShaderMaterial({ ...add, uniforms: U,
  vertexShader: MOVE + `attribute vec3 color; attribute float size,idx; varying vec3 vC; varying float vA,vS;
    void main(){ vec3 p=place(position,from,seed,area); float g=ring(p),h=step(abs(idx-uHot),.5),z=zap(); vC=mix(color,vec3(1.,.93,.8),clamp(g*.8+h,0.,1.)); vC=mix(vC,vec3(.72,.93,1.),clamp(z*1.3,0.,1.));
      float tw=.72+.28*sin(uT*(.8+seed*2.2)+seed*60.); vec4 m=modelViewMatrix*vec4(p,1.); gl_Position=projectionMatrix*m; float q=touch(gl_Position,m.z); vC=mix(vC,vec3(.86,.96,1.),clamp(q*.8,0.,1.));
      float s=size*(1.+g*1.5+h*1.2+q*1.25)+z*(area<0.?2.5:3.8); vS=s; gl_PointSize=min(120.,s*uPx*58./-m.z); vA=(tw+g*1.4+h+z*1.9+q*1.5)*lit(area)*smoothstep(0.,.25,area<0.?uIn:uOpen)*smoothstep(-26.,-9.,m.z); }`,
  fragmentShader: `varying vec3 vC; varying float vA,vS; void main(){ vec2 p=gl_PointCoord*2.-1.; float r=dot(p,p); if(r>1.)discard;
      float core=exp(-r*20.),halo=exp(-r*4.)*(1.-r); gl_FragColor=vec4(vC*(core*2.2+halo*.55),vA); }` });
const lineMat = new THREE.ShaderMaterial({ ...add, uniforms: U,
  vertexShader: MOVE + `attribute vec3 color; attribute float a,t,lane; varying vec3 vC; varying float vA,vT,vL,vR,vZ,vQ;
    void main(){ vec3 p=place(position,from,seed,area); vR=ring(p); vZ=zap(); vC=color; vT=t; vL=lane; vec4 m=modelViewMatrix*vec4(p,1.); gl_Position=projectionMatrix*m; vQ=touch(gl_Position,m.z);
      vA=a*lit(area)*smoothstep(.55,1.,area<0.?uIn:uOpen)*smoothstep(-26.,-9.,m.z); }`,
  // lane<0: a plain thread. lane>=0: a nerve, with sparks running along it.
  fragmentShader: `uniform float uT; varying vec3 vC; varying float vA,vT,vL,vR,vZ,vQ; void main(){ float s=0.; vec3 c=vC;
      if(vL>=0.){ float f=fract(uT*(.16+.05*fract(vL*3.7))+fract(vL*.618)),d=vT-f; s=exp(-d*d*(d<0.?900.:6000.))*7.; c=mix(c,vec3(1.,.95,.85),clamp(s*.2,0.,1.)); }
      c=mix(c,vec3(.7,.93,1.),clamp(vZ*1.5+vQ*.8,0.,1.)); gl_FragColor=vec4(c*(1.+s+vR*7.+vZ*9.+vQ*5.),vA); }` });

function cloud(list) {
  const g = new THREE.BufferGeometry(), f = (k, n, fn) => g.setAttribute(k, new THREE.Float32BufferAttribute(list.flatMap(fn), n));
  f('position', 3, o => o.p.toArray()); f('from', 3, o => o.f.toArray()); f('color', 3, o => o.c.toArray()); f('size', 1, o => [o.s]);
  f('seed', 1, o => [o.k]); f('area', 1, o => [o.a]); f('idx', 1, o => [o.i ?? -9]); f('fire', 1, () => [-99]);
  const m = new THREE.Points(g, dotMat); m.frustumCulled = false; return m;
}
function threads(list) { // each: {pts:[{p,f,k}], c, a, area, lane}
  const P = [], F = [], K = [], CC = [], A = [], T = [], L = [], R = [];
  for (const o of list) for (let i = 0; i < o.pts.length - 1; i++) for (const j of [i, i + 1]) { const q = o.pts[j];
    P.push(...q.p.toArray()); F.push(...q.f.toArray()); K.push(q.k); CC.push(...o.c.toArray()); A.push(o.a); T.push(j / (o.pts.length - 1)); L.push(o.lane ?? -1); R.push(o.area); }
  const g = new THREE.BufferGeometry(), s = (k, v, n) => g.setAttribute(k, new THREE.Float32BufferAttribute(v, n));
  s('position', P, 3); s('from', F, 3); s('seed', K, 1); s('color', CC, 3); s('a', A, 1); s('t', T, 1); s('lane', L, 1); s('area', R, 1); s('fire', K.map(() => -99), 1);
  const m = new THREE.LineSegments(g, lineMat); m.frustumCulled = false; return m;
}
const far = () => ball().normalize().multiplyScalar(9 + rnd() * 9);

// ── the core: two folded lobes, wired to their neighbours ──
let web = null;
function core() {
  const N = 2100, pts = [], cell = new Map(), G = .25, key = v => [v.x, v.y, v.z].map(q => Math.floor(q / G)).join();
  while (pts.length < N) {
    const d = ball().normalize(), shell = rnd() < .74, side = d.x < 0 ? -1 : 1;
    const fold = 1 + .085 * Math.sin(d.y * 11 + 3 * Math.sin(d.z * 7)) + .06 * Math.sin(d.z * 15 + d.x * 9);
    const r = (shell ? .93 + rnd() * .09 : Math.cbrt(rnd()) * .88) * fold, p = new THREE.Vector3(d.x * 1.12, d.y * .98, d.z * 1.22).multiplyScalar(r * 1.42);
    p.x += side * .09; if (p.y < -.7) p.multiplyScalar(.93);
    const o = { p, f: far(), k: rnd(), a: -1, s: shell ? .55 + rnd() * .75 : .4 + rnd() * .5, c: ICE.clone().lerp(PAPER, rnd() * .6).multiplyScalar(shell ? .95 : .6) };
    if (rnd() < .03) { o.s = 2.1; o.c = PAPER.clone(); }
    pts.push(o); const k = key(p); (cell.get(k) || cell.set(k, []).get(k)).push(o);
  }
  const L = []; pts.forEach((o, i) => { o.n = i; o.near = []; });
  for (const o of pts) { const [x, y, z] = key(o.p).split(',').map(Number), near = [];
    for (let i = -1; i < 2; i++) for (let j = -1; j < 2; j++) for (let k = -1; k < 2; k++) for (const q of cell.get([x + i, y + j, z + k].join()) || []) { const d = q.p.distanceTo(o.p); if (q !== o && d < G) near.push([d, q]); }
    near.sort((a, b) => a[0] - b[0]).slice(0, 4).forEach(([, q]) => { if (q.k > o.k || rnd() < .4) { o.near.push([q, L.length]); q.near.push([o, L.length]); L.push({ pts: [o, q], c: ICE, a: .15, area: -1, lane: rnd() < .06 ? rnd() * 90 : -1 }); } }); }
  const out = [cloud(pts), threads(L)]; web = { pts, dots: out[0].geometry.attributes.fire, wires: out[1].geometry.attributes.fire }; return out;
}
const glow = (() => { const m = new THREE.Mesh(new THREE.PlaneGeometry(9, 7.4), new THREE.ShaderMaterial({ ...add, uniforms: U, vertexShader: 'varying vec2 v; void main(){ v=uv*2.-1.; vec4 m=modelViewMatrix*vec4(0.,0.,0.,1.); m.xy+=position.xy; gl_Position=projectionMatrix*m; }',
  fragmentShader: 'uniform float uT,uIn,uDim,uBuzz; uniform vec4 uRing; varying vec2 v; void main(){ float r=length(v),b=exp(-(uT-uRing.w)*1.4)*step(0.,uT-uRing.w); vec3 c=mix(vec3(.10,.34,.44),vec3(.42,.30,.16),exp(-r*r*14.)); gl_FragColor=vec4(c,(exp(-r*r*5.5)*(.62+.07*sin(uT*.9)+uBuzz*.3)+b*.25*exp(-r*r*8.))*smoothstep(1.,.7,r)*uIn*(1.-uDim*.75)); }' })); m.frustumCulled = false; m.renderOrder = -1; return m; })();
// two broken rings of instrument marks, the one nod to a cockpit
function dial(r, tilt, gap, n) { const v = []; for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2; if (Math.sin(a * 2 + gap) > .72) continue; const l = i % 10 ? .035 : .1; v.push(Math.cos(a) * r, Math.sin(a) * r, 0, Math.cos(a) * (r + l), Math.sin(a) * (r + l), 0); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(v, 3)); const m = new THREE.LineSegments(g, new THREE.LineBasicMaterial({ ...add, color: 0x8fdcf0, opacity: 0 })); m.rotation.set(...tilt); return m; }
const dials = [dial(2.3, [1.25, .2, 0], 0, 180), dial(2.62, [1.42, -.32, .4], 2, 220)];

// ── the areas ──
let hubs = [], nodes = [], live = null, focus = -1;
function build(data) {
  if (live) { mind.remove(live); live.traverse(o => o.geometry?.dispose()); }
  live = new THREE.Group(); mind.add(live); hubs = []; nodes = []; const P = [], L = [], n = data.areas.length;
  data.areas.forEach((a, h) => {
    const th = (h + .5) / n * Math.PI * 2 + .12, hub = new THREE.Vector3(Math.cos(th) * 3.75, Math.sin(th) * 2.2 + (h % 2 ? .12 : -.12), Math.sin(th * 1.7 + 1) * 1.15);
    const H = { p: hub, f: far(), k: .25 + h * .07, a: h, s: 6.4, c: PAPER.clone(), i: nodes.length }; P.push(H); hubs.push({ ...a, p: hub, dot: H }); nodes.push({ t: a.name, d: `${a.stat} ${a.label}`, p: hub, h, hub: true, k: H.k });
    const m = a.nodes.length, top = Math.max(...a.nodes.map(o => o.w), 1), mine = [];
    a.nodes.forEach((o, i) => { const y = 1 - (i + .5) / m * 2, q = Math.sqrt(1 - y * y), g = i * 2.39996, r = .42 + .5 * Math.sqrt(m / 46) * (.7 + .3 * rnd());
      const p = hub.clone().add(new THREE.Vector3(Math.cos(g) * q, y * .82, Math.sin(g) * q).multiplyScalar(r));
      const D = { p, f: far(), k: rnd() * .9, a: h, s: 1.7 + 2.2 * Math.sqrt(o.w / top) + (o.fresh ? .9 : 0), c: o.fresh ? GOLD.clone() : ICE.clone().lerp(PAPER, .35 + .4 * o.w / top), i: nodes.length };
      P.push(D); mine.push(D); nodes.push({ ...o, p, h, k: D.k }); L.push({ pts: [H, D], c: ICE, a: .13, area: h, lane: o.fresh ? rnd() * 90 : -1 }); });
    mine.forEach((o, i) => { const z = mine.filter((_, j) => j !== i).sort((u, v) => u.p.distanceTo(o.p) - v.p.distanceTo(o.p))[0]; if (z) L.push({ pts: [o, z], c: ICE, a: .34, area: h }); });
    // three nerves braid from each area into the core
    for (let b = 0; b < 3; b++) { const e = hub.clone().normalize().multiplyScalar(1.25).add(ball().multiplyScalar(.35)), mid = hub.clone().lerp(e, .5).add(ball().multiplyScalar(.62)), cv = new THREE.QuadraticBezierCurve3(hub, mid, e), f = far();
      L.push({ pts: cv.getPoints(26).map((p, j) => ({ p, f: f.clone().lerp(H.f, 1 - j / 26), k: H.k })), c: a.nodes.some(o => o.fresh) ? GOLD : ICE, a: .3, area: h, lane: h * 7.3 + b * 2.9 }); }
  });
  if (landed) P.forEach(o => { o.f = o.p.clone().normalize().multiplyScalar(1.2 + .3 * o.k); }), L.forEach(l => l.pts.forEach(q => { q.f = q.p.clone().normalize().multiplyScalar(1.2); }));
  const w = threads(L), c = cloud(P); live.add(w, c); live.fire = c.geometry.attributes.fire; live.dots = P; labels();
}
function ripple(key) { const h = hubs.find(q => q.key === key); U.uRing.value.set(...(h ? h.p.toArray() : [0, 0, 0]), U.uT.value); }

// ── electricity ──
// An impulse starts at one cell and spreads along the real wiring, a few forks at each step, until it runs out.
function impulse(from, reach) { const t0 = U.uT.value, seen = new Set([from]); let edge = [[from, 0]]; web.dots.array[from.n] = t0;
  for (let d = 0; d < reach && edge.length; d++) { const next = []; for (const [o, t] of edge) { let forks = 0; for (const [q, w] of [...o.near].sort(() => Math.random() - .5)) { if (seen.has(q) || forks >= (Math.random() < .42 ? 2 : 1)) continue; seen.add(q); forks++; const at = t + .018 + Math.random() * .03; web.dots.array[q.n] = t0 + at; web.wires.array[w * 2] = t0 + t; web.wires.array[w * 2 + 1] = t0 + at; next.push([q, at]); } } edge = next.slice(0, 26); }
  web.dots.needsUpdate = web.wires.needsUpdate = true; }
// Lightning: a crooked ribbon that redraws itself as it burns.
const SEG = 26, MAX = 14, bolts = Array.from({ length: MAX }, () => null), boltGeo = new THREE.BufferGeometry(), bA = {}; { const n = MAX * SEG * 4, ix = []; for (const [k, z] of [['position', 3], ['other', 3], ['side', 2], ['heat', 1]]) boltGeo.setAttribute(k, bA[k] = new THREE.BufferAttribute(new Float32Array(n * z), z)); for (let i = 0; i < MAX * SEG; i++) { const a = i * 4; ix.push(a, a + 1, a + 2, a + 2, a + 1, a + 3); } boltGeo.setIndex(ix); }
const boltMesh = new THREE.Mesh(boltGeo, new THREE.ShaderMaterial({ ...add, side: THREE.DoubleSide, uniforms: U,
  vertexShader: 'uniform float uAsp,uDim; attribute vec3 other; attribute vec2 side; attribute float heat; varying float vS,vH; void main(){ vec4 a=projectionMatrix*modelViewMatrix*vec4(position,1.),b=projectionMatrix*modelViewMatrix*vec4(other,1.); vec2 d=(b.xy/b.w-a.xy/a.w)*vec2(uAsp,1.)*side.y; d/=max(length(d),1e-5); a.xy+=vec2(-d.y/uAsp,d.x)*side.x*(.011+.010*heat)*a.w; vS=side.x; vH=heat*(1.-uDim*.8); gl_Position=a; }',
  fragmentShader: 'varying float vS,vH; void main(){ float r=abs(vS); gl_FragColor=vec4(mix(vec3(.30,.72,1.),vec3(.95,.99,1.),exp(-r*r*60.)),(exp(-r*r*90.)*1.25+exp(-r*r*9.)*.26)*vH); }' })); boltMesh.frustumCulled = false; boltMesh.renderOrder = 5;
const tmp = new THREE.Vector3();
function crooked(b) { const n = b.path.length - 1, off = new Float32Array(n + 1), wob = (a, z, k) => { if (z - a < 2) return; const m = (a + z) >> 1; b.jag[m] = b.jag[a].clone().add(b.jag[z]).multiplyScalar(.5).add(tmp.set(Math.random() - .5, Math.random() - .5, Math.random() - .5).multiplyScalar(k)); wob(a, m, k * .56); wob(m, z, k * .56); }; b.jag = []; b.jag[0] = b.jag[n] = new THREE.Vector3(); wob(0, n, b.rough); b.jag = b.path.map((p, i) => p.clone().add(b.jag[i] || new THREE.Vector3())); }
function bolt(path, life, rough, power = 1) { const i = bolts.findIndex(b => !b); if (i < 0) return; const b = { path, life, rough, power, t: 0, re: 0 }; crooked(b); bolts[i] = b; }
const line = (n, fn) => Array.from({ length: n + 1 }, (_, i) => fn(i / n));
function arc(a, b, life, power) { const la = a.length(), lb = b.length(), da = a.clone().normalize(), db = b.clone().normalize(), path = line(SEG, k => da.clone().lerp(db, k).normalize().multiplyScalar((la + (lb - la) * k) * (1.03 + .13 * Math.sin(k * Math.PI)))); bolt(path, life, a.distanceTo(b) * .2, power);
  if (Math.random() < .7) { const s = path[6 + Math.random() * 12 | 0], e = s.clone().multiplyScalar(1.05).add(ball().multiplyScalar(.6)); bolt(line(SEG, k => s.clone().lerp(e, k)), life * .7, .12, power * .55); } }
const near = (p, lo, hi) => { for (let i = 0; i < 60; i++) { const q = web.pts[Math.random() * web.pts.length | 0], d = q.p.distanceTo(p); if (d > lo && d < hi && q.p.length() > 1.15) return q; } return web.pts[0]; };
function strike(big) { const a = near(new THREE.Vector3(), 1.15, 2.2), b = near(a.p, big ? .9 : .4, big ? 2.1 : 1.1); arc(a.p, b.p, .16 + Math.random() * (big ? .3 : .16), big ? 1 : .8); impulse(a, big ? 15 : 9); impulse(b, big ? 18 : 10); buzz = Math.min(1, buzz + (big ? .5 : .16)); }
// Now and then a thought leaves the core for one of your areas, and that area answers.
function reach(h, back) { const H = hubs[h]; if (!H || !live.fire || quiet) return; const a = near(H.p, 0, H.p.length() - .55), ends = back ? [H.p, a.p] : [a.p, H.p], bow = ball().multiplyScalar(.5), mid = ends[0].clone().lerp(ends[1], .5).add(bow), c = new THREE.QuadraticBezierCurve3(ends[0], mid, ends[1]); bolt(c.getPoints(SEG), .3 + Math.random() * .16, .34, .9); impulse(a, back ? 20 : 8);
  const t = U.uT.value; live.dots.forEach((o, i) => { if (o.a === h) live.fire.array[i] = t + (back ? 0 : .07) + o.p.distanceTo(H.p) * .22 + Math.random() * .05; }); live.fire.needsUpdate = true; buzz = Math.min(1, buzz + .3); }
let buzz = 0, wait = .2, storm = 9, left = 0;
function electric(dt) { if (still || (!quiet && U.uOpen.value < .95)) return; wait -= dt; storm -= dt;
  if (storm < 0) { left = 7 + Math.random() * 8 | 0; storm = 8 + Math.random() * 13; }
  if (wait < 0) { const r = Math.random(); if (left > 0) { left--; strike(r < .45); if (r > .72) reach(Math.random() * hubs.length | 0); wait = .03 + Math.random() * .13; } else { if (r < .55) impulse(web.pts[Math.random() * web.pts.length | 0], 8 + Math.random() * 9); else if (r < .85) strike(false); else if (r < .93) strike(true); else reach(Math.random() * hubs.length | 0, Math.random() < .5); wait = .1 - Math.log(1 - Math.random()) * .42; } }
  buzz *= Math.exp(-dt * 3.4); U.uBuzz.value = buzz; }
// Your pointer is a finger on a plasma globe: cells light under it, and it draws sparks to itself as it moves.
let near2 = [], look2 = 0, want = 0, gone = 0, spark = 0; const m3 = new THREE.Matrix4(), v4 = new THREE.Vector3(), finger = new THREE.Vector3();
function under() { near2 = []; m3.multiplyMatrices(cam.matrixWorldInverse, mind.matrixWorld); const f = H0 / 2 / Math.tan(cam.fov * Math.PI / 360); let bz = -99; for (const o of web.pts) { v4.copy(o.p).applyMatrix4(m3); const x = W / 2 + v4.x / -v4.z * f, y = H0 / 2 - v4.y / -v4.z * f, d = Math.hypot(x - px, y - py) / H0; if (d < .062) { near2.push([o, d, v4.z]); if (v4.z > bz) { bz = v4.z; finger.copy(o.p); } } }
  near2 = near2.filter(q => q[2] > bz - .9); }
function play(dt) { look2 -= dt; if (look2 < 0) { look2 = .05; if (px >= 0 && focus < 0 && !drag && U.uIn.value > .95) under(); else near2 = []; want = near2.length > 2 ? 1 : 0; }
  const t = U.uTouch.value; t.x = px / W * 2 - 1; t.y = 1 - py / H0 * 2; t.z += (want - t.z) * Math.min(1, dt * (want ? 9 : 4)); if (!want || still) { gone = 0; return; }
  gone += Math.hypot(px - (play.x ?? px), py - (play.y ?? py)); play.x = px; play.y = py; spark -= dt;
  if (spark < 0) { const o = near2[Math.random() * near2.length | 0][0], fast = gone > 14; impulse(o, fast ? 7 : 4); if (Math.random() < (fast ? .8 : .45)) { const e = near(finger, .25, fast ? 1.05 : .7); arc(finger, e.p, .13 + Math.random() * .13, fast ? .8 : .55); } gone = 0; spark = fast ? .07 + Math.random() * .06 : .16 + Math.random() * .3; } }
function zapHere() { if (still || !near2.length) return false; for (let i = 0; i < 5; i++) { const e = near(finger, .5, 2); arc(finger, e.p, .22 + Math.random() * .25, 1); impulse(e, 10); } impulse(near2[0][0], 24); buzz = 1; return true; }
function burn(dt) { let v = 0; const P = bA.position.array, O = bA.other.array, S = bA.side.array, T = bA.heat.array; bolts.forEach((b, i) => { if (!b) return; b.t += dt; if (b.t > b.life) { bolts[i] = null; return; } b.re -= dt; if (b.re < 0) { crooked(b); b.re = .035 + Math.random() * .04; b.fl = .55 + Math.random() * .45; }
    const f = 1 - b.t / b.life, grow = Math.min(1, b.t / .05) * SEG; for (let j = 0; j < Math.min(SEG, Math.ceil(grow)); j++) { const a = b.jag[j], c = b.jag[j + 1]; for (let q = 0; q < 4; q++) { const e = q < 2 ? a : c, z = q < 2 ? c : a; P.set([e.x, e.y, e.z], v * 3); O.set([z.x, z.y, z.z], v * 3); S[v * 2] = q % 2 ? 1 : -1; S[v * 2 + 1] = q < 2 ? 1 : -1; T[v] = b.power * b.fl * Math.sqrt(f) * Math.min(1, (SEG - j) / 4 + .25); v++; } } });
  boltGeo.setDrawRange(0, v / 4 * 6); if (v) for (const k in bA) { bA[k].needsUpdate = true; } }

// ── names, projected onto the page so they stay sharp and reachable by keyboard ──
const names = $('#names'), tip = $('#tip'), v3 = new THREE.Vector3();
function labels() { names.innerHTML = ''; hubs.forEach((h, i) => { const b = document.createElement('button'); b.innerHTML = '<b></b><span></span>'; b.firstChild.textContent = h.name; b.lastChild.textContent = `${h.stat} ${h.label}`; b.onclick = () => look(focus === i ? -1 : i); names.append(b); h.el = b; }); }
const at = p => { v3.copy(p).applyMatrix4(mind.matrixWorld); const z = v3.clone().applyMatrix4(cam.matrixWorldInverse).z; v3.project(cam); return [(v3.x + 1) / 2 * W, (1 - v3.y) / 2 * H0, z]; };

// ── looking around ──
let W = 1, H0 = 1, spin = 0, tilt = .06, vs = 0, drag = null, mx = 0, my = 0, px = -9, py = -9, hot = -1, last = 0;
const eye = new THREE.Vector3(0, 0, landed ? (innerWidth / innerHeight > 2 ? 11.4 : 12.6) : 13), aim = new THREE.Vector3(0, landed ? .05 : 0, 0), eyeT = eye.clone(), aimT = aim.clone();
function look(i) { focus = i; U.uFocus.value = i; document.body.classList.toggle('near', i >= 0); hubs.forEach((h, j) => h.el.setAttribute('aria-pressed', j === i)); sheet(); }
function sheet() { const s = $('#sheet'); if (focus < 0) { s.inert = true; return; } const h = hubs[focus]; s.inert = false; s.querySelector('h2').textContent = h.name; s.querySelector('.stat').textContent = h.stat; s.querySelector('.lab').textContent = h.label;
  const ul = s.querySelector('ul'); ul.innerHTML = ''; h.nodes.forEach((o, k) => { const li = document.createElement('li'); if (o.fresh) li.className = 'fresh'; li.innerHTML = '<span></span><i></i>'; li.firstChild.textContent = o.t; li.lastChild.textContent = o.d; const id = nodes.findIndex(q => q.h === focus && !q.hub) + k; li.onmouseenter = () => { U.uHot.value = id; }; li.onmouseleave = () => { U.uHot.value = -1; }; ul.append(li); }); ul.scrollTop = 0; s.querySelector('a').href = h.page; s.querySelector('a').textContent = `Open ${h.name}`; }
function size() { W = innerWidth; H0 = innerHeight; const r = Math.min(devicePixelRatio || 1, W > 2000 ? 1.25 : 1.6); gl.setPixelRatio(r); gl.setSize(W, H0, false); U.uPx.value = r * H0 / 956; cam.aspect = U.uAsp.value = W / H0; cam.fov = W / H0 > 1.2 ? 38 : 60; cam.updateProjectionMatrix(); }
addEventListener('resize', size); size();
canvas.addEventListener('pointerdown', e => { px = e.clientX; py = e.clientY; drag = { x: e.clientX, y: e.clientY, m: 0 }; canvas.setPointerCapture(e.pointerId); });
canvas.addEventListener('pointermove', e => { px = e.clientX; py = e.clientY; mx = px / W * 2 - 1; my = py / H0 * 2 - 1; if (!drag) return; const dx = e.clientX - drag.x, dy = e.clientY - drag.y; drag.m += Math.abs(dx) + Math.abs(dy); drag.x = e.clientX; drag.y = e.clientY; vs = dx * .0035; spin += vs; tilt = clamp(tilt + dy * .003, -.7, .7); });
canvas.addEventListener('pointerup', () => { const click = drag && drag.m < 6; drag = null; if (!click) return; if (quiet) return wake(); if (hot >= 0) return look(nodes[hot].h); under(); if (near2.length > 2) { if (!on) zapHere(); speak(); } else if (focus >= 0) look(-1); });
canvas.addEventListener('pointerleave', () => { px = -9; });
document.addEventListener('keydown', e => { if (e.key !== 'Escape') return; if (on) { e.preventDefault(); cancel(); } else if (focus >= 0 && document.activeElement !== box) { e.preventDefault(); look(-1); } }, true);
$('#sheet .x').onclick = () => look(-1);

function pick() { let b = -1, bd = 17 * 17; if (px >= 0 && !drag && !quiet) nodes.forEach((o, i) => { if (focus >= 0 && o.h !== focus) return; const [x, y] = at(o.p), d = (x - px) ** 2 + (y - py) ** 2; if (d < bd) { bd = d; b = i; } });
  if (b !== hot) { hot = b; U.uHot.value = b; const o = nodes[b]; tip.classList.toggle('on', b >= 0 && !o?.hub); if (o && !o.hub) { tip.firstElementChild.textContent = o.t; tip.lastElementChild.textContent = o.d; } }
  const c = hot >= 0 || want ? 'pointer' : ''; if (c !== canvas.style.cursor) canvas.style.cursor = c; $('#hint').classList.toggle('on', !!want && hot < 0 && !on && can && box.hidden && !say.className);
  if (hot >= 0) { const [x, y] = at(nodes[hot].p); tip.style.transform = `translate(${Math.min(x + 16, W - 300)}px,${y - 12}px)`; } }

function step(dt) {
  U.uT.value += dt; U.uIn.value = Math.min(1, U.uIn.value + dt / 2.1); U.uOpen.value = quiet ? 0 : landed ? Math.min(1, U.uOpen.value + dt / 1.7) : U.uIn.value; electric(dt); play(dt); burn(dt); U.uDim.value += ((focus >= 0 ? 1 : 0) - U.uDim.value) * Math.min(1, dt * 5);
  if (!drag) { vs *= Math.exp(-dt * 2.5); spin += vs + (still || focus >= 0 ? 0 : dt * .035 * Math.cos(U.uT.value * .11)); if (focus < 0) tilt += (.06 - tilt) * dt * .4; }
  mind.rotation.set(tilt, spin, 0); mind.updateMatrixWorld();
  dials.forEach((d, i) => { d.rotation.z += dt * (i ? -.03 : .045); d.material.opacity = .32 * U.uOpen.value * (1 - U.uDim.value * .8); });
  if (focus >= 0) { const p = hubs[focus].p.clone().applyMatrix4(mind.matrixWorld); aimT.copy(p); aimT.x += .75; eyeT.copy(p).add(new THREE.Vector3(.75, .1, 4.4)); } else { aimT.set(0, .05, 0); eyeT.set(mx * .5, -my * .3, W / H0 > 2 ? 11.4 : 12.6); }
  const k = 1 - Math.exp(-dt * 3.2); eye.lerp(eyeT, k); aim.lerp(aimT, k); cam.position.copy(eye); cam.lookAt(aim); cam.updateMatrixWorld();
  hubs.forEach((h, i) => { const [x, y] = at(h.p); h.el.style.transform = `translate(${x}px,${y}px)`; h.el.style.opacity = U.uOpen.value < .8 ? 0 : focus < 0 ? 1 : i === focus ? 1 : 0; h.el.style.pointerEvents = focus < 0 || i === focus ? '' : 'none'; });
  pick();
}
function frame(t) { requestAnimationFrame(frame); if (document.hidden) { last = t; return; } const dt = Math.min(.05, (t - last) / 1000); last = t; step(hold ? 0 : dt); gl.render(scene, cam); }
function land() { if (!hold) return; hold = false; setTimeout(() => quiet && $('#wake').classList.add('on'), 5000); }
// You arrive to the brain and nothing else. The first click, or any key, sends a charge out to every area and the page comes up with it.
function wake() { if (!quiet || hold) return; quiet = false; document.body.classList.add('landed'); $('#wake').remove(); under(); if (!zapHere()) strike(true); left = 8; wait = .06; hubs.forEach((_, i) => setTimeout(() => reach(i), 420 + i * 120)); }
if (landed) { $('#wake').onclick = wake; addEventListener('keydown', e => { if (e.key !== 'Escape' && !e.metaKey && !e.ctrlKey && !e.altKey) wake(); }, true); } else $('#wake').remove();
if (landed) { let n = 0; const i = setInterval(() => { if (!hold) clearInterval(i); else if (!document.hidden && ++n > 24) land(); }, 250); }   // opened by hand: don't wait for ever

// ── the page around it ──
const token = () => document.querySelector('meta[name="csrf-token"]')?.content || '';
const post = (u, b) => fetch(u, { method: 'POST', credentials: 'include', headers: { 'Content-Type': 'application/json', 'X-CSRF-Token': token() }, body: JSON.stringify(b) }).then(r => r.json());
const say = $('#say'), box = $('#ask'); let undo = null, fade = 0;
function hush() { clearTimeout(fade); say.className = ''; }
function tell(m, ok, u) { clearTimeout(fade); if (!on) fade = setTimeout(() => { if (box.hidden && !say.matches(':hover,:focus-within')) hush(); }, u ? 14000 : 8000); say.className = ok ? 'on' : 'on no'; say.firstElementChild.textContent = m; undo = u || null; $('#undo').hidden = !u; }
function fill(d) {
  const n = (k, v) => { const e = $(`[data-k=${k}]`); if (e.textContent !== v) e.textContent = v; };
  n('calories', d.today.calories.toLocaleString('en-GB')); n('protein', d.today.protein + ' g'); n('water', d.today.water + ' L'); n('steps', d.today.steps.toLocaleString('en-GB')); n('sets', String(d.today.sets));
  const ol = $('#next'); ol.innerHTML = ''; $('#calm').hidden = !!(d.next.length || d.waiting); $('.more').textContent = d.waiting ? `${d.waiting} reminder${d.waiting === 1 ? '' : 's'} waiting` : 'Your day';
  d.next.forEach(o => { const li = document.createElement('li'), a = document.createElement(o.page ? 'a' : 'button'); a.textContent = o.t; if (o.page) a.href = o.page; else a.onclick = () => open(o.fill); if (o.hot) li.className = 'hot'; li.append(a); ol.append(li); });
}
let sig = '';
async function load() { try { const r = await fetch('/api/hive', { credentials: 'include' }); if (!r.ok) throw 0; const d = await r.json(); fill(d); const s = JSON.stringify(d.areas); if (s !== sig) { const k = hubs[focus]?.key; sig = s; build(d); look(k ? hubs.findIndex(h => h.key === k) : -1); } document.body.classList.remove('lost'); } catch { document.body.classList.add('lost'); } }
function open(t) { box.hidden = false; box.value = t; box.focus(); box.select(); }
function close() { box.hidden = true; box.value = ''; }
async function send(t) { box.disabled = true;
  try { const r = await post('/api/hive/log', { text: t }); tell(r.message, r.ok, r.undo); if (r.ok) { close(); if (r.open) { location.href = r.open; return; } await load(); ripple(r.area); if (!still) { const h = hubs.findIndex(q => q.key === r.area); if (h >= 0) { reach(h, true); left = 9; wait = .25; } } } } catch { tell('That didn’t save. ASFA may be restarting; try again in a moment.', false); }
  box.disabled = false; if (say.classList.contains('no')) open(t); }   // not understood: here is what it heard, to put right
$('#bar').onsubmit = e => { e.preventDefault(); const t = box.value.trim(); if (t) send(t); };
box.onblur = () => { if (!box.value.trim() && !box.disabled) { close(); hush(); } };
box.onkeydown = e => { if (e.key === 'Escape') { e.preventDefault(); close(); hush(); } };
/* Click the brain and speak. Ronin listens with Apple's on-device recogniser and passes back what it heard; a browser is used
   only if it can recognise speech on the device too, so your voice never leaves the Mac. Where neither is possible, or when
   what it heard made no sense, there is a line to type on instead. #mic is the same thing for the keyboard. */
const mic = $('#mic'); let on = false, can = false;
const native = window.webkit?.messageHandlers?.asfaMic, SR = window.SpeechRecognition || window.webkitSpeechRecognition; let rec = null, heard = '';
const hear = v => { on = v; $('#bar').classList.toggle('live', v); mic.setAttribute('aria-pressed', v); mic.setAttribute('aria-label', v ? 'Stop listening' : 'Say something to log'); };
const got = ({ text, final, error }) => { if (!on) return; if (error) { hear(false); return tell(error, false); } if (text) { heard = text; tell(text, true); } if (final) { hear(false); if (heard) send(heard); else hush(); } };
window.asfaHeard = got;
const start = native ? () => native.postMessage('start') : () => { const me = rec = new SR(); Object.assign(me, { lang: 'en-GB', interimResults: true, processLocally: true });
  me.onresult = e => { if (me !== rec) return; const r = [...e.results]; got({ text: r.map(x => x[0].transcript).join(''), final: r.at(-1).isFinal }); };
  me.onerror = e => me === rec && got({ error: e.error === 'not-allowed' ? 'The microphone is switched off for ASFA in your browser.' : e.error === 'no-speech' ? 'I didn’t hear anything.' : 'I couldn’t listen just then.' }); me.onend = () => { if (me === rec && on) got({ final: true }); }; me.start(); };
const stop = () => native ? native.postMessage('stop') : rec?.stop();
function cancel() { hear(false); hush(); stop(); }   // off first, so whatever it had heard is let go
function speak() { if (on) return heard ? stop() : cancel(); if (!can) { open(''); return tell('There’s no microphone here, so type it instead.', true); } close(); heard = ''; hear(true); tell('Listening…', true); start(); }
mic.onclick = speak;
if (native) can = true; else SR?.available?.({ langs: ['en-GB'], processLocally: true }).then(s => { can = s === 'available'; }, () => {});
$('#undo').onclick = async () => { const u = undo; if (!u) return; const r = await post('/api/hive/undo', u).catch(() => ({})); tell(r.ok ? 'Taken back.' : 'Couldn’t take that back.', r.ok); load(); };
addEventListener('keydown', e => { if (e.key === '/' && document.activeElement !== box) { e.preventDefault(); open(''); } });
function clock() { const d = new Date(); $('#hm').textContent = d.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' }); $('#day').textContent = d.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' }); setTimeout(clock, (60 - d.getSeconds()) * 1000 + 30); }

mind.add(glow, ...core(), ...dials, boltMesh); clock();
load().then(() => { requestAnimationFrame(t => { last = t; frame(t); }); }); setInterval(() => { if (!document.hidden) load(); }, 60000);
window.hive = { land, zapHere, near: () => near2.length, strike, reach, step, draw: () => gl.render(scene, cam), look, U, load, nodes: () => nodes.length };

// The way into ASFA. A flurry of cuts, one beat of silence, the scene falls apart along them, and behind it
// a run of torii gates at night. The sparks at the far end are the first points of ASFA's hive mind.
// It draws on a canvas of its own, only while it plays.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { torii } from './props.js';
import { WOOD, HONO } from './torii.js';

export const T = { cuts: .1, gap: .055, hold: .62, fall: .74, clear: 1.75, arrive: 2.95, end: 3.25 }; // seconds
const INK = 0x05080d, NOISE = `float h(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }
  float n(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y); }
  float fb(vec2 p){ return .5*n(p)+.25*n(p*2.03+7.)+.125*n(p*4.1+13.)+.0625*n(p*8.3+29.); }`;
let sd = 1; const rnd = () => (sd = (sd * 16807) % 2147483647) / 2147483647;

// Each cut is a line across the screen: a point it passes through, and its angle. In units of half the screen height.
function cuts(asp) {
  const base = [[-.1, .02, 21], [.35, .1, -38], [-.45, -.15, 64], [.1, -.35, 6], [-.2, .42, -17], [.75, -.1, 78], [.05, .05, -62]];
  return base.map(([x, y, d], i) => { const a = (d + (rnd() - .5) * 10) * Math.PI / 180; return { x: x * asp + (rnd() - .5) * .12, y: y + (rnd() - .5) * .1, a, dir: i % 2 ? -1 : 1, w: i === 0 ? 1 : .5 + rnd() * .4 }; });
}
function split(polys, c) { const nx = -Math.sin(c.a), ny = Math.cos(c.a), out = [], d = p => (p[0] - c.x) * nx + (p[1] - c.y) * ny;
  for (const P of polys) { const A = [], B = []; P.forEach((p, i) => { const q = P[(i + 1) % P.length], u = d(p), v = d(q); (u >= 0 ? A : B).push(p); if (u * v < 0) { const t = u / (u - v), m = [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t]; A.push(m); B.push(m); } });
    for (const Q of [A, B]) if (Q.length > 2) out.push(Q); }
  return out; }

export function createGate() {
  let r, cv, busy = false, warm = null;
  function open() {
    if (r) return; cv = document.createElement('canvas'); cv.id = 'gate'; document.body.append(cv);
    r = new THREE.WebGLRenderer({ canvas: cv, antialias: true, powerPreference: 'high-performance' }); r.setClearColor(INK, 1); r.autoClear = false;
    warm = passage();
  }
  const S = { uT: { value: 0 }, uMap: { value: null }, uAsp: { value: 1 }, uFall: { value: 0 }, uInk: { value: 0 }, uPx: { value: 1 } };

  // ---- the passage ----
  function passage() {
    const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(58, 1, .1, 170), V = { uT: S.uT, uZ: { value: 0 }, uPx: S.uPx, uDawn: { value: 0 }, uHono: { value: HONO } };
    const FOG = `uniform float uZ,uT,uDawn; ${NOISE}
      vec3 light(vec3 c,vec3 w,vec3 nn){ // a lantern hangs every second gate, on alternate sides
        float k=floor(-w.z/13.+.5); vec3 s=vec3(mod(k,2.)<.5?-1.75:1.75,2.9,-k*13.+.9),v=s-w; float d2=dot(v,v),fl=.86+.14*sin(uT*9.+k*4.); float lam=.35+.65*max(dot(nn,normalize(v)),0.);
        vec3 e=vec3(0.,2.6,-166.)-w; float back=pow(max(dot(nn,normalize(e)),0.),1.)*.5;
        return c*(vec3(.2,.27,.37)+vec3(1.9,.92,.42)*fl*lam*3.9/(1.+d2*.42)+vec3(.55,.85,1.)*back*(.5+uDawn)); }
      vec3 shine(vec3 w,vec3 nn,float gl){ vec3 e=normalize(cameraPosition-w),a=vec3(0.); float k0=floor(-w.z/13.+.5); for(int i=0;i<2;i++){ float k=k0+float(i)*sign(-w.z/13.+.5-k0-.5); vec3 v=vec3(mod(k,2.)<.5?-1.75:1.75,2.9,-k*13.+.9)-w; float d2=dot(v,v); a+=vec3(1.,.62,.32)*pow(max(dot(nn,normalize(normalize(v)+e)),0.),12.+70.*gl)*gl*2.6/(1.+d2*.3); }
        return a+vec3(.35,.62,.8)*pow(max(1.-dot(nn,e),0.),4.)*gl*(.10+.5*uDawn); }
      vec3 fog(vec3 c,vec3 w){ float d=uZ-w.z,f=1.-exp(-pow(max(d,0.)*.0165,1.35)); vec3 m=mix(vec3(.03,.05,.072),vec3(.22,.4,.48),smoothstep(60.,150.,d)*exp(-pow((w.y-2.6)*.2,2.)-pow(w.x*.22,2.))*(.55+uDawn*.6)); return mix(c,m,f); }`;
    const mat = (body, extra = {}) => new THREE.ShaderMaterial({ uniforms: V, side: THREE.DoubleSide, ...extra,
      vertexShader: 'varying vec3 vP,vW,vN; void main(){ vP=position; vec4 w=modelMatrix*instanceMatrix*vec4(position,1.); vW=w.xyz; vN=normalize(mat3(modelMatrix)*mat3(instanceMatrix)*normal); gl_Position=projectionMatrix*viewMatrix*w; }',
      fragmentShader: `varying vec3 vP,vW,vN; ${FOG} void main(){ vec3 nn=normalize(vN)*(gl_FrontFacing?1.:-1.); ${body} }` });
    const src = torii(), N = 24, M = new THREE.Matrix4(), bodyG = src.children[0].geometry, ropeG = mergeGeometries(src.children.slice(1).map(m => { m.updateMatrix(); const g = (m.geometry.index ? m.geometry.toNonIndexed() : m.geometry.clone()).applyMatrix4(m.matrix); for (const k of Object.keys(g.attributes)) if (k !== 'position' && k !== 'normal') g.deleteAttribute(k); return g; }));
    const inst = (g, m, n, f) => { const x = new THREE.InstancedMesh(g, m, n); for (let i = 0; i < n; i++) x.setMatrixAt(i, f(i)); x.frustumCulled = false; scene.add(x); return x; };
    const at = i => M.makeScale(1 + .02 * Math.sin(i * 5), 1 + .03 * Math.sin(i * 3.1), 1.15).setPosition(.06 * Math.sin(i * 2.3), 0, -i * 6.5);
    const timber = new THREE.ShaderMaterial({ uniforms: V, vertexShader: 'attribute vec4 g; varying vec4 vG; varying vec3 vP,vW,vN; varying float vI; void main(){ vP=position; vG=vec4(g.xy,g.z+instanceMatrix[3].z*.37,g.w); vec4 w=modelMatrix*instanceMatrix*vec4(position,1.); vW=w.xyz; vN=normalize(mat3(modelMatrix)*mat3(instanceMatrix)*normal); gl_Position=projectionMatrix*viewMatrix*w; }',
      fragmentShader: `varying vec4 vG; varying vec3 vP,vW,vN; ${FOG} ${WOOD} void main(){ float b,gl; vec3 c=timber(vG,vP,b,gl),nn=normalize(vN); nn=bump(nn,vW,b,.016*smoothstep(38.,6.,uZ-vW.z));
        float under=mix(.45,1.,smoothstep(0.,.5,abs(vP.y-5.36)+step(5.4,vP.y))); c*=mix(1.,under,step(4.9,vP.y)); vec3 o=light(c*1.05,vW,nn); float m=max(o.r,max(o.g,o.b))+1e-4,t=1.-exp(-m*1.5); o*=t/m; o=mix(o,vec3(dot(o,vec3(.4,.45,.15))),.10)+o.r*o.r*vec3(.0,.10,.035); gl_FragColor=vec4(fog(o*.94+shine(vW,nn,gl)*.8,vW),1.); }` });
    inst(bodyG, timber, N, at);
    inst(ropeG, mat('vec3 c=mix(vec3(.72,.62,.42),vec3(.80,.78,.72),step(.225,vP.z)); c*=.62+.55*fb(vP.xy*vec2(26.,9.)); gl_FragColor=vec4(fog(light(c,vW,nn),vW),1.);'), 5, i => at(i * 5 + 2));
    // paper lanterns
    const lan = new THREE.SphereGeometry(.24, 40, 48); { const p = lan.attributes.position; for (let i = 0; i < p.count; i++) { const y = p.getY(i) / .24, k = Math.abs(y) > .86 ? .52 / Math.max(Math.sqrt(1 - y * y), .02) : 1 + .022 * Math.cos(y * 62); p.setXYZ(i, p.getX(i) * Math.min(k, 1.4), p.getY(i) * 1.4, p.getZ(i) * Math.min(k, 1.4)); } lan.computeVertexNormals(); }
    inst(lan, mat(`float y=vP.y/.336,k=floor(-vW.z/13.+.5),rib=.86+.14*cos(y*62.),face=abs(dot(nn,normalize(cameraPosition-vW))),fib=fb(vec2(atan(vP.x,vP.z)*9.,vP.y*60.)),fl=.92+.08*sin(uT*9.+k*4.); float core=exp(-pow((y+.18)*1.5,2.))*pow(face,1.3); vec3 c=mix(vec3(.92,.33,.09),vec3(1.7,1.12,.56),core)*rib*(.82+.36*fib)*fl; c=mix(c,vec3(.05,.035,.03)*(.6+face),step(.865,abs(y))); gl_FragColor=vec4(fog(c,vW),1.);`), 13, i => M.identity().setPosition(i % 2 ? 1.75 : -1.75, 2.9, -i * 13 + .9));
    // wet stone path between dark grass
    inst(new THREE.PlaneGeometry(30, 190, 1, 1).rotateX(-Math.PI / 2), mat(`vec2 q=vW.xz*vec2(.95,.7); q.x+=.5*mod(floor(q.y),2.); vec2 f=abs(fract(q)-.5); float seam=smoothstep(.5,.44,max(f.x,f.y)),st=h(floor(q)),path=smoothstep(1.95,1.75,abs(vW.x)+.18*n(vW.xz*3.));
      vec3 stone=vec3(.25,.27,.3)*(.55+.6*st)*(.35+.65*seam)*(.7+.6*fb(vW.xz*6.)),grass=vec3(.028,.045,.04)*(.4+1.2*fb(vW.xz*vec2(5.,2.)));
      float k=floor(-vW.z/13.+.5); vec3 s=vec3(mod(k,2.)<.5?-1.75:1.75,0.,-k*13.+.9); float wet=exp(-pow((vW.x-s.x)*1.3,2.)-pow((vW.z-s.z)*.22,2.))*(.35+.65*fb(vW.xz*vec2(9.,2.)));
      vec3 c=light(mix(grass,stone,path),vW,vec3(0.,1.,0.))+vec3(1.,.42,.15)*wet*path*.5; gl_FragColor=vec4(fog(c,vW),1.);`), 1, () => M.identity().setPosition(0, 0, -75));
    // cedar trunks standing back in the dark
    inst(new THREE.CylinderGeometry(.32, .48, 22, 9), mat('vec3 c=vec3(.05,.055,.06)*(.5+fb(vP.xy*vec2(9.,.6))); gl_FragColor=vec4(fog(light(c,vW,nn),vW),1.);'), 90, i => M.identity().setPosition((i % 2 ? 1 : -1) * (4.4 + rnd() * 9), 10.5, -rnd() * 165 + 4));
    // petals close by, sparks at the far end
    const pts = (n, f, frag, vert) => { const g = new THREE.BufferGeometry(), p = [], k = []; for (let i = 0; i < n; i++) { p.push(...f(i)); k.push(rnd()); } g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('k', new THREE.Float32BufferAttribute(k, 1));
      const m = new THREE.Points(g, new THREE.ShaderMaterial({ uniforms: V, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, vertexShader: `attribute float k; uniform float uT,uPx,uDawn; varying float vK,vA; void main(){ vK=k; vec3 q=position; ${vert} }`, fragmentShader: `uniform float uT; varying float vK,vA; void main(){ vec2 p=gl_PointCoord*2.-1.; float r=dot(p,p); if(r>1.)discard; ${frag} }` })); m.frustumCulled = false; scene.add(m); };
    pts(260, () => [(rnd() - .5) * 8, rnd() * 5.5, -rnd() * 130], 'float a=vK*20.+uT*5.; vec2 e=mat2(cos(a),-sin(a),sin(a),cos(a))*p; if(abs(e.y)>.42*(1.-e.x*e.x))discard; gl_FragColor=vec4(.85,.12,.08,vA*.8);',
      'q.y-=mod(uT*.7+k*5.,5.)-2.5; q.x+=sin(uT*1.6+k*30.)*.5; vec4 m=viewMatrix*vec4(q,1.); gl_Position=projectionMatrix*m; gl_PointSize=min(26.,uPx*62./-m.z); vA=smoothstep(.4,2.,-m.z)*exp(m.z*.03);');
    pts(520, i => { const a = i * 2.39996, q = Math.sqrt((i + .5) / 520); return [Math.cos(a) * q * 13, 2.6 + Math.sin(a) * q * 9, -156 - rnd() * 14]; }, 'gl_FragColor=vec4(mix(vec3(.56,.86,.94),vec3(1.,.95,.86),step(.7,vK)),(exp(-r*14.)*2.+exp(-r*3.)*.4)*vA);',
      'q+=vec3(sin(uT+k*40.),cos(uT*.8+k*60.),0.)*.25; vec4 m=viewMatrix*vec4(q,1.); gl_Position=projectionMatrix*m; gl_PointSize=min(40.,uPx*(5.+k*7.)*(.5+uDawn*1.6)); vA=(.35+.65*k)*smoothstep(0.,.5,uDawn);');
    return { scene, cam, V };
  }

  // ---- the pieces and the cuts ----
  function pieces(asp, list) {
    const polys = list.reduce(split, [[[-asp, -1], [asp, -1], [asp, 1], [-asp, 1]]]), P = [], C = [], K = [];
    for (const p of polys) { const cx = p.reduce((a, q) => a + q[0], 0) / p.length, cy = p.reduce((a, q) => a + q[1], 0) / p.length, k = [rnd(), rnd(), rnd()];
      for (let i = 1; i < p.length - 1; i++) for (const q of [p[0], p[i], p[i + 1]]) { P.push(q[0], q[1], 0); C.push(cx, cy); K.push(...k); } }
    const g = new THREE.BufferGeometry(), s = (n, v, k) => g.setAttribute(n, new THREE.Float32BufferAttribute(v, k)); s('position', P, 3); s('c', C, 2); s('k', K, 3);
    const m = new THREE.Mesh(g, new THREE.ShaderMaterial({ uniforms: S, side: THREE.DoubleSide, depthTest: true, vertexShader: `attribute vec2 c; attribute vec3 k; uniform float uFall,uAsp; varying vec2 vU; varying float vL,vF;
      mat3 rot(vec3 a,float t){ a=normalize(a); float s=sin(t),q=cos(t),o=1.-q; return mat3(o*a.x*a.x+q,o*a.x*a.y-a.z*s,o*a.z*a.x+a.y*s,o*a.x*a.y+a.z*s,o*a.y*a.y+q,o*a.y*a.z-a.x*s,o*a.z*a.x-a.y*s,o*a.y*a.z+a.x*s,o*a.z*a.z+q); }
      void main(){ vU=position.xy/vec2(uAsp,1.)*.5+.5; float slip=smoothstep(0.,.12,uFall),f=max(0.,uFall-.1-k.x*.16),e=f*f; vF=f; vec2 out2=normalize(c+vec2(.001,.0));
        mat3 R=rot(vec3(k.y-.5,k.z-.5,.25*(k.x-.5)),e*(3.+5.*k.y)); vec3 n=R*vec3(0.,0.,1.); vL=.72+.28*abs(n.z)+.5*pow(1.-abs(n.z),3.);
        vec3 q=R*vec3(position.xy-c,0.)+vec3(c,0.); q.xy+=out2*(.014*slip+e*(1.6+1.8*k.z)); q.y-=e*e*2.6; q.z+=e*(2.2+2.6*k.x); gl_Position=vec4(q.x/uAsp,q.y,-q.z*.05,1.-q.z*.17); }`,
      fragmentShader: `uniform sampler2D uMap; uniform float uInk,uFall; varying vec2 vU; varying float vL,vF; void main(){ vec3 c=texture2D(uMap,vU).rgb; float g=dot(c,vec3(.3,.59,.11)); vec3 ink=vec3(smoothstep(.2,.42,g))*vec3(.95,.93,.87)+.02; c=mix(c,ink,uInk); gl_FragColor=vec4(c*vL,1.); }` }));
    m.frustumCulled = false; return m;
  }
  // A cut is a dry brush stroke: white-hot along the blade's path, ink at its edges, red where it leaves the paper.
  function strokes(asp, list) {
    const P = [], A = [], B = []; list.forEach((c, i) => { const L = asp * .9 + .45, w = .17 * c.w, dx = Math.cos(c.a), dy = Math.sin(c.a); for (const [u, v] of [[-1, -1], [1, -1], [1, 1], [-1, -1], [1, 1], [-1, 1]]) { P.push(c.x + dx * L * u - dy * w * v, c.y + dy * L * u + dx * w * v, 0); A.push(u * c.dir, v); B.push(T.cuts + i * T.gap, i * 7.7, L / w, c.w); } });
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('a', new THREE.Float32BufferAttribute(A, 2)); g.setAttribute('b', new THREE.Float32BufferAttribute(B, 4));
    const m = new THREE.Mesh(g, new THREE.ShaderMaterial({ uniforms: S, transparent: true, depthTest: false, depthWrite: false, side: THREE.DoubleSide, vertexShader: 'attribute vec2 a; attribute vec4 b; uniform float uAsp; varying vec2 vA; varying vec4 vB; void main(){ vA=a; vB=b; gl_Position=vec4(position.x/uAsp,position.y,0.,1.); }',
      fragmentShader: `uniform float uT,uFall; varying vec2 vA; varying vec4 vB; ${NOISE} void main(){ float t=uT-vB.x; if(t<0.)discard; float x=vA.x*.5+.5,head=t/.075,trail=head-x; if(trail<0.)discard; float y=vA.y,bow=.42*sin(x*3.1)-.2; y-=bow;
        float lens=pow(max(sin(3.1416*pow(clamp(x,0.,1.),.72)),0.),1.5),thin=exp(-max(t-.05,0.)*7.); vec2 sp=vec2(x*vB.z*.055+vB.y,vB.y);
        float bris=fb(vec2(sp.x*.8,y*17.+sp.y)),edge=fb(vec2(sp.x*3.1,sign(y)*5.+sp.y)),wd=lens*(.1+.9*thin)*(.35+1.15*edge); float e=abs(y)/max(wd,.012);
        float core=exp(-pow(abs(y)/max(lens*(.03+.13*edge)*(.25+thin),.005),2.)),hair=smoothstep(.47,.56,bris+.2*(1.-e)-.16*smoothstep(.45,1.,x)),dry=smoothstep(1.,.8,e)*hair*min(1.,thin*1.6),tip=exp(-trail*trail*1400.)*step(head,1.15)*step(abs(y),lens);
        float drop=smoothstep(.79,.84,n(vec2(sp.x*5.,y*6.+sp.y*3.)))*smoothstep(1.,.2,abs(y))*thin;
        vec3 c=mix(vec3(.015,.018,.025),vec3(.72,.05,.04),smoothstep(.5,.72,edge)*step(.25,y)); c=mix(c,vec3(1.,.985,.95),clamp(core*1.3+tip,0.,1.)); float a=clamp(dry+drop*.9+core+tip,0.,1.)*(1.-smoothstep(.05,.3,uFall)); gl_FragColor=vec4(c,a); }` }));
    m.frustumCulled = false; m.renderOrder = 5; return m;
  }

  // Get the shaders ready while the menu is open, so the first cut doesn't stutter.
  function prepare() { open(); size(); r.compile(warm.scene, warm.cam); if (busy) return; sd = 7; const l = cuts(S.uAsp.value), f = new THREE.Scene(); f.add(pieces(S.uAsp.value, l), strokes(S.uAsp.value, l)); r.compile(f, new THREE.Camera()); keep = f; }
  function size() { const p = Math.min(devicePixelRatio || 1, innerWidth > 2000 ? 1 : 1.4); r.setPixelRatio(p); r.setSize(innerWidth, innerHeight, false); S.uAsp.value = innerWidth / innerHeight; S.uPx.value = p * innerHeight / 956; warm.cam.aspect = S.uAsp.value; warm.cam.updateProjectionMatrix(); }
  let run = null, keep = null; const laps = [];
  function start(url, done) {
    if (busy) return; busy = true; open(); size(); sd = (Math.random() * 1e9 | 0) + 1; cv.className = 'on'; S.uT.value = 0; S.uFall.value = 0; S.uInk.value = 0;
    const list = cuts(S.uAsp.value), front = new THREE.Scene(), flat = new THREE.Camera(); front.add(pieces(S.uAsp.value, list), strokes(S.uAsp.value, list));
    const tex = new THREE.Texture(url); tex.colorSpace = THREE.NoColorSpace; tex.minFilter = THREE.LinearFilter; tex.generateMipmaps = false; tex.needsUpdate = true; S.uMap.value = tex;
    run = { front, flat, tex, done, told: false };
  }
  const ease = x => x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
  function seek(t) { if (!run) return; S.uT.value = t; const { V, cam, scene } = warm, go = Math.max(0, t - T.hold) / (T.arrive - T.hold);
    S.uFall.value = Math.max(0, t - T.fall); S.uInk.value = t > T.hold - .06 && t < T.fall + .03 ? 1 : 0;
    const k = Math.min(1, go), z = 5.5 - 146 * Math.pow(k, 2.1); cam.position.set(.16 * Math.sin(t * 5.2) * (1 - k), 2.05 + .07 * Math.sin(t * 10.4) * (1 - k) + .5 * k, z); cam.lookAt(0, 2.5 + .1 * k, z - 30); cam.rotation.z += .02 * Math.sin(t * 2.6); cam.fov = 58 + 26 * ease(Math.min(1, k * 1.15)) - 16 * Math.max(0, k - .87) / .13; cam.updateProjectionMatrix();
    V.uZ.value = z; V.uDawn.value = Math.max(0, k - .45) / .55; }
  function draw() { if (!run) return; const t = S.uT.value; r.clear(); if (t > T.hold) r.render(warm.scene, warm.cam); r.clearDepth(); if (t < T.clear + .3) r.render(run.front, run.flat); cv.style.opacity = 1; }
  function play(img, done) { start(img, done); let t0 = 0; laps.length = 0; const f = now => { if (!run) return; t0 = t0 || now; laps.push(now); const t = (now - t0) / 1000; seek(Math.min(t, T.end)); draw(); if (t >= T.arrive && !run.told) { run.told = true; done(); } requestAnimationFrame(f); }; requestAnimationFrame(f); }
  function clear() { if (!run) return; run.front.traverse(o => { o.geometry?.dispose(); o.material?.dispose(); }); run.tex.dispose(); run = null; busy = false; cv.className = ''; }
  return { play, start, seek, draw, clear, prepare, get busy() { return busy; }, pace() { const d = laps.slice(1).map((v, i) => v - laps[i]).sort((a, b) => a - b); return d.length ? `${d.length} frames, middle ${d[d.length >> 1].toFixed(1)}ms, worst ${d[d.length - 1].toFixed(0)}ms` : 'none'; } };
}
